import { GoogleGenAI } from '@google/genai';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';
import express from 'express';

try {
  dotenv.config();
} catch {
  // Environment variables are injected directly in Cloud Run
}

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const ALLOWED_GEMINI_VOICES = new Set(['Charon', 'Kore', 'Zephyr', 'Fenrir', 'Puck']);
const ALLOWED_EDGE_VOICES = new Set([
  'es-AR-TomasNeural',
  'es-AR-ElenaNeural',
  'es-MX-JorgeNeural',
  'es-MX-DaliaNeural',
  'es-CO-GonzaloNeural',
  'es-CO-SalomeNeural',
]);
const GEMINI_TO_EDGE_FALLBACK: Record<string, string> = {
  Charon: 'es-AR-TomasNeural',
  Kore: 'es-MX-DaliaNeural',
  Zephyr: 'es-AR-ElenaNeural',
  Fenrir: 'es-MX-JorgeNeural',
  Puck: 'es-CO-GonzaloNeural',
};
const MAX_TOTAL_CHARS = 24000;
const CHUNK_GEMINI_CHARS = 4500;
const CHUNK_EDGE_CHARS = 3200;
const MAX_CACHE_ENTRIES = 160;

// In-memory cooldown when Gemini TTS Free Tier quota (429 RESOURCE_EXHAUSTED) is reached
let ttsQuotaCooldownUntil = 0;

function isQuotaExhaustedError(err: unknown): { isQuota: boolean; retryAfterSec: number } {
  const e = err as { status?: number; code?: number; message?: string };
  const msg = typeof e?.message === 'string' ? e.message : String(err || '');
  const isQuota =
    e?.status === 429 ||
    e?.code === 429 ||
    msg.includes('"code":429') ||
    msg.includes('RESOURCE_EXHAUSTED') ||
    msg.toLowerCase().includes('exceeded your current quota');

  if (!isQuota) return { isQuota: false, retryAfterSec: 0 };

  const match = msg.match(/"retryDelay"\s*:\s*"(\d+)s"/i);
  const parsed = match ? Number.parseInt(match[1], 10) : 900;
  const retryAfterSec = Math.max(300, Math.min(Number.isFinite(parsed) ? parsed : 900, 7200));
  return { isQuota: true, retryAfterSec };
}

// Dedicated v1beta client initialized lazily so startup never fails if GEMINI_API_KEY is missing
let ttsAiInstance: GoogleGenAI | null = null;
function getTtsClient(): GoogleGenAI {
  if (!ttsAiInstance) {
    ttsAiInstance = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      apiVersion: 'v1beta',
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return ttsAiInstance;
}

interface CachedAudio {
  buf: Buffer;
  contentType: string;
}

// Simple LRU audio cache to make replays instant
const audioCache = new Map<string, CachedAudio>();

function setCachedAudio(key: string, entry: CachedAudio) {
  if (audioCache.has(key)) {
    audioCache.delete(key);
  } else if (audioCache.size >= MAX_CACHE_ENTRIES) {
    const oldestKey = audioCache.keys().next().value;
    if (oldestKey) audioCache.delete(oldestKey);
  }
  audioCache.set(key, entry);
}

function splitIntoChunks(text: string, maxLen: number): string[] {
  const cleaned = text.replace(/\s+/g, ' ').trim();
  if (cleaned.length <= maxLen) return [cleaned];

  const sentences = cleaned.split(/(?<=[.!?…])\s+/);
  const chunks: string[] = [];
  let current = '';

  for (const sentence of sentences) {
    if (sentence.length > maxLen) {
      if (current) {
        chunks.push(current.trim());
        current = '';
      }
      for (let i = 0; i < sentence.length; i += maxLen) {
        chunks.push(sentence.slice(i, i + maxLen).trim());
      }
      continue;
    }

    if ((current + ' ' + sentence).trim().length > maxLen) {
      if (current) chunks.push(current.trim());
      current = sentence;
    } else {
      current = current ? `${current} ${sentence}` : sentence;
    }
  }

  if (current.trim()) chunks.push(current.trim());
  return chunks;
}

function concatenateWavBuffers(buffers: Buffer[]): Buffer {
  if (buffers.length === 1) return buffers[0];

  const WAV_HEADER_SIZE = 44;
  const header = Buffer.from(buffers[0].subarray(0, WAV_HEADER_SIZE));
  const pcmParts = buffers.map((buf, idx) =>
    idx === 0 || buf.length > WAV_HEADER_SIZE
      ? buf.subarray(WAV_HEADER_SIZE)
      : buf
  );
  const totalPcmBytes = pcmParts.reduce((acc, p) => acc + p.length, 0);

  header.writeUInt32LE(36 + totalPcmBytes, 4);
  header.writeUInt32LE(totalPcmBytes, 40);

  return Buffer.concat([header, ...pcmParts]);
}

function escapeSsmlText(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

async function synthesizeEdgeChunk(chunkText: string, voiceName: string): Promise<Buffer> {
  const { MsEdgeTTS, OUTPUT_FORMAT } = await import('msedge-tts');
  const tts = new MsEdgeTTS();
  await tts.setMetadata(voiceName, OUTPUT_FORMAT.AUDIO_24KHZ_48KBITRATE_MONO_MP3);
  const safeText = escapeSsmlText(chunkText);
  const { audioStream } = tts.toStream(safeText);
  const parts: Buffer[] = [];
  for await (const chunk of audioStream) {
    parts.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
  }
  const merged = Buffer.concat(parts);
  if (merged.length === 0) {
    throw new Error('No se recibió audio de Microsoft Edge Neural.');
  }
  return merged;
}

async function synthesizeEdgeText(text: string, voiceName: string): Promise<Buffer> {
  const chunks = splitIntoChunks(text, CHUNK_EDGE_CHARS);
  const mp3Parts: Buffer[] = [];
  for (const chunk of chunks) {
    const buf = await synthesizeEdgeChunk(chunk, voiceName);
    mp3Parts.push(buf);
  }
  return Buffer.concat(mp3Parts);
}

async function synthesizeGeminiChunk(
  chunkText: string,
  voiceName: string,
  style: string
): Promise<Buffer> {
  const response = await getTtsClient().models.generateContent({
    model: 'gemini-3.8-flash-lite-tts',
    contents: [
      {
        role: 'user',
        parts: [
          {
            text: chunkText,
            speechMetadata: {
              style,
            },
          },
        ],
      },
    ],
    config: {
      responseModalities: ['AUDIO'],
      speechConfig: {
        voiceConfig: {
          prebuiltVoiceConfig: { voiceName },
        },
      },
    },
  });

  const base64Audio =
    response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;

  if (!base64Audio) {
    throw new Error('No se recibió audio del servicio de síntesis de voz.');
  }

  return Buffer.from(base64Audio, 'base64');
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '128kb' }));

  app.get('/api/health', (_req, res) => {
    res.status(200).json({ ok: true });
  });

  app.post('/api/tts', async (req, res) => {
    const rawText = typeof req.body?.text === 'string' ? req.body.text.trim() : '';
    if (!rawText) {
      res.status(400).json({ error: 'Se requiere texto para leer.' });
      return;
    }

    const text = rawText.slice(0, MAX_TOTAL_CHARS);
    const provider = req.body?.provider === 'gemini' ? 'gemini' : 'edge';

    const requestedEdgeVoice =
      typeof req.body?.edgeVoice === 'string' ? req.body.edgeVoice : 'es-AR-TomasNeural';
    const edgeVoice = ALLOWED_EDGE_VOICES.has(requestedEdgeVoice)
      ? requestedEdgeVoice
      : 'es-AR-TomasNeural';

    const requestedGeminiVoice =
      typeof req.body?.voiceName === 'string' ? req.body.voiceName : 'Charon';
    const geminiVoice = ALLOWED_GEMINI_VOICES.has(requestedGeminiVoice)
      ? requestedGeminiVoice
      : 'Charon';

    const style =
      typeof req.body?.style === 'string' && req.body.style.trim().length > 0
        ? req.body.style.trim().slice(0, 300)
        : 'Locutor profesional en español latinoamericano neutro, voz cálida, natural, pausada, clara y reverente, ideal para enseñanza bíblica y lectura ministerial.';

    const sendCachedOrBuffer = (buf: Buffer, contentType: string, usedProvider: string) => {
      res.setHeader('Content-Type', contentType);
      res.setHeader('Cache-Control', 'public, max-age=86400');
      res.setHeader('X-TTS-Provider', usedProvider);
      res.send(buf);
    };

    // 1. Primary path: Microsoft Edge Neural (free, unlimited, Latin American Spanish)
    if (provider === 'edge') {
      const edgeCacheKey = crypto
        .createHash('sha256')
        .update(`edge::${edgeVoice}::${text}`)
        .digest('hex');

      const cachedEdge = audioCache.get(edgeCacheKey);
      if (cachedEdge) {
        sendCachedOrBuffer(cachedEdge.buf, cachedEdge.contentType, 'edge');
        return;
      }

      try {
        const mp3 = await synthesizeEdgeText(text, edgeVoice);
        setCachedAudio(edgeCacheKey, { buf: mp3, contentType: 'audio/mpeg' });
        sendCachedOrBuffer(mp3, 'audio/mpeg', 'edge');
        return;
      } catch (edgeErr: unknown) {
        const e = edgeErr as { message?: string };
        console.warn('[TTS] Edge Neural temporalmente no disponible:', e?.message || edgeErr);

        // Try Gemini free TTS if configured and not in quota cooldown
        if (process.env.GEMINI_API_KEY && Date.now() >= ttsQuotaCooldownUntil) {
          try {
            const chunks = splitIntoChunks(text, CHUNK_GEMINI_CHARS);
            const wavBuffers: Buffer[] = [];
            for (const chunk of chunks) {
              wavBuffers.push(await synthesizeGeminiChunk(chunk, geminiVoice, style));
            }
            const finalWav = concatenateWavBuffers(wavBuffers);
            sendCachedOrBuffer(finalWav, 'audio/wav', 'gemini-fallback');
            return;
          } catch (gemErr: unknown) {
            const { isQuota, retryAfterSec } = isQuotaExhaustedError(gemErr);
            if (isQuota) ttsQuotaCooldownUntil = Date.now() + retryAfterSec * 1000;
          }
        }

        res.status(200).json({
          fallback: true,
          code: 'TTS_UNAVAILABLE',
          error: 'Usando voz latina local del navegador.',
        });
        return;
      }
    }

    // 2. Gemini TTS path (free tier) with automatic seamless fallback to Microsoft Edge Neural
    const gemCacheKey = crypto
      .createHash('sha256')
      .update(`gemini::${geminiVoice}::${style}::${text}`)
      .digest('hex');

    const cachedGem = audioCache.get(gemCacheKey);
    if (cachedGem) {
      sendCachedOrBuffer(cachedGem.buf, cachedGem.contentType, 'gemini');
      return;
    }

    const fallbackEdgeVoice = GEMINI_TO_EDGE_FALLBACK[geminiVoice] || edgeVoice;
    const tryEdgeFallback = async (reason: string) => {
      try {
        const fbKey = crypto
          .createHash('sha256')
          .update(`edge::${fallbackEdgeVoice}::${text}`)
          .digest('hex');
        const cachedFb = audioCache.get(fbKey);
        if (cachedFb) {
          sendCachedOrBuffer(cachedFb.buf, cachedFb.contentType, 'edge-fallback');
          return true;
        }
        const mp3 = await synthesizeEdgeText(text, fallbackEdgeVoice);
        setCachedAudio(fbKey, { buf: mp3, contentType: 'audio/mpeg' });
        sendCachedOrBuffer(mp3, 'audio/mpeg', 'edge-fallback');
        return true;
      } catch (fbErr: unknown) {
        const e = fbErr as { message?: string };
        console.warn(`[TTS] Respaldo Edge tras ${reason} falló:`, e?.message || fbErr);
        return false;
      }
    };

    if (!process.env.GEMINI_API_KEY || Date.now() < ttsQuotaCooldownUntil) {
      const ok = await tryEdgeFallback('cuota/clave Gemini');
      if (ok) return;
      res.status(200).json({
        fallback: true,
        code: 'QUOTA_EXCEEDED',
        error: 'Límite diario de Gemini alcanzado. Reproduciendo con voz local del navegador.',
      });
      return;
    }

    try {
      const chunks = splitIntoChunks(text, CHUNK_GEMINI_CHARS);
      const wavBuffers: Buffer[] = [];
      for (const chunk of chunks) {
        wavBuffers.push(await synthesizeGeminiChunk(chunk, geminiVoice, style));
      }
      const finalWav = concatenateWavBuffers(wavBuffers);
      setCachedAudio(gemCacheKey, { buf: finalWav, contentType: 'audio/wav' });
      sendCachedOrBuffer(finalWav, 'audio/wav', 'gemini');
    } catch (err: unknown) {
      const { isQuota, retryAfterSec } = isQuotaExhaustedError(err);
      if (isQuota) {
        ttsQuotaCooldownUntil = Date.now() + retryAfterSec * 1000;
        console.warn(
          `[TTS] Cuota diaria Gemini alcanzada; cambiando automáticamente a voz gratuita Microsoft Edge Neural (${Math.round(retryAfterSec / 60)} min).`
        );
      } else {
        const errorObj = err as { message?: string };
        console.warn('[TTS] Error temporal Gemini TTS:', errorObj?.message || err);
      }

      const ok = await tryEdgeFallback(isQuota ? 'cuota Gemini' : 'error Gemini');
      if (ok) return;

      res.status(200).json({
        fallback: true,
        code: isQuota ? 'QUOTA_EXCEEDED' : 'TTS_UNAVAILABLE',
        retryAfterSec: isQuota ? retryAfterSec : undefined,
        error: 'Reproduciendo automáticamente con la voz latina del navegador.',
      });
    }
  });

  const distDir = path.resolve(__dirname, 'dist');
  const isProd =
    process.env.NODE_ENV === 'production' ||
    (process.env.NODE_ENV !== 'development' &&
      fs.existsSync(path.join(distDir, 'index.html')));

  if (!isProd) {
    process.env.DISABLE_HMR = 'true';
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: false,
        ws: false,
      },
      appType: 'spa',
    });

    // Vite 8 injects /@vite/client even when hmr/ws are disabled; serve a
    // WebSocket-free shim with the exact 5 exports required by Vite CSS/module transforms.
    const viteClientShim = `
const sheetsMap = new Map();
const linkSheetsMap = new Map();
if (typeof document !== 'undefined') {
  document.querySelectorAll('style[data-vite-dev-id]').forEach((el) => {
    sheetsMap.set(el.getAttribute('data-vite-dev-id'), el);
  });
  document.querySelectorAll('link[rel="stylesheet"][data-vite-dev-id]').forEach((el) => {
    linkSheetsMap.set(el.getAttribute('data-vite-dev-id'), el);
  });
}
let lastInsertedStyle;
export function updateStyle(id, content) {
  if (linkSheetsMap.has(id)) return;
  let style = sheetsMap.get(id);
  if (!style) {
    style = document.createElement('style');
    style.setAttribute('type', 'text/css');
    style.setAttribute('data-vite-dev-id', id);
    style.textContent = content;
    if (!lastInsertedStyle) {
      document.head.appendChild(style);
      setTimeout(() => { lastInsertedStyle = undefined; }, 0);
    } else {
      lastInsertedStyle.insertAdjacentElement('afterend', style);
    }
    lastInsertedStyle = style;
  } else if (style.textContent !== content) {
    style.textContent = content;
  }
  sheetsMap.set(id, style);
}
export function removeStyle(id) {
  if (linkSheetsMap.has(id)) {
    document.querySelectorAll('link[rel="stylesheet"][data-vite-dev-id="' + CSS.escape(id) + '"]').forEach((el) => el.remove());
    linkSheetsMap.delete(id);
  }
  const style = sheetsMap.get(id);
  if (style) {
    style.remove();
    sheetsMap.delete(id);
  }
}
export function createHotContext() {
  const noop = () => {};
  return {
    data: {},
    accept: noop,
    acceptExports: noop,
    dispose: noop,
    prune: noop,
    decline: noop,
    invalidate: noop,
    on: noop,
    off: noop,
    send: noop,
  };
}
export function injectQuery(url, queryToInject) {
  if (url[0] !== '.' && url[0] !== '/') return url;
  const pathname = url.replace(/[?#].*$/, '');
  const { search, hash } = new URL(url, 'http://vite.dev');
  return pathname + '?' + queryToInject + (search ? '&' + search.slice(1) : '') + (hash || '');
}
export class ErrorOverlay extends HTMLElement {}
`.trim();

    app.get('/@vite/client', (_req, res) => {
      res.setHeader('Content-Type', 'application/javascript; charset=utf-8');
      res.setHeader('Cache-Control', 'no-store');
      res.send(viteClientShim);
    });

    app.use(vite.middlewares);
  } else {
    const STATIC_EXT_RE =
      /\.(?:js|mjs|cjs|css|map|png|jpe?g|gif|webp|svg|ico|woff2?|ttf|eot|json|webmanifest|mp3|wav|ogg|mp4|pdf|txt|xml)$/i;

    app.use(
      express.static(distDir, {
        index: false,
        setHeaders(res, filePath) {
          const base = path.basename(filePath);
          if (
            base === 'index.html' ||
            base === 'sw.js' ||
            base === 'manifest.webmanifest' ||
            base.startsWith('workbox-')
          ) {
            res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
            res.setHeader('Pragma', 'no-cache');
            res.setHeader('Expires', '0');
          } else if (filePath.includes(`${path.sep}assets${path.sep}`)) {
            res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
          }
        },
      })
    );

    app.use((req, res, next) => {
      if (req.method !== 'GET' || req.path.startsWith('/api/')) {
        next();
        return;
      }
      // Never return index.html for missing JS/CSS/static assets (prevents MIME-type white screen)
      if (req.path.startsWith('/assets/') || STATIC_EXT_RE.test(req.path)) {
        res.status(404).type('text/plain').send('Asset not found');
        return;
      }
      const indexHtml = path.join(distDir, 'index.html');
      if (fs.existsSync(indexHtml)) {
        res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
        res.setHeader('Pragma', 'no-cache');
        res.setHeader('Expires', '0');
        res.sendFile(indexHtml);
      } else {
        res.status(404).send('Build not found');
      }
    });
  }

  const port = Number(process.env.PORT) || 3000;
  app.listen(port, '0.0.0.0', () => {
    console.log(`Server listening on http://localhost:${port}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});

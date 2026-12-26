import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import type { VoiceOption } from '../types/course';

export type SpeechEngine = 'edge' | 'gemini' | 'browser';

export type EdgeVoiceId =
  | 'es-AR-TomasNeural'
  | 'es-AR-ElenaNeural'
  | 'es-MX-JorgeNeural'
  | 'es-MX-DaliaNeural'
  | 'es-CO-GonzaloNeural'
  | 'es-CO-SalomeNeural';

export type GeminiVoiceId = 'Charon' | 'Kore' | 'Zephyr' | 'Fenrir' | 'Puck';

export interface EdgeVoicePreset {
  id: EdgeVoiceId;
  label: string;
  description: string;
}

export interface GeminiVoicePreset {
  id: GeminiVoiceId;
  label: string;
  description: string;
}

export const EDGE_LATIN_VOICES: EdgeVoicePreset[] = [
  {
    id: 'es-AR-TomasNeural',
    label: 'Tomás · Argentina',
    description: 'Voz masculina natural, cálida y pausada (ilimitada)',
  },
  {
    id: 'es-AR-ElenaNeural',
    label: 'Elena · Argentina',
    description: 'Voz femenina clara, serena y expresiva (ilimitada)',
  },
  {
    id: 'es-MX-JorgeNeural',
    label: 'Jorge · México',
    description: 'Voz masculina firme y didáctica (ilimitada)',
  },
  {
    id: 'es-MX-DaliaNeural',
    label: 'Dalia · México',
    description: 'Voz femenina cálida y amable (ilimitada)',
  },
  {
    id: 'es-CO-GonzaloNeural',
    label: 'Gonzalo · Colombia',
    description: 'Voz masculina pastoral y serena (ilimitada)',
  },
  {
    id: 'es-CO-SalomeNeural',
    label: 'Salomé · Colombia',
    description: 'Voz femenina dulce y nítida (ilimitada)',
  },
];

export const GEMINI_LATIN_VOICES: GeminiVoicePreset[] = [
  {
    id: 'Charon',
    label: 'Mateo · Pastoral',
    description: 'Voz masculina cálida y profunda (estudio)',
  },
  {
    id: 'Kore',
    label: 'Sofía · Cálida',
    description: 'Voz femenina clara y expresiva (estudio)',
  },
  {
    id: 'Zephyr',
    label: 'Elena · Serena',
    description: 'Voz femenina suave y reflexiva (estudio)',
  },
  {
    id: 'Fenrir',
    label: 'Gabriel · Didáctica',
    description: 'Voz masculina firme para enseñanza (estudio)',
  },
  {
    id: 'Puck',
    label: 'Lucas · Cercana',
    description: 'Voz masculina ágil y natural (estudio)',
  },
];

const STORAGE_ENGINE = 'capacitacion_speech_engine_v4';
const STORAGE_EDGE_VOICE = 'capacitacion_edge_voice_v1';
const STORAGE_GEMINI_VOICE = 'capacitacion_gemini_voice_v3';
const STORAGE_BROWSER_VOICE = 'capacitacion_speech_voice_name_v2';
const STORAGE_RATE = 'capacitacion_speech_rate_v2';

const DEFAULT_LATIN_STYLE =
  'Locutor profesional en español latinoamericano neutro (con cadencia cálida y natural de Hispanoamérica). Voz pausada, clara, reverente y expresiva para enseñanza bíblica y lectura ministerial.';

const SCRIPTURE_LATIN_STYLE =
  'Locutor profesional en español latinoamericano neutro. Lectura bíblica solemne, cálida, pausada y reverente, enfatizando con suavidad el mensaje espiritual del versículo.';

interface SpeechContextValue {
  isSupported: boolean;
  engine: SpeechEngine;
  setEngine: (engine: SpeechEngine) => void;
  edgeVoice: EdgeVoiceId;
  setEdgeVoice: (voice: EdgeVoiceId) => void;
  geminiVoice: GeminiVoiceId;
  setGeminiVoice: (voice: GeminiVoiceId) => void;
  isLoading: boolean;
  isPlaying: boolean;
  isPaused: boolean;
  currentId: string | null;
  progress: number;
  statusMessage: string | null;
  voices: VoiceOption[];
  selectedVoice: SpeechSynthesisVoice | null;
  setSelectedVoice: (voice: SpeechSynthesisVoice | null) => void;
  rate: number;
  setRate: (rate: number) => void;
  speak: (
    text: string,
    id: string,
    title?: string,
    mode?: 'default' | 'scripture'
  ) => void;
  speakAutoNatural: (
    text: string,
    id: string,
    title?: string,
    mode?: 'default' | 'scripture'
  ) => void;
  pause: () => void;
  resume: () => void;
  stop: () => void;
}

const SpeechContext = createContext<SpeechContextValue | undefined>(undefined);

const NUMBERED_BIBLE_BOOKS =
  'Samuel|Reyes|Cr[oó]nicas|Corintios|Tesalonicenses|Timoteo|Pedro|Juan';

function normalizeSpeechText(input: string): string {
  return (
    input
      .replace(/https?:\/\/\S+/g, '')
      // Approximate numbers like "~3 años"
      .replace(/~\s*(\d+)/g, 'aproximadamente $1')
      // Double numbered book ranges like "1–2 Timoteo" or "1-2 Reyes"
      .replace(
        new RegExp(`\\b1\\s*[–-]\\s*2\\s+(${NUMBERED_BIBLE_BOOKS})\\b`, 'gi'),
        'Primera y Segunda de $1'
      )
      // Single numbered books like "1 Juan", "2 Corintios", "3 Juan"
      .replace(
        new RegExp(`\\b1\\s+(${NUMBERED_BIBLE_BOOKS})\\b`, 'gi'),
        'Primera de $1'
      )
      .replace(
        new RegExp(`\\b2\\s+(${NUMBERED_BIBLE_BOOKS})\\b`, 'gi'),
        'Segunda de $1'
      )
      .replace(
        new RegExp(`\\b3\\s+(${NUMBERED_BIBLE_BOOKS})\\b`, 'gi'),
        'Tercera de $1'
      )
      // Biblical chapter:verse with range + extra verse, e.g. "12:8-10, 28"
      .replace(
        /\b(\d{1,3}):(\d{1,3})\s*[–-]\s*(\d{1,3})\s*,\s*(\d{1,3})\b/g,
        '$1, versículos $2 al $3 y $4'
      )
      // Biblical chapter:verse with comma-separated verses, e.g. "1:1, 14" or "24:27, 44"
      .replace(
        /\b(\d{1,3}):(\d{1,3})\s*,\s*(\d{1,3})\b/g,
        '$1, versículos $2 y $3'
      )
      // Biblical chapter:verse with range, e.g. "2:15-17" or "12:1–3"
      .replace(
        /\b(\d{1,3}):(\d{1,3})\s*[–-]\s*(\d{1,3})\b/g,
        '$1, versículos $2 al $3'
      )
      // Bare parenthetical single reference like "(1:1)"
      .replace(
        /\((\d{1,3}):(\d{1,3})\)/g,
        '(capítulo $1, versículo $2)'
      )
      // Standard chapter:verse, e.g. "Mateo 5:4" -> "Mateo 5, versículo 4"
      .replace(/\b(\d{1,3}):(\d{1,3})\b/g, '$1, versículo $2')
      // Abbreviations with verse ranges like "vv. 11-12"
      .replace(/\bvv\.\s*(\d+)\s*[–-]\s*(\d+)/gi, 'versículos $1 al $2')
      .replace(/\bvv\.\s*(\d+)/gi, 'versículos $1')
      .replace(/\bv\.\s*(\d+)/gi, 'versículo $1')
      .replace(/\bcap\.\s*(\d+)/gi, 'capítulo $1')
      // Numeric ranges with en-dash or hyphen like "Génesis 12–50" or "2000–1700"
      .replace(/\b(\d{1,4})\s*[–-]\s*(\d{1,4})\b/g, '$1 al $2')
      // Clean secondary abbreviations
      .replace(/\bej\.\s*/gi, 'por ejemplo, ')
      .replace(/\betc\./gi, 'etcétera.')
      .replace(/\bpág\.\s*/gi, 'página ')
      .replace(/\ba\.\s*C\./g, 'antes de Cristo')
      .replace(/\bd\.\s*C\./g, 'después de Cristo')
      .replace(/[*_~`#>[\]]/g, ' ')
      .replace(/[—–]/g, ', ')
      .replace(/;\s*/g, ', ')
      .replace(/\s+/g, ' ')
      .trim()
  );
}

function splitSpeechChunks(text: string, maxLen: number): string[] {
  const cleaned = text.replace(/\s+/g, ' ').trim();
  if (cleaned.length <= maxLen) return [cleaned];
  const sentences = cleaned.split(/(?<=[.!?…])\s+/);
  const chunks: string[] = [];
  let current = '';

  for (const s of sentences) {
    if (s.length > maxLen) {
      if (current) {
        chunks.push(current.trim());
        current = '';
      }
      const clauses = s.split(/(?<=,)\s+/);
      let part = '';
      for (const c of clauses) {
        if ((part + ' ' + c).trim().length > maxLen && part) {
          chunks.push(part.trim());
          part = c;
        } else {
          part = part ? `${part} ${c}` : c;
        }
      }
      if (part.trim()) chunks.push(part.trim());
      continue;
    }
    if ((current + ' ' + s).trim().length > maxLen && current) {
      chunks.push(current.trim());
      current = s;
    } else {
      current = current ? `${current} ${s}` : s;
    }
  }
  if (current.trim()) chunks.push(current.trim());
  return chunks;
}

const LATIN_NATURAL_NAMES = [
  'elena',
  'tomas',
  'tomás',
  'dalia',
  'jorge',
  'salome',
  'salomé',
  'gonzalo',
  'camila',
  'alex',
  'catalina',
  'lorenzo',
  'paloma',
  'alonso',
  'andrea',
  'luis',
  'valentina',
  'mateo',
  'paulina',
  'diego',
  'sabina',
  'sofia',
  'sofía',
  'sebastian',
  'sebastián',
  'raul',
  'raúl',
];

const LATIN_LOCALES = [
  'es-ar',
  'es-mx',
  'es-co',
  'es-419',
  'es-us',
  'es-cl',
  'es-pe',
  'es-uy',
  'es-ve',
  'es-ec',
  'es-cr',
  'es-bo',
  'es-py',
  'es-do',
  'es-gt',
  'es-hn',
  'es-ni',
  'es-pa',
  'es-pr',
  'es-sv',
];

export function SpeechProvider({ children }: { children: ReactNode }) {
  const [browserSupported, setBrowserSupported] = useState<boolean>(
    () => typeof window !== 'undefined' && 'speechSynthesis' in window
  );
  const [engine, setEngineState] = useState<SpeechEngine>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_ENGINE);
      if (saved === 'edge' || saved === 'gemini' || saved === 'browser') {
        return saved;
      }
    } catch {
      // ignore
    }
    // Default to Microsoft Edge Neural (free, unlimited, works on all browsers)
    return 'edge';
  });

  const [edgeVoice, setEdgeVoiceState] = useState<EdgeVoiceId>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_EDGE_VOICE) as EdgeVoiceId | null;
      if (saved && EDGE_LATIN_VOICES.some((v) => v.id === saved)) return saved;
    } catch {
      // ignore
    }
    return 'es-AR-TomasNeural';
  });

  const [geminiVoice, setGeminiVoiceState] = useState<GeminiVoiceId>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_GEMINI_VOICE) as GeminiVoiceId | null;
      if (saved && GEMINI_LATIN_VOICES.some((v) => v.id === saved)) return saved;
    } catch {
      // ignore
    }
    return 'Charon';
  });

  const [isLoading, setIsLoading] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [currentId, setCurrentId] = useState<string | null>(null);
  const [progress, setProgress] = useState(0);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const [voices, setVoices] = useState<VoiceOption[]>([]);
  const [selectedVoice, setSelectedVoiceState] = useState<SpeechSynthesisVoice | null>(
    null
  );
  const [rate, setRateState] = useState<number>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_RATE);
      if (saved) {
        const parsed = parseFloat(saved);
        if (!Number.isNaN(parsed) && parsed >= 0.7 && parsed <= 1.5) {
          return parsed;
        }
      }
    } catch {
      // ignore
    }
    return 0.96;
  });

  const rateRef = useRef(rate);
  rateRef.current = rate;

  const totalCharsRef = useRef(1);
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
  const audioElRef = useRef<HTMLAudioElement | null>(null);
  const activeModeRef = useRef<SpeechEngine | null>(null);
  const playbackTokenRef = useRef(0);
  const abortRef = useRef<AbortController | null>(null);
  const blobCacheRef = useRef<Map<string, string>>(new Map());
  const statusTimerRef = useRef<number | null>(null);

  const showTransientStatus = useCallback((msg: string) => {
    setStatusMessage(msg);
    if (statusTimerRef.current) window.clearTimeout(statusTimerRef.current);
    statusTimerRef.current = window.setTimeout(() => setStatusMessage(null), 5000);
  }, []);

  const setEngine = useCallback((next: SpeechEngine) => {
    setEngineState(next);
    try {
      localStorage.setItem(STORAGE_ENGINE, next);
    } catch {
      // ignore
    }
  }, []);

  const setEdgeVoice = useCallback((next: EdgeVoiceId) => {
    setEdgeVoiceState(next);
    try {
      localStorage.setItem(STORAGE_EDGE_VOICE, next);
    } catch {
      // ignore
    }
  }, []);

  const setGeminiVoice = useCallback((next: GeminiVoiceId) => {
    setGeminiVoiceState(next);
    try {
      localStorage.setItem(STORAGE_GEMINI_VOICE, next);
    } catch {
      // ignore
    }
  }, []);

  const setRate = useCallback((nextRate: number) => {
    setRateState(nextRate);
    rateRef.current = nextRate;
    if (audioElRef.current) {
      audioElRef.current.playbackRate = nextRate;
    }
    try {
      localStorage.setItem(STORAGE_RATE, String(nextRate));
    } catch {
      // ignore
    }
  }, []);

  const setSelectedVoice = useCallback((voice: SpeechSynthesisVoice | null) => {
    setSelectedVoiceState(voice);
    if (voice?.name) {
      try {
        localStorage.setItem(STORAGE_BROWSER_VOICE, voice.name);
      } catch {
        // ignore
      }
    }
  }, []);

  const loadVoices = useCallback(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      setBrowserSupported(false);
      return;
    }
    setBrowserSupported(true);
    const available = window.speechSynthesis.getVoices();
    if (!available || available.length === 0) return;

    const spanishVoices = available.filter((v) => {
      const lang = v.lang.toLowerCase();
      return lang.startsWith('es') || lang.includes('es-') || lang.includes('spa');
    });

    const ranked: VoiceOption[] = (
      spanishVoices.length > 0 ? spanishVoices : available
    ).map((voice) => {
      const name = voice.name.toLowerCase();
      const lang = voice.lang.toLowerCase().replace('_', '-');

      const isRobotic =
        name.includes('espeak') ||
        name.includes('klatt') ||
        name.includes('mbrola') ||
        name.includes('pico') ||
        name.includes('synthesizer') ||
        name.includes('compact') ||
        name.includes('sampler');

      const isLatinLocale = LATIN_LOCALES.some((loc) => lang.startsWith(loc));
      const isLatinName = LATIN_NATURAL_NAMES.some((n) => name.includes(n));
      const isEdgeOnlineNatural =
        name.includes('online (natural)') ||
        (name.includes('microsoft') && name.includes('natural'));

      const isNatural =
        !isRobotic &&
        (isEdgeOnlineNatural ||
          name.includes('natural') ||
          name.includes('neural') ||
          name.includes('online') ||
          name.includes('google') ||
          name.includes('enhanced') ||
          name.includes('premium') ||
          name.includes('siri') ||
          isLatinName);

      let priority = 0;
      if (isRobotic) {
        priority = -1000;
      } else {
        if (isEdgeOnlineNatural) priority += 700;
        else if (name.includes('natural') || name.includes('neural')) priority += 520;
        else if (name.includes('enhanced') || name.includes('premium')) priority += 420;
        else if (name.includes('google')) priority += 380;

        if (
          lang === 'es-ar' ||
          name.includes('argentina') ||
          name.includes('elena') ||
          name.includes('tomas')
        ) {
          priority += 320;
        } else if (
          lang === 'es-mx' ||
          lang === 'es-419' ||
          lang === 'es-co' ||
          name.includes('latino')
        ) {
          priority += 290;
        } else if (isLatinLocale) {
          priority += 250;
        } else if (lang === 'es-es') {
          priority += 60;
        } else if (lang.startsWith('es')) {
          priority += 140;
        }

        if (isLatinName) priority += 120;
      }

      const cleanLabel = voice.name
        .replace(/^Microsoft\s+/i, 'Edge ')
        .replace(/^Google\s+/i, 'Google ')
        .replace(/\s*Online\s*\(Natural\)/i, ' · Natural')
        .replace(/\s*\(Natural\)/i, ' · Natural')
        .replace(/\s*-\s*Spanish.*$/i, '')
        .trim();

      return {
        voice,
        label: cleanLabel,
        isNatural,
        lang: voice.lang,
        priority,
      };
    });

    ranked.sort((a, b) => b.priority - a.priority);
    setVoices(ranked);

    try {
      const savedName = localStorage.getItem(STORAGE_BROWSER_VOICE);
      if (savedName) {
        const match = ranked.find((item) => item.voice.name === savedName);
        if (match) {
          setSelectedVoiceState(match.voice);
          return;
        }
      }
    } catch {
      // ignore
    }

    if (ranked.length > 0) {
      const best = ranked.find((item) => item.priority > 0) || ranked[0];
      setSelectedVoiceState(best.voice);
    }
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if ('speechSynthesis' in window) {
      setBrowserSupported(true);
      loadVoices();
      window.speechSynthesis.onvoiceschanged = loadVoices;
    }
    return () => {
      playbackTokenRef.current += 1;
      if ('speechSynthesis' in window) {
        window.speechSynthesis.onvoiceschanged = null;
        window.speechSynthesis.cancel();
      }
      if (abortRef.current) abortRef.current.abort();
      if (audioElRef.current) {
        audioElRef.current.pause();
        audioElRef.current.src = '';
      }
      for (const url of blobCacheRef.current.values()) {
        URL.revokeObjectURL(url);
      }
      blobCacheRef.current.clear();
      if (statusTimerRef.current) window.clearTimeout(statusTimerRef.current);
    };
  }, [loadVoices]);

  const stop = useCallback(() => {
    playbackTokenRef.current += 1;
    if (abortRef.current) {
      abortRef.current.abort();
      abortRef.current = null;
    }
    if (audioElRef.current) {
      audioElRef.current.pause();
      audioElRef.current.currentTime = 0;
      audioElRef.current = null;
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    activeModeRef.current = null;
    setIsLoading(false);
    setIsPlaying(false);
    setIsPaused(false);
    setCurrentId(null);
    setProgress(0);
  }, []);

  const pause = useCallback(() => {
    if (
      (activeModeRef.current === 'edge' || activeModeRef.current === 'gemini') &&
      audioElRef.current
    ) {
      audioElRef.current.pause();
      setIsPaused(true);
      setIsPlaying(false);
      return;
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.pause();
      setIsPaused(true);
      setIsPlaying(false);
    }
  }, []);

  const resume = useCallback(() => {
    if (
      (activeModeRef.current === 'edge' || activeModeRef.current === 'gemini') &&
      audioElRef.current
    ) {
      void audioElRef.current.play();
      setIsPaused(false);
      setIsPlaying(true);
      return;
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.resume();
      setIsPaused(false);
      setIsPlaying(true);
    }
  }, []);

  const speakWithBrowser = useCallback(
    (fullText: string, id: string) => {
      if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
        showTransientStatus(
          'Tu navegador no admite lectura en voz alta local. Prueba con Edge o Chrome.'
        );
        return;
      }
      window.speechSynthesis.cancel();
      const myToken = playbackTokenRef.current;
      activeModeRef.current = 'browser';

      const chunks = splitSpeechChunks(fullText, 280);
      totalCharsRef.current = Math.max(fullText.length, 1);
      let spokenCharsBeforeChunk = 0;

      const speakChunkAt = (chunkIdx: number) => {
        if (playbackTokenRef.current !== myToken || activeModeRef.current !== 'browser') {
          return;
        }
        if (chunkIdx >= chunks.length) {
          activeModeRef.current = null;
          setIsPlaying(false);
          setIsPaused(false);
          setCurrentId(null);
          setProgress(100);
          return;
        }

        const chunk = chunks[chunkIdx];
        const utterance = new SpeechSynthesisUtterance(chunk);
        utteranceRef.current = utterance;

        if (selectedVoice) {
          utterance.voice = selectedVoice;
          utterance.lang = selectedVoice.lang;
        } else {
          utterance.lang = 'es-419';
        }

        utterance.rate = rateRef.current;
        utterance.pitch = 0.98;

        utterance.onstart = () => {
          if (chunkIdx === 0 && playbackTokenRef.current === myToken) {
            setIsLoading(false);
            setIsPlaying(true);
            setIsPaused(false);
            setCurrentId(id);
            setProgress(0);
          }
        };

        utterance.onboundary = (event) => {
          if (
            playbackTokenRef.current === myToken &&
            event.charIndex !== undefined &&
            totalCharsRef.current > 0
          ) {
            const pct = Math.min(
              99,
              Math.round(
                ((spokenCharsBeforeChunk + event.charIndex) /
                  totalCharsRef.current) *
                  100
              )
            );
            setProgress(pct);
          }
        };

        utterance.onend = () => {
          if (playbackTokenRef.current !== myToken || activeModeRef.current !== 'browser') {
            return;
          }
          spokenCharsBeforeChunk += chunk.length + 1;
          setProgress(
            Math.min(
              100,
              Math.round((spokenCharsBeforeChunk / totalCharsRef.current) * 100)
            )
          );
          speakChunkAt(chunkIdx + 1);
        };

        utterance.onerror = (evt) => {
          if (evt.error === 'canceled' || evt.error === 'interrupted') return;
          if (playbackTokenRef.current !== myToken) return;
          activeModeRef.current = null;
          setIsLoading(false);
          setIsPlaying(false);
          setIsPaused(false);
          setCurrentId(null);
        };

        window.speechSynthesis.speak(utterance);
      };

      setIsLoading(false);
      setIsPlaying(true);
      setIsPaused(false);
      setCurrentId(id);
      setProgress(0);
      speakChunkAt(0);
    },
    [selectedVoice, showTransientStatus]
  );

  const speak = useCallback(
    (
      text: string,
      id: string,
      title?: string,
      mode: 'default' | 'scripture' = 'default'
    ) => {
      if (currentId === id) {
        if (isLoading) {
          // Do not cancel playback on impatient second tap; let first fetch finish
          return;
        }
        if (isPlaying) {
          pause();
          return;
        }
        if (isPaused) {
          resume();
          return;
        }
      }

      stop();
      const myToken = playbackTokenRef.current;
      const cleaned = normalizeSpeechText(text);
      const cleanedTitle = title ? normalizeSpeechText(title) : '';
      const fullText = cleanedTitle ? `${cleanedTitle}. ... ${cleaned}` : cleaned;

      const isOffline = typeof navigator !== 'undefined' && !navigator.onLine;
      if (engine === 'browser' || isOffline) {
        if (isOffline && engine !== 'browser') {
          showTransientStatus('Sin conexión · Usando voz latina local.');
        }
        speakWithBrowser(fullText, id);
        return;
      }

      // Synchronously unlock a reusable HTMLAudioElement inside the user tap gesture
      // so mobile Chrome/Safari allows audio.play() after the async fetch resolves.
      const unlockedAudio = new Audio();
      unlockedAudio.preload = 'auto';
      unlockedAudio.src =
        'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA';
      unlockedAudio.volume = 0;
      void unlockedAudio
        .play()
        .then(() => {
          unlockedAudio.pause();
          unlockedAudio.volume = 1;
        })
        .catch(() => {
          unlockedAudio.volume = 1;
        });
      audioElRef.current = unlockedAudio;

      const controller = new AbortController();
      abortRef.current = controller;
      activeModeRef.current = engine;
      setCurrentId(id);
      setIsLoading(true);
      setIsPlaying(false);
      setIsPaused(false);
      setProgress(0);

      const style =
        mode === 'scripture' ? SCRIPTURE_LATIN_STYLE : DEFAULT_LATIN_STYLE;

      // Stream-like chunked playback for long full lessons so audio starts in ~1-2 seconds
      const chunkSize = engine === 'edge' ? 1800 : 3800;
      const chunks = splitSpeechChunks(fullText, chunkSize);
      const totalChars = Math.max(
        chunks.reduce((acc, c) => acc + c.length, 0),
        1
      );
      const prefetched = new Map<number, Promise<string | null>>();
      let notifiedFallbackProvider = false;

      const fetchChunkUrl = (chunkIdx: number): Promise<string | null> => {
        if (chunkIdx >= chunks.length) return Promise.resolve(null);
        const existing = prefetched.get(chunkIdx);
        if (existing) return existing;

        const chunkText = chunks[chunkIdx];
        const voiceKey = engine === 'edge' ? edgeVoice : geminiVoice;
        const cacheKey = `${engine}::${voiceKey}::${mode}::${id}::${chunkIdx}::${chunkText.length}`;
        const cachedUrl = blobCacheRef.current.get(cacheKey);
        if (cachedUrl) {
          const p = Promise.resolve(cachedUrl);
          prefetched.set(chunkIdx, p);
          return p;
        }

        const promise = fetch('/api/tts', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            provider: engine,
            text: chunkText,
            edgeVoice,
            voiceName: geminiVoice,
            style,
          }),
          signal: controller.signal,
        })
          .then(async (res) => {
            const contentType = res.headers.get('content-type') || '';
            const usedProvider = res.headers.get('x-tts-provider') || engine;
            if (!res.ok || contentType.includes('application/json')) {
              return null;
            }
            if (
              !notifiedFallbackProvider &&
              usedProvider === 'edge-fallback' &&
              engine === 'gemini'
            ) {
              notifiedFallbackProvider = true;
              showTransientStatus(
                'Cuota diaria de Gemini completa · Continuando con voz neural gratuita de Microsoft Edge.'
              );
            }
            const blob = await res.blob();
            if (controller.signal.aborted || playbackTokenRef.current !== myToken) {
              return null;
            }
            const url = URL.createObjectURL(blob);
            blobCacheRef.current.set(cacheKey, url);
            return url;
          })
          .catch(() => null);

        prefetched.set(chunkIdx, promise);
        return promise;
      };

      const playChunkAt = async (chunkIdx: number, charsBefore: number) => {
        if (playbackTokenRef.current !== myToken || controller.signal.aborted) {
          return;
        }
        if (chunkIdx >= chunks.length) {
          activeModeRef.current = null;
          audioElRef.current = null;
          setIsLoading(false);
          setIsPlaying(false);
          setIsPaused(false);
          setCurrentId(null);
          setProgress(100);
          return;
        }

        if (chunkIdx === 0) setIsLoading(true);
        const url = await fetchChunkUrl(chunkIdx);

        if (playbackTokenRef.current !== myToken || controller.signal.aborted) {
          return;
        }

        if (!url) {
          // Graceful fallback to local browser voice for remaining text
          const remainingText = chunks.slice(chunkIdx).join(' ');
          showTransientStatus(
            'Voz en línea no disponible · Continuando con la voz latina del navegador.'
          );
          speakWithBrowser(remainingText, id);
          return;
        }

        // Prefetch next chunk in the background while current chunk plays
        if (chunkIdx + 1 < chunks.length) {
          void fetchChunkUrl(chunkIdx + 1);
        }

        const chunkLen = chunks[chunkIdx].length;
        const audio = unlockedAudio;
        audio.pause();
        audio.onplay = null;
        audio.ontimeupdate = null;
        audio.onended = null;
        audio.onerror = null;
        audio.src = url;
        audio.volume = 1;
        audio.playbackRate = rateRef.current;
        audioElRef.current = audio;

        audio.onplay = () => {
          if (playbackTokenRef.current !== myToken) return;
          setIsLoading(false);
          setIsPlaying(true);
          setIsPaused(false);
          setCurrentId(id);
        };

        audio.ontimeupdate = () => {
          if (
            playbackTokenRef.current === myToken &&
            audio.duration &&
            Number.isFinite(audio.duration) &&
            audio.duration > 0
          ) {
            const frac = audio.currentTime / audio.duration;
            const overall = Math.min(
              99,
              Math.round(((charsBefore + chunkLen * frac) / totalChars) * 100)
            );
            setProgress(overall);
          }
        };

        audio.onended = () => {
          if (playbackTokenRef.current !== myToken) return;
          void playChunkAt(chunkIdx + 1, charsBefore + chunkLen);
        };

        audio.onerror = () => {
          if (playbackTokenRef.current !== myToken) return;
          const remainingText = chunks.slice(chunkIdx).join(' ');
          speakWithBrowser(remainingText, id);
        };

        void audio.play().catch(() => {
          if (playbackTokenRef.current !== myToken) return;
          // If browser blocks async audio.play(), immediately fall back to local natural voice
          const remainingText = chunks.slice(chunkIdx).join(' ');
          showTransientStatus(
            'Audio en línea bloqueado por el navegador · Reproduciendo con voz natural local.'
          );
          speakWithBrowser(remainingText, id);
        });
      };

      void playChunkAt(0, 0);
    },
    [
      currentId,
      isLoading,
      isPlaying,
      isPaused,
      engine,
      edgeVoice,
      geminiVoice,
      stop,
      pause,
      resume,
      speakWithBrowser,
      showTransientStatus,
    ]
  );

  const speakAutoNatural = useCallback(
    (
      text: string,
      id: string,
      title?: string,
      _mode: 'default' | 'scripture' = 'default'
    ) => {
      stop();
      const cleaned = normalizeSpeechText(text);
      const cleanedTitle = title ? normalizeSpeechText(title) : '';
      const fullText = cleanedTitle ? `${cleanedTitle}. ... ${cleaned}` : cleaned;

      // Always pick the highest-priority natural local voice right inside the tap gesture
      // if already struggling with online audio or offline; otherwise use instant Edge Neural.
      const isOffline = typeof navigator !== 'undefined' && !navigator.onLine;
      if (isOffline || engine === 'edge') {
        const bestLocal =
          voices.find((v) => v.isNatural && v.priority > 0) ||
          voices.find((v) => v.priority > 0) ||
          voices[0];
        if (bestLocal) {
          setSelectedVoice(bestLocal.voice);
        }
        setEngine('browser');
        showTransientStatus(
          bestLocal
            ? `Voz natural activada automáticamente (${bestLocal.label}).`
            : 'Voz natural local activada automáticamente.'
        );
        speakWithBrowser(fullText, id);
        return;
      }

      setEngine('edge');
      setEdgeVoice('es-AR-TomasNeural');
      showTransientStatus(
        'Voz natural Microsoft Edge (Tomás · Argentina) activada automáticamente.'
      );
      // Speak immediately with local natural voice if offline, or kick off unlocked Edge audio
      const myToken = playbackTokenRef.current;
      const unlockedAudio = new Audio();
      unlockedAudio.src =
        'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA';
      unlockedAudio.volume = 0;
      void unlockedAudio
        .play()
        .then(() => {
          unlockedAudio.pause();
          unlockedAudio.volume = 1;
        })
        .catch(() => {
          unlockedAudio.volume = 1;
        });
      audioElRef.current = unlockedAudio;
      activeModeRef.current = 'edge';
      setCurrentId(id);
      setIsLoading(true);

      const controller = new AbortController();
      abortRef.current = controller;
      const chunks = splitSpeechChunks(fullText, 1800);
      const totalChars = Math.max(
        chunks.reduce((acc, c) => acc + c.length, 0),
        1
      );

      const playAutoChunk = async (idx: number, charsBefore: number) => {
        if (playbackTokenRef.current !== myToken || controller.signal.aborted) return;
        if (idx >= chunks.length) {
          activeModeRef.current = null;
          setIsLoading(false);
          setIsPlaying(false);
          setIsPaused(false);
          setCurrentId(null);
          setProgress(100);
          return;
        }
        try {
          const res = await fetch('/api/tts', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              provider: 'edge',
              edgeVoice: 'es-AR-TomasNeural',
              text: chunks[idx],
            }),
            signal: controller.signal,
          });
          const ct = res.headers.get('content-type') || '';
          if (!res.ok || ct.includes('application/json')) throw new Error('fallback');
          const blob = await res.blob();
          if (playbackTokenRef.current !== myToken || controller.signal.aborted) return;
          const url = URL.createObjectURL(blob);
          unlockedAudio.src = url;
          unlockedAudio.volume = 1;
          unlockedAudio.playbackRate = rateRef.current;
          unlockedAudio.onplay = () => {
            if (playbackTokenRef.current !== myToken) return;
            setIsLoading(false);
            setIsPlaying(true);
            setIsPaused(false);
            setCurrentId(id);
          };
          unlockedAudio.ontimeupdate = () => {
            if (
              playbackTokenRef.current === myToken &&
              unlockedAudio.duration > 0 &&
              Number.isFinite(unlockedAudio.duration)
            ) {
              const frac = unlockedAudio.currentTime / unlockedAudio.duration;
              setProgress(
                Math.min(
                  99,
                  Math.round(
                    ((charsBefore + chunks[idx].length * frac) / totalChars) * 100
                  )
                )
              );
            }
          };
          unlockedAudio.onended = () => {
            URL.revokeObjectURL(url);
            if (playbackTokenRef.current !== myToken) return;
            void playAutoChunk(idx + 1, charsBefore + chunks[idx].length);
          };
          await unlockedAudio.play();
        } catch {
          if (playbackTokenRef.current !== myToken || controller.signal.aborted) return;
          speakWithBrowser(chunks.slice(idx).join(' '), id);
        }
      };

      void playAutoChunk(0, 0);
    },
    [
      stop,
      engine,
      voices,
      setEngine,
      setEdgeVoice,
      setSelectedVoice,
      showTransientStatus,
      speakWithBrowser,
    ]
  );

  return (
    <SpeechContext.Provider
      value={{
        isSupported: true,
        engine,
        setEngine,
        edgeVoice,
        setEdgeVoice,
        geminiVoice,
        setGeminiVoice,
        isLoading,
        isPlaying,
        isPaused,
        currentId,
        progress,
        statusMessage,
        voices: browserSupported ? voices : [],
        selectedVoice,
        setSelectedVoice,
        rate,
        setRate,
        speak,
        speakAutoNatural,
        pause,
        resume,
        stop,
      }}
    >
      {children}
    </SpeechContext.Provider>
  );
}

export function useSpeech(): SpeechContextValue {
  const ctx = useContext(SpeechContext);
  if (!ctx) {
    throw new Error('useSpeech must be used within a SpeechProvider');
  }
  return ctx;
}

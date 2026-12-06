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

export type SpeechEngine = 'gemini' | 'browser';
export type GeminiVoiceId = 'Charon' | 'Kore' | 'Zephyr' | 'Fenrir' | 'Puck';

export interface GeminiVoicePreset {
  id: GeminiVoiceId;
  label: string;
  description: string;
}

export const GEMINI_LATIN_VOICES: GeminiVoicePreset[] = [
  {
    id: 'Charon',
    label: 'Mateo · Pastoral',
    description: 'Voz masculina cálida, profunda y serena (latina)',
  },
  {
    id: 'Kore',
    label: 'Sofía · Cálida',
    description: 'Voz femenina clara, amable y expresiva (latina)',
  },
  {
    id: 'Zephyr',
    label: 'Elena · Serena',
    description: 'Voz femenina suave y reflexiva (latina)',
  },
  {
    id: 'Fenrir',
    label: 'Gabriel · Didáctica',
    description: 'Voz masculina firme y clara para enseñanza (latina)',
  },
  {
    id: 'Puck',
    label: 'Lucas · Cercana',
    description: 'Voz masculina ágil y natural (latina)',
  },
];

const STORAGE_ENGINE = 'capacitacion_speech_engine_v3';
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
  pause: () => void;
  resume: () => void;
  stop: () => void;
}

const SpeechContext = createContext<SpeechContextValue | undefined>(undefined);

function normalizeSpeechText(input: string): string {
  return input
    .replace(/https?:\/\/\S+/g, '')
    .replace(/\bCap\.\s*(\d+)/gi, 'Capítulo $1')
    .replace(/\bv\.\s*(\d+)/gi, 'versículo $1')
    .replace(/\bvv\.\s*(\d+)/gi, 'versículos $1')
    .replace(/\bej\.\s*/gi, 'por ejemplo, ')
    .replace(/\betc\./gi, 'etcétera.')
    .replace(/\bpág\.\s*/gi, 'página ')
    .replace(/[*_~`#>[\]]/g, ' ')
    .replace(/[—–]/g, ', ')
    .replace(/;\s*/g, ', ')
    .replace(/\s+/g, ' ')
    .trim();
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
      if (saved === 'gemini' || saved === 'browser') return saved;
    } catch {
      // ignore
    }
    return 'gemini';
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

  const totalCharsRef = useRef(1);
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
  const audioElRef = useRef<HTMLAudioElement | null>(null);
  const activeModeRef = useRef<SpeechEngine | null>(null);
  const abortRef = useRef<AbortController | null>(null);
  const blobCacheRef = useRef<Map<string, string>>(new Map());
  const statusTimerRef = useRef<number | null>(null);

  const showTransientStatus = useCallback((msg: string) => {
    setStatusMessage(msg);
    if (statusTimerRef.current) window.clearTimeout(statusTimerRef.current);
    statusTimerRef.current = window.setTimeout(() => setStatusMessage(null), 4500);
  }, []);

  const setEngine = useCallback((next: SpeechEngine) => {
    setEngineState(next);
    try {
      localStorage.setItem(STORAGE_ENGINE, next);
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

        // Strongly prioritize Latin American Spanish over Peninsular Spanish
        if (lang === 'es-ar' || name.includes('argentina') || name.includes('elena') || name.includes('tomas')) {
          priority += 320;
        } else if (lang === 'es-mx' || lang === 'es-419' || lang === 'es-co' || name.includes('latino')) {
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
    if (activeModeRef.current === 'gemini' && audioElRef.current) {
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
    if (activeModeRef.current === 'gemini' && audioElRef.current) {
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
      activeModeRef.current = 'browser';
      totalCharsRef.current = Math.max(fullText.length, 1);

      const utterance = new SpeechSynthesisUtterance(fullText);
      utteranceRef.current = utterance;

      if (selectedVoice) {
        utterance.voice = selectedVoice;
        utterance.lang = selectedVoice.lang;
      } else {
        utterance.lang = 'es-419';
      }

      utterance.rate = rate;
      utterance.pitch = 0.98;

      utterance.onstart = () => {
        setIsLoading(false);
        setIsPlaying(true);
        setIsPaused(false);
        setCurrentId(id);
        setProgress(0);
      };

      utterance.onboundary = (event) => {
        if (event.charIndex !== undefined && totalCharsRef.current > 0) {
          const pct = Math.min(
            100,
            Math.round((event.charIndex / totalCharsRef.current) * 100)
          );
          setProgress(pct);
        }
      };

      utterance.onend = () => {
        activeModeRef.current = null;
        setIsPlaying(false);
        setIsPaused(false);
        setCurrentId(null);
        setProgress(100);
      };

      utterance.onerror = () => {
        activeModeRef.current = null;
        setIsLoading(false);
        setIsPlaying(false);
        setIsPaused(false);
        setCurrentId(null);
      };

      window.speechSynthesis.speak(utterance);
    },
    [selectedVoice, rate, showTransientStatus]
  );

  const playBlobUrl = useCallback(
    (blobUrl: string, id: string) => {
      const audio = new Audio(blobUrl);
      audio.playbackRate = rate;
      audioElRef.current = audio;
      activeModeRef.current = 'gemini';

      audio.onplay = () => {
        setIsLoading(false);
        setIsPlaying(true);
        setIsPaused(false);
        setCurrentId(id);
      };

      audio.ontimeupdate = () => {
        if (audio.duration && Number.isFinite(audio.duration) && audio.duration > 0) {
          setProgress(
            Math.min(100, Math.round((audio.currentTime / audio.duration) * 100))
          );
        }
      };

      audio.onended = () => {
        activeModeRef.current = null;
        audioElRef.current = null;
        setIsPlaying(false);
        setIsPaused(false);
        setCurrentId(null);
        setProgress(100);
      };

      audio.onerror = () => {
        activeModeRef.current = null;
        audioElRef.current = null;
        setIsLoading(false);
        setIsPlaying(false);
        setIsPaused(false);
        setCurrentId(null);
      };

      void audio.play().catch(() => {
        setIsLoading(false);
        setIsPlaying(false);
        setCurrentId(null);
      });
    },
    [rate]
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
          stop();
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
      const cleaned = normalizeSpeechText(text);
      const fullText = title ? `${title}. ... ${cleaned}` : cleaned;

      const isOffline = typeof navigator !== 'undefined' && !navigator.onLine;
      if (engine === 'browser' || isOffline) {
        if (isOffline && engine === 'gemini') {
          showTransientStatus('Sin conexión · Usando voz latina local.');
        }
        speakWithBrowser(fullText, id);
        return;
      }

      const cacheKey = `${geminiVoice}::${mode}::${id}::${fullText.length}`;
      const cachedUrl = blobCacheRef.current.get(cacheKey);
      if (cachedUrl) {
        setCurrentId(id);
        setProgress(0);
        playBlobUrl(cachedUrl, id);
        return;
      }

      const controller = new AbortController();
      abortRef.current = controller;
      setCurrentId(id);
      setIsLoading(true);
      setIsPlaying(false);
      setIsPaused(false);
      setProgress(0);

      const style =
        mode === 'scripture' ? SCRIPTURE_LATIN_STYLE : DEFAULT_LATIN_STYLE;

      void fetch('/api/tts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text: fullText,
          voiceName: geminiVoice,
          style,
        }),
        signal: controller.signal,
      })
        .then(async (res) => {
          if (!res.ok) {
            let errMsg = 'Voz HD no disponible, usando voz latina local.';
            try {
              const data = (await res.json()) as { error?: string };
              if (data?.error) errMsg = data.error;
            } catch {
              // ignore non-json error
            }
            throw new Error(errMsg);
          }
          const blob = await res.blob();
          if (controller.signal.aborted) return;
          const url = URL.createObjectURL(blob);
          blobCacheRef.current.set(cacheKey, url);
          playBlobUrl(url, id);
        })
        .catch((err: unknown) => {
          if (controller.signal.aborted) return;
          setIsLoading(false);
          const msg =
            err instanceof Error
              ? err.message
              : 'Usando voz latina local del navegador.';
          showTransientStatus(msg);
          speakWithBrowser(fullText, id);
        });
    },
    [
      currentId,
      isLoading,
      isPlaying,
      isPaused,
      engine,
      geminiVoice,
      stop,
      pause,
      resume,
      playBlobUrl,
      speakWithBrowser,
      showTransientStatus,
    ]
  );

  return (
    <SpeechContext.Provider
      value={{
        isSupported: true,
        engine,
        setEngine,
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

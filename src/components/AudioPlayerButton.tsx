import {
  Loader2,
  Pause,
  Play,
  SlidersHorizontal,
  Square,
  Volume2,
  X,
} from 'lucide-react';
import { useRef, useState } from 'react';
import {
  EDGE_LATIN_VOICES,
  GEMINI_LATIN_VOICES,
  useSpeech,
  type EdgeVoiceId,
  type GeminiVoiceId,
} from '../context/SpeechContext';

interface AudioPlayerButtonProps {
  id: string;
  title?: string;
  text: string;
  label?: string;
  compact?: boolean;
  variant?: 'light' | 'dark';
  mode?: 'default' | 'scripture';
  align?: 'left' | 'right';
}

const SPEED_OPTIONS = [0.8, 0.92, 1.0, 1.15, 1.3];

export function AudioPlayerButton({
  id,
  title,
  text,
  label = 'Escuchar',
  compact = false,
  variant = 'light',
  mode = 'default',
  align = 'right',
}: AudioPlayerButtonProps) {
  const {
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
    voices,
    selectedVoice,
    setSelectedVoice,
    rate,
    setRate,
    speak,
    speakAutoNatural,
    stop,
  } = useSpeech();

  const [showSettings, setShowSettings] = useState(false);
  const tapCountRef = useRef(0);
  const tapTimerRef = useRef<number | null>(null);

  const handlePrimaryTap = () => {
    tapCountRef.current += 1;
    if (tapTimerRef.current) window.clearTimeout(tapTimerRef.current);
    tapTimerRef.current = window.setTimeout(() => {
      tapCountRef.current = 0;
    }, 1400);

    // 3 rapid taps: automatically adopt the best natural voice and read immediately
    if (tapCountRef.current >= 3) {
      tapCountRef.current = 0;
      setShowSettings(false);
      speakAutoNatural(text, id, title, mode);
      return;
    }

    // 2nd rapid tap while still preparing audio: let user see available voices easily
    if (tapCountRef.current === 2 && isActive && isLoading) {
      setShowSettings(true);
      return;
    }

    // 1st tap: start/pause/resume immediately without waiting
    speak(text, id, title, mode);
  };

  const isActive = currentId === id;
  const isCurrentlyLoading = isActive && isLoading;
  const isCurrentlyPlaying = isActive && isPlaying;
  const isCurrentlyPaused = isActive && isPaused;

  const baseSurface = isActive
    ? 'audio-btn-3d-active'
    : variant === 'dark'
      ? 'audio-btn-3d-dark'
      : 'audio-btn-3d-light';

  const popoverAlignClass =
    align === 'left' ? 'left-0 right-auto' : 'right-0 left-auto';

  return (
    <div className="relative inline-flex items-center">
      <div
        className={`inline-flex items-center gap-1.5 rounded-xl select-none ${baseSurface} ${
          compact ? 'px-2.5 py-1.5 text-xs' : 'px-4 py-2.5 text-xs sm:text-sm'
        }`}
      >
        <button
          type="button"
          onClick={handlePrimaryTap}
          className="inline-flex items-center gap-2 font-bold whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500"
          title={
            isCurrentlyLoading
              ? 'Preparando audio (2 toques: elegir voz · 3 toques: voz natural automática)'
              : isCurrentlyPlaying
                ? 'Pausar lectura en voz alta'
                : isCurrentlyPaused
                  ? 'Reanudar lectura en voz alta'
                  : '1 toque: escuchar · 3 toques rápidos: voz natural automática'
          }
        >
          {isCurrentlyLoading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin text-amber-400" />
              <span>Preparando audio...</span>
            </>
          ) : isCurrentlyPlaying ? (
            <>
              <Pause className="h-4 w-4 fill-current text-amber-400" />
              <span>Pausar</span>
            </>
          ) : isCurrentlyPaused ? (
            <>
              <Play className="h-4 w-4 fill-current text-amber-400" />
              <span>Reanudar</span>
            </>
          ) : (
            <>
              <Volume2
                className={`h-4 w-4 ${
                  variant === 'dark' ? 'text-amber-400' : 'text-amber-600'
                }`}
              />
              <span>{label}</span>
            </>
          )}
        </button>

        {isActive && !isCurrentlyLoading && progress > 0 && (
          <span className="font-mono tabular-nums text-[11px] opacity-90 pl-1">
            {progress}%
          </span>
        )}

        {isActive && !isCurrentlyLoading && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              stop();
            }}
            className="ml-0.5 rounded p-0.5 opacity-80 hover:opacity-100 transition-opacity cursor-pointer focus-visible:outline-2 focus-visible:outline-amber-500"
            aria-label="Detener lectura"
            title="Detener"
          >
            <Square className="h-3.5 w-3.5 fill-current" />
          </button>
        )}

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setShowSettings((prev) => !prev);
          }}
          className="ml-1 rounded p-0.5 opacity-75 hover:opacity-100 transition-opacity cursor-pointer focus-visible:outline-2 focus-visible:outline-amber-500"
          aria-label="Elegir voz latina y velocidad"
          title="Elegir voz latina y velocidad"
        >
          <SlidersHorizontal className="h-3.5 w-3.5" />
        </button>
      </div>

      {isActive && statusMessage && (
        <div
          role="status"
          className={`absolute ${popoverAlignClass} top-full mt-2 z-50 w-72 max-w-[85vw] rounded-xl border border-amber-200 bg-amber-50 px-3 py-2 text-[11px] leading-snug text-amber-900 shadow-lg`}
        >
          {statusMessage}
        </div>
      )}

      {showSettings && (
        <>
          <div
            className="fixed inset-0 z-40"
            onClick={() => setShowSettings(false)}
            aria-hidden="true"
          />
          <div
            className={`panel-3d absolute ${popoverAlignClass} top-full mt-2 z-50 w-80 max-w-[90vw] rounded-2xl p-4 text-slate-900`}
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold text-slate-900">
                Motor de voz latina y velocidad
              </span>
              <button
                type="button"
                onClick={() => setShowSettings(false)}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
                aria-label="Cerrar configuración de audio"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="space-y-4">
              {/* 3-Tier Engine Selector */}
              <div>
                <span className="block text-[11px] font-semibold text-slate-500 mb-1.5">
                  Motor de locución (todos gratuitos)
                </span>
                <div
                  className="grid grid-cols-3 gap-1 rounded-xl bg-slate-100 p-1"
                  role="group"
                  aria-label="Motor de voz"
                >
                  <button
                    type="button"
                    onClick={() => {
                      stop();
                      setEngine('edge');
                    }}
                    className={`rounded-lg py-1.5 px-1.5 text-[11px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                      engine === 'edge'
                        ? 'bg-slate-900 text-white shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Edge Neural
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      stop();
                      setEngine('gemini');
                    }}
                    className={`rounded-lg py-1.5 px-1.5 text-[11px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                      engine === 'gemini'
                        ? 'bg-slate-900 text-white shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Estudio HD
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      stop();
                      setEngine('browser');
                    }}
                    className={`rounded-lg py-1.5 px-1.5 text-[11px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                      engine === 'browser'
                        ? 'bg-slate-900 text-white shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Local
                  </button>
                </div>
              </div>

              {/* Voice picker depending on engine */}
              {engine === 'edge' ? (
                <div>
                  <label
                    htmlFor={`edge-voice-${id}`}
                    className="block text-[11px] font-semibold text-slate-500 mb-1.5"
                  >
                    Voz Microsoft Edge Neural (ilimitada)
                  </label>
                  <select
                    id={`edge-voice-${id}`}
                    value={edgeVoice}
                    onChange={(e) => {
                      stop();
                      setEdgeVoice(e.target.value as EdgeVoiceId);
                    }}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-800 focus:border-slate-900 focus:outline-none"
                  >
                    {EDGE_LATIN_VOICES.map((v) => (
                      <option key={v.id} value={v.id}>
                        {v.label} — {v.description}
                      </option>
                    ))}
                  </select>
                  <p className="mt-1.5 text-[11px] text-slate-500 leading-snug">
                    Gratuita y sin límite diario en cualquier navegador o celular. Si
                    estás sin internet, pasa automáticamente a la voz local.
                  </p>
                </div>
              ) : engine === 'gemini' ? (
                <div>
                  <label
                    htmlFor={`gemini-voice-${id}`}
                    className="block text-[11px] font-semibold text-slate-500 mb-1.5"
                  >
                    Voz Estudio HD (cuota diaria gratuita)
                  </label>
                  <select
                    id={`gemini-voice-${id}`}
                    value={geminiVoice}
                    onChange={(e) => {
                      stop();
                      setGeminiVoice(e.target.value as GeminiVoiceId);
                    }}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-800 focus:border-slate-900 focus:outline-none"
                  >
                    {GEMINI_LATIN_VOICES.map((v) => (
                      <option key={v.id} value={v.id}>
                        {v.label} — {v.description}
                      </option>
                    ))}
                  </select>
                  <p className="mt-1.5 text-[11px] text-slate-500 leading-snug">
                    Si se alcanza el límite diario gratuito, cambia automáticamente a
                    Microsoft Edge Neural para no interrumpir la lectura.
                  </p>
                </div>
              ) : (
                <div>
                  <label
                    htmlFor={`voice-select-${id}`}
                    className="block text-[11px] font-semibold text-slate-500 mb-1.5"
                  >
                    Voz local del dispositivo (funciona sin internet)
                  </label>
                  {voices.length > 0 ? (
                    <select
                      id={`voice-select-${id}`}
                      value={selectedVoice?.name || ''}
                      onChange={(e) => {
                        const found = voices.find(
                          (v) => v.voice.name === e.target.value
                        );
                        if (found) {
                          stop();
                          setSelectedVoice(found.voice);
                        }
                      }}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-800 focus:border-slate-900 focus:outline-none"
                    >
                      {voices.map((v) => (
                        <option key={v.voice.name} value={v.voice.name}>
                          {v.label} ({v.lang})
                        </option>
                      ))}
                    </select>
                  ) : (
                    <p className="text-xs text-slate-500">
                      Se usará la voz predeterminada de tu dispositivo.
                    </p>
                  )}
                </div>
              )}

              {/* Speed Segmented Control */}
              <div>
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <span className="text-[11px] font-semibold text-slate-500">
                    Velocidad de lectura
                  </span>
                  <span className="font-mono tabular-nums text-slate-900 font-bold">
                    {rate.toFixed(2)}×
                  </span>
                </div>
                <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-xl">
                  {SPEED_OPTIONS.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setRate(opt)}
                      className={`flex-1 py-1.5 text-[11px] font-semibold font-mono tabular-nums rounded-lg transition-colors cursor-pointer ${
                        Math.abs(rate - opt) < 0.02
                          ? 'bg-white text-slate-900 shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {opt}×
                    </button>
                  ))}
                </div>
              </div>

              <p className="pt-2 border-t border-slate-100 text-[11px] leading-snug text-slate-500">
                <strong className="text-slate-700">Atajo rápido:</strong> si tocas{' '}
                <strong>3 veces seguidas</strong> «{label}», la app elige
                automáticamente la mejor voz natural disponible y comienza a leer sin
                configurar nada.
              </p>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

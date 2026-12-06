import {
  Loader2,
  Pause,
  Play,
  SlidersHorizontal,
  Square,
  Volume2,
  X,
} from 'lucide-react';
import { useState } from 'react';
import {
  GEMINI_LATIN_VOICES,
  useSpeech,
  type GeminiVoiceId,
} from '../context/SpeechContext';

interface AudioPlayerButtonProps {
  id: string;
  title?: string;
  text: string;
  compact?: boolean;
  variant?: 'light' | 'dark';
  mode?: 'default' | 'scripture';
}

const SPEED_OPTIONS = [0.8, 0.92, 1.0, 1.15, 1.3];

export function AudioPlayerButton({
  id,
  title,
  text,
  compact = false,
  variant = 'light',
  mode = 'default',
}: AudioPlayerButtonProps) {
  const {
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
    voices,
    selectedVoice,
    setSelectedVoice,
    rate,
    setRate,
    speak,
    stop,
  } = useSpeech();

  const [showSettings, setShowSettings] = useState(false);

  const isActive = currentId === id;
  const isCurrentlyLoading = isActive && isLoading;
  const isCurrentlyPlaying = isActive && isPlaying;
  const isCurrentlyPaused = isActive && isPaused;

  const baseSurface = isActive
    ? 'audio-btn-3d-active'
    : variant === 'dark'
      ? 'audio-btn-3d-dark'
      : 'audio-btn-3d-light';

  return (
    <div className="relative inline-flex items-center">
      <div
        className={`inline-flex items-center gap-1.5 rounded-xl select-none ${baseSurface} ${
          compact ? 'px-2.5 py-1.5 text-xs' : 'px-3.5 py-2 text-xs'
        }`}
      >
        <button
          type="button"
          onClick={() => speak(text, id, title, mode)}
          className="inline-flex items-center gap-1.5 font-bold whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500"
          title={
            isCurrentlyLoading
              ? 'Generando voz natural latina (clic para cancelar)'
              : isCurrentlyPlaying
                ? 'Pausar lectura en voz alta'
                : isCurrentlyPaused
                  ? 'Reanudar lectura en voz alta'
                  : engine === 'gemini'
                    ? 'Escuchar con voz natural latina HD'
                    : 'Escuchar con voz latina del navegador'
          }
        >
          {isCurrentlyLoading ? (
            <>
              <Loader2 className="h-3.5 w-3.5 animate-spin text-amber-400" />
              <span>Preparando...</span>
            </>
          ) : isCurrentlyPlaying ? (
            <>
              <Pause className="h-3.5 w-3.5 fill-current text-amber-400" />
              <span>Pausar</span>
            </>
          ) : isCurrentlyPaused ? (
            <>
              <Play className="h-3.5 w-3.5 fill-current text-amber-400" />
              <span>Reanudar</span>
            </>
          ) : (
            <>
              <Volume2
                className={`h-3.5 w-3.5 ${
                  variant === 'dark' ? 'text-amber-400' : 'text-amber-600'
                }`}
              />
              <span>Escuchar</span>
            </>
          )}
        </button>

        {isActive && !isCurrentlyLoading && progress > 0 && (
          <span className="font-mono tabular-nums text-[11px] opacity-85 pl-1">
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
            <Square className="h-3 w-3 fill-current" />
          </button>
        )}

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setShowSettings((prev) => !prev);
          }}
          className="ml-0.5 rounded p-0.5 opacity-75 hover:opacity-100 transition-opacity cursor-pointer focus-visible:outline-2 focus-visible:outline-amber-500"
          aria-label="Elegir voz natural latina y velocidad"
          title="Elegir voz natural latina y velocidad"
        >
          <SlidersHorizontal className="h-3.5 w-3.5" />
        </button>
      </div>

      {isActive && statusMessage && (
        <div
          role="status"
          className="absolute right-0 top-full mt-2 z-50 w-64 rounded-xl border border-amber-200 bg-amber-50 px-3 py-2 text-[11px] leading-snug text-amber-900 shadow-lg"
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
          <div className="panel-3d absolute right-0 top-full mt-2 z-50 w-80 rounded-2xl p-4 text-slate-900">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold text-slate-900">
                Voz natural latina y velocidad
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
              {/* Engine Selector */}
              <div>
                <span className="block text-[11px] font-semibold text-slate-500 mb-1.5">
                  Motor de locución
                </span>
                <div
                  className="grid grid-cols-2 gap-1 rounded-xl bg-slate-100 p-1"
                  role="group"
                  aria-label="Motor de voz"
                >
                  <button
                    type="button"
                    onClick={() => {
                      stop();
                      setEngine('gemini');
                    }}
                    className={`rounded-lg py-1.5 px-2 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                      engine === 'gemini'
                        ? 'bg-slate-900 text-white shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Natural HD (Estudio)
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      stop();
                      setEngine('browser');
                    }}
                    className={`rounded-lg py-1.5 px-2 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                      engine === 'browser'
                        ? 'bg-slate-900 text-white shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Edge / Navegador
                  </button>
                </div>
              </div>

              {/* Voice picker depending on engine */}
              {engine === 'gemini' ? (
                <div>
                  <label
                    htmlFor={`gemini-voice-${id}`}
                    className="block text-[11px] font-semibold text-slate-500 mb-1.5"
                  >
                    Locutor en español latino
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
                    Si estás sin conexión, cambia automáticamente a la mejor voz
                    latina de tu navegador.
                  </p>
                </div>
              ) : (
                <div>
                  <label
                    htmlFor={`voice-select-${id}`}
                    className="block text-[11px] font-semibold text-slate-500 mb-1.5"
                  >
                    Voz latina de Edge / navegador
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
                      Se utilizará la voz latina predeterminada del navegador. Para
                      voces gratuitas Edge Online (Elena, Tomás, Dalia), abre la app
                      en Microsoft Edge.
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
            </div>
          </div>
        </>
      )}
    </div>
  );
}

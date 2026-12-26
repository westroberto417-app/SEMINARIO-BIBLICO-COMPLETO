import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  FolderOpen,
  Layers,
} from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useProgress } from '../context/ProgressContext';
import { RECURSOS_POR_NIVEL } from '../data/resourcesData';
import type { Nivel } from '../types/course';
import { getLevelTheme } from '../utils/levelThemes';
import { getNivelIcon } from '../utils/resourceHelpers';
import { AudioPlayerButton } from './AudioPlayerButton';

interface LevelsTabs3DProps {
  niveles: Nivel[];
}

export function LevelsTabs3D({ niveles }: LevelsTabs3DProps) {
  const { progresoNivel, estaCompletada, ultimaLeccionVisitada } = useProgress();
  const [activeId, setActiveId] = useState<number>(
    ultimaLeccionVisitada?.nivelId || niveles[0]?.id || 1
  );
  const [failedImages, setFailedImages] = useState<Record<number, boolean>>({});

  const activeNivel = niveles.find((n) => n.id === activeId) || niveles[0];
  const theme = getLevelTheme(activeNivel.id);
  const ActiveIcon = getNivelIcon(activeNivel.icono);
  const resumen = progresoNivel(activeNivel);
  const isCompleted = resumen.porcentaje === 100;
  const resourceCount = (RECURSOS_POR_NIVEL[activeNivel.id] || []).length;

  return (
    <div>
      {/* Original centered editorial header */}
      <div className="text-center max-w-2xl mx-auto">
        <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-700">
          <Layers className="h-3.5 w-3.5 shrink-0" />
          <span>Malla Curricular</span>
          <span aria-hidden="true" className="text-slate-400">
            ·
          </span>
          <span className="text-slate-500">4 niveles progresivos</span>
        </div>
        <h2 className="mt-1.5 font-heading text-3xl sm:text-5xl font-bold text-slate-900 leading-tight">
          Los Cuatro Niveles de Formación
        </h2>
        <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-slate-600">
          Una ruta formativa progresiva diseñada para llevarte desde la comprensión
          de las trampas del sistema hasta la plenitud en tu ministerio.
        </p>
      </div>

      <div className="mt-8">
          {/* 3D Colored Folder Tabs Strip */}
          <div
            role="tablist"
            aria-label="Niveles del seminario"
            className="no-scrollbar flex items-end gap-2 sm:gap-3 overflow-x-auto pt-3 pb-0 px-1 snap-x snap-mandatory"
          >
            {niveles.map((nivel) => {
              const t = getLevelTheme(nivel.id);
              const Icon = getNivelIcon(nivel.icono);
              const prog = progresoNivel(nivel);
              const isActive = nivel.id === activeNivel.id;

              return (
                <button
                  key={nivel.id}
                  id={`tab-nivel-${nivel.id}`}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  aria-controls={`panel-nivel-${nivel.id}`}
                  onClick={() => setActiveId(nivel.id)}
                  style={{
                    background: isActive ? t.gradient : t.inactiveBg,
                    borderTopColor: isActive
                      ? 'rgba(255,255,255,0.45)'
                      : t.inactiveBorder,
                    borderLeftColor: isActive ? t.solid : t.inactiveBorder,
                    borderRightColor: isActive ? t.solid : t.inactiveBorder,
                    borderBottomColor: isActive ? t.solid : t.inactiveBevel,
                    boxShadow: isActive
                      ? t.activeShadow
                      : 'inset 0 1px 0 rgba(255,255,255,0.85), 0 4px 10px -4px rgba(15,23,42,0.14)',
                    color: isActive ? '#ffffff' : t.softText,
                  }}
                  className={`group relative snap-start flex-1 min-w-[215px] sm:min-w-0 rounded-t-2xl border-t border-x px-4 py-3.5 sm:px-5 sm:py-4 text-left transition-all duration-200 cursor-pointer select-none ${
                    t.ring
                  } focus-visible:outline-2 focus-visible:outline-offset-2 ${
                    isActive
                      ? 'z-20 -translate-y-1 border-b-0 pb-5 sm:pb-5'
                      : 'z-10 translate-y-1 border-b-[4px] opacity-95 hover:opacity-100 hover:-translate-y-0.5'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 text-xs font-bold tracking-wide whitespace-nowrap">
                      <Icon className="h-4 w-4 shrink-0" />
                      <span>Nivel {nivel.id}</span>
                    </span>
                    <span
                      className={`font-mono text-[11px] font-semibold tabular-nums whitespace-nowrap ${
                        isActive ? 'text-white/95' : 'opacity-80'
                      }`}
                    >
                      {prog.porcentaje}%
                    </span>
                  </div>
                  <span
                    className={`mt-1 block truncate font-heading text-lg sm:text-xl font-bold leading-snug ${
                      isActive ? 'text-white' : 'text-slate-900'
                    }`}
                  >
                    {nivel.titulo}
                  </span>
                  <span
                    className={`mt-0.5 block text-[11px] tabular-nums ${
                      isActive ? 'text-white/85' : 'text-slate-600'
                    }`}
                  >
                    {prog.hechas} / {prog.total} lecciones
                  </span>
                </button>
              );
            })}
          </div>

          {/* Connected 3D Active Level Panel with floating icon + TTS + Temas Fundamentales */}
          <div
            id={`panel-nivel-${activeNivel.id}`}
            role="tabpanel"
            aria-labelledby={`tab-nivel-${activeNivel.id}`}
            style={{
              borderTop: `5px solid ${theme.solid}`,
              borderBottom: `5px solid ${theme.bevel}`,
              boxShadow:
                '0 24px 48px -18px rgba(15, 23, 42, 0.24), 0 8px 18px -6px rgba(15, 23, 42, 0.1)',
            }}
            className="relative z-10 -mt-px overflow-hidden rounded-b-3xl border-x border-slate-200/90 bg-white"
          >
            <div className="grid lg:grid-cols-12 items-stretch">
              {/* Left Cover Image with original floating white icon tile */}
              <div className="relative lg:col-span-5 min-h-[260px] sm:min-h-[320px] bg-slate-900 overflow-hidden">
                {!failedImages[activeNivel.id] ? (
                  <img
                    src={activeNivel.imagen}
                    alt={`Nivel ${activeNivel.id}: ${activeNivel.titulo}`}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedImages((prev) => ({
                        ...prev,
                        [activeNivel.id]: true,
                      }))
                    }
                    className="h-full w-full lg:h-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                ) : (
                  <div
                    style={{ background: theme.gradient }}
                    className="flex h-full w-full items-center justify-center"
                  >
                    <ActiveIcon className="h-16 w-16 text-white/40" />
                  </div>
                )}
                <div
                  className={`absolute inset-0 bg-gradient-to-t ${activeNivel.color} opacity-60 mix-blend-multiply`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/92 via-slate-950/35 to-transparent" />

                <div
                  className="absolute top-5 left-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-white p-3 shadow-lg"
                  style={{ borderBottom: `3px solid ${theme.inactiveBorder}` }}
                >
                  <ActiveIcon className="h-7 w-7" style={{ color: theme.softText }} />
                </div>

                <div className="absolute top-5 right-5 z-10">
                  <AudioPlayerButton
                    id={`level-tab-audio-${activeNivel.id}`}
                    title={`Capítulo ${activeNivel.id}: ${activeNivel.titulo}`}
                    text={`Nivel ${activeNivel.id}: ${activeNivel.titulo}. ${activeNivel.subtitulo}. ${activeNivel.descripcion}`}
                    compact
                    variant="dark"
                  />
                </div>

                <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                  <p className="text-xs font-semibold text-white/85 tabular-nums">
                    Nivel {activeNivel.id} de {niveles.length} · {resumen.total}{' '}
                    lecciones · {resourceCount} recursos Drive
                  </p>
                  <h3 className="mt-1 font-heading text-3xl sm:text-4xl font-bold leading-tight drop-shadow-sm">
                    {activeNivel.titulo}
                  </h3>
                  <p className="mt-1 font-scripture text-lg sm:text-xl text-white/95">
                    {activeNivel.subtitulo}
                  </p>
                </div>
              </div>

              {/* Right: Description + Original "Temas fundamentales" checklist + Actions */}
              <div className="lg:col-span-7 p-6 sm:p-8 lg:p-9 flex flex-col justify-between bg-gradient-to-b from-white to-slate-50/70">
                <div>
                  <p className="text-sm sm:text-base leading-relaxed text-slate-600">
                    {activeNivel.descripcion}
                  </p>

                  {/* Temas Fundamentales — all lesson points directly clickable */}
                  <div className="mt-6">
                    <h4 className="text-xs font-bold tracking-wider text-slate-500 mb-3.5">
                      Temas fundamentales del Nivel {activeNivel.id}
                    </h4>
                    <ul className="grid gap-2.5 sm:grid-cols-2">
                      {activeNivel.lecciones.map((leccion, idx) => {
                        const done = estaCompletada(leccion.id);
                        return (
                          <li key={leccion.id}>
                            <Link
                              to={`/nivel/${activeNivel.id}/leccion/${leccion.id}`}
                              className="group/item flex items-start gap-2.5 rounded-xl border border-slate-200/75 bg-white px-3.5 py-2.5 text-sm text-slate-800 shadow-2xs transition-all hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-sm"
                            >
                              {done ? (
                                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                              ) : (
                                <span
                                  className="mt-1.5 h-2 w-2 shrink-0 rounded-full transition-transform group-hover/item:scale-125"
                                  style={{ backgroundColor: theme.solid }}
                                />
                              )}
                              <div className="min-w-0">
                                <span className="block font-medium leading-snug group-hover/item:text-slate-950">
                                  {idx + 1}. {leccion.titulo}
                                </span>
                                <span className="block text-[11px] text-slate-500 truncate mt-0.5">
                                  {leccion.secciones.length} puntos de estudio
                                  {done ? ' · Completada' : ''}
                                </span>
                              </div>
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </div>

                {/* Progress bar + CTAs */}
                <div className="mt-7 pt-5 border-t border-slate-200/80 space-y-4">
                  <div>
                    <div className="flex items-center justify-between text-xs mb-1.5">
                      <span className="inline-flex items-center gap-1.5 font-semibold text-slate-600">
                        {isCompleted ? (
                          <>
                            <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                            <span className="text-emerald-700">
                              Nivel completado
                            </span>
                          </>
                        ) : (
                          <span>Progreso</span>
                        )}
                      </span>
                      <span className="font-mono tabular-nums font-bold text-slate-900">
                        {resumen.hechas} / {resumen.total} lecciones (
                        {resumen.porcentaje}%)
                      </span>
                    </div>
                    <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                      <div
                        className="h-full rounded-full transition-all duration-500"
                        style={{
                          width: `${resumen.porcentaje}%`,
                          backgroundColor: isCompleted ? '#059669' : theme.barColor,
                        }}
                      />
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <Link
                      to={`/nivel/${activeNivel.id}`}
                      style={{
                        background: theme.gradient,
                        borderBottom: `3px solid ${theme.bevel}`,
                      }}
                      className="btn-3d inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 min-h-[44px]"
                    >
                      <BookOpen className="h-4 w-4" />
                      <span>
                        {isCompleted
                          ? `Repasar Nivel ${activeNivel.id}`
                          : resumen.hechas > 0
                            ? `Continuar Nivel ${activeNivel.id}`
                            : `Explorar Nivel ${activeNivel.id}`}
                      </span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                    <Link
                      to={`/nivel/${activeNivel.id}#recursos`}
                      className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 min-h-[44px]"
                    >
                      <FolderOpen className="h-4 w-4 text-slate-500" />
                      <span className="tabular-nums">
                        {resourceCount} recursos Drive
                      </span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
    </div>
  );
}

import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { LessonCard } from '../components/LessonCard';
import { LevelResources } from '../components/LevelResources';
import { useProgress } from '../context/ProgressContext';
import { CURSO_DATA } from '../data/courseData';
import { getLevelTheme } from '../utils/levelThemes';
import { getNivelIcon } from '../utils/resourceHelpers';

type LessonFilter = 'all' | 'pending' | 'completed';

export function LevelPage() {
  const { id } = useParams<{ id: string }>();
  const nivelId = Number.parseInt(id || '1', 10);
  const nivel = CURSO_DATA.niveles.find((n) => n.id === nivelId);
  const { progresoNivel, estaCompletada } = useProgress();
  const [filter, setFilter] = useState<LessonFilter>('all');
  const [imgFailed, setImgFailed] = useState(false);

  if (!nivel) {
    return <Navigate to="/" replace />;
  }

  const theme = getLevelTheme(nivel.id);
  const { total, hechas, porcentaje } = progresoNivel(nivel);
  const completed = porcentaje === 100;
  const pendingCount = total - hechas;

  const filteredLessons = nivel.lecciones.filter((leccion) => {
    const isDone = estaCompletada(leccion.id);
    if (filter === 'completed') return isDone;
    if (filter === 'pending') return !isDone;
    return true;
  });

  const prevNivel = CURSO_DATA.niveles.find((n) => n.id === nivelId - 1);
  const nextNivel = CURSO_DATA.niveles.find((n) => n.id === nivelId + 1);

  return (
    <div className="min-h-screen">
      {/* Level Header */}
      <section
        className="relative overflow-hidden bg-slate-950 text-white"
        style={{ borderBottom: `5px solid ${theme.solid}` }}
      >
        <div className="absolute inset-0 bg-slate-950">
          {!imgFailed && (
            <img
              src={nivel.imagen}
              alt={nivel.titulo}
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="h-full w-full object-cover opacity-35"
            />
          )}
          <div
            style={{ background: theme.gradient }}
            className="absolute inset-0 opacity-45 mix-blend-multiply"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/65 to-slate-950/40" />
        </div>

        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 pt-10 pb-8 sm:pt-14 sm:pb-10">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-white/80 hover:text-white transition-colors group mb-6"
          >
            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" />
            <span>Volver al inicio</span>
          </Link>

          <div className="max-w-3xl">
            <p className="text-xs sm:text-sm font-semibold text-amber-300 tabular-nums">
              Nivel 0{nivel.id} de {CURSO_DATA.niveles.length} · {total} lecciones
            </p>
            <h1 className="mt-2 font-heading text-4xl sm:text-5xl md:text-6xl font-bold leading-[1.06] text-white">
              {nivel.titulo}
            </h1>
            <p className="mt-2 font-scripture text-xl sm:text-2xl text-amber-100/95">
              {nivel.subtitulo}
            </p>
            <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-200/90">
              {nivel.descripcion}
            </p>
          </div>

          <div className="mt-7 max-w-md">
            <div className="flex items-center justify-between text-xs text-slate-200 mb-2">
              <span className="inline-flex items-center gap-1.5 font-semibold">
                {completed ? (
                  <>
                    <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                    <span className="text-emerald-300">Nivel completado</span>
                  </>
                ) : (
                  <span>Avance del nivel</span>
                )}
              </span>
              <span className="font-mono tabular-nums font-semibold">
                {hechas}/{total} ({porcentaje}%)
              </span>
            </div>
            <div className="h-2.5 w-full overflow-hidden rounded-full bg-white/15">
              <div
                className="h-full rounded-full transition-all duration-500"
                style={{
                  width: `${porcentaje}%`,
                  backgroundColor: completed ? '#34d399' : '#fbbf24',
                }}
              />
            </div>
          </div>

          {/* 3D Colored Quick-Switch Tabs across the 4 levels */}
          <nav
            aria-label="Cambiar de nivel"
            className="no-scrollbar mt-10 -mb-8 sm:-mb-10 flex items-end gap-2 sm:gap-3 overflow-x-auto pt-2 snap-x snap-mandatory"
          >
            {CURSO_DATA.niveles.map((item) => {
              const t = getLevelTheme(item.id);
              const Icon = getNivelIcon(item.icono);
              const isActive = item.id === nivel.id;
              return (
                <Link
                  key={item.id}
                  to={`/nivel/${item.id}`}
                  onClick={() => setFilter('all')}
                  style={{
                    background: isActive ? t.gradient : 'rgba(15, 23, 42, 0.72)',
                    borderTopColor: isActive
                      ? 'rgba(255,255,255,0.45)'
                      : 'rgba(148,163,184,0.28)',
                    borderLeftColor: isActive ? t.solid : 'rgba(148,163,184,0.25)',
                    borderRightColor: isActive ? t.solid : 'rgba(148,163,184,0.25)',
                    boxShadow: isActive ? t.activeShadow : 'none',
                  }}
                  className={`snap-start inline-flex items-center gap-2 rounded-t-xl border-t border-x px-4 py-2.5 text-xs sm:text-sm font-semibold transition-all whitespace-nowrap shrink-0 min-h-[42px] ${
                    isActive
                      ? 'text-white pb-3.5 -translate-y-0.5'
                      : 'text-slate-300 hover:text-white hover:bg-slate-800/80'
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span>Nivel {item.id}</span>
                </Link>
              );
            })}
          </nav>
        </div>
      </section>

      {/* Lessons & Resources */}
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-10 sm:py-14">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <h2 className="font-heading text-2xl sm:text-3xl font-bold text-slate-900">
            Lecciones del nivel
          </h2>

          <div
            className="inline-flex items-center gap-1 rounded-xl border border-slate-300/70 bg-white/80 p-1 w-fit shadow-xs"
            role="tablist"
            aria-label="Filtrar lecciones por estado"
          >
            {(
              [
                { key: 'all', label: `Todas (${total})` },
                { key: 'pending', label: `Pendientes (${pendingCount})` },
                { key: 'completed', label: `Completadas (${hechas})` },
              ] as const
            ).map((tab) => {
              const active = filter === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tab.key)}
                  style={active ? { backgroundColor: theme.solid } : undefined}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 tabular-nums min-h-[36px] ${
                    active
                      ? 'text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {filteredLessons.length === 0 ? (
          <div className="panel-3d rounded-2xl p-10 text-center">
            <p className="text-sm font-medium text-slate-700">
              {filter === 'completed'
                ? 'Aún no has completado lecciones en este nivel.'
                : '¡Felicitaciones! Ya completaste todas las lecciones de este nivel.'}
            </p>
            <button
              type="button"
              onClick={() => setFilter('all')}
              style={{ color: theme.softText }}
              className="mt-3 text-xs font-semibold hover:underline cursor-pointer"
            >
              Ver todas las lecciones
            </button>
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {filteredLessons.map((leccion) => {
              const originalIdx = nivel.lecciones.findIndex(
                (l) => l.id === leccion.id
              );
              return (
                <LessonCard
                  key={leccion.id}
                  leccion={leccion}
                  nivelId={nivel.id}
                  index={originalIdx}
                />
              );
            })}
          </div>
        )}

        <LevelResources nivelId={nivel.id} nivelTitulo={nivel.titulo} />

        {/* Adjacent Level Navigation */}
        <nav
          aria-label="Navegación entre niveles"
          className="mt-12 pt-8 border-t border-slate-300/80 flex flex-col sm:flex-row items-stretch justify-between gap-4"
        >
          {prevNivel ? (
            <Link
              to={`/nivel/${prevNivel.id}`}
              className="card-3d card-3d-interactive group flex flex-1 items-center gap-3 rounded-2xl p-4 sm:p-5"
            >
              <ArrowLeft className="h-5 w-5 shrink-0 text-slate-400 transition-transform group-hover:-translate-x-0.5 group-hover:text-slate-900" />
              <div className="min-w-0">
                <span className="block text-xs text-slate-500">
                  Nivel anterior
                </span>
                <span className="block truncate text-sm font-bold text-slate-900">
                  Nivel {prevNivel.id}: {prevNivel.titulo}
                </span>
              </div>
            </Link>
          ) : (
            <div className="hidden sm:block flex-1" />
          )}

          {nextNivel ? (
            <Link
              to={`/nivel/${nextNivel.id}`}
              className="card-3d card-3d-interactive group flex flex-1 items-center justify-end gap-3 rounded-2xl p-4 sm:p-5 text-right"
            >
              <div className="min-w-0">
                <span className="block text-xs text-slate-500">
                  Siguiente nivel
                </span>
                <span className="block truncate text-sm font-bold text-slate-900">
                  Nivel {nextNivel.id}: {nextNivel.titulo}
                </span>
              </div>
              <ArrowRight className="h-5 w-5 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-slate-900" />
            </Link>
          ) : (
            <Link
              to="/"
              className="card-3d card-3d-interactive group flex flex-1 items-center justify-end gap-3 rounded-2xl p-4 sm:p-5 text-right"
            >
              <div className="min-w-0">
                <span className="block text-xs text-emerald-700 font-semibold">
                  Fin del recorrido
                </span>
                <span className="block truncate text-sm font-bold text-emerald-950">
                  Volver al inicio del curso
                </span>
              </div>
              <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-700" />
            </Link>
          )}
        </nav>
      </div>
    </div>
  );
}

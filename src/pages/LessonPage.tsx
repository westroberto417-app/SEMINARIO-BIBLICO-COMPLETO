import {
  ArrowLeft,
  ArrowRight,
  BookMarked,
  CheckCircle2,
  Circle,
  MessageSquareHeart,
  StickyNote,
} from 'lucide-react';
import { useEffect } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { AudioPlayerButton } from '../components/AudioPlayerButton';
import { LessonEnrichment } from '../components/LessonEnrichment';
import { useProgress } from '../context/ProgressContext';
import { useSpeech } from '../context/SpeechContext';
import { CURSO_DATA } from '../data/courseData';
import { ENRIQUECIMIENTO_LECCIONES } from '../data/enrichmentData';
import { getLevelTheme } from '../utils/levelThemes';

export function LessonPage() {
  const { id, leccionId } = useParams<{ id: string; leccionId: string }>();
  const nivelId = Number.parseInt(id || '1', 10);
  const nivel = CURSO_DATA.niveles.find((n) => n.id === nivelId);
  const leccion = nivel?.lecciones.find((l) => l.id === leccionId);

  const {
    estaCompletada,
    toggleLeccion,
    guardarUltimaLeccion,
    notas,
    guardarNota,
  } = useProgress();
  const { stop } = useSpeech();

  useEffect(() => {
    if (nivel && leccion) {
      guardarUltimaLeccion(nivel.id, leccion.id);
    }
    return () => {
      stop();
    };
  }, [nivel?.id, leccion?.id, guardarUltimaLeccion, stop]);

  if (!nivel || !leccion) {
    return <Navigate to="/nivel/1" replace />;
  }

  const theme = getLevelTheme(nivel.id);
  const completed = estaCompletada(leccion.id);
  const lecciones = nivel.lecciones;
  const currentIndex = lecciones.findIndex((l) => l.id === leccion.id);
  const prevLesson = currentIndex > 0 ? lecciones[currentIndex - 1] : null;
  const nextLesson =
    currentIndex < lecciones.length - 1 ? lecciones[currentIndex + 1] : null;
  const enriquecimiento = ENRIQUECIMIENTO_LECCIONES[leccion.id] || null;
  const noteValue = notas[leccion.id] || '';

  const fullLessonAudioText = [
    `Versículo clave: ${leccion.versiculo}.`,
    `Introducción: ${leccion.introduccion}`,
    ...leccion.secciones.map(
      (sec, i) => `Punto ${i + 1}: ${sec.titulo}. ${sec.contenido}`
    ),
    `Reflexión personal: ${leccion.reflexion}`,
  ].join(' ... ');

  return (
    <div className="min-h-screen">
      {/* Lesson Banner */}
      <section
        className="relative overflow-hidden text-white"
        style={{
          background: theme.gradient,
          borderBottom: `5px solid ${theme.bevel}`,
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950/86 via-slate-950/68 to-slate-950/86" />
        <div className="relative mx-auto max-w-3xl px-4 sm:px-6 py-10 sm:py-14">
          <Link
            to={`/nivel/${nivel.id}`}
            className="inline-flex items-center gap-2 text-sm font-medium text-white/80 hover:text-white transition-colors group mb-6"
          >
            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" />
            <span>Volver a {nivel.titulo}</span>
          </Link>

          <p className="text-xs sm:text-sm font-semibold text-amber-300 tabular-nums">
            Nivel 0{nivel.id} · Lección {currentIndex + 1} de {lecciones.length} ·{' '}
            {leccion.ministro}
          </p>

          <h1 className="heading-sculpted-dark mt-2.5 text-3xl sm:text-5xl leading-[1.08] text-white">
            {leccion.titulo}
          </h1>

          <p className="mt-2.5 font-scripture text-xl sm:text-2xl text-amber-100/95 drop-shadow-xs">
            {leccion.subtitulo}
          </p>

          <div className="mt-6 pt-5 border-t border-white/15 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="text-xs text-slate-300">Audio continuo:</span>
              <AudioPlayerButton
                id={`full-${leccion.id}`}
                title={`Lección completa: ${leccion.titulo}`}
                text={fullLessonAudioText}
                variant="dark"
              />
            </div>

            {completed && (
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-300">
                <CheckCircle2 className="h-4 w-4" />
                Lección completada
              </span>
            )}
          </div>
        </div>
      </section>

      {/* Reading Body */}
      <article className="mx-auto max-w-3xl px-4 sm:px-6 py-8 sm:py-12">
        {/* Ornate 3D Amber Scripture Block with embossed serif shadow */}
        {(() => {
          const parts = leccion.versiculo.split(/\s*[—–]\s*/);
          const verseBody = parts[0]?.replace(/^["«“]|["»”]$/g, '').trim() || leccion.versiculo;
          const verseRef = parts.length > 1 ? parts.slice(1).join(' — ').trim() : null;
          return (
            <blockquote className="card-3d-amber relative overflow-hidden rounded-3xl p-6 sm:p-9">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <div className="inline-flex items-center gap-2 text-xs font-bold tracking-wider text-amber-900">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-amber-200/80 text-amber-900 shadow-2xs">
                    <BookMarked className="h-4 w-4" />
                  </span>
                  <span>Texto bíblico clave</span>
                </div>
                <AudioPlayerButton
                  id={`verse-${leccion.id}`}
                  text={leccion.versiculo}
                  compact
                  mode="scripture"
                />
              </div>

              <p className="scripture-ornate text-2xl sm:text-3xl md:text-[2.1rem] leading-[1.42]">
                «{verseBody}»
              </p>

              {verseRef && (
                <footer className="mt-4 pt-3 border-t border-amber-300/60 flex items-center justify-end">
                  <cite className="not-italic font-heading text-base sm:text-lg font-bold tracking-wide text-amber-900 drop-shadow-2xs">
                    — {verseRef}
                  </cite>
                </footer>
              )}
            </blockquote>
          );
        })()}

        {/* Main 3D Content Sheet */}
        <div
          className="panel-3d mt-8 rounded-3xl p-6 sm:p-10"
          style={{
            borderTop: `4px solid ${theme.solid}`,
            ['--drop-cap-color' as string]: theme.softText,
          }}
        >
          {/* Introduction */}
          <div>
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <h2 className="heading-sculpted text-2xl sm:text-3xl text-slate-900">
                Introducción
              </h2>
              <AudioPlayerButton
                id={`intro-${leccion.id}`}
                title="Introducción"
                text={leccion.introduccion}
                compact
              />
            </div>
            <p className="prose-elevated drop-cap">{leccion.introduccion}</p>
          </div>

          {/* Numbered Sections */}
          <div className="mt-10 divide-y divide-slate-200/75">
            {leccion.secciones.map((seccion, idx) => (
              <section
                key={idx}
                className={
                  idx === 0
                    ? 'pt-8 border-t border-slate-200/75 pb-8'
                    : 'py-8 last:pb-0'
                }
              >
                <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                  <h2 className="heading-sculpted text-2xl sm:text-3xl text-slate-900 leading-snug">
                    <span
                      className="font-mono text-sm sm:text-base font-bold mr-2 tabular-nums"
                      style={{ color: theme.softText }}
                    >
                      {String(idx + 1).padStart(2, '0')}.
                    </span>
                    {seccion.titulo}
                  </h2>
                  <AudioPlayerButton
                    id={`sec-${leccion.id}-${idx}`}
                    title={seccion.titulo}
                    text={seccion.contenido}
                    compact
                  />
                </div>
                <p className="prose-elevated whitespace-pre-line">
                  {seccion.contenido}
                </p>
              </section>
            ))}
          </div>
        </div>

        {/* 3D Dark Reflection Card */}
        <section className="card-3d-dark mt-8 rounded-3xl p-6 sm:p-9 text-white">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div className="flex items-center gap-2.5 text-amber-300">
              <MessageSquareHeart className="h-5 w-5 shrink-0" />
              <h3 className="heading-sculpted-dark text-2xl sm:text-3xl text-amber-200">
                Reflexión y aplicación personal
              </h3>
            </div>
            <AudioPlayerButton
              id={`refl-${leccion.id}`}
              title="Reflexión personal"
              text={leccion.reflexion}
              compact
              variant="dark"
            />
          </div>
          <p className="prose-elevated-dark">{leccion.reflexion}</p>
        </section>

        {/* Personal Study Notes 3D Panel */}
        <section className="panel-3d mt-8 rounded-2xl p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
            <label
              htmlFor={`notes-${leccion.id}`}
              className="inline-flex items-center gap-2 text-sm font-bold text-slate-900"
            >
              <StickyNote className="h-4 w-4 text-amber-600" />
              <span>Mis notas personales</span>
            </label>
            <span className="text-xs text-slate-500">
              Guardado automático en este dispositivo
            </span>
          </div>
          <textarea
            id={`notes-${leccion.id}`}
            rows={4}
            value={noteValue}
            onChange={(e) => guardarNota(leccion.id, e.target.value)}
            placeholder="Escribe aquí tus respuestas a la reflexión, versículos o apuntes de estudio..."
            className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm leading-relaxed text-slate-800 placeholder:text-slate-400 focus:border-slate-900 focus:bg-white focus:outline-none transition-colors"
          />
        </section>

        {/* Practical Examples & Lesson Resources */}
        <LessonEnrichment enriquecimiento={enriquecimiento} />

        {/* Completion Action 3D Card */}
        <div className="card-3d mt-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl p-6">
          <div>
            <p className="text-sm font-bold text-slate-900">
              {completed
                ? 'Lección marcada como completada'
                : '¿Terminaste de estudiar esta lección?'}
            </p>
            <p className="mt-0.5 text-xs text-slate-500">
              {completed
                ? 'Tu progreso quedó guardado automáticamente.'
                : 'Márcala para registrar tu avance en el seminario.'}
            </p>
          </div>
          <button
            type="button"
            onClick={() => toggleLeccion(leccion.id)}
            style={
              !completed
                ? {
                    background: theme.gradient,
                    borderBottom: `3px solid ${theme.bevel}`,
                  }
                : undefined
            }
            className={`btn-3d inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-white cursor-pointer whitespace-nowrap shrink-0 min-h-[44px] ${
              completed
                ? 'bg-emerald-600 border-b-[3px] border-emerald-800 hover:bg-emerald-700'
                : ''
            }`}
          >
            {completed ? (
              <>
                <CheckCircle2 className="h-4 w-4" />
                <span>Completada</span>
              </>
            ) : (
              <>
                <Circle className="h-4 w-4" />
                <span>Marcar como completada</span>
              </>
            )}
          </button>
        </div>

        {/* Previous / Next Lesson Navigation */}
        <nav
          aria-label="Navegación entre lecciones"
          className="mt-8 flex flex-col sm:flex-row items-stretch justify-between gap-4"
        >
          {prevLesson ? (
            <Link
              to={`/nivel/${nivel.id}/leccion/${prevLesson.id}`}
              className="card-3d card-3d-interactive group flex flex-1 items-center gap-3 rounded-2xl p-4 sm:p-5"
            >
              <ArrowLeft className="h-5 w-5 shrink-0 text-slate-400 transition-transform group-hover:-translate-x-0.5 group-hover:text-slate-900" />
              <div className="min-w-0">
                <span className="block text-xs text-slate-500">
                  Lección anterior
                </span>
                <span className="block truncate text-sm font-bold text-slate-900">
                  {prevLesson.titulo}
                </span>
              </div>
            </Link>
          ) : (
            <div className="hidden sm:block flex-1" />
          )}

          {nextLesson ? (
            <Link
              to={`/nivel/${nivel.id}/leccion/${nextLesson.id}`}
              className="card-3d card-3d-interactive group flex flex-1 items-center justify-end gap-3 rounded-2xl p-4 sm:p-5 text-right"
            >
              <div className="min-w-0">
                <span className="block text-xs text-slate-500">
                  Siguiente lección
                </span>
                <span className="block truncate text-sm font-bold text-slate-900">
                  {nextLesson.titulo}
                </span>
              </div>
              <ArrowRight className="h-5 w-5 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-slate-900" />
            </Link>
          ) : (
            <Link
              to={`/nivel/${nivel.id}`}
              className="card-3d card-3d-interactive group flex flex-1 items-center justify-end gap-3 rounded-2xl p-4 sm:p-5 text-right"
            >
              <div className="min-w-0">
                <span className="block text-xs text-emerald-700 font-semibold">
                  Fin del Nivel {nivel.id}
                </span>
                <span className="block truncate text-sm font-bold text-emerald-950">
                  Volver al nivel
                </span>
              </div>
              <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-700" />
            </Link>
          )}
        </nav>
      </article>
    </div>
  );
}

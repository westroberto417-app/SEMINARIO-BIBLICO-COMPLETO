import {
  ArrowLeft,
  ArrowRight,
  BookMarked,
  CheckCircle2,
  Circle,
  Loader2,
  MessageSquareHeart,
  Pause,
  Play,
  Square,
  StickyNote,
  Volume2,
} from 'lucide-react';
import { useEffect } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { AudioPlayerButton } from '../components/AudioPlayerButton';
import { LessonBiblicalDepth } from '../components/LessonBiblicalDepth';
import { LessonEnrichment } from '../components/LessonEnrichment';
import { useProgress } from '../context/ProgressContext';
import { useSpeech } from '../context/SpeechContext';
import { PROFUNDIZACION_BIBLICA } from '../data/biblicalCommentaryData';
import { CURSO_DATA } from '../data/courseData';
import { ENRIQUECIMIENTO_LECCIONES } from '../data/enrichmentData';
import {
  buildFullSectionAudioText,
  getSectionExpansion,
} from '../data/expansions';
import { ScriptureText } from '../utils/highlightScripture';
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
  const {
    stop,
    pause,
    resume,
    currentId,
    isLoading,
    isPlaying,
    isPaused,
    progress,
  } = useSpeech();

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
  const profundizacion = PROFUNDIZACION_BIBLICA[leccion.id] || null;
  const noteValue = notas[leccion.id] || '';

  const fullAudioId = `full-${leccion.id}`;
  const isLessonAudioActive = currentId === fullAudioId;

  const fullLessonAudioParts: string[] = [
    `${leccion.subtitulo}.`,
    `Texto bíblico clave: ${leccion.versiculo}.`,
    `Introducción: ${leccion.introduccion}`,
    ...leccion.secciones.map((sec, i) => {
      const exp = getSectionExpansion(leccion.id, i);
      return `Punto ${i + 1}: ${sec.titulo}. ${buildFullSectionAudioText(sec.contenido, exp)}`;
    }),
    `Reflexión y aplicación personal: ${leccion.reflexion}`,
  ];

  if (profundizacion) {
    fullLessonAudioParts.push(
      'Diccionario bíblico de la lección.',
      ...profundizacion.glosario.map(
        (g) =>
          `${g.termino}. ${g.raizOriginal ? `${g.raizOriginal}. ` : ''}${g.definicion}`
      ),
      `Comentario bíblico: ${profundizacion.comentario.titulo}. ${profundizacion.comentario.contexto} Claridad doctrinal y práctica: ${profundizacion.comentario.aplicacionDoctrinal}`
    );
  }

  if (enriquecimiento?.ejemplos && enriquecimiento.ejemplos.length > 0) {
    fullLessonAudioParts.push(
      'Ejemplos prácticos y aplicaciones.',
      ...enriquecimiento.ejemplos.map(
        (ej, i) => `Ejemplo ${i + 1}: ${ej.titulo}. ${ej.contenido}`
      )
    );
  }

  const fullLessonAudioText = fullLessonAudioParts.join(' ... ');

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
            Nivel 0{nivel.id} · Lección {currentIndex + 1} de {lecciones.length}
          </p>

          <h1 className="heading-sculpted-dark mt-2.5 text-3xl sm:text-5xl leading-[1.08] text-white">
            {leccion.titulo}
          </h1>

          <p className="mt-2.5 font-scripture text-xl sm:text-2xl text-amber-100/95 drop-shadow-xs">
            {leccion.subtitulo}
          </p>

          <div className="mt-6 pt-5 border-t border-white/15 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-3">
              <AudioPlayerButton
                id={fullAudioId}
                title={`Nivel ${nivel.id}, Lección ${currentIndex + 1}: ${leccion.titulo}`}
                text={fullLessonAudioText}
                label="Escuchar lección completa"
                variant="dark"
                align="left"
              />
              <span className="text-[11px] text-slate-300/90">
                Lee todo el estudio de principio a fin
              </span>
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
              <div className="flex flex-wrap items-center gap-3 mb-4">
                <div className="inline-flex items-center gap-2 text-xs font-bold tracking-wider text-amber-900">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-amber-200/80 text-amber-900 shadow-2xs">
                    <BookMarked className="h-4 w-4" />
                  </span>
                  <span>Texto bíblico clave</span>
                </div>
              </div>

              <p className="scripture-ornate !text-red-800 text-2xl sm:text-3xl md:text-[2.1rem] leading-[1.42]">
                «{verseBody}»
              </p>

              {verseRef && (
                <footer className="mt-4 pt-3 border-t border-red-300/60 flex items-center justify-end">
                  <cite className="not-italic font-heading text-base sm:text-lg font-bold tracking-wide text-red-700 drop-shadow-2xs">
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
            <h2 className="heading-sculpted text-2xl sm:text-3xl text-slate-900 mb-4">
              Introducción
            </h2>
            <p className="prose-elevated drop-cap">
              <ScriptureText text={leccion.introduccion} />
            </p>
          </div>

          {/* Numbered Sections */}
          <div className="mt-10 divide-y divide-slate-200/75">
            {leccion.secciones.map((seccion, idx) => {
              const expansion = getSectionExpansion(leccion.id, idx);
              return (
                <section
                  key={idx}
                  className={
                    idx === 0
                      ? 'pt-8 border-t border-slate-200/75 pb-8'
                      : 'py-8 last:pb-0'
                  }
                >
                  <h2 className="heading-sculpted text-2xl sm:text-3xl text-slate-900 leading-snug mb-4">
                    <span
                      className="font-mono text-sm sm:text-base font-bold mr-2 tabular-nums"
                      style={{ color: theme.softText }}
                    >
                      {String(idx + 1).padStart(2, '0')}.
                    </span>
                    {seccion.titulo}
                  </h2>
                  <div className="space-y-4">
                    <p className="prose-elevated whitespace-pre-line">
                      <ScriptureText text={seccion.contenido} />
                    </p>
                    {expansion?.parrafos.map((parrafo, pIdx) => (
                      <p key={pIdx} className="prose-elevated">
                        <ScriptureText text={parrafo} />
                      </p>
                    ))}
                    {expansion?.desglose && expansion.desglose.length > 0 && (
                      <dl
                        className="mt-5 space-y-3 rounded-2xl border border-slate-200/85 bg-slate-50/80 p-4 sm:p-5"
                        style={{ borderLeft: `4px solid ${theme.solid}` }}
                      >
                        {expansion.desglose.map((item) => (
                          <div
                            key={item.etiqueta}
                            className="pb-3 last:pb-0 border-b border-slate-200/65 last:border-b-0"
                          >
                            <dt
                              className="font-heading text-lg font-bold leading-snug"
                              style={{ color: theme.softText }}
                            >
                              <ScriptureText text={item.etiqueta} />
                            </dt>
                            <dd className="mt-1 text-sm sm:text-[15px] leading-relaxed text-slate-700">
                              <ScriptureText text={item.detalle} />
                            </dd>
                          </div>
                        ))}
                      </dl>
                    )}
                  </div>
                </section>
              );
            })}
          </div>
        </div>

        {/* 3D Dark Reflection Card */}
        <section className="card-3d-dark mt-8 rounded-3xl p-6 sm:p-9 text-white">
          <div className="flex items-center gap-2.5 text-amber-300 mb-4">
            <MessageSquareHeart className="h-5 w-5 shrink-0" />
            <h3 className="heading-sculpted-dark text-2xl sm:text-3xl text-amber-200">
              Reflexión y aplicación personal
            </h3>
          </div>
          <p className="prose-elevated-dark">
            <ScriptureText text={leccion.reflexion} variant="dark" />
          </p>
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

        {/* Supplemental Biblical Dictionary & Expository Commentary */}
        <LessonBiblicalDepth
          leccionId={leccion.id}
          profundizacion={profundizacion}
        />

        {/* Practical Examples & Lesson Resources */}
        <LessonEnrichment enriquecimiento={enriquecimiento} />

        {/* Scholarly Footnote / Source Attribution */}
        <aside
          aria-label="Notas al pie y fuentes de esta lección"
          className="mt-10 rounded-2xl border border-slate-200/90 bg-slate-50/90 px-5 py-4 text-xs leading-relaxed text-slate-600"
        >
          <p className="font-bold uppercase tracking-wider text-[10px] text-slate-500 mb-1.5">
            Nota al pie · Fuentes y referencias de esta lección
          </p>
          <p>
            <strong className="font-semibold text-slate-700">
              Referencia expositiva principal:
            </strong>{' '}
            {leccion.ministro}
            {leccion.id === '1-1' ? ' (con aporte temático de Dante Gebel)' : ''}.
          </p>
          {profundizacion?.referenciaObra && (
            <p className="mt-1">
              <strong className="font-semibold text-slate-700">
                Obras bíblicas de consulta:
              </strong>{' '}
              {profundizacion.referenciaObra}
            </p>
          )}
        </aside>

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

      {/* Floating Mini Audio Control Bar while full-lesson narration is active */}
      {isLessonAudioActive && (
        <div
          role="region"
          aria-label="Reproductor de lección completa"
          className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 w-[calc(100%-2rem)] max-w-xl rounded-2xl border border-slate-700/80 bg-slate-900/95 text-white shadow-2xl backdrop-blur-md px-4 py-3"
        >
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-amber-400/20 text-amber-300">
                {isLoading ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Volume2 className="h-4 w-4" />
                )}
              </span>
              <div className="min-w-0">
                <p className="text-xs font-bold text-white truncate">
                  {leccion.titulo}
                </p>
                <p className="text-[11px] text-slate-300 tabular-nums">
                  {isLoading
                    ? 'Preparando audio...'
                    : isPaused
                      ? `En pausa · ${progress}%`
                      : `Reproduciendo lección · ${progress}%`}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              {!isLoading && (
                <button
                  type="button"
                  onClick={() => (isPlaying ? pause() : resume())}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-amber-400 text-slate-950 hover:bg-amber-300 transition-colors cursor-pointer"
                  aria-label={isPlaying ? 'Pausar lección' : 'Reanudar lección'}
                  title={isPlaying ? 'Pausar' : 'Reanudar'}
                >
                  {isPlaying ? (
                    <Pause className="h-4 w-4 fill-current" />
                  ) : (
                    <Play className="h-4 w-4 fill-current" />
                  )}
                </button>
              )}
              <button
                type="button"
                onClick={stop}
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-slate-800 text-slate-200 hover:bg-slate-700 hover:text-white transition-colors cursor-pointer"
                aria-label="Detener reproducción"
                title="Detener"
              >
                <Square className="h-3.5 w-3.5 fill-current" />
              </button>
            </div>
          </div>
          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-700">
            <div
              className="h-full rounded-full bg-amber-400 transition-all duration-300"
              style={{ width: `${isLoading ? 12 : progress}%` }}
            />
          </div>
        </div>
      )}
    </div>
  );
}

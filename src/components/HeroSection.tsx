import { ArrowRight, BookOpen, Globe, GraduationCap, Layers } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useProgress } from '../context/ProgressContext';
import type { Curso } from '../types/course';
import { PWAInstallButton } from './PWAInstallButton';

interface HeroSectionProps {
  curso: Curso;
  totalLecciones: number;
  totalRecursos: number;
}

export function HeroSection({
  curso,
  totalLecciones,
  totalRecursos,
}: HeroSectionProps) {
  const { completadas, ultimaLeccionVisitada } = useProgress();
  const [imgFailed, setImgFailed] = useState(false);

  let targetUrl = '/nivel/1/leccion/1-1';
  if (ultimaLeccionVisitada?.nivelId && ultimaLeccionVisitada?.leccionId) {
    targetUrl = `/nivel/${ultimaLeccionVisitada.nivelId}/leccion/${ultimaLeccionVisitada.leccionId}`;
  } else {
    for (const nivel of curso.niveles) {
      const nextPending = nivel.lecciones.find((l) => !completadas.includes(l.id));
      if (nextPending) {
        targetUrl = `/nivel/${nivel.id}/leccion/${nextPending.id}`;
        break;
      }
    }
  }

  const hasStarted = Boolean(ultimaLeccionVisitada) || completadas.length > 0;

  return (
    <section className="relative overflow-hidden bg-slate-950 text-white border-b-4 border-amber-500/80">
      <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950">
        {!imgFailed && (
          <img
            src={curso.imagenHero}
            alt="Biblia abierta sobre un atril en un santuario iluminado por la luz de la mañana"
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="h-full w-full object-cover object-center opacity-35 mix-blend-luminosity"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950/92 via-slate-900/82 to-indigo-950/78" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-slate-950/35" />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 pt-12 pb-12 sm:pt-16 sm:pb-16 md:py-20">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-amber-200 tracking-wide">
            <GraduationCap className="h-4 w-4 text-amber-300 shrink-0" />
            <span>Programa de Formación Integral</span>
            <span aria-hidden="true" className="text-amber-300/50">
              ·
            </span>
            <span className="text-slate-300">Seminario Ministerial</span>
          </div>

          <h1 className="mt-4 font-heading text-4xl sm:text-6xl md:text-7xl font-bold leading-[1.04] text-white drop-shadow-sm">
            {curso.titulo}
          </h1>

          <p className="mt-3 font-scripture text-xl sm:text-3xl text-amber-100/95">
            {curso.subtitulo}
          </p>

          <p className="mt-4 max-w-2xl text-sm sm:text-base md:text-lg leading-relaxed text-slate-200/90">
            {curso.descripcion}
          </p>

          {/* Original 3 highlight metrics with icons */}
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-xs sm:text-sm text-slate-200 tabular-nums">
            <div className="flex items-center gap-2">
              <Layers className="h-4 w-4 sm:h-5 sm:w-5 text-amber-300 shrink-0" />
              <span className="font-medium">
                {curso.niveles.length} niveles estructurados
              </span>
            </div>
            <div className="flex items-center gap-2">
              <BookOpen className="h-4 w-4 sm:h-5 sm:w-5 text-amber-300 shrink-0" />
              <span className="font-medium">
                {totalLecciones} lecciones profundas
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Globe className="h-4 w-4 sm:h-5 sm:w-5 text-emerald-400 shrink-0" />
              <span className="font-medium">
                100% en español · {totalRecursos} recursos Drive
              </span>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <Link
              to={targetUrl}
              className="btn-3d inline-flex items-center gap-2 rounded-xl bg-amber-400 border-b-[3px] border-amber-700 px-7 py-3.5 text-sm sm:text-base font-bold text-slate-950 hover:bg-amber-300 whitespace-nowrap shrink-0 min-h-[46px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300"
            >
              <span>
                {hasStarted ? 'Continuar formación' : 'Comenzar formación'}
              </span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <PWAInstallButton variant="hero" />
          </div>
        </div>
      </div>
    </section>
  );
}

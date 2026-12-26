import { ArrowRight, CheckCircle2, StickyNote } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useProgress } from '../context/ProgressContext';
import type { Leccion } from '../types/course';
import { getLevelTheme } from '../utils/levelThemes';

interface LessonCardProps {
  leccion: Leccion;
  nivelId: number;
  index: number;
}

export function LessonCard({ leccion, nivelId, index }: LessonCardProps) {
  const { estaCompletada, notas } = useProgress();
  const completed = estaCompletada(leccion.id);
  const hasNote = Boolean(notas[leccion.id]?.trim());
  const theme = getLevelTheme(nivelId);

  return (
    <Link
      to={`/nivel/${nivelId}/leccion/${leccion.id}`}
      className="card-3d card-3d-interactive group flex flex-col justify-between rounded-2xl p-5 sm:p-6"
    >
      <div>
        <div className="flex items-start gap-3.5">
          <div
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl font-mono text-sm font-bold text-white tabular-nums shadow-sm"
            style={{
              background: completed
                ? 'linear-gradient(180deg, #10b981 0%, #047857 100%)'
                : theme.gradient,
              borderBottom: `2px solid ${completed ? '#065f46' : theme.bevel}`,
            }}
          >
            {completed ? (
              <CheckCircle2 className="h-5 w-5" />
            ) : (
              String(index + 1).padStart(2, '0')
            )}
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-slate-500">
              <span className="font-medium text-slate-600 tabular-nums">
                Lección {index + 1}
              </span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">
                {leccion.secciones.length} puntos
              </span>
              {completed && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="font-semibold text-emerald-700">Completada</span>
                </>
              )}
              {hasNote && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1 text-amber-700 font-semibold">
                    <StickyNote className="h-3 w-3" />
                    Con nota
                  </span>
                </>
              )}
            </div>
            <h3 className="mt-1.5 font-heading text-xl font-bold leading-snug text-slate-900 group-hover:text-slate-950 transition-colors drop-shadow-2xs">
              {leccion.titulo}
            </h3>
            <p className="mt-1 text-sm text-slate-600 line-clamp-2">
              {leccion.subtitulo}
            </p>
          </div>
        </div>
      </div>

      <div className="mt-4 pt-3.5 border-t border-slate-200/70 flex items-center justify-between gap-3">
        <p className="truncate scripture-ornate-card !text-red-700 text-[15px]">
          {leccion.versiculo}
        </p>
        <ArrowRight className="h-4 w-4 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-slate-900" />
      </div>
    </Link>
  );
}

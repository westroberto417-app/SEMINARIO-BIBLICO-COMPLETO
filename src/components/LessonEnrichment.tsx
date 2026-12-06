import { ArrowUpRight, Lightbulb } from 'lucide-react';
import type { EnriquecimientoLeccion } from '../types/course';
import { getResourceIcon, getResourceLabel } from '../utils/resourceHelpers';
import { AudioPlayerButton } from './AudioPlayerButton';

interface LessonEnrichmentProps {
  enriquecimiento: EnriquecimientoLeccion | null;
}

export function LessonEnrichment({ enriquecimiento }: LessonEnrichmentProps) {
  if (!enriquecimiento) return null;
  const { ejemplos = [], recursos = [] } = enriquecimiento;
  if (ejemplos.length === 0 && recursos.length === 0) return null;

  return (
    <div className="mt-10 space-y-10">
      {ejemplos.length > 0 && (
        <section className="panel-3d rounded-3xl p-6 sm:p-9">
          <div className="flex items-center gap-2.5 text-slate-900">
            <Lightbulb className="h-5 w-5 text-amber-600 shrink-0" />
            <h3 className="heading-sculpted text-2xl sm:text-3xl">
              Ejemplos prácticos y aplicaciones
            </h3>
          </div>
          <div className="mt-6 divide-y divide-slate-200/75">
            {ejemplos.map((ej, idx) => (
              <div key={idx} className={idx === 0 ? 'pb-6' : 'py-6 last:pb-0'}>
                <div className="flex flex-wrap items-start justify-between gap-3 mb-2">
                  <h4 className="heading-sculpted text-xl text-slate-900">
                    <span className="font-mono text-xs sm:text-sm font-bold text-amber-700 mr-2 tabular-nums">
                      {String(idx + 1).padStart(2, '0')}.
                    </span>
                    {ej.titulo}
                  </h4>
                  <AudioPlayerButton
                    id={`ejemplo-${idx}-${ej.titulo.slice(0, 16)}`}
                    title={ej.titulo}
                    text={ej.contenido}
                    compact
                  />
                </div>
                <p className="prose-elevated">{ej.contenido}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {recursos.length > 0 && (
        <section>
          <h3 className="heading-sculpted text-2xl sm:text-3xl text-slate-900 mb-4">
            Recursos complementarios de esta lección
          </h3>
          <div className="grid gap-4 sm:grid-cols-2">
            {recursos.map((recurso, idx) => {
              const Icon = getResourceIcon(recurso.tipo);
              return (
                <a
                  key={`${recurso.url}-${idx}`}
                  href={recurso.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="card-3d card-3d-interactive group flex items-start justify-between gap-3 rounded-2xl p-4 sm:p-5"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-amber-800">
                      <Icon className="h-3.5 w-3.5 shrink-0" />
                      <span>{getResourceLabel(recurso.tipo)}</span>
                    </div>
                    <h4 className="mt-1.5 text-sm font-bold text-slate-900 leading-snug">
                      {recurso.titulo}
                    </h4>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">
                      {recurso.descripcion}
                    </p>
                  </div>
                  <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-slate-900" />
                </a>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}

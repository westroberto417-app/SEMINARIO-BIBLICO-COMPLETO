import { BookMarked, BookOpenCheck, ChevronDown, LibraryBig, Sparkles } from 'lucide-react';
import { useState } from 'react';
import type { ProfundizacionBiblica } from '../data/biblicalCommentaryData';
import { ScriptureText } from '../utils/highlightScripture';

interface LessonBiblicalDepthProps {
  leccionId: string;
  profundizacion: ProfundizacionBiblica | null;
}

export function LessonBiblicalDepth({
  leccionId,
  profundizacion,
}: LessonBiblicalDepthProps) {
  const [expanded, setExpanded] = useState(true);

  if (!profundizacion) return null;

  const { glosario, comentario, versiculosComplementarios } = profundizacion;

  return (
    <section
      aria-labelledby={`profundizacion-heading-${leccionId}`}
      className="panel-3d mt-10 rounded-3xl overflow-hidden border border-amber-200/80"
    >
      {/* Header bar */}
      <div className="bg-gradient-to-r from-amber-50/90 via-stone-50 to-amber-50/60 px-6 sm:px-9 py-5 border-b border-amber-200/70 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-600 text-white shadow-sm mt-0.5">
            <LibraryBig className="h-5 w-5" />
          </div>
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-amber-800">
              Material suplementario de estudio
            </p>
            <h3
              id={`profundizacion-heading-${leccionId}`}
              className="heading-sculpted text-2xl sm:text-3xl text-slate-900 leading-tight"
            >
              Diccionario y Comentario Bíblico
            </h3>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          aria-expanded={expanded}
          className="inline-flex items-center gap-1.5 rounded-xl border border-amber-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-amber-50 hover:text-amber-900 transition-colors cursor-pointer shadow-2xs"
        >
          <span>{expanded ? 'Ocultar aporte' : 'Mostrar aporte'}</span>
          <ChevronDown
            className={`h-4 w-4 transition-transform duration-200 ${
              expanded ? 'rotate-180' : ''
            }`}
          />
        </button>
      </div>

      {expanded && (
        <div className="p-6 sm:p-9 space-y-8">
          {/* 1. Diccionario Bíblico / Términos clave */}
          <div>
            <div className="flex items-center gap-2 text-slate-900 mb-4">
              <BookMarked className="h-4.5 w-4.5 text-amber-700 shrink-0" />
              <h4 className="font-heading text-xl sm:text-2xl font-bold">
                Definiciones y términos clave
              </h4>
            </div>

            <div className="grid gap-4 sm:grid-cols-1">
              {glosario.map((item) => (
                <div
                  key={item.termino}
                  className="card-3d rounded-2xl p-4 sm:p-5 bg-stone-50/70 border border-stone-200/80"
                >
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <dt className="font-heading text-lg sm:text-xl font-bold text-slate-950">
                      {item.termino}
                    </dt>
                    {item.raizOriginal && (
                      <span className="font-mono text-[11px] font-medium text-amber-900/90 bg-amber-100/80 border border-amber-200/80 rounded-md px-2 py-0.5">
                        {item.raizOriginal}
                      </span>
                    )}
                  </div>
                  <dd className="mt-2 text-sm sm:text-[15px] leading-relaxed text-slate-700">
                    <ScriptureText text={item.definicion} />
                  </dd>
                </div>
              ))}
            </div>
          </div>

          {/* 2. Comentario Bíblico Expositivo */}
          <div className="pt-6 border-t border-slate-200/80">
            <div className="flex items-center gap-2 text-slate-900 mb-3">
              <BookOpenCheck className="h-4.5 w-4.5 text-amber-700 shrink-0" />
              <h4 className="font-heading text-xl sm:text-2xl font-bold">
                {comentario.titulo}
              </h4>
            </div>

            <div className="space-y-3.5">
              <p className="prose-elevated">
                <ScriptureText text={comentario.contexto} />
              </p>
              <div className="rounded-2xl border-l-4 border-amber-500 bg-amber-50/60 px-4 sm:px-5 py-3.5">
                <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-900 mb-1">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>Claridad doctrinal y práctica</span>
                </p>
                <p className="text-sm sm:text-[15px] leading-relaxed text-slate-800">
                  <ScriptureText text={comentario.aplicacionDoctrinal} />
                </p>
              </div>
            </div>
          </div>

          {/* 3. Versículos complementarios */}
          {versiculosComplementarios.length > 0 && (
            <div className="pt-6 border-t border-slate-200/80">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
                Pasajes bíblicos para ampliar este estudio
              </h4>
              <div className="grid gap-3 sm:grid-cols-3">
                {versiculosComplementarios.map((ref) => (
                  <div
                    key={ref.cita}
                    className="rounded-xl border border-slate-200/90 bg-white p-3.5 shadow-2xs"
                  >
                    <p className="font-heading text-base font-bold text-red-700">
                      {ref.cita}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">
                      <ScriptureText text={ref.aporte} />
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </section>
  );
}

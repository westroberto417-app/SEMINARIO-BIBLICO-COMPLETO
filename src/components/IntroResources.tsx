import { ArrowUpRight, Library } from 'lucide-react';
import { useState } from 'react';
import { RECURSOS_GENERALES } from '../data/resourcesData';
import { getResourceIcon, getResourceLabel } from '../utils/resourceHelpers';
import { CourseLibraryModal } from './CourseLibraryModal';

export function IntroResources() {
  const [libraryOpen, setLibraryOpen] = useState(false);

  return (
    <section className="py-10 sm:py-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-indigo-100 text-indigo-700 shadow-xs">
                <Library className="h-5 w-5" />
              </div>
              <h2 className="font-heading text-2xl sm:text-4xl font-bold text-slate-900">
                Materiales de Introducción
              </h2>
            </div>
            <p className="mt-2 text-sm sm:text-base text-slate-600">
              Recursos de bienvenida y guías pedagógicas para orientarte antes de
              comenzar el recorrido formativo.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setLibraryOpen(true)}
            className="inline-flex items-center gap-2 text-sm font-semibold text-indigo-700 hover:text-indigo-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-auto"
          >
            <Library className="h-4 w-4" />
            <span>Ver biblioteca del curso</span>
          </button>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {RECURSOS_GENERALES.map((recurso, idx) => {
            const Icon = getResourceIcon(recurso.tipo);
            const isFolder = recurso.tipo === 'carpeta';
            return (
              <a
                key={`${recurso.url}-${idx}`}
                href={recurso.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`card-3d card-3d-interactive group flex items-start gap-4 rounded-2xl p-4 sm:p-5 ${
                  isFolder ? 'card-3d-amber' : ''
                }`}
              >
                <span
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl shadow-xs transition-all duration-200 ${
                    isFolder
                      ? 'bg-amber-100 text-amber-800 group-hover:bg-amber-600 group-hover:text-white'
                      : recurso.tipo === 'video'
                        ? 'bg-sky-50 text-sky-700 group-hover:bg-sky-600 group-hover:text-white'
                        : recurso.tipo === 'audio'
                          ? 'bg-emerald-50 text-emerald-700 group-hover:bg-emerald-600 group-hover:text-white'
                          : 'bg-indigo-50 text-indigo-700 group-hover:bg-indigo-600 group-hover:text-white'
                  }`}
                >
                  <Icon className="h-5 w-5" />
                </span>

                <div className="min-w-0 flex-1">
                  <span
                    className={`block text-xs font-semibold ${
                      isFolder ? 'text-amber-800' : 'text-slate-500'
                    }`}
                  >
                    {getResourceLabel(recurso.tipo)}
                  </span>
                  <h3 className="mt-0.5 text-sm sm:text-base font-bold text-slate-900 group-hover:text-indigo-700 transition-colors leading-snug">
                    {recurso.titulo}
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {recurso.descripcion}
                  </p>
                </div>

                <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-indigo-600" />
              </a>
            );
          })}
        </div>
      </div>

      <CourseLibraryModal
        isOpen={libraryOpen}
        onClose={() => setLibraryOpen(false)}
        initialFilter="all"
      />
    </section>
  );
}

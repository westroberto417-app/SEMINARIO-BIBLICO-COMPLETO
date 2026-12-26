import { ArrowUpRight, Library } from 'lucide-react';
import { useMemo, useState } from 'react';
import { RECURSOS_POR_NIVEL } from '../data/resourcesData';
import type { TipoRecurso } from '../types/course';
import { getLevelTheme } from '../utils/levelThemes';
import {
  getResourceFilterLabel,
  getResourceIcon,
  getResourceLabel,
} from '../utils/resourceHelpers';
import { CourseLibraryModal, type LibrarySectionFilter } from './CourseLibraryModal';

interface LevelResourcesProps {
  nivelId: number;
  nivelTitulo: string;
}

export function LevelResources({ nivelId, nivelTitulo }: LevelResourcesProps) {
  const recursos = RECURSOS_POR_NIVEL[nivelId] || [];
  const [filter, setFilter] = useState<'all' | TipoRecurso>('all');
  const [libraryOpen, setLibraryOpen] = useState(false);
  const theme = getLevelTheme(nivelId);

  const availableTypes = useMemo(() => {
    return Array.from(new Set(recursos.map((r) => r.tipo)));
  }, [recursos]);

  const filtered = useMemo(() => {
    if (filter === 'all') return recursos;
    return recursos.filter((r) => r.tipo === filter);
  }, [recursos, filter]);

  if (recursos.length === 0) return null;

  const initialSection: LibrarySectionFilter =
    nivelId >= 1 && nivelId <= 4
      ? (String(nivelId) as LibrarySectionFilter)
      : 'all';

  return (
    <section id="recursos" className="mt-14 pt-10 border-t border-slate-300/80">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
        <div>
          <h2 className="font-heading text-2xl sm:text-3xl font-bold text-slate-900">
            Materiales y recursos del nivel
          </h2>
          <p className="mt-1.5 text-sm text-slate-600 tabular-nums">
            {recursos.length} archivos integrados para profundizar en {nivelTitulo}:
            manuales PDF, audios, videos y presentaciones.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setLibraryOpen(true)}
          className="btn-3d inline-flex items-center gap-2 rounded-xl bg-slate-900 border-b-[3px] border-slate-950 px-4 py-2.5 text-xs font-semibold text-white hover:bg-slate-800 self-start sm:self-auto whitespace-nowrap shrink-0 min-h-[42px] cursor-pointer"
        >
          <Library className="h-4 w-4" />
          <span>Ver biblioteca del curso</span>
        </button>
      </div>

      {availableTypes.length > 1 && (
        <div
          className="mb-6 flex flex-wrap items-center gap-1 rounded-xl border border-slate-300/70 bg-white/80 p-1 w-fit shadow-xs"
          role="tablist"
          aria-label="Filtrar recursos por tipo"
        >
          <button
            type="button"
            role="tab"
            aria-selected={filter === 'all'}
            onClick={() => setFilter('all')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 tabular-nums min-h-[36px] ${
              filter === 'all'
                ? 'bg-slate-900 text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Todos ({recursos.length})
          </button>
          {availableTypes.map((tipo) => {
            const count = recursos.filter((r) => r.tipo === tipo).length;
            const active = filter === tipo;
            return (
              <button
                key={tipo}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(tipo)}
                style={active ? { backgroundColor: theme.solid } : undefined}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 tabular-nums min-h-[36px] ${
                  active
                    ? 'text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {getResourceFilterLabel(tipo)} ({count})
              </button>
            );
          })}
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        {filtered.map((recurso, idx) => {
          const Icon = getResourceIcon(recurso.tipo);
          return (
            <a
              key={`${recurso.url}-${idx}`}
              href={recurso.url}
              target="_blank"
              rel="noopener noreferrer"
              className="card-3d card-3d-interactive group flex items-start justify-between gap-4 rounded-xl p-4 sm:p-5"
            >
              <div className="min-w-0">
                <div
                  className="flex items-center gap-1.5 text-xs font-semibold"
                  style={{ color: theme.softText }}
                >
                  <Icon className="h-3.5 w-3.5 shrink-0" />
                  <span>{getResourceLabel(recurso.tipo)}</span>
                </div>
                <h3 className="mt-1.5 text-sm font-bold text-slate-900 leading-snug">
                  {recurso.titulo}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">
                  {recurso.descripcion}
                </p>
              </div>
              <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-slate-900" />
            </a>
          );
        })}
      </div>

      <CourseLibraryModal
        isOpen={libraryOpen}
        onClose={() => setLibraryOpen(false)}
        initialFilter={initialSection}
      />
    </section>
  );
}

import {
  ArrowUpRight,
  Library,
  Search,
  ShieldCheck,
  X,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { RECURSOS_GENERALES, RECURSOS_POR_NIVEL } from '../data/resourcesData';
import type { RecursoMultimedia, TipoRecurso } from '../types/course';
import {
  getResourceFilterLabel,
  getResourceIcon,
  getResourceLabel,
} from '../utils/resourceHelpers';

export type LibrarySectionFilter = 'all' | 'intro' | '1' | '2' | '3' | '4';

interface CourseLibraryModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialFilter?: LibrarySectionFilter;
}

interface CuratedLibraryItem extends RecursoMultimedia {
  sections: Exclude<LibrarySectionFilter, 'all'>[];
}

const SECTION_LABELS: Record<LibrarySectionFilter, string> = {
  all: 'Todos',
  intro: 'Introducción',
  '1': 'Nivel 1',
  '2': 'Nivel 2',
  '3': 'Nivel 3',
  '4': 'Nivel 4',
};

const SECTION_ORDER: LibrarySectionFilter[] = ['all', 'intro', '1', '2', '3', '4'];

/** Defense-in-depth: never expose raw Drive folder URLs in the curated library. */
function isAllowedIndividualFileUrl(url: string): boolean {
  const lower = url.toLowerCase();
  if (lower.includes('/folders/') || lower.includes('drive.google.com/drive/')) {
    return false;
  }
  return true;
}

function buildCuratedItems(): CuratedLibraryItem[] {
  const map = new Map<string, CuratedLibraryItem>();

  const addEntry = (
    recurso: RecursoMultimedia,
    section: Exclude<LibrarySectionFilter, 'all'>,
  ) => {
    if (recurso.tipo === 'carpeta' || !isAllowedIndividualFileUrl(recurso.url)) {
      return;
    }
    const existing = map.get(recurso.url);
    if (existing) {
      if (!existing.sections.includes(section)) {
        existing.sections.push(section);
      }
      return;
    }
    map.set(recurso.url, {
      ...recurso,
      sections: [section],
    });
  };

  for (const r of RECURSOS_GENERALES) {
    addEntry(r, 'intro');
  }

  (['1', '2', '3', '4'] as const).forEach((lvl) => {
    const list = RECURSOS_POR_NIVEL[Number(lvl)] || [];
    for (const r of list) {
      addEntry(r, lvl);
    }
  });

  return Array.from(map.values());
}

export function CourseLibraryModal({
  isOpen,
  onClose,
  initialFilter = 'all',
}: CourseLibraryModalProps) {
  const [sectionFilter, setSectionFilter] = useState<LibrarySectionFilter>(initialFilter);
  const [typeFilter, setTypeFilter] = useState<'all' | TipoRecurso>('all');
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (isOpen) {
      setSectionFilter(initialFilter);
      setTypeFilter('all');
      setQuery('');
    }
  }, [isOpen, initialFilter]);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  const allItems = useMemo(() => buildCuratedItems(), []);

  const sectionItems = useMemo(() => {
    if (sectionFilter === 'all') return allItems;
    return allItems.filter((item) => item.sections.includes(sectionFilter));
  }, [allItems, sectionFilter]);

  const availableTypes = useMemo(() => {
    return Array.from(new Set(sectionItems.map((r) => r.tipo)));
  }, [sectionItems]);

  const filteredItems = useMemo(() => {
    const normalizedQuery = query
      .trim()
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '');

    return sectionItems.filter((item) => {
      if (typeFilter !== 'all' && item.tipo !== typeFilter) return false;
      if (!normalizedQuery) return true;
      const haystack = `${item.titulo} ${item.descripcion} ${getResourceLabel(item.tipo)}`
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '');
      return haystack.includes(normalizedQuery);
    });
  }, [sectionItems, typeFilter, query]);

  if (!isOpen) return null;

  const countForSection = (sec: LibrarySectionFilter) => {
    if (sec === 'all') return allItems.length;
    return allItems.filter((i) => i.sections.includes(sec)).length;
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-xs p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="course-library-title"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 bg-white px-5 py-4 sm:px-6 sm:py-5">
          <div className="min-w-0">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-indigo-100 text-indigo-700">
                <Library className="h-5 w-5" />
              </span>
              <h2
                id="course-library-title"
                className="font-heading text-xl sm:text-2xl font-bold text-slate-900"
              >
                Biblioteca del curso
              </h2>
            </div>
            <p className="mt-1.5 flex items-center gap-1.5 text-xs sm:text-sm text-slate-600">
              <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-600" />
              <span>
                Biblioteca exclusiva: solo se muestran los {allItems.length} archivos
                individuales seleccionados para las lecciones.
              </span>
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar biblioteca del curso"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Filters */}
        <div className="border-b border-slate-200 bg-white/80 px-5 py-3.5 sm:px-6 space-y-3">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar manuales, audios, videos o presentaciones del curso..."
              className="w-full rounded-xl border border-slate-300 bg-white py-2.5 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            />
          </div>

          <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Filtrar por nivel">
            {SECTION_ORDER.map((sec) => {
              const active = sectionFilter === sec;
              return (
                <button
                  key={sec}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setSectionFilter(sec);
                    setTypeFilter('all');
                  }}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap tabular-nums ${
                    active
                      ? 'bg-slate-900 text-white shadow-xs'
                      : 'border border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-900'
                  }`}
                >
                  {SECTION_LABELS[sec]} ({countForSection(sec)})
                </button>
              );
            })}
          </div>

          {availableTypes.length > 1 && (
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="mr-1 text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                Formato:
              </span>
              <button
                type="button"
                onClick={() => setTypeFilter('all')}
                className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer ${
                  typeFilter === 'all'
                    ? 'bg-indigo-600 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900'
                }`}
              >
                Todos
              </button>
              {availableTypes.map((tipo) => (
                <button
                  key={tipo}
                  type="button"
                  onClick={() => setTypeFilter(tipo)}
                  className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer ${
                    typeFilter === tipo
                      ? 'bg-indigo-600 text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900'
                  }`}
                >
                  {getResourceFilterLabel(tipo)}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* File list */}
        <div className="flex-1 overflow-y-auto px-5 py-4 sm:px-6 sm:py-5">
          {filteredItems.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center">
              <p className="text-sm font-semibold text-slate-700">
                No se encontraron materiales con ese filtro.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setTypeFilter('all');
                  setSectionFilter('all');
                }}
                className="mt-3 text-xs font-semibold text-indigo-700 hover:text-indigo-900 underline cursor-pointer"
              >
                Mostrar todos los archivos del curso
              </button>
            </div>
          ) : (
            <div className="grid gap-3 sm:grid-cols-2">
              {filteredItems.map((item) => {
                const Icon = getResourceIcon(item.tipo);
                const iconTone =
                  item.tipo === 'video'
                    ? 'bg-sky-50 text-sky-700 group-hover:bg-sky-600 group-hover:text-white'
                    : item.tipo === 'audio'
                      ? 'bg-emerald-50 text-emerald-700 group-hover:bg-emerald-600 group-hover:text-white'
                      : 'bg-indigo-50 text-indigo-700 group-hover:bg-indigo-600 group-hover:text-white';

                return (
                  <a
                    key={item.url}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-start gap-3.5 rounded-xl border border-slate-200 bg-white p-4 shadow-xs transition-all hover:border-indigo-300 hover:shadow-md"
                  >
                    <span
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors ${iconTone}`}
                    >
                      <Icon className="h-4 w-4" />
                    </span>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] font-semibold text-slate-500">
                        <span>{getResourceLabel(item.tipo)}</span>
                        {sectionFilter === 'all' && (
                          <span className="text-indigo-700">
                            · {item.sections.map((s) => SECTION_LABELS[s]).join(', ')}
                          </span>
                        )}
                      </div>
                      <h3 className="mt-0.5 text-sm font-bold text-slate-900 group-hover:text-indigo-700 transition-colors leading-snug">
                        {item.titulo}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600">
                        {item.descripcion}
                      </p>
                    </div>

                    <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-indigo-600" />
                  </a>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

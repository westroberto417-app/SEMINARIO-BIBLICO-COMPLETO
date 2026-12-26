import { ArrowRight, CheckCircle2, Search, X } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useProgress } from '../context/ProgressContext';
import { CURSO_DATA } from '../data/courseData';
import { getSectionExpansion } from '../data/expansions';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface SearchHit {
  nivelId: number;
  nivelTitulo: string;
  leccionId: string;
  titulo: string;
  subtitulo: string;
  ministro: string;
  versiculo: string;
}

export function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const { estaCompletada } = useProgress();

  useEffect(() => {
    if (!isOpen) {
      setQuery('');
      return;
    }
    const timer = setTimeout(() => inputRef.current?.focus(), 40);
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, onClose]);

  const results = useMemo<SearchHit[]>(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    const hits: SearchHit[] = [];
    for (const nivel of CURSO_DATA.niveles) {
      for (const leccion of nivel.lecciones) {
        const match =
          leccion.titulo.toLowerCase().includes(q) ||
          leccion.subtitulo.toLowerCase().includes(q) ||
          leccion.ministro.toLowerCase().includes(q) ||
          leccion.versiculo.toLowerCase().includes(q) ||
          leccion.introduccion.toLowerCase().includes(q) ||
          leccion.secciones.some((s, idx) => {
            if (
              s.titulo.toLowerCase().includes(q) ||
              s.contenido.toLowerCase().includes(q)
            ) {
              return true;
            }
            const exp = getSectionExpansion(leccion.id, idx);
            if (!exp) return false;
            return (
              exp.parrafos.some((p) => p.toLowerCase().includes(q)) ||
              (exp.desglose?.some(
                (d) =>
                  d.etiqueta.toLowerCase().includes(q) ||
                  d.detalle.toLowerCase().includes(q)
              ) ??
                false)
            );
          });
        if (match) {
          hits.push({
            nivelId: nivel.id,
            nivelTitulo: nivel.titulo,
            leccionId: leccion.id,
            titulo: leccion.titulo,
            subtitulo: leccion.subtitulo,
            ministro: leccion.ministro,
            versiculo: leccion.versiculo,
          });
        }
      }
    }
    return hits;
  }, [query]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center p-4 sm:p-6 md:pt-20"
      role="dialog"
      aria-modal="true"
      aria-label="Buscar lecciones"
    >
      <div
        className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="relative z-10 w-full max-w-2xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl">
        <div className="flex items-center gap-3 border-b border-slate-200 px-4 py-3.5">
          <Search className="h-5 w-5 shrink-0 text-slate-400" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar por tema, versículo o palabra clave..."
            className="w-full bg-transparent text-sm sm:text-base text-slate-900 placeholder:text-slate-400 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 transition-colors cursor-pointer"
            aria-label="Cerrar búsqueda"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-3">
          {!query.trim() ? (
            <div className="px-3 py-8 text-center">
              <p className="text-sm font-medium text-slate-700">
                Explora las 33 lecciones del seminario
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Prueba con términos como sanidad, salvación, gracia, perdón, Biblia o
                liderazgo.
              </p>
            </div>
          ) : results.length === 0 ? (
            <div className="px-3 py-8 text-center">
              <p className="text-sm font-medium text-slate-700">
                No se encontraron lecciones para «{query.trim()}»
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Intenta con otra palabra clave o navega directamente por los niveles.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              <p className="px-3 pb-2 text-xs text-slate-500 tabular-nums">
                {results.length}{' '}
                {results.length === 1 ? 'resultado encontrado' : 'resultados encontrados'}
              </p>
              {results.map((hit) => {
                const done = estaCompletada(hit.leccionId);
                return (
                  <Link
                    key={hit.leccionId}
                    to={`/nivel/${hit.nivelId}/leccion/${hit.leccionId}`}
                    onClick={onClose}
                    className="group flex items-start justify-between gap-4 rounded-xl px-3 py-3 transition-colors hover:bg-slate-50"
                  >
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-slate-500">
                        <span>Nivel {hit.nivelId}</span>
                        <span aria-hidden="true">·</span>
                        <span className="truncate">{hit.nivelTitulo}</span>
                        {done && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="inline-flex items-center gap-1 text-emerald-700 font-medium">
                              <CheckCircle2 className="h-3.5 w-3.5" />
                              Completada
                            </span>
                          </>
                        )}
                      </div>
                      <h4 className="mt-0.5 text-sm font-semibold text-slate-900 group-hover:text-amber-700 transition-colors">
                        {hit.titulo}
                      </h4>
                      <p className="mt-0.5 line-clamp-1 text-xs text-slate-600">
                        {hit.subtitulo}
                      </p>
                    </div>
                    <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-slate-300 transition-transform group-hover:translate-x-0.5 group-hover:text-slate-700" />
                  </Link>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

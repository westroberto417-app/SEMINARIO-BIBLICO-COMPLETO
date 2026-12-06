import { BookOpen, Heart, RotateCcw, ShieldCheck } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useProgress } from '../context/ProgressContext';
import { CURSO_DATA } from '../data/courseData';
import { PWAInstallButton } from './PWAInstallButton';
import { ResetProgressModal } from './ResetProgressModal';

export function Footer() {
  const { reiniciarProgreso, progresoTotal } = useProgress();
  const { hechas, total, porcentaje } = progresoTotal();
  const [resetOpen, setResetOpen] = useState(false);

  return (
    <footer className="border-t-4 border-slate-800 bg-slate-900 text-slate-400">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-12 md:py-16">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-400 text-slate-950 font-bold shadow-sm">
                <BookOpen className="h-5 w-5" />
              </div>
              <span className="font-heading text-2xl font-bold text-white">
                Capacitación Cristiana Bíblica
              </span>
            </div>
            <p className="text-sm leading-relaxed text-slate-300 max-w-md">
              Programa formativo ministerial compilado por los Pastores Esteban West y
              Jorgelina González, integrando las enseñanzas de reconocidos ministros y
              maestros bíblicos para la edificación y madurez de la iglesia de Cristo.
            </p>
            <div className="flex items-center gap-2 text-xs text-amber-300/90 pt-1">
              <ShieldCheck className="h-4 w-4 shrink-0" />
              <span>
                Aplicación limpia e independiente, sin anuncios ni marcas de agua
              </span>
            </div>
            <div className="pt-1">
              <PWAInstallButton variant="dark" />
            </div>
          </div>

          <div>
            <h4 className="font-heading text-lg font-bold text-white mb-4">
              Niveles del Curso
            </h4>
            <ul className="space-y-2.5 text-sm">
              {CURSO_DATA.niveles.map((nivel) => (
                <li key={nivel.id}>
                  <Link
                    to={`/nivel/${nivel.id}`}
                    className="text-slate-300 hover:text-amber-300 transition-colors"
                  >
                    Nivel {nivel.id}: {nivel.titulo}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-heading text-lg font-bold text-white mb-4">
              Tu Formación
            </h4>
            <div className="card-3d-dark rounded-xl p-4 space-y-3">
              <div className="flex items-center justify-between text-xs text-slate-300">
                <span>Lecciones completadas:</span>
                <span className="font-mono font-bold text-amber-300 tabular-nums">
                  {hechas} de {total}
                </span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-slate-700">
                <div
                  className="h-full rounded-full bg-emerald-400 transition-all duration-500"
                  style={{ width: `${porcentaje}%` }}
                />
              </div>
              <div className="flex items-center justify-between pt-1 text-xs">
                <span className="font-mono text-slate-400 tabular-nums">
                  {porcentaje}% avanzado
                </span>
                {hechas > 0 && (
                  <button
                    type="button"
                    onClick={() => setResetOpen(true)}
                    className="inline-flex items-center gap-1.5 rounded-md bg-slate-700/60 hover:bg-slate-700 px-2.5 py-1 text-xs font-medium text-slate-300 hover:text-red-400 transition-colors cursor-pointer"
                    title="Reiniciar recorrido del curso"
                  >
                    <RotateCcw className="h-3 w-3" />
                    <span>Reiniciar</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-slate-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            © {new Date().getFullYear()} Seminario Ministerial — Pastores Esteban West
            y Jorgelina González. Todos los derechos reservados.
          </p>
          <p className="flex items-center gap-1.5 text-slate-400">
            <span>Para la gloria de Dios</span>
            <Heart className="h-3.5 w-3.5 text-red-400 fill-red-400" />
          </p>
        </div>
      </div>

      <ResetProgressModal
        isOpen={resetOpen}
        onClose={() => setResetOpen(false)}
        onConfirm={reiniciarProgreso}
        leccionesCompletadas={hechas}
      />
    </footer>
  );
}

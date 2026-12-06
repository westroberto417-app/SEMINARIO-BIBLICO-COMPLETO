import { ArrowLeft, BookOpen } from 'lucide-react';
import { Link } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-6 py-20 text-center">
      <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-slate-900 text-amber-400">
        <BookOpen className="h-7 w-7" />
      </div>
      <h1 className="font-heading text-3xl font-bold text-slate-900">
        Página no encontrada
      </h1>
      <p className="mt-2 max-w-md text-sm sm:text-base text-slate-600">
        La lección o sección solicitada no se encuentra disponible. Puedes regresar a
        la página de inicio o explorar los niveles de formación.
      </p>
      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-800 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Volver al inicio</span>
        </Link>
        <Link
          to="/nivel/1"
          className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-50 transition-colors"
        >
          <span>Ir al Nivel 1</span>
        </Link>
      </div>
    </div>
  );
}

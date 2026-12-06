import { Download, Share, Smartphone, X } from 'lucide-react';
import { useState } from 'react';
import { usePWAInstall } from '../hooks/usePWAInstall';

interface PWAInstallButtonProps {
  variant?: 'hero' | 'light' | 'dark';
  fullWidth?: boolean;
}

export function PWAInstallButton({
  variant = 'hero',
  fullWidth = false,
}: PWAInstallButtonProps) {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showGuide, setShowGuide] = useState(false);

  if (isInstalled) return null;

  const baseClass =
    variant === 'hero'
      ? 'border border-white/25 bg-white/10 text-white hover:bg-white/20 backdrop-blur-xs'
      : variant === 'dark'
        ? 'border border-slate-700 bg-slate-800 text-slate-100 hover:bg-slate-700'
        : 'border border-slate-300 bg-white text-slate-800 hover:bg-slate-50';

  const handleClick = async () => {
    if (isInstallable) {
      await install();
    } else {
      setShowGuide(true);
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={handleClick}
        className={`inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 min-h-[44px] ${baseClass} ${
          fullWidth ? 'w-full' : ''
        }`}
      >
        {isIOS ? (
          <Share className="h-4 w-4 shrink-0" />
        ) : (
          <Download className="h-4 w-4 shrink-0" />
        )}
        <span>Instalar app</span>
      </button>

      {showGuide && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/65 backdrop-blur-xs"
          onClick={() => setShowGuide(false)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="pwa-guide-title"
        >
          <div
            className="panel-3d w-full max-w-md rounded-2xl p-6 text-slate-900"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-slate-900 text-amber-400">
                <Smartphone className="h-5 w-5" />
              </div>
              <button
                type="button"
                onClick={() => setShowGuide(false)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
                aria-label="Cerrar instrucciones"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <h3
              id="pwa-guide-title"
              className="mt-4 font-heading text-2xl font-bold text-slate-900"
            >
              Instalar en tu dispositivo
            </h3>
            <p className="mt-1.5 text-sm text-slate-600">
              Guarda <strong>Capacitación Cristiana Bíblica</strong> en tu pantalla de
              inicio para estudiar a pantalla completa y con acceso sin conexión.
            </p>

            {isIOS ? (
              <ol className="mt-4 space-y-2.5 rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700 list-decimal list-inside">
                <li>
                  Toca el botón <strong>Compartir</strong> en la barra inferior de
                  Safari.
                </li>
                <li>
                  Desliza y selecciona <strong>Agregar a inicio</strong>.
                </li>
                <li>
                  Confirma tocando <strong>Agregar</strong> arriba a la derecha.
                </li>
              </ol>
            ) : (
              <ol className="mt-4 space-y-2.5 rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700 list-decimal list-inside">
                <li>
                  Abre el menú de tu navegador (<strong>⋮</strong> en Chrome o Edge).
                </li>
                <li>
                  Selecciona <strong>Instalar aplicación</strong> o{' '}
                  <strong>Agregar a la pantalla principal</strong>.
                </li>
                <li>
                  Confirma para acceder como aplicación independiente.
                </li>
              </ol>
            )}

            <button
              type="button"
              onClick={() => setShowGuide(false)}
              className="mt-5 w-full rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-slate-800 transition-colors cursor-pointer"
            >
              Entendido
            </button>
          </div>
        </div>
      )}
    </>
  );
}

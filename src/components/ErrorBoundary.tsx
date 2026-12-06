import { AlertTriangle, RefreshCw } from 'lucide-react';
import { Component, type ErrorInfo, type ReactNode } from 'react';
import { FIREBASE_CONSOLE_DB_URL } from '../firebase';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  isQuotaError: boolean;
  message: string;
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = {
    hasError: false,
    isQuotaError: false,
    message: '',
  };

  static getDerivedStateFromError(error: Error): State {
    const raw = error?.message || '';
    const isQuota =
      raw.toLowerCase().includes('quota exceeded') ||
      raw.includes('resource-exhausted');

    let friendly = 'Ocurrió un error inesperado al cargar la aplicación.';
    if (isQuota) {
      friendly =
        'Se alcanzó el límite diario gratuito de Firebase Firestore. La cuota se restablece al día siguiente (medianoche hora del Pacífico).';
    } else if (raw.includes('Missing or insufficient permissions')) {
      friendly =
        'No tenés permisos suficientes para realizar esta operación en la base de datos.';
    }

    return {
      hasError: true,
      isQuotaError: isQuota,
      message: friendly,
    };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('ErrorBoundary capturó un error:', error, info.componentStack);
  }

  render() {
    if (!this.state.hasError) {
      return this.props.children;
    }

    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-950 px-4 py-12">
        <div className="panel-3d w-full max-w-md rounded-2xl bg-white p-8 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-100 text-amber-700 shadow-inner">
            <AlertTriangle className="h-7 w-7" />
          </div>
          <h1 className="font-heading text-2xl font-bold text-slate-900">
            Hubo un inconveniente
          </h1>
          <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
            {this.state.message}
          </p>
          {this.state.isQuotaError && (
            <a
              href={FIREBASE_CONSOLE_DB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-block text-xs font-semibold text-amber-700 underline hover:text-amber-800"
            >
              Ver detalles de cuota en Firebase Console
            </a>
          )}
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="btn-3d mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white hover:bg-slate-800 cursor-pointer"
          >
            <RefreshCw className="h-4 w-4" />
            <span>Recargar aplicación</span>
          </button>
        </div>
      </div>
    );
  }
}

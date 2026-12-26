import {
  AlertCircle,
  BookOpen,
  CheckCircle2,
  Clock,
  Loader2,
  Lock,
  LogOut,
  Mail,
  PauseCircle,
  Send,
  ShieldCheck,
  XCircle,
} from 'lucide-react';
import { useState, type FormEvent, type ReactNode } from 'react';
import { useAuth } from '../context/AuthContext';
import { FIREBASE_CONSOLE_DB_URL, LIMITS } from '../firebase';

function GoogleLogoSvg() {
  return (
    <svg className="h-5 w-5 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.745 12.27c0-.79-.07-1.54-.19-2.27h-11.3v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"
      />
      <path
        fill="#34A853"
        d="M12.255 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96h-3.98v3.09C3.515 21.3 7.565 24 12.255 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.525 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62h-3.98a11.86 11.86 0 0 0 0 10.76l3.98-3.09z"
      />
      <path
        fill="#EA4335"
        d="M12.255 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C18.205 1.19 15.495 0 12.255 0c-4.69 0-8.74 2.7-10.71 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"
      />
    </svg>
  );
}

function GateBackdrop({ children }: { children: ReactNode }) {
  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-slate-950 px-4 py-10">
      <div
        className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-20 scale-105"
        style={{
          backgroundImage: "url('/src/assets/images/hero_seminario_1796582110269.jpg')",
        }}
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-slate-950/90 via-slate-900/85 to-slate-950/95" />
      <div className="pointer-events-none absolute -top-24 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-amber-500/15 blur-3xl" />

      <div className="relative z-10 w-full max-w-md">{children}</div>

      <p className="relative z-10 mt-8 text-center text-xs font-semibold text-white tracking-wide [text-shadow:0_2px_6px_rgba(0,0,0,0.95),0_0_12px_rgba(251,191,36,0.28)]">
        © {new Date().getFullYear()} Seminario Ministerial — Pastores Esteban West y
        Jorgelina González. Todos los derechos reservados.
      </p>
    </div>
  );
}

export function AuthGate({ children }: { children: ReactNode }) {
  const {
    user,
    accessStatus,
    myRequest,
    authBusy,
    authError,
    quotaError,
    signInWithGoogle,
    signOut,
    submitAccessRequest,
  } = useAuth();

  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  if (accessStatus === 'authorized') {
    return <>{children}</>;
  }

  if (quotaError) {
    return (
      <GateBackdrop>
        <div className="panel-3d rounded-3xl bg-white p-8 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-100 text-amber-700">
            <AlertCircle className="h-7 w-7" />
          </div>
          <h1 className="font-heading text-2xl font-bold text-slate-900">
            Límite diario de consultas alcanzado
          </h1>
          <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
            Se superó la cuota gratuita diaria de Firebase Firestore. El servicio se
            restablece automáticamente al día siguiente (medianoche hora del Pacífico).
          </p>
          <a
            href={FIREBASE_CONSOLE_DB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-block text-xs font-semibold text-amber-700 underline hover:text-amber-800"
          >
            Administrar cuota en Firebase Console
          </a>
        </div>
      </GateBackdrop>
    );
  }

  if (accessStatus === 'loading' || accessStatus === 'checking') {
    return (
      <GateBackdrop>
        <div className="panel-3d rounded-3xl bg-white/95 p-10 text-center backdrop-blur-md">
          <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-900 text-amber-400 shadow-lg">
            <BookOpen className="h-7 w-7" />
          </div>
          <div className="inline-flex items-center gap-2.5 text-sm font-semibold text-slate-700">
            <Loader2 className="h-4.5 w-4.5 animate-spin text-amber-600" />
            <span>
              {accessStatus === 'loading'
                ? 'Iniciando sesión segura...'
                : 'Verificando autorización de acceso...'}
            </span>
          </div>
        </div>
      </GateBackdrop>
    );
  }

  if (accessStatus === 'unauthenticated') {
    return (
      <GateBackdrop>
        <div className="panel-3d rounded-3xl bg-white p-8 sm:p-9 text-center border border-amber-200/40">
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-900 text-amber-400 shadow-lg ring-4 ring-amber-400/20">
            <BookOpen className="h-8 w-8" />
          </div>

          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-amber-700">
            Acceso Privado
          </p>
          <h1 className="mt-1.5 font-heading text-3xl sm:text-4xl font-bold leading-tight text-slate-900">
            Capacitación Cristiana Bíblica
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-600">
            Esta plataforma de formación ministerial es de acceso exclusivo para
            alumnos y miembros autorizados. Iniciá sesión con tu cuenta de Google para
            ingresar.
          </p>

          {authError && (
            <div
              role="alert"
              className="mt-5 flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-3.5 py-3 text-left text-xs font-medium text-red-800"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
              <span>{authError}</span>
            </div>
          )}

          <button
            type="button"
            onClick={() => void signInWithGoogle()}
            disabled={authBusy}
            className="btn-3d mt-6 flex w-full items-center justify-center gap-3 rounded-xl border border-slate-300 bg-white px-5 py-3.5 text-sm font-bold text-slate-800 hover:bg-slate-50 active:translate-y-0.5 disabled:opacity-60 cursor-pointer transition-all"
          >
            {authBusy ? (
              <Loader2 className="h-5 w-5 animate-spin text-slate-600" />
            ) : (
              <GoogleLogoSvg />
            )}
            <span>
              {authBusy ? 'Conectando con Google...' : 'Continuar con Google'}
            </span>
          </button>

          <div className="mt-6 flex items-center justify-center gap-2 border-t border-slate-100 pt-5 text-xs text-slate-500">
            <ShieldCheck className="h-4 w-4 text-emerald-600 shrink-0" />
            <span>Si aún no tenés permiso, podrás solicitarlo al ingresar.</span>
          </div>
        </div>
      </GateBackdrop>
    );
  }

  const handleRequestSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    setSubmitSuccess(false);
    setSubmitting(true);
    try {
      await submitAccessRequest(message);
      setSubmitSuccess(true);
      setMessage('');
    } catch {
      setSubmitError(
        'No se pudo enviar tu solicitud en este momento. Verificá tu conexión e intentá nuevamente.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const isPaused = accessStatus === 'paused';
  const isUnverified = accessStatus === 'unverified';
  const reqStatus = myRequest?.status;

  return (
    <GateBackdrop>
      <div className="panel-3d rounded-3xl bg-white p-7 sm:p-8 border border-slate-200/80">
        {/* Signed-in user header */}
        <div className="flex items-center justify-between gap-3 rounded-2xl bg-slate-50 px-3.5 py-2.5 border border-slate-200/80">
          <div className="flex items-center gap-2.5 min-w-0">
            {user?.photoURL ? (
              <img
                src={user.photoURL}
                alt={user.displayName || 'Usuario'}
                referrerPolicy="no-referrer"
                className="h-9 w-9 rounded-full object-cover ring-2 ring-white shadow-xs shrink-0"
              />
            ) : (
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-900 text-xs font-bold text-amber-400 shrink-0">
                {(user?.displayName || user?.email || 'U').charAt(0).toUpperCase()}
              </div>
            )}
            <div className="min-w-0">
              <p className="truncate text-xs font-bold text-slate-900">
                {user?.displayName || 'Usuario'}
              </p>
              <p className="truncate text-[11px] text-slate-500">{user?.email}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => void signOut()}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-red-50 hover:text-red-700 hover:border-red-200 transition-colors cursor-pointer shrink-0"
          >
            <LogOut className="h-3.5 w-3.5" />
            <span>Salir</span>
          </button>
        </div>

        {/* Status Icon + Title */}
        <div className="mt-6 text-center">
          <div
            className={`mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl shadow-sm ${
              isPaused
                ? 'bg-amber-100 text-amber-700'
                : reqStatus === 'pending'
                  ? 'bg-sky-100 text-sky-700'
                  : reqStatus === 'rejected'
                    ? 'bg-red-100 text-red-700'
                    : 'bg-slate-900 text-amber-400'
            }`}
          >
            {isPaused ? (
              <PauseCircle className="h-7 w-7" />
            ) : reqStatus === 'pending' ? (
              <Clock className="h-7 w-7" />
            ) : reqStatus === 'rejected' ? (
              <XCircle className="h-7 w-7" />
            ) : (
              <Lock className="h-7 w-7" />
            )}
          </div>

          <h1 className="font-heading text-2xl sm:text-3xl font-bold text-slate-900">
            {isUnverified
              ? 'Correo sin verificar'
              : isPaused
                ? 'Acceso pausado temporalmente'
                : reqStatus === 'pending'
                  ? 'Solicitud en revisión'
                  : reqStatus === 'rejected'
                    ? 'Solicitud no aprobada'
                    : 'Acceso restringido'}
          </h1>

          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            {isUnverified
              ? 'Tu cuenta de Google debe tener el correo electrónico verificado para poder ingresar o solicitar permiso.'
              : isPaused
                ? 'El administrador pausó temporalmente el acceso para tu correo. Si creés que se trata de un error, comunicate con los pastores.'
                : reqStatus === 'pending'
                  ? 'Ya recibimos tu solicitud de permiso. En cuanto el administrador la apruebe, esta pantalla se desbloqueará automáticamente.'
                  : reqStatus === 'rejected'
                    ? 'Tu solicitud anterior fue rechazada. Si querés agregar más información (por ejemplo tu iglesia o ciudad), podés enviar una nueva solicitud.'
                    : 'Tu correo todavía no figura en la lista de autorizados. Podés enviar una solicitud de permiso al administrador ahora mismo.'}
          </p>
        </div>

        {/* Pending State Box */}
        {!isPaused && !isUnverified && reqStatus === 'pending' && (
          <div className="mt-6 rounded-2xl border border-sky-200 bg-sky-50/80 p-4 text-left">
            <div className="flex items-center gap-2 text-xs font-bold text-sky-900">
              <CheckCircle2 className="h-4 w-4 text-sky-600 shrink-0" />
              <span>Solicitud enviada correctamente</span>
            </div>
            {myRequest?.message && (
              <p className="mt-2 rounded-lg bg-white/80 px-3 py-2 text-xs italic text-slate-600 border border-sky-100">
                “{myRequest.message}”
              </p>
            )}
            <p className="mt-2.5 text-[11px] text-sky-800/80">
              No hace falta recargar: el acceso se activará en tiempo real apenas sea
              aprobado.
            </p>
          </div>
        )}

        {/* Request Form (for unauthorized or previously rejected users) */}
        {!isPaused &&
          !isUnverified &&
          (!reqStatus || reqStatus === 'rejected') && (
            <form onSubmit={(e) => void handleRequestSubmit(e)} className="mt-6 space-y-4">
              <div>
                <label
                  htmlFor="access-request-message"
                  className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                >
                  Mensaje para el administrador{' '}
                  <span className="font-normal normal-case text-slate-400">
                    (opcional)
                  </span>
                </label>
                <textarea
                  id="access-request-message"
                  rows={3}
                  maxLength={LIMITS.MESSAGE_MAX}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Ej.: Hola pastor, soy alumno del seminario en..."
                  className="w-full resize-none rounded-xl border border-slate-300 bg-slate-50/60 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-amber-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-500/20"
                />
                <p className="mt-1 text-right font-mono text-[11px] text-slate-400 tabular-nums">
                  {message.length}/{LIMITS.MESSAGE_MAX}
                </p>
              </div>

              {submitError && (
                <div
                  role="alert"
                  className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-3 py-2.5 text-xs font-medium text-red-800"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
                  <span>{submitError}</span>
                </div>
              )}

              {submitSuccess && (
                <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2.5 text-xs font-semibold text-emerald-800">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                  <span>¡Solicitud enviada con éxito!</span>
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="btn-3d flex w-full items-center justify-center gap-2 rounded-xl bg-amber-600 px-5 py-3 text-sm font-bold text-white hover:bg-amber-700 disabled:opacity-60 cursor-pointer"
              >
                {submitting ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Send className="h-4 w-4" />
                )}
                <span>
                  {submitting
                    ? 'Enviando solicitud...'
                    : reqStatus === 'rejected'
                      ? 'Enviar nueva solicitud'
                      : 'Solicitar permiso de acceso'}
                </span>
              </button>
            </form>
          )}

        {/* Contact footer */}
        <div className="mt-6 border-t border-slate-100 pt-4 text-center">
          <a
            href="mailto:WESTesteban@gmail.com?subject=Solicitud%20de%20acceso%20-%20Capacitaci%C3%B3n%20Cristiana%20B%C3%ADblica"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-amber-700 transition-colors"
          >
            <Mail className="h-3.5 w-3.5" />
            <span>Contacto: WESTesteban@gmail.com</span>
          </a>
        </div>
      </div>
    </GateBackdrop>
  );
}

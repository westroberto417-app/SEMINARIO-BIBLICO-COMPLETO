import {
  Activity,
  AlertCircle,
  ArrowLeft,
  Check,
  CheckCircle2,
  Clock,
  Crown,
  Inbox,
  Loader2,
  Pause,
  Play,
  Plus,
  Search,
  ShieldCheck,
  Trash2,
  UserCheck,
  Users,
  X,
  XCircle,
} from 'lucide-react';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  limit,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  writeBatch,
  type Timestamp,
} from 'firebase/firestore';
import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  ADMIN_EMAIL,
  db,
  handleFirestoreError,
  isQuotaExceededError,
  isValidEmailAddress,
  LIMITS,
  normalizeEmail,
  OperationType,
} from '../firebase';
import type {
  AccessRequestDoc,
  AllowedEmailDoc,
  UserSessionDoc,
} from '../types/access';

type AdminTab = 'autorizados' | 'solicitudes' | 'uso';
type AllowedFilter = 'todos' | 'activos' | 'pausados';
type RequestFilter = 'pendientes' | 'todas';

function toMillis(ts?: Timestamp | null): number {
  if (!ts) return 0;
  try {
    return ts.toMillis();
  } catch {
    return 0;
  }
}

function formatDateTime(ts?: Timestamp | null): string {
  if (!ts) return '—';
  try {
    return new Intl.DateTimeFormat('es-AR', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(ts.toDate());
  } catch {
    return '—';
  }
}

function formatRelativeTime(ts?: Timestamp | null): string {
  if (!ts) return 'Sin datos';
  try {
    const diffSec = Math.floor((Date.now() - ts.toMillis()) / 1000);
    if (diffSec < 60) return 'Hace instantes';
    const diffMin = Math.floor(diffSec / 60);
    if (diffMin < 60) return `Hace ${diffMin} min`;
    const diffHrs = Math.floor(diffMin / 60);
    if (diffHrs < 24) return `Hace ${diffHrs} h`;
    const diffDays = Math.floor(diffHrs / 24);
    if (diffDays === 1) return 'Ayer';
    if (diffDays < 30) return `Hace ${diffDays} días`;
    return formatDateTime(ts);
  } catch {
    return 'Sin datos';
  }
}

export function AdminPage() {
  const { user, isAdmin, authReady } = useAuth();

  const [activeTab, setActiveTab] = useState<AdminTab>('autorizados');
  const [allowedEmails, setAllowedEmails] = useState<AllowedEmailDoc[]>([]);
  const [requests, setRequests] = useState<AccessRequestDoc[]>([]);
  const [sessions, setSessions] = useState<UserSessionDoc[]>([]);
  const [loadingData, setLoadingData] = useState(true);

  // Add email form
  const [newEmail, setNewEmail] = useState('');
  const [newName, setNewName] = useState('');
  const [newNotes, setNewNotes] = useState('');
  const [addingEmail, setAddingEmail] = useState(false);

  // Filters & search
  const [searchAllowed, setSearchAllowed] = useState('');
  const [allowedFilter, setAllowedFilter] = useState<AllowedFilter>('todos');
  const [requestFilter, setRequestFilter] = useState<RequestFilter>('pendientes');
  const [searchUsage, setSearchUsage] = useState('');

  // Inline states
  const [busyId, setBusyId] = useState<string | null>(null);
  const [confirmDeleteEmail, setConfirmDeleteEmail] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  const showFeedback = (type: 'success' | 'error', text: string) => {
    setFeedback({ type, text });
  };

  useEffect(() => {
    if (!feedback) return;
    const t = setTimeout(() => setFeedback(null), 4500);
    return () => clearTimeout(t);
  }, [feedback]);

  // Real-time admin listeners (strictly gated on authReady && isAdmin, bounded with limit)
  useEffect(() => {
    if (!authReady || !user || !isAdmin) return;

    let loadedAllowed = false;
    let loadedRequests = false;
    let loadedSessions = false;
    const markReady = () => {
      if (loadedAllowed && loadedRequests && loadedSessions) {
        setLoadingData(false);
      }
    };

    const unsubAllowed = onSnapshot(
      query(collection(db, 'allowed_emails'), limit(300)),
      (snap) => {
        const list: AllowedEmailDoc[] = snap.docs.map((d) => ({
          id: d.id,
          ...(d.data() as Omit<AllowedEmailDoc, 'id'>),
        }));
        list.sort((a, b) => {
          if (a.email === ADMIN_EMAIL) return -1;
          if (b.email === ADMIN_EMAIL) return 1;
          if (a.active !== b.active) return a.active ? -1 : 1;
          return toMillis(b.createdAt) - toMillis(a.createdAt);
        });
        setAllowedEmails(list);
        loadedAllowed = true;
        markReady();
      },
      (error) => {
        loadedAllowed = true;
        markReady();
        if (isQuotaExceededError(error)) {
          showFeedback('error', 'Se alcanzó la cuota diaria de Firebase Firestore.');
          return;
        }
        try {
          handleFirestoreError(error, OperationType.LIST, 'allowed_emails');
        } catch {
          showFeedback('error', 'No se pudo cargar la lista de correos autorizados.');
        }
      }
    );

    const unsubRequests = onSnapshot(
      query(collection(db, 'access_requests'), limit(200)),
      (snap) => {
        const list: AccessRequestDoc[] = snap.docs.map((d) => ({
          id: d.id,
          ...(d.data() as Omit<AccessRequestDoc, 'id'>),
        }));
        list.sort((a, b) => {
          if (a.status === 'pending' && b.status !== 'pending') return -1;
          if (a.status !== 'pending' && b.status === 'pending') return 1;
          return toMillis(b.updatedAt || b.createdAt) - toMillis(a.updatedAt || a.createdAt);
        });
        setRequests(list);
        loadedRequests = true;
        markReady();
      },
      (error) => {
        loadedRequests = true;
        markReady();
        if (isQuotaExceededError(error)) {
          showFeedback('error', 'Se alcanzó la cuota diaria de Firebase Firestore.');
          return;
        }
        try {
          handleFirestoreError(error, OperationType.LIST, 'access_requests');
        } catch {
          showFeedback('error', 'No se pudieron cargar las solicitudes de acceso.');
        }
      }
    );

    const unsubSessions = onSnapshot(
      query(collection(db, 'user_sessions'), limit(300)),
      (snap) => {
        const list: UserSessionDoc[] = snap.docs.map((d) => ({
          id: d.id,
          ...(d.data() as Omit<UserSessionDoc, 'id'>),
        }));
        list.sort((a, b) => toMillis(b.lastLoginAt) - toMillis(a.lastLoginAt));
        setSessions(list);
        loadedSessions = true;
        markReady();
      },
      (error) => {
        loadedSessions = true;
        markReady();
        if (isQuotaExceededError(error)) {
          showFeedback('error', 'Se alcanzó la cuota diaria de Firebase Firestore.');
          return;
        }
        try {
          handleFirestoreError(error, OperationType.LIST, 'user_sessions');
        } catch {
          showFeedback('error', 'No se pudo cargar el registro de actividad.');
        }
      }
    );

    return () => {
      unsubAllowed();
      unsubRequests();
      unsubSessions();
    };
  }, [authReady, user, isAdmin]);

  const allowedByEmail = useMemo(() => {
    const map = new Map<string, AllowedEmailDoc>();
    for (const item of allowedEmails) {
      map.set(item.email.toLowerCase(), item);
    }
    return map;
  }, [allowedEmails]);

  const stats = useMemo(() => {
    const activeCount = allowedEmails.filter((e) => e.active).length;
    const pausedCount = allowedEmails.filter((e) => !e.active).length;
    const pendingCount = requests.filter((r) => r.status === 'pending').length;
    const totalLogins = sessions.reduce((acc, s) => acc + (s.loginCount || 0), 0);
    return { activeCount, pausedCount, pendingCount, totalLogins };
  }, [allowedEmails, requests, sessions]);

  const filteredAllowed = useMemo(() => {
    const q = searchAllowed.trim().toLowerCase();
    return allowedEmails.filter((item) => {
      if (allowedFilter === 'activos' && !item.active) return false;
      if (allowedFilter === 'pausados' && item.active) return false;
      if (!q) return true;
      return (
        item.email.toLowerCase().includes(q) ||
        (item.name || '').toLowerCase().includes(q) ||
        (item.notes || '').toLowerCase().includes(q)
      );
    });
  }, [allowedEmails, searchAllowed, allowedFilter]);

  const filteredRequests = useMemo(() => {
    if (requestFilter === 'pendientes') {
      return requests.filter((r) => r.status === 'pending');
    }
    return requests;
  }, [requests, requestFilter]);

  const filteredSessions = useMemo(() => {
    const q = searchUsage.trim().toLowerCase();
    if (!q) return sessions;
    return sessions.filter(
      (s) =>
        s.email.toLowerCase().includes(q) ||
        s.displayName.toLowerCase().includes(q) ||
        s.userAgent.toLowerCase().includes(q)
    );
  }, [sessions, searchUsage]);

  if (authReady && !isAdmin) {
    return <Navigate to="/" replace />;
  }

  const adminEmail = user?.email ? normalizeEmail(user.email) : ADMIN_EMAIL;

  // Actions
  const handleAddAllowedEmail = async (e: FormEvent) => {
    e.preventDefault();
    const email = normalizeEmail(newEmail);
    if (!isValidEmailAddress(email)) {
      showFeedback('error', 'Ingresá un correo electrónico válido (ej.: nombre@gmail.com).');
      return;
    }

    const name = newName.trim().slice(0, LIMITS.NAME_MAX);
    const notes = newNotes.trim().slice(0, LIMITS.NOTES_MAX);
    const docPath = `allowed_emails/${email}`;
    setAddingEmail(true);

    try {
      const ref = doc(db, 'allowed_emails', email);
      const existing = await getDoc(ref);

      if (existing.exists()) {
        await updateDoc(ref, {
          active: true,
          ...(name ? { name } : {}),
          ...(notes ? { notes } : {}),
          updatedAt: serverTimestamp(),
        });
        showFeedback('success', `Se reactivó / actualizó el acceso para ${email}.`);
      } else {
        await setDoc(ref, {
          email,
          name,
          notes,
          active: true,
          addedBy: adminEmail,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
        showFeedback('success', `Correo ${email} autorizado correctamente.`);
      }

      setNewEmail('');
      setNewName('');
      setNewNotes('');
    } catch (error) {
      try {
        handleFirestoreError(error, OperationType.WRITE, docPath);
      } catch {
        showFeedback('error', 'No se pudo guardar el correo autorizado.');
      }
    } finally {
      setAddingEmail(false);
    }
  };

  const handleToggleActive = async (
    rawEmail: string,
    nextActive: boolean,
    fallbackName = ''
  ) => {
    const email = normalizeEmail(rawEmail);
    if (email === ADMIN_EMAIL && !nextActive) {
      showFeedback('error', 'No se puede pausar la cuenta del administrador principal.');
      return;
    }

    const docPath = `allowed_emails/${email}`;
    setBusyId(`toggle:${email}`);
    try {
      const ref = doc(db, 'allowed_emails', email);
      const snap = await getDoc(ref);
      if (snap.exists()) {
        await updateDoc(ref, {
          active: nextActive,
          updatedAt: serverTimestamp(),
        });
      } else {
        await setDoc(ref, {
          email,
          name: fallbackName.trim().slice(0, LIMITS.NAME_MAX),
          notes: '',
          active: nextActive,
          addedBy: adminEmail,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }
      showFeedback(
        'success',
        nextActive
          ? `Acceso reactivado al instante para ${email}.`
          : `Acceso pausado al instante para ${email}.`
      );
    } catch (error) {
      try {
        handleFirestoreError(error, OperationType.UPDATE, docPath);
      } catch {
        showFeedback('error', 'No se pudo actualizar el estado de acceso.');
      }
    } finally {
      setBusyId(null);
    }
  };

  const handleDeleteAllowed = async (rawEmail: string) => {
    const email = normalizeEmail(rawEmail);
    if (email === ADMIN_EMAIL) {
      showFeedback('error', 'No se puede eliminar al administrador principal.');
      return;
    }

    const docPath = `allowed_emails/${email}`;
    setBusyId(`del:${email}`);
    try {
      await deleteDoc(doc(db, 'allowed_emails', email));
      setConfirmDeleteEmail(null);
      showFeedback('success', `Se eliminó ${email} de la lista de autorizados.`);
    } catch (error) {
      try {
        handleFirestoreError(error, OperationType.DELETE, docPath);
      } catch {
        showFeedback('error', 'No se pudo eliminar el correo.');
      }
    } finally {
      setBusyId(null);
    }
  };

  const handleApproveRequest = async (req: AccessRequestDoc) => {
    const email = normalizeEmail(req.email);
    const batchPath = `access_requests/${req.id}`;
    setBusyId(`req:${req.id}`);
    try {
      const allowedRef = doc(db, 'allowed_emails', email);
      const reqRef = doc(db, 'access_requests', req.id);
      const existingAllowed = await getDoc(allowedRef);

      const batch = writeBatch(db);
      if (existingAllowed.exists()) {
        batch.update(allowedRef, {
          active: true,
          name: (req.displayName || '').trim().slice(0, LIMITS.NAME_MAX),
          updatedAt: serverTimestamp(),
        });
      } else {
        batch.set(allowedRef, {
          email,
          name: (req.displayName || '').trim().slice(0, LIMITS.NAME_MAX),
          notes: 'Aprobado desde solicitud',
          active: true,
          addedBy: adminEmail,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }

      batch.update(reqRef, {
        status: 'approved',
        reviewedBy: adminEmail,
        reviewedAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });

      await batch.commit();
      showFeedback('success', `Solicitud aprobada: ${email} ya puede ingresar.`);
    } catch (error) {
      try {
        handleFirestoreError(error, OperationType.WRITE, batchPath);
      } catch {
        showFeedback('error', 'No se pudo aprobar la solicitud.');
      }
    } finally {
      setBusyId(null);
    }
  };

  const handleRejectRequest = async (req: AccessRequestDoc) => {
    const reqPath = `access_requests/${req.id}`;
    setBusyId(`req:${req.id}`);
    try {
      await updateDoc(doc(db, 'access_requests', req.id), {
        status: 'rejected',
        reviewedBy: adminEmail,
        reviewedAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      showFeedback('success', `Solicitud de ${req.email} rechazada.`);
    } catch (error) {
      try {
        handleFirestoreError(error, OperationType.UPDATE, reqPath);
      } catch {
        showFeedback('error', 'No se pudo rechazar la solicitud.');
      }
    } finally {
      setBusyId(null);
    }
  };

  const handleDeleteRequest = async (req: AccessRequestDoc) => {
    const reqPath = `access_requests/${req.id}`;
    setBusyId(`delreq:${req.id}`);
    try {
      await deleteDoc(doc(db, 'access_requests', req.id));
      showFeedback('success', `Registro de solicitud de ${req.email} eliminado.`);
    } catch (error) {
      try {
        handleFirestoreError(error, OperationType.DELETE, reqPath);
      } catch {
        showFeedback('error', 'No se pudo eliminar la solicitud.');
      }
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50/70 pb-20">
      {/* Header Banner */}
      <section className="relative overflow-hidden bg-slate-950 text-white border-b border-amber-500/20">
        <div className="pointer-events-none absolute -top-20 right-10 h-64 w-64 rounded-full bg-amber-500/15 blur-3xl" />
        <div className="relative mx-auto max-w-6xl px-4 py-9 sm:px-6">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-300 hover:text-amber-200 transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Volver al curso</span>
          </Link>

          <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-amber-400">
                <ShieldCheck className="h-4 w-4" />
                <span>Administración de Acceso Privado</span>
              </div>
              <h1 className="mt-1 font-heading text-3xl sm:text-4xl font-bold text-white">
                Panel Admin
              </h1>
              <p className="mt-1 text-sm text-slate-300">
                Gestioná correos autorizados, aprobá solicitudes y supervisá ingresos en
                tiempo real.
              </p>
            </div>

            <div className="inline-flex items-center gap-2 rounded-xl border border-amber-400/30 bg-white/5 px-3.5 py-2 text-xs text-slate-200 backdrop-blur-xs">
              <Crown className="h-4 w-4 text-amber-400 shrink-0" />
              <span className="truncate font-medium">{ADMIN_EMAIL}</span>
            </div>
          </div>

          {/* 3 Compact KPI Cards */}
          <div className="mt-7 grid grid-cols-1 gap-3.5 sm:grid-cols-3">
            <div className="rounded-2xl border border-emerald-400/20 bg-white/5 px-5 py-4 backdrop-blur-xs">
              <div className="flex items-center justify-between text-xs font-semibold text-emerald-300">
                <span>Correos autorizados</span>
                <UserCheck className="h-4 w-4" />
              </div>
              <div className="mt-2 flex items-baseline gap-2.5">
                <span className="font-mono text-2xl font-bold text-white tabular-nums">
                  {stats.activeCount}
                </span>
                <span className="text-xs text-slate-300">
                  activos ·{' '}
                  <span className="font-mono text-amber-300 tabular-nums">
                    {stats.pausedCount}
                  </span>{' '}
                  pausados
                </span>
              </div>
            </div>

            <div className="rounded-2xl border border-amber-400/25 bg-white/5 px-5 py-4 backdrop-blur-xs">
              <div className="flex items-center justify-between text-xs font-semibold text-amber-300">
                <span>Solicitudes pendientes</span>
                <Inbox className="h-4 w-4" />
              </div>
              <div className="mt-2 flex items-baseline gap-2.5">
                <span className="font-mono text-2xl font-bold text-white tabular-nums">
                  {stats.pendingCount}
                </span>
                <span className="text-xs text-slate-300">
                  de{' '}
                  <span className="font-mono tabular-nums">{requests.length}</span>{' '}
                  totales
                </span>
              </div>
            </div>

            <div className="rounded-2xl border border-indigo-400/25 bg-white/5 px-5 py-4 backdrop-blur-xs">
              <div className="flex items-center justify-between text-xs font-semibold text-indigo-300">
                <span>Actividad registrada</span>
                <Activity className="h-4 w-4" />
              </div>
              <div className="mt-2 flex items-baseline gap-2.5">
                <span className="font-mono text-2xl font-bold text-white tabular-nums">
                  {stats.totalLogins}
                </span>
                <span className="text-xs text-slate-300">
                  ingresos ·{' '}
                  <span className="font-mono tabular-nums">{sessions.length}</span>{' '}
                  usuarios
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="mx-auto max-w-6xl px-4 pt-8 sm:px-6">
        {/* Feedback toast */}
        {feedback && (
          <div
            role="status"
            className={`mb-6 flex items-center justify-between gap-3 rounded-2xl border px-4 py-3 text-sm font-medium shadow-sm ${
              feedback.type === 'success'
                ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                : 'border-red-200 bg-red-50 text-red-900'
            }`}
          >
            <div className="flex items-center gap-2.5">
              {feedback.type === 'success' ? (
                <CheckCircle2 className="h-4.5 w-4.5 shrink-0 text-emerald-600" />
              ) : (
                <AlertCircle className="h-4.5 w-4.5 shrink-0 text-red-600" />
              )}
              <span>{feedback.text}</span>
            </div>
            <button
              type="button"
              onClick={() => setFeedback(null)}
              className="rounded-lg p-1 hover:bg-black/5 cursor-pointer"
              aria-label="Cerrar notificación"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        )}

        {/* 3D Distinct Colored Tabs */}
        <div
          role="tablist"
          aria-label="Secciones del panel de administración"
          className="grid grid-cols-1 gap-2.5 sm:grid-cols-3"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'autorizados'}
            onClick={() => setActiveTab('autorizados')}
            className={`flex items-center justify-between gap-3 rounded-t-2xl sm:rounded-b-none rounded-b-2xl px-5 py-4 text-left font-semibold transition-all cursor-pointer border-2 ${
              activeTab === 'autorizados'
                ? 'border-emerald-700 bg-emerald-700 text-white shadow-[0_6px_0_0_#064e3b] -translate-y-0.5'
                : 'border-emerald-200 bg-emerald-50 text-emerald-900 hover:bg-emerald-100 shadow-[0_3px_0_0_#a7f3d0]'
            }`}
          >
            <span className="inline-flex items-center gap-2.5">
              <UserCheck className="h-5 w-5 shrink-0" />
              <span>Autorizados</span>
            </span>
            <span
              className={`rounded-lg px-2 py-0.5 font-mono text-xs font-bold tabular-nums ${
                activeTab === 'autorizados'
                  ? 'bg-white/20 text-white'
                  : 'bg-emerald-200/80 text-emerald-900'
              }`}
            >
              {allowedEmails.length}
            </span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'solicitudes'}
            onClick={() => setActiveTab('solicitudes')}
            className={`flex items-center justify-between gap-3 rounded-t-2xl sm:rounded-b-none rounded-b-2xl px-5 py-4 text-left font-semibold transition-all cursor-pointer border-2 ${
              activeTab === 'solicitudes'
                ? 'border-amber-600 bg-amber-600 text-white shadow-[0_6px_0_0_#92400e] -translate-y-0.5'
                : 'border-amber-200 bg-amber-50 text-amber-950 hover:bg-amber-100 shadow-[0_3px_0_0_#fde68a]'
            }`}
          >
            <span className="inline-flex items-center gap-2.5">
              <Inbox className="h-5 w-5 shrink-0" />
              <span>Solicitudes</span>
            </span>
            <span
              className={`rounded-lg px-2 py-0.5 font-mono text-xs font-bold tabular-nums ${
                stats.pendingCount > 0
                  ? activeTab === 'solicitudes'
                    ? 'bg-red-600 text-white ring-2 ring-white/60'
                    : 'bg-red-600 text-white'
                  : activeTab === 'solicitudes'
                    ? 'bg-white/20 text-white'
                    : 'bg-amber-200/80 text-amber-900'
              }`}
            >
              {stats.pendingCount}
            </span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'uso'}
            onClick={() => setActiveTab('uso')}
            className={`flex items-center justify-between gap-3 rounded-t-2xl sm:rounded-b-none rounded-b-2xl px-5 py-4 text-left font-semibold transition-all cursor-pointer border-2 ${
              activeTab === 'uso'
                ? 'border-indigo-700 bg-indigo-700 text-white shadow-[0_6px_0_0_#312e81] -translate-y-0.5'
                : 'border-indigo-200 bg-indigo-50 text-indigo-950 hover:bg-indigo-100 shadow-[0_3px_0_0_#c7d2fe]'
            }`}
          >
            <span className="inline-flex items-center gap-2.5">
              <Users className="h-5 w-5 shrink-0" />
              <span>Quién la usa</span>
            </span>
            <span
              className={`rounded-lg px-2 py-0.5 font-mono text-xs font-bold tabular-nums ${
                activeTab === 'uso'
                  ? 'bg-white/20 text-white'
                  : 'bg-indigo-200/80 text-indigo-900'
              }`}
            >
              {sessions.length}
            </span>
          </button>
        </div>

        {/* Active Tab 3D Panel */}
        <div
          className={`panel-3d mt-2 sm:mt-0 rounded-2xl sm:rounded-t-none bg-white p-5 sm:p-7 border-t-4 ${
            activeTab === 'autorizados'
              ? 'border-t-emerald-700'
              : activeTab === 'solicitudes'
                ? 'border-t-amber-600'
                : 'border-t-indigo-700'
          }`}
        >
          {loadingData ? (
            <div className="flex flex-col items-center justify-center py-16 text-slate-500">
              <Loader2 className="h-7 w-7 animate-spin text-amber-600" />
              <p className="mt-3 text-sm font-medium">Cargando datos en tiempo real...</p>
            </div>
          ) : activeTab === 'autorizados' ? (
            <div className="space-y-6">
              {/* Add email form */}
              <form
                onSubmit={(e) => void handleAddAllowedEmail(e)}
                className="rounded-2xl border border-emerald-200/80 bg-emerald-50/40 p-4 sm:p-5"
              >
                <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                  <Plus className="h-4 w-4 text-emerald-700" />
                  <span>Autorizar nuevo correo</span>
                </h2>
                <div className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-12">
                  <input
                    type="email"
                    required
                    maxLength={LIMITS.EMAIL_MAX}
                    value={newEmail}
                    onChange={(e) => setNewEmail(e.target.value)}
                    placeholder="correo@gmail.com *"
                    className="md:col-span-4 rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
                  />
                  <input
                    type="text"
                    maxLength={LIMITS.NAME_MAX}
                    value={newName}
                    onChange={(e) => setNewName(e.target.value)}
                    placeholder="Nombre (opcional)"
                    className="md:col-span-3 rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
                  />
                  <input
                    type="text"
                    maxLength={LIMITS.NOTES_MAX}
                    value={newNotes}
                    onChange={(e) => setNewNotes(e.target.value)}
                    placeholder="Iglesia o nota (opcional)"
                    className="md:col-span-3 rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
                  />
                  <button
                    type="submit"
                    disabled={addingEmail}
                    className="md:col-span-2 btn-3d inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-700 px-4 py-2.5 text-sm font-bold text-white hover:bg-emerald-800 disabled:opacity-60 cursor-pointer"
                  >
                    {addingEmail ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <Plus className="h-4 w-4" />
                    )}
                    <span>Agregar</span>
                  </button>
                </div>
              </form>

              {/* Search & filter bar */}
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="relative flex-1 max-w-md">
                  <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    type="search"
                    value={searchAllowed}
                    onChange={(e) => setSearchAllowed(e.target.value)}
                    placeholder="Buscar por correo, nombre o nota..."
                    className="w-full rounded-xl border border-slate-300 bg-white py-2.5 pl-10 pr-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
                  />
                </div>

                <div className="inline-flex rounded-xl border border-slate-200 bg-slate-100 p-1 text-xs font-semibold">
                  {(['todos', 'activos', 'pausados'] as AllowedFilter[]).map((f) => (
                    <button
                      key={f}
                      type="button"
                      onClick={() => setAllowedFilter(f)}
                      className={`rounded-lg px-3 py-1.5 capitalize transition-colors cursor-pointer ${
                        allowedFilter === f
                          ? 'bg-white text-slate-900 shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {f}
                    </button>
                  ))}
                </div>
              </div>

              {/* Allowed Emails List */}
              {filteredAllowed.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-slate-300 py-12 text-center text-sm text-slate-500">
                  No se encontraron correos con ese filtro.
                </div>
              ) : (
                <div className="divide-y divide-slate-100 rounded-2xl border border-slate-200 overflow-hidden">
                  {filteredAllowed.map((item) => {
                    const isPrimaryAdmin = item.email === ADMIN_EMAIL;
                    const isBusy =
                      busyId === `toggle:${item.email}` ||
                      busyId === `del:${item.email}`;
                    const confirming = confirmDeleteEmail === item.email;

                    return (
                      <div
                        key={item.id}
                        className={`flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between transition-colors ${
                          item.active ? 'bg-white' : 'bg-amber-50/40'
                        }`}
                      >
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <p className="font-semibold text-sm text-slate-900 break-all">
                              {item.email}
                            </p>
                            {isPrimaryAdmin ? (
                              <span className="inline-flex items-center gap-1 rounded-md bg-slate-900 px-2 py-0.5 text-[11px] font-bold text-amber-400">
                                <Crown className="h-3 w-3" />
                                Admin principal
                              </span>
                            ) : item.active ? (
                              <span className="inline-flex items-center gap-1 rounded-md bg-emerald-100 px-2 py-0.5 text-[11px] font-bold text-emerald-800">
                                <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" />
                                Activo
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1 rounded-md bg-amber-100 px-2 py-0.5 text-[11px] font-bold text-amber-900">
                                <span className="h-1.5 w-1.5 rounded-full bg-amber-600" />
                                Pausado
                              </span>
                            )}
                          </div>
                          {(item.name || item.notes) && (
                            <p className="mt-1 text-xs text-slate-600">
                              {item.name}
                              {item.name && item.notes ? ' · ' : ''}
                              {item.notes && (
                                <span className="text-slate-500">{item.notes}</span>
                              )}
                            </p>
                          )}
                          <p className="mt-1 text-[11px] text-slate-400">
                            Agregado: {formatDateTime(item.createdAt)}
                          </p>
                        </div>

                        {!isPrimaryAdmin && (
                          <div className="flex flex-wrap items-center gap-2 shrink-0">
                            <button
                              type="button"
                              disabled={isBusy}
                              onClick={() =>
                                void handleToggleActive(
                                  item.email,
                                  !item.active,
                                  item.name || ''
                                )
                              }
                              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-bold transition-colors cursor-pointer disabled:opacity-50 ${
                                item.active
                                  ? 'border border-amber-300 bg-amber-50 text-amber-900 hover:bg-amber-100'
                                  : 'border border-emerald-300 bg-emerald-50 text-emerald-900 hover:bg-emerald-100'
                              }`}
                            >
                              {busyId === `toggle:${item.email}` ? (
                                <Loader2 className="h-3.5 w-3.5 animate-spin" />
                              ) : item.active ? (
                                <Pause className="h-3.5 w-3.5" />
                              ) : (
                                <Play className="h-3.5 w-3.5" />
                              )}
                              <span>{item.active ? 'Pausar' : 'Reactivar'}</span>
                            </button>

                            {confirming ? (
                              <div className="inline-flex items-center gap-1 rounded-lg border border-red-300 bg-red-50 px-2 py-1">
                                <span className="text-[11px] font-bold text-red-800 px-1">
                                  ¿Eliminar?
                                </span>
                                <button
                                  type="button"
                                  disabled={isBusy}
                                  onClick={() => void handleDeleteAllowed(item.email)}
                                  className="rounded-md bg-red-600 px-2 py-1 text-[11px] font-bold text-white hover:bg-red-700 cursor-pointer"
                                >
                                  Sí
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setConfirmDeleteEmail(null)}
                                  className="rounded-md bg-white px-2 py-1 text-[11px] font-semibold text-slate-700 hover:bg-slate-100 cursor-pointer"
                                >
                                  No
                                </button>
                              </div>
                            ) : (
                              <button
                                type="button"
                                disabled={isBusy}
                                onClick={() => setConfirmDeleteEmail(item.email)}
                                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-2 text-xs font-semibold text-slate-600 hover:border-red-300 hover:bg-red-50 hover:text-red-700 transition-colors cursor-pointer"
                                aria-label={`Eliminar ${item.email}`}
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                                <span className="hidden sm:inline">Eliminar</span>
                              </button>
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          ) : activeTab === 'solicitudes' ? (
            <div className="space-y-5">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h2 className="text-base font-bold text-slate-900">
                    Solicitudes de permiso
                  </h2>
                  <p className="text-xs text-slate-500">
                    Al aprobar una solicitud, el correo se agrega automáticamente a{' '}
                    <span className="font-semibold text-slate-700">Autorizados</span> y el
                    usuario entra al instante.
                  </p>
                </div>

                <div className="inline-flex rounded-xl border border-slate-200 bg-slate-100 p-1 text-xs font-semibold self-start">
                  <button
                    type="button"
                    onClick={() => setRequestFilter('pendientes')}
                    className={`rounded-lg px-3 py-1.5 transition-colors cursor-pointer ${
                      requestFilter === 'pendientes'
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Pendientes ({stats.pendingCount})
                  </button>
                  <button
                    type="button"
                    onClick={() => setRequestFilter('todas')}
                    className={`rounded-lg px-3 py-1.5 transition-colors cursor-pointer ${
                      requestFilter === 'todas'
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Historial ({requests.length})
                  </button>
                </div>
              </div>

              {filteredRequests.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-slate-300 py-14 text-center">
                  <CheckCircle2 className="mx-auto h-8 w-8 text-emerald-500/70" />
                  <p className="mt-2.5 text-sm font-semibold text-slate-700">
                    {requestFilter === 'pendientes'
                      ? 'No hay solicitudes pendientes'
                      : 'Todavía no hay solicitudes registradas'}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    Cuando alguien sin autorización solicite acceso, aparecerá aquí en
                    tiempo real.
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {filteredRequests.map((req) => {
                    const isBusy =
                      busyId === `req:${req.id}` || busyId === `delreq:${req.id}`;

                    return (
                      <div
                        key={req.id}
                        className={`rounded-2xl border p-4 sm:p-5 transition-colors ${
                          req.status === 'pending'
                            ? 'border-amber-300 bg-amber-50/40'
                            : 'border-slate-200 bg-white'
                        }`}
                      >
                        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                          <div className="flex items-start gap-3 min-w-0">
                            {req.photoURL ? (
                              <img
                                src={req.photoURL}
                                alt={req.displayName}
                                referrerPolicy="no-referrer"
                                className="h-10 w-10 rounded-full object-cover ring-2 ring-white shadow-xs shrink-0"
                              />
                            ) : (
                              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-900 text-xs font-bold text-amber-400 shrink-0">
                                {(req.displayName || req.email || 'U')
                                  .charAt(0)
                                  .toUpperCase()}
                              </div>
                            )}
                            <div className="min-w-0">
                              <div className="flex flex-wrap items-center gap-2">
                                <p className="text-sm font-bold text-slate-900">
                                  {req.displayName || 'Sin nombre'}
                                </p>
                                {req.status === 'pending' ? (
                                  <span className="inline-flex items-center gap-1 rounded-md bg-amber-200/80 px-2 py-0.5 text-[11px] font-bold text-amber-950">
                                    <Clock className="h-3 w-3" />
                                    Pendiente
                                  </span>
                                ) : req.status === 'approved' ? (
                                  <span className="inline-flex items-center gap-1 rounded-md bg-emerald-100 px-2 py-0.5 text-[11px] font-bold text-emerald-800">
                                    <Check className="h-3 w-3" />
                                    Aprobada
                                  </span>
                                ) : (
                                  <span className="inline-flex items-center gap-1 rounded-md bg-red-100 px-2 py-0.5 text-[11px] font-bold text-red-800">
                                    <XCircle className="h-3 w-3" />
                                    Rechazada
                                  </span>
                                )}
                              </div>
                              <p className="text-xs font-medium text-slate-600 break-all">
                                {req.email}
                              </p>
                              {req.message && (
                                <p className="mt-2 rounded-xl border border-slate-200/80 bg-white px-3 py-2 text-xs italic text-slate-700">
                                  “{req.message}”
                                </p>
                              )}
                              <p className="mt-2 text-[11px] text-slate-400">
                                Enviada: {formatDateTime(req.updatedAt || req.createdAt)}
                              </p>
                            </div>
                          </div>

                          <div className="flex flex-wrap items-center gap-2 shrink-0">
                            {req.status !== 'approved' && (
                              <button
                                type="button"
                                disabled={isBusy}
                                onClick={() => void handleApproveRequest(req)}
                                className="btn-3d inline-flex items-center gap-1.5 rounded-xl bg-emerald-700 px-3.5 py-2 text-xs font-bold text-white hover:bg-emerald-800 disabled:opacity-50 cursor-pointer"
                              >
                                {busyId === `req:${req.id}` ? (
                                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                                ) : (
                                  <Check className="h-3.5 w-3.5" />
                                )}
                                <span>Aprobar</span>
                              </button>
                            )}

                            {req.status === 'pending' && (
                              <button
                                type="button"
                                disabled={isBusy}
                                onClick={() => void handleRejectRequest(req)}
                                className="inline-flex items-center gap-1.5 rounded-xl border border-red-300 bg-white px-3.5 py-2 text-xs font-bold text-red-700 hover:bg-red-50 disabled:opacity-50 cursor-pointer"
                              >
                                <X className="h-3.5 w-3.5" />
                                <span>Rechazar</span>
                              </button>
                            )}

                            {req.status !== 'pending' && (
                              <button
                                type="button"
                                disabled={isBusy}
                                onClick={() => void handleDeleteRequest(req)}
                                className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-2.5 py-2 text-xs font-semibold text-slate-500 hover:border-red-300 hover:bg-red-50 hover:text-red-700 cursor-pointer"
                                aria-label={`Eliminar solicitud de ${req.email}`}
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                                <span>Borrar</span>
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          ) : (
            <div className="space-y-5">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h2 className="text-base font-bold text-slate-900">
                    Registro de ingresos y última conexión
                  </h2>
                  <p className="text-xs text-slate-500">
                    Ordenado desde la conexión más reciente. Podés pausar o reactivar el
                    acceso directamente desde aquí.
                  </p>
                </div>

                <div className="relative w-full sm:w-72">
                  <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    type="search"
                    value={searchUsage}
                    onChange={(e) => setSearchUsage(e.target.value)}
                    placeholder="Filtrar usuario o dispositivo..."
                    className="w-full rounded-xl border border-slate-300 bg-white py-2 pl-10 pr-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-600/20"
                  />
                </div>
              </div>

              {filteredSessions.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-slate-300 py-14 text-center text-sm text-slate-500">
                  Todavía no hay registros de actividad que coincidan con tu búsqueda.
                </div>
              ) : (
                <div className="overflow-x-auto rounded-2xl border border-slate-200">
                  <table className="w-full text-left border-collapse min-w-[680px]">
                    <thead>
                      <tr className="border-b border-slate-200 bg-slate-50 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                        <th className="px-4 py-3">Usuario</th>
                        <th className="px-4 py-3 text-center">Ingresos</th>
                        <th className="px-4 py-3">Última conexión</th>
                        <th className="px-4 py-3">Dispositivo</th>
                        <th className="px-4 py-3 text-right">Acción</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-sm">
                      {filteredSessions.map((session) => {
                        const email = session.email.toLowerCase();
                        const isPrimaryAdmin = email === ADMIN_EMAIL;
                        const allowedRecord = allowedByEmail.get(email);
                        const isActive = isPrimaryAdmin || allowedRecord?.active === true;
                        const isBusy = busyId === `toggle:${email}`;

                        return (
                          <tr
                            key={session.id}
                            className={isActive ? 'bg-white' : 'bg-amber-50/40'}
                          >
                            <td className="px-4 py-3.5">
                              <div className="flex items-center gap-3">
                                {session.photoURL ? (
                                  <img
                                    src={session.photoURL}
                                    alt={session.displayName}
                                    referrerPolicy="no-referrer"
                                    className="h-9 w-9 rounded-full object-cover ring-2 ring-white shadow-xs shrink-0"
                                  />
                                ) : (
                                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-indigo-900 text-xs font-bold text-white shrink-0">
                                    {(session.displayName || email)
                                      .charAt(0)
                                      .toUpperCase()}
                                  </div>
                                )}
                                <div className="min-w-0">
                                  <div className="flex items-center gap-1.5">
                                    <p className="font-semibold text-slate-900 truncate max-w-[190px]">
                                      {session.displayName}
                                    </p>
                                    {isPrimaryAdmin ? (
                                      <Crown className="h-3.5 w-3.5 text-amber-500 shrink-0" />
                                    ) : !isActive ? (
                                      <span className="rounded bg-amber-100 px-1.5 py-0.5 text-[10px] font-bold text-amber-900">
                                        Pausado
                                      </span>
                                    ) : null}
                                  </div>
                                  <p className="text-xs text-slate-500 truncate max-w-[230px]">
                                    {email}
                                  </p>
                                </div>
                              </div>
                            </td>

                            <td className="px-4 py-3.5 text-center">
                              <span className="inline-flex min-w-[2.5rem] items-center justify-center rounded-lg bg-indigo-50 px-2.5 py-1 font-mono text-xs font-bold text-indigo-800 border border-indigo-200/70 tabular-nums">
                                {session.loginCount}
                              </span>
                            </td>

                            <td className="px-4 py-3.5">
                              <p className="text-xs font-semibold text-slate-800">
                                {formatRelativeTime(session.lastLoginAt)}
                              </p>
                              <p className="text-[11px] text-slate-400">
                                {formatDateTime(session.lastLoginAt)}
                              </p>
                            </td>

                            <td className="px-4 py-3.5">
                              <p className="text-xs text-slate-600">
                                {session.userAgent || '—'}
                              </p>
                              <p className="text-[11px] text-slate-400">
                                1° vez: {formatDateTime(session.firstLoginAt)}
                              </p>
                            </td>

                            <td className="px-4 py-3.5 text-right">
                              {isPrimaryAdmin ? (
                                <span className="text-[11px] font-semibold text-slate-400">
                                  Admin
                                </span>
                              ) : (
                                <button
                                  type="button"
                                  disabled={isBusy}
                                  onClick={() =>
                                    void handleToggleActive(
                                      email,
                                      !isActive,
                                      session.displayName
                                    )
                                  }
                                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition-colors cursor-pointer disabled:opacity-50 ${
                                    isActive
                                      ? 'border border-amber-300 bg-amber-50 text-amber-900 hover:bg-amber-100'
                                      : 'border border-emerald-300 bg-emerald-50 text-emerald-900 hover:bg-emerald-100'
                                  }`}
                                >
                                  {isBusy ? (
                                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                                  ) : isActive ? (
                                    <Pause className="h-3.5 w-3.5" />
                                  ) : (
                                    <Play className="h-3.5 w-3.5" />
                                  )}
                                  <span>{isActive ? 'Pausar' : 'Reactivar'}</span>
                                </button>
                              )}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

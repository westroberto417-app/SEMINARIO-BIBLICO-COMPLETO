import {
  onAuthStateChanged,
  signInWithPopup,
  signOut as firebaseSignOut,
  type User,
} from 'firebase/auth';
import {
  collection,
  doc,
  getDoc,
  increment,
  limit,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore';
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import {
  ADMIN_EMAIL,
  auth,
  db,
  getShortDeviceSummary,
  googleProvider,
  handleFirestoreError,
  isQuotaExceededError,
  LIMITS,
  normalizeEmail,
  OperationType,
  sanitizePhotoUrl,
} from '../firebase';
import type { AccessRequestDoc, AccessStatus } from '../types/access';

interface AuthContextValue {
  user: User | null;
  authReady: boolean;
  isAdmin: boolean;
  accessStatus: AccessStatus;
  myRequest: AccessRequestDoc | null;
  pendingRequestsCount: number;
  authBusy: boolean;
  authError: string | null;
  quotaError: boolean;
  signInWithGoogle: () => Promise<void>;
  signOut: () => Promise<void>;
  submitAccessRequest: (message: string) => Promise<void>;
  clearAuthError: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

const SESSION_FLAG_PREFIX = 'ccb_session_logged_';

function mapAuthErrorToSpanish(error: unknown): string {
  const code =
    typeof error === 'object' && error !== null && 'code' in error
      ? String((error as { code?: unknown }).code)
      : '';

  switch (code) {
    case 'auth/popup-closed-by-user':
      return 'Cerraste la ventana de inicio de sesión antes de completar el ingreso.';
    case 'auth/cancelled-popup-request':
      return 'Se canceló la solicitud anterior. Intentá nuevamente.';
    case 'auth/popup-blocked':
      return 'Tu navegador bloqueó la ventana emergente de Google. Habilitá las ventanas emergentes e intentá otra vez.';
    case 'auth/network-request-failed':
      return 'No se pudo conectar con Google. Verificá tu conexión a internet.';
    case 'auth/unauthorized-domain':
      return 'Este dominio aún no está autorizado en Firebase Authentication.';
    case 'auth/user-disabled':
      return 'Esta cuenta fue deshabilitada por el administrador.';
    default:
      return 'No se pudo iniciar sesión con Google. Intentá nuevamente en unos instantes.';
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [accessStatus, setAccessStatus] = useState<AccessStatus>('loading');
  const [myRequest, setMyRequest] = useState<AccessRequestDoc | null>(null);
  const [pendingRequestsCount, setPendingRequestsCount] = useState(0);
  const [authBusy, setAuthBusy] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [quotaError, setQuotaError] = useState(false);

  const recordingSessionRef = useRef<string | null>(null);

  const normalizedEmail = user?.email ? normalizeEmail(user.email) : '';
  const isVerified = Boolean(user?.emailVerified && normalizedEmail);
  const isAdmin = isVerified && normalizedEmail === ADMIN_EMAIL;

  // 1. Firebase Auth state listener
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser);
      setAuthReady(true);
      setQuotaError(false);

      if (!firebaseUser) {
        setAccessStatus('unauthenticated');
        setMyRequest(null);
        setPendingRequestsCount(0);
        recordingSessionRef.current = null;
        return;
      }

      if (!firebaseUser.email || !firebaseUser.emailVerified) {
        setAccessStatus('unverified');
        setMyRequest(null);
        setPendingRequestsCount(0);
        return;
      }

      const email = normalizeEmail(firebaseUser.email);
      if (email === ADMIN_EMAIL) {
        setAccessStatus('authorized');
        setMyRequest(null);
      } else {
        setAccessStatus('checking');
      }
    });

    return unsubscribe;
  }, []);

  // 2. Real-time authorization check on allowed_emails/{email} for non-admin verified users
  useEffect(() => {
    if (!authReady || !user || !isVerified) return;
    if (isAdmin) {
      setAccessStatus('authorized');
      return;
    }

    const docPath = `allowed_emails/${normalizedEmail}`;
    const allowedRef = doc(db, 'allowed_emails', normalizedEmail);

    const unsubscribe = onSnapshot(
      allowedRef,
      (snap) => {
        if (snap.exists()) {
          const data = snap.data();
          if (data?.active === true) {
            setAccessStatus('authorized');
          } else {
            setAccessStatus('paused');
          }
        } else {
          setAccessStatus('unauthorized');
        }
      },
      (error) => {
        if (isQuotaExceededError(error)) {
          setQuotaError(true);
          return;
        }
        try {
          handleFirestoreError(error, OperationType.GET, docPath);
        } catch {
          setAccessStatus('unauthorized');
          setAuthError('No se pudo verificar tu permiso de acceso. Intentá recargar la página.');
        }
      }
    );

    return unsubscribe;
  }, [authReady, user, isVerified, isAdmin, normalizedEmail]);

  // 3. Real-time listener for user's own access_requests/{uid} when not authorized
  useEffect(() => {
    if (!authReady || !user || !isVerified || isAdmin) {
      setMyRequest(null);
      return;
    }

    const uid = user.uid;
    const reqPath = `access_requests/${uid}`;
    const reqRef = doc(db, 'access_requests', uid);

    const unsubscribe = onSnapshot(
      reqRef,
      (snap) => {
        if (snap.exists()) {
          setMyRequest({
            id: snap.id,
            ...(snap.data() as Omit<AccessRequestDoc, 'id'>),
          });
        } else {
          setMyRequest(null);
        }
      },
      (error) => {
        if (isQuotaExceededError(error)) {
          setQuotaError(true);
          return;
        }
        try {
          handleFirestoreError(error, OperationType.GET, reqPath);
        } catch {
          // Keep UI functional even if request listener fails
        }
      }
    );

    return unsubscribe;
  }, [authReady, user, isVerified, isAdmin]);

  // 4. Ensure primary admin exists in allowed_emails (once per sign-in) so Admin tab lists it cleanly
  useEffect(() => {
    if (!authReady || !user || !isAdmin) return;

    const ensureAdminRecord = async () => {
      const adminPath = `allowed_emails/${ADMIN_EMAIL}`;
      try {
        const ref = doc(db, 'allowed_emails', ADMIN_EMAIL);
        const snap = await getDoc(ref);
        if (!snap.exists()) {
          await setDoc(ref, {
            email: ADMIN_EMAIL,
            name: (user.displayName || 'Pastor Esteban West').trim().slice(0, LIMITS.NAME_MAX),
            notes: 'Administrador principal',
            active: true,
            addedBy: ADMIN_EMAIL,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
        }
      } catch (error) {
        if (isQuotaExceededError(error)) {
          setQuotaError(true);
          return;
        }
        try {
          handleFirestoreError(error, OperationType.WRITE, adminPath);
        } catch {
          // Non-blocking for primary admin access
        }
      }
    };

    void ensureAdminRecord();
  }, [authReady, user, isAdmin]);

  // 5. Record authorized user session (once per browser session / fresh login)
  useEffect(() => {
    if (!authReady || !user || !isVerified || accessStatus !== 'authorized') return;

    const uid = user.uid;
    const flagKey = `${SESSION_FLAG_PREFIX}${uid}`;

    try {
      if (sessionStorage.getItem(flagKey) === '1') return;
    } catch {
      // sessionStorage may be blocked in restricted iframes; fallback to in-memory ref
    }

    if (recordingSessionRef.current === uid) return;
    recordingSessionRef.current = uid;

    const recordSession = async () => {
      const sessionPath = `user_sessions/${uid}`;
      const sessionRef = doc(db, 'user_sessions', uid);
      const displayName = (user.displayName || normalizedEmail.split('@')[0] || 'Usuario')
        .trim()
        .slice(0, LIMITS.NAME_MAX);
      const photoURL = sanitizePhotoUrl(user.photoURL);
      const userAgent = getShortDeviceSummary();

      try {
        const existingSnap = await getDoc(sessionRef);
        if (existingSnap.exists()) {
          await updateDoc(sessionRef, {
            displayName,
            photoURL,
            loginCount: increment(1),
            lastLoginAt: serverTimestamp(),
            userAgent,
          });
        } else {
          await setDoc(sessionRef, {
            uid,
            email: normalizedEmail,
            displayName,
            photoURL,
            loginCount: 1,
            firstLoginAt: serverTimestamp(),
            lastLoginAt: serverTimestamp(),
            userAgent,
          });
        }

        try {
          sessionStorage.setItem(flagKey, '1');
        } catch {
          // Ignore storage error
        }
      } catch (error) {
        recordingSessionRef.current = null;
        if (isQuotaExceededError(error)) {
          setQuotaError(true);
          return;
        }
        try {
          handleFirestoreError(error, OperationType.WRITE, sessionPath);
        } catch {
          // Do not block the authorized user from viewing lessons if session logging fails
        }
      }
    };

    void recordSession();
  }, [authReady, user, isVerified, accessStatus, normalizedEmail]);

  // 6. Live pending requests badge counter (Admin ONLY, bounded query)
  useEffect(() => {
    if (!authReady || !user || !isAdmin) {
      setPendingRequestsCount(0);
      return;
    }

    const q = query(
      collection(db, 'access_requests'),
      where('status', '==', 'pending'),
      limit(200)
    );

    const unsubscribe = onSnapshot(
      q,
      (snap) => {
        setPendingRequestsCount(snap.size);
      },
      (error) => {
        if (isQuotaExceededError(error)) {
          setQuotaError(true);
          return;
        }
        try {
          handleFirestoreError(error, OperationType.LIST, 'access_requests');
        } catch {
          // Non-blocking badge counter
        }
      }
    );

    return unsubscribe;
  }, [authReady, user, isAdmin]);

  const signInWithGoogle = useCallback(async () => {
    setAuthError(null);
    setAuthBusy(true);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (error) {
      setAuthError(mapAuthErrorToSpanish(error));
    } finally {
      setAuthBusy(false);
    }
  }, []);

  const signOut = useCallback(async () => {
    setAuthError(null);
    const currentUid = auth.currentUser?.uid;
    if (currentUid) {
      try {
        sessionStorage.removeItem(`${SESSION_FLAG_PREFIX}${currentUid}`);
      } catch {
        // Ignore
      }
    }
    recordingSessionRef.current = null;
    await firebaseSignOut(auth);
  }, []);

  const submitAccessRequest = useCallback(
    async (rawMessage: string) => {
      if (!auth.currentUser || !auth.currentUser.email || !auth.currentUser.emailVerified) {
        throw new Error('Debés iniciar sesión con una cuenta de Google verificada.');
      }

      const uid = auth.currentUser.uid;
      const email = normalizeEmail(auth.currentUser.email);
      const displayName = (auth.currentUser.displayName || email.split('@')[0] || 'Usuario')
        .trim()
        .slice(0, LIMITS.NAME_MAX);
      const photoURL = sanitizePhotoUrl(auth.currentUser.photoURL);
      const message = rawMessage.trim().slice(0, LIMITS.MESSAGE_MAX);

      const reqPath = `access_requests/${uid}`;
      const reqRef = doc(db, 'access_requests', uid);

      try {
        const snap = await getDoc(reqRef);
        if (snap.exists()) {
          const data = snap.data();
          if (data?.status === 'pending') {
            return;
          }
          if (data?.status === 'rejected') {
            await updateDoc(reqRef, {
              displayName,
              photoURL,
              message,
              status: 'pending',
              updatedAt: serverTimestamp(),
            });
            return;
          }
          return;
        }

        await setDoc(reqRef, {
          uid,
          email,
          displayName,
          photoURL,
          message,
          status: 'pending',
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      } catch (error) {
        if (isQuotaExceededError(error)) {
          setQuotaError(true);
        }
        handleFirestoreError(error, OperationType.WRITE, reqPath);
      }
    },
    []
  );

  const clearAuthError = useCallback(() => setAuthError(null), []);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      authReady,
      isAdmin,
      accessStatus,
      myRequest,
      pendingRequestsCount,
      authBusy,
      authError,
      quotaError,
      signInWithGoogle,
      signOut,
      submitAccessRequest,
      clearAuthError,
    }),
    [
      user,
      authReady,
      isAdmin,
      accessStatus,
      myRequest,
      pendingRequestsCount,
      authBusy,
      authError,
      quotaError,
      signInWithGoogle,
      signOut,
      submitAccessRequest,
      clearAuthError,
    ]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth debe utilizarse dentro de AuthProvider.');
  }
  return ctx;
}

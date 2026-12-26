import {
  BookOpen,
  LogOut,
  Menu,
  RotateCcw,
  Search,
  ShieldCheck,
  X,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useProgress } from '../context/ProgressContext';
import { CURSO_DATA } from '../data/courseData';
import { getLevelTheme } from '../utils/levelThemes';
import { PWAInstallButton } from './PWAInstallButton';
import { ResetProgressModal } from './ResetProgressModal';
import { SearchModal } from './SearchModal';

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [resetOpen, setResetOpen] = useState(false);
  const location = useLocation();
  const { progresoTotal, reiniciarProgreso } = useProgress();
  const { user, isAdmin, pendingRequestsCount, signOut } = useAuth();
  const resumen = progresoTotal();

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-slate-200/90 bg-white/95 backdrop-blur-md shadow-xs">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
          {/* Zone 1: Brand mark with original dark-slate book icon */}
          <Link
            to="/"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="group inline-flex items-center gap-2.5 whitespace-nowrap shrink-0"
            title="Ir al inicio / volver arriba"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-slate-900 text-amber-400 shadow-sm transition-transform group-hover:scale-105">
              <BookOpen className="h-4.5 w-4.5" />
            </span>
            <span className="font-heading text-xl lg:text-2xl font-bold text-slate-900 group-hover:text-amber-700 transition-colors">
              Capacitación Bíblica
            </span>
          </Link>

          {/* Zone 2: Clean single-line text nav links with level-colored active underline */}
          <nav
            aria-label="Navegación principal"
            className="hidden lg:flex items-center gap-5 text-sm font-medium"
          >
            <Link
              to="/"
              className={`whitespace-nowrap shrink-0 py-1.5 border-b-2 transition-colors ${
                location.pathname === '/'
                  ? 'border-slate-900 text-slate-900 font-semibold'
                  : 'border-transparent text-slate-600 hover:text-slate-900 hover:border-slate-300'
              }`}
            >
              Inicio
            </Link>
            {CURSO_DATA.niveles.map((nivel) => {
              const active = location.pathname.startsWith(`/nivel/${nivel.id}`);
              const t = getLevelTheme(nivel.id);
              return (
                <Link
                  key={nivel.id}
                  to={`/nivel/${nivel.id}`}
                  style={
                    active
                      ? { borderBottomColor: t.solid, color: t.softText }
                      : undefined
                  }
                  className={`whitespace-nowrap shrink-0 py-1.5 border-b-2 transition-colors ${
                    active
                      ? 'font-semibold'
                      : 'border-transparent text-slate-600 hover:text-slate-900 hover:border-slate-300'
                  }`}
                >
                  Nivel {nivel.id}
                </Link>
              );
            })}
          </nav>

          {/* Zone 3: Actions (Buscar, Panel Admin for admin only, Salir, mobile toggle) */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3 sm:px-3.5 py-2 text-xs font-semibold text-white hover:bg-slate-800 transition-colors cursor-pointer whitespace-nowrap shrink-0 min-h-[38px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500"
              aria-label="Buscar lecciones"
            >
              <Search className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Buscar</span>
            </button>

            {isAdmin && (
              <Link
                to="/admin"
                className={`relative inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-bold transition-colors whitespace-nowrap shrink-0 min-h-[38px] ${
                  location.pathname === '/admin'
                    ? 'border-amber-600 bg-amber-600 text-white shadow-xs'
                    : 'border-amber-300 bg-amber-50 text-amber-900 hover:bg-amber-100'
                }`}
              >
                <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
                <span className="hidden sm:inline">Panel Admin</span>
                {pendingRequestsCount > 0 && (
                  <span
                    className="inline-flex min-w-[1.2rem] h-[1.2rem] items-center justify-center rounded-full bg-red-600 px-1 font-mono text-[10px] font-bold text-white shadow-xs tabular-nums"
                    title={`${pendingRequestsCount} solicitud(es) pendiente(s)`}
                  >
                    {pendingRequestsCount}
                  </span>
                )}
              </Link>
            )}

            <button
              type="button"
              onClick={() => void signOut()}
              className="hidden sm:inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:border-red-200 hover:bg-red-50 hover:text-red-700 transition-colors cursor-pointer whitespace-nowrap shrink-0 min-h-[38px]"
              aria-label="Cerrar sesión"
              title={user?.email ? `Sesión: ${user.email}` : 'Cerrar sesión'}
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>Salir</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-lg text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
              aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="lg:hidden border-t border-slate-200 bg-white px-4 py-4 shadow-xl space-y-1.5">
            {user?.email && (
              <div className="mb-2 flex items-center gap-2.5 rounded-xl bg-slate-50 px-3 py-2.5 border border-slate-200/70">
                {user.photoURL ? (
                  <img
                    src={user.photoURL}
                    alt={user.displayName || 'Usuario'}
                    referrerPolicy="no-referrer"
                    className="h-8 w-8 rounded-full object-cover shrink-0"
                  />
                ) : (
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-900 text-xs font-bold text-amber-400 shrink-0">
                    {(user.displayName || user.email).charAt(0).toUpperCase()}
                  </div>
                )}
                <div className="min-w-0">
                  <p className="truncate text-xs font-bold text-slate-900">
                    {user.displayName || 'Usuario'}
                  </p>
                  <p className="truncate text-[11px] text-slate-500">{user.email}</p>
                </div>
              </div>
            )}

            <Link
              to="/"
              onClick={() => setMobileOpen(false)}
              className={`block rounded-xl px-3.5 py-3 text-sm font-semibold ${
                location.pathname === '/'
                  ? 'bg-slate-100 text-slate-900'
                  : 'text-slate-700 hover:bg-slate-50'
              }`}
            >
              Inicio
            </Link>
            {CURSO_DATA.niveles.map((nivel) => {
              const t = getLevelTheme(nivel.id);
              const active = location.pathname.startsWith(`/nivel/${nivel.id}`);
              return (
                <Link
                  key={nivel.id}
                  to={`/nivel/${nivel.id}`}
                  onClick={() => setMobileOpen(false)}
                  style={
                    active
                      ? { backgroundColor: t.softBg, color: t.softText }
                      : undefined
                  }
                  className="flex items-center justify-between rounded-xl px-3.5 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                >
                  <span className="truncate pr-3">
                    Nivel {nivel.id}: {nivel.titulo}
                  </span>
                  <span className="font-mono text-xs text-slate-500 tabular-nums whitespace-nowrap shrink-0">
                    {nivel.lecciones.length} lec.
                  </span>
                </Link>
              );
            })}

            {isAdmin && (
              <Link
                to="/admin"
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-between rounded-xl border border-amber-200 bg-amber-50 px-3.5 py-3 text-sm font-bold text-amber-950"
              >
                <span className="inline-flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-amber-700" />
                  <span>Panel Admin</span>
                </span>
                {pendingRequestsCount > 0 && (
                  <span className="inline-flex min-w-[1.4rem] items-center justify-center rounded-full bg-red-600 px-1.5 py-0.5 font-mono text-[11px] font-bold text-white tabular-nums">
                    {pendingRequestsCount}
                  </span>
                )}
              </Link>
            )}

            <div className="mt-3 pt-3 border-t border-slate-100 px-3.5 flex items-center justify-between text-xs text-slate-600">
              <span>Progreso general</span>
              <span className="font-mono font-semibold text-slate-900 tabular-nums">
                {resumen.porcentaje}% ({resumen.hechas}/{resumen.total})
              </span>
            </div>

            <div className="pt-2 px-1 space-y-2">
              <PWAInstallButton variant="light" fullWidth />

              {resumen.hechas > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    setResetOpen(true);
                  }}
                  className="w-full inline-flex items-center justify-center gap-1.5 rounded-lg bg-red-50 py-2.5 text-xs font-semibold text-red-700 hover:bg-red-100 transition-colors cursor-pointer min-h-[42px]"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Reiniciar recorrido</span>
                </button>
              )}

              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  void signOut();
                }}
                className="w-full inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white py-2.5 text-xs font-semibold text-slate-700 hover:bg-red-50 hover:text-red-700 hover:border-red-200 transition-colors cursor-pointer min-h-[42px]"
              >
                <LogOut className="h-3.5 w-3.5" />
                <span>Salir</span>
              </button>
            </div>
          </div>
        )}
      </header>

      <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
      <ResetProgressModal
        isOpen={resetOpen}
        onClose={() => setResetOpen(false)}
        onConfirm={reiniciarProgreso}
        leccionesCompletadas={resumen.hechas}
      />
    </>
  );
}

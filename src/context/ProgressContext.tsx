import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';
import { CURSO_DATA } from '../data/courseData';
import type { Nivel, ProgresoResumen, UltimaLeccion } from '../types/course';

const STORAGE_COMPLETED = 'seminario_lecciones_completadas';
const STORAGE_LAST_LESSON = 'seminario_ultima_leccion_visitada';
const STORAGE_NOTES = 'seminario_notas_lecciones_v1';

interface ProgressContextValue {
  completadas: string[];
  ultimaLeccionVisitada: UltimaLeccion | null;
  notas: Record<string, string>;
  guardarUltimaLeccion: (nivelId: number, leccionId: string) => void;
  toggleLeccion: (leccionId: string) => void;
  marcarLeccion: (leccionId: string) => void;
  desmarcarLeccion: (leccionId: string) => void;
  estaCompletada: (leccionId: string) => boolean;
  guardarNota: (leccionId: string, texto: string) => void;
  progresoNivel: (nivel: Nivel) => ProgresoResumen;
  progresoTotal: () => ProgresoResumen;
  reiniciarProgreso: () => void;
}

const ProgressContext = createContext<ProgressContextValue | undefined>(undefined);

function readCompletedFromStorage(): string[] {
  try {
    const raw =
      localStorage.getItem(STORAGE_COMPLETED) ||
      localStorage.getItem('capacitacion_completadas') ||
      localStorage.getItem('completadas');
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        return parsed.filter((item): item is string => typeof item === 'string');
      }
    }
  } catch {
    // Ignore storage read errors in restricted contexts
  }
  return [];
}

function readLastLessonFromStorage(): UltimaLeccion | null {
  try {
    const raw =
      localStorage.getItem(STORAGE_LAST_LESSON) ||
      localStorage.getItem('ultima_leccion') ||
      localStorage.getItem('last_visited_lesson');
    if (raw) {
      const parsed = JSON.parse(raw);
      if (
        parsed &&
        typeof parsed.nivelId === 'number' &&
        typeof parsed.leccionId === 'string'
      ) {
        return parsed;
      }
    }
  } catch {
    // Ignore storage read errors
  }
  return null;
}

function readNotesFromStorage(): Record<string, string> {
  try {
    const raw = localStorage.getItem(STORAGE_NOTES);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
        return parsed as Record<string, string>;
      }
    }
  } catch {
    // Ignore storage read errors
  }
  return {};
}

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [completadas, setCompletadas] = useState<string[]>(readCompletedFromStorage);
  const [ultimaLeccionVisitada, setUltimaLeccionVisitada] =
    useState<UltimaLeccion | null>(readLastLessonFromStorage);
  const [notas, setNotas] = useState<Record<string, string>>(readNotesFromStorage);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_COMPLETED, JSON.stringify(completadas));
    } catch {
      // Ignore quota errors
    }
  }, [completadas]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_NOTES, JSON.stringify(notas));
    } catch {
      // Ignore quota errors
    }
  }, [notas]);

  const guardarUltimaLeccion = useCallback((nivelId: number, leccionId: string) => {
    const next: UltimaLeccion = { nivelId, leccionId };
    setUltimaLeccionVisitada(next);
    try {
      localStorage.setItem(STORAGE_LAST_LESSON, JSON.stringify(next));
    } catch {
      // Ignore quota errors
    }
  }, []);

  const toggleLeccion = useCallback((leccionId: string) => {
    setCompletadas((prev) =>
      prev.includes(leccionId)
        ? prev.filter((id) => id !== leccionId)
        : [...prev, leccionId]
    );
  }, []);

  const marcarLeccion = useCallback((leccionId: string) => {
    setCompletadas((prev) => (prev.includes(leccionId) ? prev : [...prev, leccionId]));
  }, []);

  const desmarcarLeccion = useCallback((leccionId: string) => {
    setCompletadas((prev) => prev.filter((id) => id !== leccionId));
  }, []);

  const estaCompletada = useCallback(
    (leccionId: string) => completadas.includes(leccionId),
    [completadas]
  );

  const guardarNota = useCallback((leccionId: string, texto: string) => {
    setNotas((prev) => {
      if (!texto.trim()) {
        const next = { ...prev };
        delete next[leccionId];
        return next;
      }
      return { ...prev, [leccionId]: texto };
    });
  }, []);

  const progresoNivel = useCallback(
    (nivel: Nivel): ProgresoResumen => {
      const total = nivel.lecciones.length;
      const hechas = nivel.lecciones.filter((l) => completadas.includes(l.id)).length;
      return {
        total,
        hechas,
        porcentaje: total > 0 ? Math.round((hechas / total) * 100) : 0,
      };
    },
    [completadas]
  );

  const progresoTotal = useCallback((): ProgresoResumen => {
    const total = CURSO_DATA.niveles.reduce((acc, n) => acc + n.lecciones.length, 0);
    const hechas = completadas.length;
    return {
      total,
      hechas,
      porcentaje: total > 0 ? Math.round((hechas / total) * 100) : 0,
    };
  }, [completadas]);

  const reiniciarProgreso = useCallback(() => {
    setCompletadas([]);
    setUltimaLeccionVisitada(null);
    try {
      localStorage.removeItem(STORAGE_COMPLETED);
      localStorage.removeItem(STORAGE_LAST_LESSON);
      localStorage.removeItem('capacitacion_completadas');
      localStorage.removeItem('completadas');
      localStorage.removeItem('ultima_leccion');
      localStorage.removeItem('last_visited_lesson');
    } catch {
      // Ignore errors
    }
  }, []);

  return (
    <ProgressContext.Provider
      value={{
        completadas,
        ultimaLeccionVisitada,
        notas,
        guardarUltimaLeccion,
        toggleLeccion,
        marcarLeccion,
        desmarcarLeccion,
        estaCompletada,
        guardarNota,
        progresoNivel,
        progresoTotal,
        reiniciarProgreso,
      }}
    >
      {children}
    </ProgressContext.Provider>
  );
}

export function useProgress(): ProgressContextValue {
  const ctx = useContext(ProgressContext);
  if (!ctx) {
    throw new Error('useProgress must be used within a ProgressProvider');
  }
  return ctx;
}

import {
  createContext,
  useCallback,
  useContext,
  useState,
  type ReactNode,
} from 'react';
import type { DonacionConfig } from '../types/course';

const STORAGE_DONACION = 'capacitacion_donacion_config_v2';

export const DEFAULT_DONACION_CONFIG: DonacionConfig = {
  titulo: 'Invitame un Cafecito',
  subtitulo: 'Capacitación Cristiana Bíblica — Seminario Ministerial',
  frasePrincipal:
    'Si este material está bendiciendo tu vida colabora con nosotros para seguir llevando este material a muchos más',
  titular: 'Esteban West',
  alias: 'westtecnobell',
  cvu: '0000003100067616194578',
  email: 'WESTesteban@gmail.com',
  banco: 'Mercado Pago',
  cuitCuil: '20-XXXXXXXX-X',
  mercadoPagoLink: 'https://www.mercadopago.com.ar',
  notaAgradecimiento:
    'Tu colaboración voluntaria hace posible sostener la plataforma digital, los costos de servidores y continuar produciendo más materiales bíblicos gratuitos y accesibles para toda la comunidad.',
  versiculo:
    'Cada uno dé como propuso en su corazón: no con tristeza, ni por necesidad, porque Dios ama al dador alegre.',
  versiculoCita: '2 Corintios 9:7',
};

function loadDonacionConfig(): DonacionConfig {
  try {
    const raw = localStorage.getItem(STORAGE_DONACION);
    if (!raw) return DEFAULT_DONACION_CONFIG;
    const parsed = JSON.parse(raw) as Partial<DonacionConfig>;
    if (!parsed.alias || parsed.alias === 'esteban.west.mp') {
      return DEFAULT_DONACION_CONFIG;
    }
    const safeLink =
      !parsed.mercadoPagoLink ||
      parsed.mercadoPagoLink.includes('link.mercadopago.com.ar')
        ? 'https://www.mercadopago.com.ar'
        : parsed.mercadoPagoLink;
    return {
      ...DEFAULT_DONACION_CONFIG,
      ...parsed,
      mercadoPagoLink: safeLink,
    };
  } catch {
    return DEFAULT_DONACION_CONFIG;
  }
}

interface DonationContextValue {
  isOpen: boolean;
  openDonacion: () => void;
  closeDonacion: () => void;
  donacionData: DonacionConfig;
  updateData: (partial: Partial<DonacionConfig>) => void;
  resetData: () => void;
}

const DonationContext = createContext<DonationContextValue | undefined>(undefined);

export function DonationProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [donacionData, setDonacionData] =
    useState<DonacionConfig>(loadDonacionConfig);

  const openDonacion = useCallback(() => setIsOpen(true), []);
  const closeDonacion = useCallback(() => setIsOpen(false), []);

  const updateData = useCallback((partial: Partial<DonacionConfig>) => {
    setDonacionData((prev) => {
      const next = { ...prev, ...partial };
      try {
        localStorage.setItem(STORAGE_DONACION, JSON.stringify(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  }, []);

  const resetData = useCallback(() => {
    try {
      localStorage.removeItem(STORAGE_DONACION);
    } catch {
      // Ignore storage errors
    }
    setDonacionData(DEFAULT_DONACION_CONFIG);
  }, []);

  return (
    <DonationContext.Provider
      value={{
        isOpen,
        openDonacion,
        closeDonacion,
        donacionData,
        updateData,
        resetData,
      }}
    >
      {children}
    </DonationContext.Provider>
  );
}

export function useDonacion(): DonationContextValue {
  const ctx = useContext(DonationContext);
  if (!ctx) {
    throw new Error('useDonacion must be used within a DonationProvider');
  }
  return ctx;
}

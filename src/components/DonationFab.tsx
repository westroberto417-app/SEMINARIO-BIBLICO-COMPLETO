import { useDonacion } from '../context/DonationContext';
import { CoffeeIcon } from './CoffeeIcon';

export function DonationFab() {
  const { openDonacion } = useDonacion();

  return (
    <aside
      aria-label="Colaboración ministerial"
      className="fixed bottom-5 right-4 sm:bottom-6 sm:right-6 z-40"
    >
      <button
        onClick={openDonacion}
        type="button"
        className="flex items-center gap-2 rounded-full bg-amber-600 hover:bg-amber-500 px-3 py-2 sm:px-4 sm:py-2.5 text-white shadow-lg transition-transform duration-200 hover:scale-105 active:scale-95 cursor-pointer border border-amber-400/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500"
        aria-label="Invitanos un café para colaborar con el ministerio"
        title="Colaborar con un cafecito (Mercado Pago)"
      >
        <CoffeeIcon size="sm" steamColor="#FEF3C7" />
        <span className="hidden sm:inline text-xs font-semibold tracking-wide whitespace-nowrap shrink-0">
          Cafecito
        </span>
      </button>
    </aside>
  );
}

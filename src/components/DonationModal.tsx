import {
  Check,
  Copy,
  ExternalLink,
  Pencil,
  RotateCcw,
  Save,
  X,
} from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import { useDonacion } from '../context/DonationContext';
import { CoffeeIcon } from './CoffeeIcon';

export function DonationModal() {
  const { isOpen, closeDonacion, donacionData, updateData, resetData } =
    useDonacion();
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [form, setForm] = useState({
    titular: donacionData.titular,
    alias: donacionData.alias,
    cvu: donacionData.cvu,
    email: donacionData.email,
    mercadoPagoLink: donacionData.mercadoPagoLink,
  });

  useEffect(() => {
    setForm({
      titular: donacionData.titular,
      alias: donacionData.alias,
      cvu: donacionData.cvu,
      email: donacionData.email,
      mercadoPagoLink: donacionData.mercadoPagoLink,
    });
  }, [donacionData, isOpen]);

  useEffect(() => {
    if (!isOpen) {
      setIsEditing(false);
      return;
    }
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeDonacion();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, closeDonacion]);

  if (!isOpen) return null;

  const handleCopy = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      // Fallback ignored if clipboard unavailable
    }
  };

  const handleSave = (e: FormEvent) => {
    e.preventDefault();
    updateData({
      titular: form.titular.trim() || donacionData.titular,
      alias: form.alias.trim() || donacionData.alias,
      cvu: form.cvu.trim() || donacionData.cvu,
      email: form.email.trim() || donacionData.email,
      mercadoPagoLink: form.mercadoPagoLink.trim() || donacionData.mercadoPagoLink,
    });
    setIsEditing(false);
  };

  const transferRows = [
    { key: 'alias', label: 'Alias', value: donacionData.alias },
    { key: 'cvu', label: 'CVU', value: donacionData.cvu },
    { key: 'email', label: 'Correo', value: donacionData.email },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/65 backdrop-blur-xs"
      onClick={closeDonacion}
      role="dialog"
      aria-modal="true"
      aria-labelledby="donation-modal-title"
    >
      <div
        className="w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-slate-900 px-6 py-5 text-white">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-500 text-slate-950">
                <CoffeeIcon size="md" steamColor="#0f172a" />
              </div>
              <div>
                <h2
                  id="donation-modal-title"
                  className="font-heading text-lg font-bold text-white"
                >
                  {donacionData.titulo}
                </h2>
                <p className="text-xs text-slate-300">{donacionData.subtitulo}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={closeDonacion}
              className="rounded-lg p-1.5 text-slate-400 hover:bg-white/10 hover:text-white transition-colors cursor-pointer"
              aria-label="Cerrar ventana de colaboración"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-amber-100">
            {donacionData.frasePrincipal}
          </p>
        </div>

        <div className="p-6 space-y-5">
          {isEditing ? (
            <form onSubmit={handleSave} className="space-y-3.5">
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">
                  Titular
                </label>
                <input
                  type="text"
                  value={form.titular}
                  onChange={(e) => setForm({ ...form, titular: e.target.value })}
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-slate-900 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">
                  Alias ({donacionData.banco})
                </label>
                <input
                  type="text"
                  value={form.alias}
                  onChange={(e) => setForm({ ...form, alias: e.target.value })}
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm font-mono text-slate-900 focus:border-slate-900 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">
                  CVU
                </label>
                <input
                  type="text"
                  value={form.cvu}
                  onChange={(e) => setForm({ ...form, cvu: e.target.value })}
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm font-mono text-slate-900 focus:border-slate-900 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">
                  Correo de contacto
                </label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-slate-900 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">
                  Enlace de Mercado Pago
                </label>
                <input
                  type="url"
                  value={form.mercadoPagoLink}
                  onChange={(e) =>
                    setForm({ ...form, mercadoPagoLink: e.target.value })
                  }
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-slate-900 focus:outline-none"
                />
              </div>
              <div className="flex items-center justify-between pt-2">
                <button
                  type="button"
                  onClick={() => {
                    resetData();
                    setIsEditing(false);
                  }}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-slate-800 cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Restaurar valores</span>
                </button>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setIsEditing(false)}
                    className="rounded-lg border border-slate-200 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 cursor-pointer"
                  >
                    <Save className="h-3.5 w-3.5" />
                    <span>Guardar</span>
                  </button>
                </div>
              </div>
            </form>
          ) : (
            <>
              <div className="space-y-1">
                <div className="flex items-center justify-between text-xs text-slate-500 pb-2">
                  <span>
                    {donacionData.banco} · Titular:{' '}
                    <strong className="font-semibold text-slate-900">
                      {donacionData.titular}
                    </strong>
                  </span>
                  <button
                    type="button"
                    onClick={() => setIsEditing(true)}
                    className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-slate-900 cursor-pointer"
                    title="Editar datos de transferencia en este dispositivo"
                  >
                    <Pencil className="h-3 w-3" />
                    <span>Editar</span>
                  </button>
                </div>

                <div className="divide-y divide-slate-100 rounded-xl border border-slate-200 bg-slate-50/70">
                  {transferRows.map((row) => (
                    <div
                      key={row.key}
                      className="flex items-center justify-between gap-3 px-4 py-3"
                    >
                      <div className="min-w-0">
                        <span className="block text-xs text-slate-500">
                          {row.label}
                        </span>
                        <span className="block truncate font-mono text-sm font-semibold text-slate-900 tabular-nums">
                          {row.value}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleCopy(row.key, row.value)}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                      >
                        {copiedKey === row.key ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-emerald-600" />
                            <span className="text-emerald-700">Copiado</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" />
                            <span>Copiar</span>
                          </>
                        )}
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <a
                href={donacionData.mercadoPagoLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-amber-600 px-5 py-3 text-sm font-semibold text-white hover:bg-amber-500 transition-colors"
              >
                <span>Abrir {donacionData.banco}</span>
                <ExternalLink className="h-4 w-4" />
              </a>

              <p className="text-xs leading-relaxed text-slate-600">
                {donacionData.notaAgradecimiento}
              </p>

              <blockquote className="rounded-xl border border-amber-200/70 bg-amber-50/60 p-4 text-xs leading-relaxed text-slate-700">
                <p className="italic">«{donacionData.versiculo}»</p>
                <footer className="mt-1.5 font-semibold text-amber-900">
                  — {donacionData.versiculoCita}
                </footer>
              </blockquote>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

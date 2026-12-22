import { useEffect } from 'react';
import { RotateCcw, X } from 'lucide-react';
import { WeddingDetails } from '../data/wedding';

interface CustomizeDrawerProps {
  isOpen: boolean;
  details: WeddingDetails;
  onChange: (next: WeddingDetails) => void;
  onReset: () => void;
  onClose: () => void;
}

export function CustomizeDrawer({
  isOpen,
  details,
  onChange,
  onReset,
  onClose,
}: CustomizeDrawerProps) {
  useEffect(() => {
    if (!isOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const updateField = <K extends keyof WeddingDetails>(key: K, value: WeddingDetails[K]) => {
    onChange({ ...details, [key]: value });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#181615]/50 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Personnaliser les informations des mariés"
      onClick={onClose}
    >
      <div
        className="flex h-full w-full max-w-md flex-col bg-white shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#E8DFD1] px-6 py-5">
          <div>
            <h2 className="font-editorial text-2xl font-medium text-[#4D0C1D]">
              Personnaliser la page
            </h2>
            <p className="mt-0.5 text-xs text-[#665458]">
              Les modifications sont enregistrées automatiquement sur cet appareil.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full text-[#665458] transition-colors hover:bg-[#FAF7F5] hover:text-[#6A1228]"
            aria-label="Fermer le panneau"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 space-y-5 overflow-y-auto px-6 py-6">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="text-xs font-medium text-[#665458]">Prénom &amp; nom du marié</span>
              <input
                type="text"
                value={details.groomName}
                onChange={(event) => updateField('groomName', event.target.value)}
                className="mt-1.5 w-full border-b border-[#D8CBB8] bg-transparent py-2 text-sm text-[#231418] transition-colors focus:border-[#6A1228] focus:outline-none"
              />
            </label>
            <label className="block">
              <span className="text-xs font-medium text-[#665458]">Prénom &amp; nom de la mariée</span>
              <input
                type="text"
                value={details.brideName}
                onChange={(event) => updateField('brideName', event.target.value)}
                className="mt-1.5 w-full border-b border-[#D8CBB8] bg-transparent py-2 text-sm text-[#231418] transition-colors focus:border-[#6A1228] focus:outline-none"
              />
            </label>
          </div>

          <label className="block">
            <span className="text-xs font-medium text-[#665458]">Titre principal</span>
            <input
              type="text"
              value={details.heroHeadline}
              onChange={(event) => updateField('heroHeadline', event.target.value)}
              className="mt-1.5 w-full border-b border-[#D8CBB8] bg-transparent py-2 text-sm text-[#231418] transition-colors focus:border-[#6A1228] focus:outline-none"
            />
          </label>

          <label className="block">
            <span className="text-xs font-medium text-[#665458]">Message d’accueil</span>
            <textarea
              rows={3}
              value={details.heroLead}
              onChange={(event) => updateField('heroLead', event.target.value)}
              className="mt-1.5 w-full resize-none border border-[#E8DFD1] bg-[#FAF7F5]/60 p-3 text-sm leading-relaxed text-[#231418] transition-colors focus:border-[#C59D4B] focus:outline-none"
            />
          </label>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="text-xs font-medium text-[#665458]">Dates</span>
              <input
                type="text"
                value={details.dateLabel}
                onChange={(event) => updateField('dateLabel', event.target.value)}
                className="mt-1.5 w-full border-b border-[#D8CBB8] bg-transparent py-2 text-sm text-[#231418] transition-colors focus:border-[#6A1228] focus:outline-none"
              />
            </label>
            <label className="block">
              <span className="text-xs font-medium text-[#665458]">Lieu</span>
              <input
                type="text"
                value={details.cityLabel}
                onChange={(event) => updateField('cityLabel', event.target.value)}
                className="mt-1.5 w-full border-b border-[#D8CBB8] bg-transparent py-2 text-sm text-[#231418] transition-colors focus:border-[#6A1228] focus:outline-none"
              />
            </label>
          </div>

          <label className="block">
            <span className="text-xs font-medium text-[#665458]">Mot des mariés</span>
            <textarea
              rows={3}
              value={details.coupleNote}
              onChange={(event) => updateField('coupleNote', event.target.value)}
              className="mt-1.5 w-full resize-none border border-[#E8DFD1] bg-[#FAF7F5]/60 p-3 text-sm leading-relaxed text-[#231418] transition-colors focus:border-[#C59D4B] focus:outline-none"
            />
          </label>
        </div>

        <div className="flex items-center justify-between border-t border-[#E8DFD1] bg-[#FAF7F5] px-6 py-4">
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-2 text-xs font-medium text-[#665458] transition-colors hover:text-[#6A1228]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Réinitialiser
          </button>
          <button
            type="button"
            onClick={onClose}
            className="bg-[#6A1228] px-5 py-2.5 text-xs font-medium text-white transition-colors hover:bg-[#4D0C1D]"
          >
            Terminé
          </button>
        </div>
      </div>
    </div>
  );
}

import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { CouplePhoto } from '../data/wedding';

interface LightboxModalProps {
  photos: CouplePhoto[];
  activeIndex: number | null;
  onClose: () => void;
  onSelect: (index: number) => void;
  brideName: string;
  groomName: string;
}

export function LightboxModal({
  photos,
  activeIndex,
  onClose,
  onSelect,
  brideName,
  groomName,
}: LightboxModalProps) {
  useEffect(() => {
    if (activeIndex === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight') {
        onSelect((activeIndex + 1) % photos.length);
      } else if (event.key === 'ArrowLeft') {
        onSelect((activeIndex - 1 + photos.length) % photos.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeIndex, onClose, onSelect, photos.length]);

  if (activeIndex === null || !photos[activeIndex]) {
    return null;
  }

  const photo = photos[activeIndex];
  const label =
    photo.category === 'couple'
      ? `${groomName} & ${brideName}`
      : photo.category === 'bride'
      ? brideName
      : groomName;

  const handlePrev = () => onSelect((activeIndex - 1 + photos.length) % photos.length);
  const handleNext = () => onSelect((activeIndex + 1) % photos.length);

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col bg-[#22060D]/96 text-white backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={label}
      onClick={onClose}
    >
      <div
        className="flex items-center justify-between border-b border-[#C59D4B]/25 px-6 py-4 md:px-10"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-center gap-3 text-sm text-[#E5C982] tabular-nums">
          <span>
            {String(activeIndex + 1).padStart(2, '0')} / {String(photos.length).padStart(2, '0')}
          </span>
          <span aria-hidden="true">·</span>
          <span className="text-white">{label}</span>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#C59D4B]/40 text-white transition-colors duration-200 hover:border-[#E5C982] hover:bg-[#6A1228]"
          aria-label="Fermer la visionneuse"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <div className="relative flex flex-1 items-center justify-center overflow-hidden px-4 pb-6 md:px-16">
        <button
          type="button"
          onClick={(event) => {
            event.stopPropagation();
            handlePrev();
          }}
          className="absolute left-3 top-1/2 z-10 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#C59D4B]/40 bg-[#22060D]/70 text-white transition-colors duration-200 hover:border-[#E5C982] hover:bg-[#6A1228] md:left-6"
          aria-label="Photo précédente"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        <figure
          className="flex max-h-full max-w-4xl flex-col items-center gap-4"
          onClick={(event) => event.stopPropagation()}
        >
          <div className="relative max-h-[76vh] overflow-hidden border border-[#C59D4B]/30 bg-[#2E0812]">
            <img
              src={photo.src}
              alt={photo.alt}
              referrerPolicy="no-referrer"
              style={
                photo.trimLetterbox
                  ? { clipPath: 'inset(10% 0 10% 0)', marginTop: '-14%', marginBottom: '-14%' }
                  : photo.lightboxTrimRight
                  ? { clipPath: 'inset(0 28% 0 0)', transform: 'translateX(14%)' }
                  : undefined
              }
              className="max-h-[76vh] w-auto object-contain"
            />
          </div>
          <figcaption className="text-center font-editorial text-2xl font-normal tracking-wide text-white">
            {label}
          </figcaption>
        </figure>

        <button
          type="button"
          onClick={(event) => {
            event.stopPropagation();
            handleNext();
          }}
          className="absolute right-3 top-1/2 z-10 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#C59D4B]/40 bg-[#22060D]/70 text-white transition-colors duration-200 hover:border-[#E5C982] hover:bg-[#6A1228] md:right-6"
          aria-label="Photo suivante"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}

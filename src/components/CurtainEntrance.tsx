import { CSSProperties, useEffect, useState } from 'react';

interface CurtainEntranceProps {
  groomShort: string;
  brideShort: string;
  dateLabel: string;
  cityLabel: string;
  isOpen: boolean;
  onEnter: () => void;
}

const BUTTERFLIES = [
  { id: 'bf-1', left: '44%', top: '48%', size: 22, color: '#C59D4B', delay: '0.08s', duration: '3.1s', dir: 'left' },
  { id: 'bf-2', left: '53%', top: '44%', size: 18, color: '#E5C982', delay: '0.18s', duration: '3.3s', dir: 'right' },
  { id: 'bf-3', left: '48%', top: '56%', size: 16, color: '#FAF7F5', delay: '0.32s', duration: '2.9s', dir: 'left' },
  { id: 'bf-4', left: '50%', top: '38%', size: 20, color: '#8E243C', delay: '0.24s', duration: '3.4s', dir: 'right' },
  { id: 'bf-5', left: '38%', top: '52%', size: 15, color: '#E5C982', delay: '0.45s', duration: '3.0s', dir: 'left' },
  { id: 'bf-6', left: '60%', top: '54%', size: 17, color: '#C59D4B', delay: '0.4s', duration: '3.2s', dir: 'right' },
] as const;

const FLOWERS = [
  { id: 'fl-1', left: '34%', top: '26%', size: 13, color: '#FAF7F5', center: '#C59D4B', delay: '0.05s', duration: '3.4s', driftX: '-26px', kind: 'blossom' },
  { id: 'fl-2', left: '42%', top: '18%', size: 11, color: '#E5C982', center: '#FAF7F5', delay: '0.22s', duration: '3.6s', driftX: '24px', kind: 'petal' },
  { id: 'fl-3', left: '49%', top: '22%', size: 14, color: '#8E243C', center: '#E5C982', delay: '0.12s', duration: '3.2s', driftX: '-18px', kind: 'blossom' },
  { id: 'fl-4', left: '57%', top: '20%', size: 10, color: '#FAF7F5', center: '#C59D4B', delay: '0.3s', duration: '3.5s', driftX: '34px', kind: 'petal' },
  { id: 'fl-5', left: '64%', top: '28%', size: 12, color: '#E5C982', center: '#6A1228', delay: '0.16s', duration: '3.3s', driftX: '22px', kind: 'blossom' },
  { id: 'fl-6', left: '28%', top: '36%', size: 10, color: '#8E243C', center: '#E5C982', delay: '0.38s', duration: '3.2s', driftX: '-32px', kind: 'petal' },
  { id: 'fl-7', left: '70%', top: '38%', size: 11, color: '#FAF7F5', center: '#C59D4B', delay: '0.28s', duration: '3.5s', driftX: '28px', kind: 'petal' },
  { id: 'fl-8', left: '45%', top: '32%', size: 12, color: '#C59D4B', center: '#FAF7F5', delay: '0.46s', duration: '3.1s', driftX: '18px', kind: 'blossom' },
] as const;

export function CurtainEntrance({
  groomShort,
  brideShort,
  dateLabel,
  cityLabel,
  isOpen,
  onEnter,
}: CurtainEntranceProps) {
  const [unmounted, setUnmounted] = useState(isOpen);

  useEffect(() => {
    if (!isOpen) {
      setUnmounted(false);
      const prevOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = prevOverflow;
      };
    }

    // Keep overlay mounted briefly after curtains glide open so the discreet butterflies & blossoms finish fading out
    const timer = window.setTimeout(() => {
      setUnmounted(true);
    }, 3900);

    return () => window.clearTimeout(timer);
  }, [isOpen]);

  if (unmounted) {
    return null;
  }

  return (
    <div
      className={`fixed inset-0 z-50 overflow-hidden ${isOpen ? 'pointer-events-none' : ''}`}
      role="dialog"
      aria-modal={!isOpen}
      aria-label={`Entrée du mariage de ${groomShort} et ${brideShort}`}
    >
      {/* Left Velvet Bordeaux Curtain Door */}
      <div
        style={{
          backgroundImage:
            'repeating-linear-gradient(90deg, #2B040E 0px, #4D0C1D 28px, #6A1228 56px, #420917 88px, #2B040E 116px), radial-gradient(circle at 100% 40%, rgba(229, 201, 130, 0.14), transparent 60%)',
        }}
        className={`fixed inset-y-0 left-0 w-1/2 border-r-2 border-[#C59D4B] shadow-[8px_0_40px_rgba(0,0,0,0.45)] transition-transform duration-[1100ms] ease-[cubic-bezier(0.76,0,0.24,1)] will-change-transform ${
          isOpen ? '-translate-x-full' : 'translate-x-0'
        }`}
        aria-hidden="true"
      >
        <div className="absolute inset-y-0 right-3 w-px bg-[#C59D4B]/45" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-transparent to-black/45" />
      </div>

      {/* Right Velvet Bordeaux Curtain Door */}
      <div
        style={{
          backgroundImage:
            'repeating-linear-gradient(90deg, #2B040E 0px, #420917 28px, #6A1228 60px, #4D0C1D 88px, #2B040E 116px), radial-gradient(circle at 0% 40%, rgba(229, 201, 130, 0.14), transparent 60%)',
        }}
        className={`fixed inset-y-0 right-0 w-1/2 border-l-2 border-[#C59D4B] shadow-[-8px_0_40px_rgba(0,0,0,0.45)] transition-transform duration-[1100ms] ease-[cubic-bezier(0.76,0,0.24,1)] will-change-transform ${
          isOpen ? 'translate-x-full' : 'translate-x-0'
        }`}
        aria-hidden="true"
      >
        <div className="absolute inset-y-0 left-3 w-px bg-[#C59D4B]/45" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-transparent to-black/45" />
      </div>

      {/* Discreet butterflies & delicate flowers drifting as the curtains part */}
      {isOpen && (
        <div className="pointer-events-none fixed inset-0 z-20 overflow-hidden" aria-hidden="true">
          {BUTTERFLIES.map((bf) => (
            <span
              key={bf.id}
              style={{
                left: bf.left,
                top: bf.top,
                opacity: 0,
                animation: `${
                  bf.dir === 'left' ? 'butterfly-drift-left' : 'butterfly-drift-right'
                } ${bf.duration} cubic-bezier(0.22, 1, 0.36, 1) ${bf.delay} forwards`,
              }}
              className="absolute will-change-transform"
            >
              <svg
                width={bf.size}
                height={bf.size}
                viewBox="0 0 24 24"
                fill="none"
                style={{
                  animation: `wing-flutter 0.55s ease-in-out infinite`,
                  transformOrigin: '12px 12px',
                }}
              >
                <path
                  d="M12 12C9.5 7 4.2 5.4 3.2 8.7c-.8 2.6 1.8 4.4 5.1 4.1C6.2 14 4.8 16.4 6.5 18.2c1.6 1.7 4.2-.2 5.5-3.4"
                  fill={bf.color}
                  fillOpacity="0.82"
                />
                <path
                  d="M12 12C14.5 7 19.8 5.4 20.8 8.7c.8 2.6-1.8 4.4-5.1 4.1 2.1 1.2 3.5 3.6 1.8 5.4-1.6 1.7-4.2-.2-5.5-3.4"
                  fill={bf.color}
                  fillOpacity="0.82"
                />
                <line x1="12" y1="8.5" x2="12" y2="16.5" stroke="#4D0C1D" strokeWidth="0.9" strokeLinecap="round" />
              </svg>
            </span>
          ))}

          {FLOWERS.map((fl) => (
            <span
              key={fl.id}
              style={
                {
                  left: fl.left,
                  top: fl.top,
                  opacity: 0,
                  '--drift-x': fl.driftX,
                  animation: `petal-drift ${fl.duration} ease-out ${fl.delay} forwards`,
                } as CSSProperties
              }
              className="absolute will-change-transform"
            >
              {fl.kind === 'blossom' ? (
                <svg width={fl.size} height={fl.size} viewBox="0 0 20 20" fill="none">
                  <ellipse cx="10" cy="5.2" rx="2.6" ry="3.6" fill={fl.color} fillOpacity="0.85" />
                  <ellipse cx="10" cy="14.8" rx="2.6" ry="3.6" fill={fl.color} fillOpacity="0.85" />
                  <ellipse cx="5.2" cy="10" rx="3.6" ry="2.6" fill={fl.color} fillOpacity="0.85" />
                  <ellipse cx="14.8" cy="10" rx="3.6" ry="2.6" fill={fl.color} fillOpacity="0.85" />
                  <circle cx="10" cy="10" r="2.1" fill={fl.center} />
                </svg>
              ) : (
                <svg width={fl.size} height={fl.size} viewBox="0 0 16 16" fill="none">
                  <path
                    d="M8 2C11.2 4.8 12.2 9.4 8 14C3.8 9.4 4.8 4.8 8 2Z"
                    fill={fl.color}
                    fillOpacity="0.8"
                  />
                </svg>
              )}
            </span>
          ))}
        </div>
      )}

      {/* Center Crest & "Voir les mariés" Trigger */}
      <div
        className={`relative z-10 flex h-full w-full items-center justify-center px-6 transition-all duration-300 ease-out ${
          isOpen ? 'scale-95 opacity-0' : 'scale-100 opacity-100'
        }`}
      >
        <div className="flex max-w-md flex-col items-center border border-[#C59D4B]/70 bg-[#3B0815]/92 px-8 py-12 text-center shadow-[0_24px_80px_rgba(0,0,0,0.55)] backdrop-blur-sm sm:px-14 sm:py-14">
          <p className="text-[12px] font-medium tracking-[0.08em] text-[#E5C982] tabular-nums">
            {dateLabel}
            <span className="mx-2 text-[#C59D4B]/60" aria-hidden="true">
              ·
            </span>
            {cityLabel}
          </p>

          <div className="mt-5 h-px w-14 bg-[#C59D4B]" aria-hidden="true" />

          <h1
            className="mt-6 font-editorial text-[clamp(2.8rem,6vw,4.2rem)] font-medium leading-[1.04] text-white"
            style={{ textWrap: 'balance' }}
          >
            {groomShort} <span className="text-[#E5C982]">&amp;</span> {brideShort}
          </h1>

          <div className="mt-6 h-px w-14 bg-[#C59D4B]" aria-hidden="true" />

          <button
            type="button"
            onClick={onEnter}
            className="mt-9 inline-flex min-h-[48px] items-center justify-center border border-[#E5C982] bg-white px-9 py-3 text-[13px] font-semibold tracking-[0.04em] text-[#4D0C1D] shadow-lg transition-colors duration-200 hover:bg-[#E5C982] hover:text-[#2B040E]"
          >
            Voir les mariés
          </button>
        </div>
      </div>
    </div>
  );
}

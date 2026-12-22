import {useEffect, useState} from 'react';

interface CountdownStripProps {
  weddingDate: string;
  venueCity: string;
}

interface TimeRemaining {
  state: 'upcoming' | 'today' | 'past';
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function computeRemaining(isoDate: string): TimeRemaining {
  const target = new Date(isoDate).getTime();
  if (Number.isNaN(target)) {
    return {state: 'upcoming', days: 0, hours: 0, minutes: 0, seconds: 0};
  }
  const now = Date.now();
  const diff = target - now;

  if (diff <= 0 && diff > -24 * 60 * 60 * 1000) {
    return {state: 'today', days: 0, hours: 0, minutes: 0, seconds: 0};
  }

  if (diff <= -24 * 60 * 60 * 1000) {
    const elapsedDays = Math.floor(Math.abs(diff) / (1000 * 60 * 60 * 24));
    return {state: 'past', days: elapsedDays, hours: 0, minutes: 0, seconds: 0};
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return {state: 'upcoming', days, hours, minutes, seconds};
}

export function CountdownStrip({weddingDate, venueCity}: CountdownStripProps) {
  const [remaining, setRemaining] = useState<TimeRemaining>(() =>
    computeRemaining(weddingDate)
  );

  useEffect(() => {
    setRemaining(computeRemaining(weddingDate));
    const timer = window.setInterval(() => {
      setRemaining(computeRemaining(weddingDate));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [weddingDate]);

  if (remaining.state === 'today') {
    return (
      <section aria-label="Compte à rebours" className="border-y border-hairline bg-surface">
        <div className="max-w-6xl mx-auto px-6 md:px-10 py-10 text-center">
          <p className="font-display italic text-3xl md:text-4xl text-ink">
            C’est le grand jour à {venueCity}
          </p>
        </div>
      </section>
    );
  }

  if (remaining.state === 'past') {
    return (
      <section aria-label="Compte à rebours" className="border-y border-hairline bg-surface">
        <div className="max-w-6xl mx-auto px-6 md:px-10 py-10 text-center">
          <p className="font-display text-2xl md:text-3xl text-ink tabular-nums">
            Mariés depuis {remaining.days} {remaining.days > 1 ? 'jours' : 'jour'}
          </p>
        </div>
      </section>
    );
  }

  const units = [
    {label: remaining.days > 1 ? 'Jours' : 'Jour', value: remaining.days},
    {label: remaining.hours > 1 ? 'Heures' : 'Heure', value: remaining.hours},
    {label: remaining.minutes > 1 ? 'Minutes' : 'Minute', value: remaining.minutes},
    {label: remaining.seconds > 1 ? 'Secondes' : 'Seconde', value: remaining.seconds},
  ];

  return (
    <section aria-label="Compte à rebours" className="border-y border-hairline bg-surface">
      <div className="max-w-6xl mx-auto px-6 md:px-10 grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-hairline">
        {units.map((unit) => (
          <div key={unit.label} className="py-8 md:py-10 px-4 text-center">
            <p className="font-display text-4xl md:text-5xl font-normal tracking-tight text-ink tabular-nums">
              {String(unit.value).padStart(2, '0')}
            </p>
            <p className="mt-2 text-xs tracking-wide text-muted">{unit.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

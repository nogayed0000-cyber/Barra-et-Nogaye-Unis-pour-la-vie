import {useState, type FormEvent} from 'react';
import {Check} from 'lucide-react';
import type {RsvpEntry} from '../types/wedding';

interface RsvpSectionProps {
  rsvpDeadline: string;
  contactEmail: string;
  partnerOne: string;
  partnerTwo: string;
  onSubmitRsvp: (entry: RsvpEntry) => void;
}

export function RsvpSection({
  rsvpDeadline,
  contactEmail,
  partnerOne,
  partnerTwo,
  onSubmitRsvp,
}: RsvpSectionProps) {
  const [fullName, setFullName] = useState('');
  const [attending, setAttending] = useState<'yes' | 'no'>('yes');
  const [guests, setGuests] = useState(2);
  const [dietaryNotes, setDietaryNotes] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submittedEntry, setSubmittedEntry] = useState<RsvpEntry | null>(null);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const cleanedName = fullName.trim();
    if (!cleanedName) {
      setError('Veuillez indiquer votre nom complet.');
      return;
    }

    const entry: RsvpEntry = {
      id: `rsvp_${Date.now()}`,
      fullName: cleanedName,
      attending,
      guests: attending === 'yes' ? Math.max(1, Math.min(10, guests)) : 0,
      dietaryNotes: dietaryNotes.trim(),
      message: message.trim(),
      submittedAt: new Date().toISOString(),
    };

    onSubmitRsvp(entry);
    setSubmittedEntry(entry);
    setError('');
  };

  const resetForm = () => {
    setSubmittedEntry(null);
    setFullName('');
    setAttending('yes');
    setGuests(2);
    setDietaryNotes('');
    setMessage('');
  };

  return (
    <section
      id="rsvp"
      className="border-t border-hairline bg-surface"
    >
      <div className="max-w-3xl mx-auto px-6 md:px-10 py-20 md:py-28">
        <div className="text-center mb-12">
          <p className="text-xs text-muted mb-3">05. Confirmation de présence</p>
          <h2 className="font-display text-3xl md:text-5xl font-normal text-ink leading-[1.1]">
            Serez-vous parmi nous ?
          </h2>
          <p className="mt-4 text-sm md:text-[15px] text-muted">
            Merci de bien vouloir nous répondre avant le {rsvpDeadline}.
            {contactEmail ? ` · ${contactEmail}` : ''}
          </p>
        </div>

        {submittedEntry ? (
          <div className="border border-hairline rounded-lg bg-paper p-8 md:p-12 text-center">
            <div className="w-12 h-12 rounded-full bg-olive-soft text-olive mx-auto flex items-center justify-center mb-5">
              <Check className="w-6 h-6" aria-hidden="true" />
            </div>
            <h3 className="font-display text-3xl text-ink mb-3">
              Merci, {submittedEntry.fullName}
            </h3>
            <p className="text-sm md:text-[15px] text-muted max-w-md mx-auto leading-relaxed mb-8">
              {submittedEntry.attending === 'yes'
                ? `Nous avons hâte de célébrer ce moment avec vous (${submittedEntry.guests} ${
                    submittedEntry.guests > 1 ? 'personnes' : 'personne'
                  }).`
                : `Nous sommes tristes de ne pas pouvoir vous compter parmi nous et vous remercions chaleureusement pour votre mot.`}
            </p>
            <button
              type="button"
              onClick={resetForm}
              className="px-5 py-2.5 text-sm text-ink border border-hairline rounded-md bg-surface hover:border-ink/40 transition-colors cursor-pointer"
            >
              Enregistrer une autre réponse
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6" noValidate>
            <div>
              <label htmlFor="rsvp-name" className="block text-xs font-medium text-ink mb-2">
                Nom et prénom (ou nom de famille)
              </label>
              <input
                id="rsvp-name"
                type="text"
                required
                value={fullName}
                onChange={(e) => {
                  setFullName(e.target.value);
                  if (error) setError('');
                }}
                placeholder="Ex. Marie & Julien Moreau"
                className="w-full px-4 py-3 text-sm bg-paper border border-hairline rounded-md text-ink placeholder:text-muted/60 focus:border-olive focus:outline-none"
              />
              {error && <p className="mt-2 text-xs text-red-700">{error}</p>}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <span className="block text-xs font-medium text-ink mb-2">Votre présence</span>
                <div className="grid grid-cols-2 gap-2 p-1 bg-linen rounded-md">
                  <button
                    type="button"
                    onClick={() => setAttending('yes')}
                    className={`py-2.5 px-3 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      attending === 'yes'
                        ? 'bg-surface text-ink shadow-xs'
                        : 'text-muted hover:text-ink'
                    }`}
                  >
                    Oui, avec joie
                  </button>
                  <button
                    type="button"
                    onClick={() => setAttending('no')}
                    className={`py-2.5 px-3 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      attending === 'no'
                        ? 'bg-surface text-ink shadow-xs'
                        : 'text-muted hover:text-ink'
                    }`}
                  >
                    Je ne pourrai venir
                  </button>
                </div>
              </div>

              <div>
                <label htmlFor="rsvp-guests" className="block text-xs font-medium text-ink mb-2">
                  Nombre de convives
                </label>
                <select
                  id="rsvp-guests"
                  disabled={attending === 'no'}
                  value={guests}
                  onChange={(e) => setGuests(Number(e.target.value))}
                  className="w-full px-4 py-3 text-sm bg-paper border border-hairline rounded-md text-ink tabular-nums disabled:opacity-50 focus:border-olive focus:outline-none"
                >
                  {[1, 2, 3, 4, 5, 6].map((count) => (
                    <option key={count} value={count}>
                      {count} {count > 1 ? 'personnes' : 'personne'}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {attending === 'yes' && (
              <div>
                <label htmlFor="rsvp-diet" className="block text-xs font-medium text-ink mb-2">
                  Allergies ou régime alimentaire (facultatif)
                </label>
                <input
                  id="rsvp-diet"
                  type="text"
                  value={dietaryNotes}
                  onChange={(e) => setDietaryNotes(e.target.value)}
                  placeholder="Végétarien, sans gluten, allergie aux noix…"
                  className="w-full px-4 py-3 text-sm bg-paper border border-hairline rounded-md text-ink placeholder:text-muted/60 focus:border-olive focus:outline-none"
                />
              </div>
            )}

            <div>
              <label htmlFor="rsvp-message" className="block text-xs font-medium text-ink mb-2">
                Un petit mot pour {partnerOne} &amp; {partnerTwo} (facultatif)
              </label>
              <textarea
                id="rsvp-message"
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Écrivez-nous quelques mots…"
                className="w-full px-4 py-3 text-sm bg-paper border border-hairline rounded-md text-ink placeholder:text-muted/60 focus:border-olive focus:outline-none resize-none"
              />
            </div>

            <div className="pt-2 text-center">
              <button
                type="submit"
                className="w-full sm:w-auto px-10 py-3 text-sm font-medium bg-olive text-paper rounded-md hover:bg-olive-hover transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Envoyer ma réponse
              </button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}

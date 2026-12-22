/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { FormEvent, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpRight, Check, SlidersHorizontal, Trash2, Volume2, VolumeX } from 'lucide-react';
import {
  COUPLE_PHOTOS,
  COUPLE_PORTRAITS,
  COUPLE_VIDEOS,
  DEFAULT_WEDDING_DETAILS,
  PhotoCategory,
  RsvpSubmission,
  WEDDING_START_ISO,
  WISHES_COUPLE_PHOTO,
  WeddingDetails,
  WishEntry,
} from './data/wedding';
import { PhotoFrame } from './components/PhotoFrame';
import { VideoCard } from './components/VideoCard';
import { LightboxModal } from './components/LightboxModal';
import { CustomizeDrawer } from './components/CustomizeDrawer';
import { CurtainEntrance } from './components/CurtainEntrance';

const STORAGE_DETAILS_KEY = 'wedding-barra-nogaye-details-v4';
const STORAGE_WISHES_KEY = 'wedding-barra-nogaye-wishes-v1';
const STORAGE_RSVP_KEY = 'wedding-barra-nogaye-rsvp-v1';

function readStored<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function shortFirstName(fullName: string, fallback: string): string {
  const first = fullName.trim().split(/\s+/)[0];
  return first || fallback;
}

interface CountdownValues {
  days: number;
  hours: number;
  minutes: number;
  isPast: boolean;
}

function computeCountdown(): CountdownValues {
  const target = new Date(WEDDING_START_ISO).getTime();
  const now = Date.now();
  const diff = target - now;

  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, isPast: true };
  }

  const totalMinutes = Math.floor(diff / 60000);
  const days = Math.floor(totalMinutes / (60 * 24));
  const hours = Math.floor((totalMinutes % (60 * 24)) / 60);
  const minutes = totalMinutes % 60;
  return { days, hours, minutes, isPast: false };
}

export default function App() {
  const [details, setDetails] = useState<WeddingDetails>(() =>
    readStored<WeddingDetails>(STORAGE_DETAILS_KEY, DEFAULT_WEDDING_DETAILS)
  );
  const [wishes, setWishes] = useState<WishEntry[]>(() =>
    readStored<WishEntry[]>(STORAGE_WISHES_KEY, [])
  );
  const [rsvp, setRsvp] = useState<RsvpSubmission | null>(() =>
    readStored<RsvpSubmission | null>(STORAGE_RSVP_KEY, null)
  );

  const [filter, setFilter] = useState<PhotoCategory>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [musicPlaying, setMusicPlaying] = useState(false);
  const [curtainOpen, setCurtainOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [countdown, setCountdown] = useState<CountdownValues>(() => computeCountdown());

  const startMusic = () => {
    const el = audioRef.current;
    if (!el) return;
    el.volume = 0.65;
    void el
      .play()
      .then(() => setMusicPlaying(true))
      .catch(() => setMusicPlaying(false));
  };

  const pauseMusic = () => {
    const el = audioRef.current;
    if (!el) return;
    el.pause();
    setMusicPlaying(false);
  };

  const toggleMusic = () => {
    const el = audioRef.current;
    if (!el) return;
    if (el.paused) {
      startMusic();
    } else {
      pauseMusic();
    }
  };

  // Wish form state
  const [wishAuthor, setWishAuthor] = useState('');
  const [wishRelation, setWishRelation] = useState('');
  const [wishMessage, setWishMessage] = useState('');
  const [wishError, setWishError] = useState('');

  // RSVP form state
  const [rsvpName, setRsvpName] = useState(rsvp?.fullName ?? '');
  const [rsvpGuests, setRsvpGuests] = useState(rsvp?.guests ?? 2);
  const [rsvpAttending, setRsvpAttending] = useState<'yes' | 'no'>(rsvp?.attending ?? 'yes');
  const [rsvpNote, setRsvpNote] = useState(rsvp?.note ?? '');
  const [rsvpEditing, setRsvpEditing] = useState(!rsvp);
  const [rsvpError, setRsvpError] = useState('');

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_DETAILS_KEY, JSON.stringify(details));
    } catch {
      // Ignore storage quota errors
    }
  }, [details]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_WISHES_KEY, JSON.stringify(wishes));
    } catch {
      // Ignore storage quota errors
    }
  }, [wishes]);

  useEffect(() => {
    try {
      if (rsvp) {
        window.localStorage.setItem(STORAGE_RSVP_KEY, JSON.stringify(rsvp));
      } else {
        window.localStorage.removeItem(STORAGE_RSVP_KEY);
      }
    } catch {
      // Ignore storage quota errors
    }
  }, [rsvp]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCountdown(computeCountdown());
    }, 30000);
    return () => window.clearInterval(timer);
  }, []);

  const brideShort = shortFirstName(details.brideName, 'Nogaye');
  const groomShort = shortFirstName(details.groomName, 'Barra');

  const filteredPhotos = useMemo(() => {
    if (filter === 'all') return COUPLE_PHOTOS;
    return COUPLE_PHOTOS.filter((photo) => photo.category === filter);
  }, [filter]);

  const coupleCount = COUPLE_PORTRAITS.length;
  const brideCount = useMemo(
    () => COUPLE_PHOTOS.filter((photo) => photo.category === 'bride').length,
    []
  );
  const groomCount = useMemo(
    () => COUPLE_PHOTOS.filter((photo) => photo.category === 'groom').length,
    []
  );

  const openPhotoById = (photoId: string) => {
    const idx = COUPLE_PHOTOS.findIndex((item) => item.id === photoId);
    if (idx !== -1) {
      setLightboxIndex(idx);
    }
  };

  const photoLabel = (category: 'couple' | 'bride' | 'groom') => {
    if (category === 'couple') return `${groomShort} & ${brideShort}`;
    return category === 'bride' ? details.brideName : details.groomName;
  };

  const handleWishSubmit = (event: FormEvent) => {
    event.preventDefault();
    const author = wishAuthor.trim();
    const message = wishMessage.trim();

    if (!author || !message) {
      setWishError('Veuillez indiquer votre nom et écrire un message pour les mariés.');
      return;
    }

    const entry: WishEntry = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      author,
      relation: wishRelation.trim(),
      message,
      createdAt: new Date().toLocaleDateString('fr-FR', {
        day: '2-digit',
        month: 'long',
        year: 'numeric',
      }),
    };

    setWishes((prev) => [entry, ...prev]);
    setWishAuthor('');
    setWishRelation('');
    setWishMessage('');
    setWishError('');
  };

  const handleDeleteWish = (id: string) => {
    setWishes((prev) => prev.filter((item) => item.id !== id));
  };

  const handleRsvpSubmit = (event: FormEvent) => {
    event.preventDefault();
    const fullName = rsvpName.trim();
    if (!fullName) {
      setRsvpError('Veuillez renseigner votre prénom et votre nom.');
      return;
    }

    const submission: RsvpSubmission = {
      id: `${Date.now()}`,
      fullName,
      guests: rsvpAttending === 'yes' ? rsvpGuests : 0,
      attending: rsvpAttending,
      note: rsvpNote.trim(),
      submittedAt: new Date().toLocaleDateString('fr-FR', {
        day: '2-digit',
        month: 'long',
        year: 'numeric',
      }),
    };

    setRsvp(submission);
    setRsvpEditing(false);
    setRsvpError('');
  };

  const [firstCouplePortrait, secondCouplePortrait] = COUPLE_PORTRAITS;

  return (
    <div id="haut" className="min-h-screen bg-white text-[#231418]">
      <audio
        ref={audioRef}
        src="/assets/aistudio/musique_mariage.mp3"
        loop
        preload="auto"
        onPlay={() => setMusicPlaying(true)}
        onPause={() => setMusicPlaying(false)}
      />

      <CurtainEntrance
        groomShort={groomShort}
        brideShort={brideShort}
        dateLabel={details.dateLabel}
        cityLabel={details.cityLabel}
        isOpen={curtainOpen}
        onEnter={() => {
          setCurtainOpen(true);
          startMusic();
        }}
      />

      {/* Minimal Single-Page Header — Wordmark, sound toggle & RSVP anchor */}
      <header className="sticky top-0 z-40 border-b border-[#C59D4B]/35 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-6 px-6 lg:px-10">
          <a
            href="#haut"
            className="font-editorial text-[24px] font-medium tracking-[0.02em] text-[#4D0C1D] whitespace-nowrap shrink-0"
          >
            {groomShort} <span className="text-[#B58B37]">&amp;</span> {brideShort}
          </a>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={toggleMusic}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#C59D4B]/55 bg-white text-[#4D0C1D] transition-colors duration-200 hover:border-[#6A1228] hover:bg-[#FAF7F5]"
              aria-label={musicPlaying ? 'Couper la musique' : 'Activer la musique'}
              title={musicPlaying ? 'Couper la musique' : 'Activer la musique'}
            >
              {musicPlaying ? (
                <Volume2 className="h-4 w-4 text-[#6A1228]" />
              ) : (
                <VolumeX className="h-4 w-4 text-[#665458]" />
              )}
            </button>

            <a
              href="#rsvp"
              className="inline-flex items-center justify-center border border-[#6A1228] bg-[#6A1228] px-5 py-2.5 text-[12px] font-medium tracking-[0.02em] text-white whitespace-nowrap shrink-0 transition-colors duration-200 hover:border-[#4D0C1D] hover:bg-[#4D0C1D]"
            >
              Répondre
            </a>
          </div>
        </div>
      </header>

      <main>
        {/* Hero Split — Videos & Save the Date */}
        <section className="mx-auto max-w-[1280px] px-6 pt-10 pb-12 lg:px-10 lg:pt-14 lg:pb-16">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left typographic column */}
            <div className="flex flex-col justify-center lg:col-span-5">
              <p className="text-[13px] font-medium tracking-[0.04em] text-[#8E691F]">
                {details.heroEyebrow}
              </p>

              <h1
                className="mt-5 font-editorial text-[clamp(2.85rem,5vw,4.5rem)] font-medium leading-[1.03] tracking-[-0.015em] text-[#4D0C1D]"
                style={{ textWrap: 'balance' }}
              >
                {details.heroHeadline}
              </h1>

              <div className="mt-6 h-px w-20 bg-[#C59D4B]" aria-hidden="true" />

              <p className="mt-6 max-w-md text-[15px] leading-[1.7] text-[#665458]">
                {details.heroLead}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-6">
                <a
                  href="#rsvp"
                  className="inline-flex min-h-[44px] items-center justify-center bg-[#6A1228] px-6 py-3 text-[13px] font-medium tracking-[0.02em] text-white whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-[#4D0C1D]"
                >
                  Confirmer ma présence
                </a>
                <a
                  href="#galerie"
                  className="inline-flex min-h-[44px] items-center gap-1.5 border-b border-[#C59D4B] pb-0.5 text-[13px] font-medium text-[#4D0C1D] whitespace-nowrap shrink-0 transition-colors duration-200 hover:border-[#6A1228] hover:text-[#6A1228]"
                >
                  Voir les portraits
                  <ArrowUpRight className="h-4 w-4 text-[#8E691F]" />
                </a>
              </div>
            </div>

            {/* Right dual video showcase */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-7">
              {COUPLE_VIDEOS.map((video, idx) => (
                <figure key={video.id} className={`flex flex-col ${idx === 1 ? 'sm:mt-8' : ''}`}>
                  <div className="border border-[#C59D4B]/55 bg-white p-2 shadow-[0_14px_40px_-28px_rgba(77,12,29,0.45)]">
                    <VideoCard video={video} onSoundEnable={pauseMusic} />
                  </div>
                  <figcaption className="mt-2.5 flex items-baseline justify-between gap-2 text-xs text-[#665458]">
                    <span className="font-medium text-[#4D0C1D]">{video.title}</span>
                    <span className="text-[#8E691F] tabular-nums shrink-0">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>

          {/* Full-width 3-column summary strip framed by golden hairlines */}
          <div className="mt-12 grid grid-cols-1 divide-y divide-[#C59D4B]/30 border-y border-[#C59D4B]/45 sm:grid-cols-3 sm:divide-x sm:divide-y-0 lg:mt-16">
            <div className="py-5 sm:pr-8">
              <p className="text-[12px] text-[#8E691F]">
                Dates &amp; lieu
                <span className="mx-1.5 text-[#C59D4B]" aria-hidden="true">
                  ·
                </span>
                {details.cityLabel}
              </p>
              <p className="mt-1 font-editorial text-[26px] font-medium leading-tight text-[#4D0C1D] tabular-nums">
                {details.dateLabel}
              </p>
            </div>

            <div className="py-5 sm:px-8">
              <p className="text-[12px] text-[#8E691F]">Compte à rebours</p>
              <p className="mt-1 font-editorial text-[26px] font-medium leading-tight text-[#4D0C1D] tabular-nums">
                {countdown.isPast
                  ? 'Le grand jour est arrivé'
                  : `${countdown.days} j · ${String(countdown.hours).padStart(2, '0')} h · ${String(
                      countdown.minutes
                    ).padStart(2, '0')} min`}
              </p>
            </div>

            <div className="py-5 sm:pl-8">
              <p className="text-[12px] text-[#8E691F]">Souvenirs réunis</p>
              <p className="mt-1 font-editorial text-[26px] font-medium leading-tight text-[#4D0C1D] tabular-nums">
                {COUPLE_VIDEOS.length} vidéos · {COUPLE_PHOTOS.length} photos
              </p>
            </div>
          </div>
        </section>

        {/* Les Mariés — Faithful Couple Portraits in Velvet Bordeaux, Gold & White */}
        <section id="maries" className="bg-[#4D0C1D] text-white">
          <div className="mx-auto max-w-[1280px] px-6 py-20 lg:px-10 lg:py-28">
            <div className="flex flex-col justify-between gap-4 border-b border-[#C59D4B]/40 pb-8 md:flex-row md:items-end">
              <div>
                <p className="text-[13px] tracking-[0.03em] text-[#E5C982]">Les Mariés</p>
                <h2
                  className="mt-2 font-editorial text-[clamp(2.2rem,4vw,3.5rem)] font-normal leading-[1.08] text-white"
                  style={{ textWrap: 'balance' }}
                >
                  {details.groomName} &amp; {details.brideName}
                </h2>
              </div>
              <p className="max-w-sm text-[14px] leading-relaxed text-white/85">
                {details.coupleNote}
              </p>
            </div>

            {/* Dual couple portraits */}
            <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:gap-12">
              <button
                type="button"
                onClick={() => openPhotoById(firstCouplePortrait.id)}
                className="group block w-full border border-[#C59D4B]/55 bg-[#3B0815] p-2.5 text-left focus-visible:outline-2 focus-visible:outline-[#E5C982]"
                aria-label={`Agrandir le portrait de couple de ${details.groomName} et ${details.brideName}`}
              >
                <PhotoFrame
                  photo={firstCouplePortrait}
                  className="aspect-[3/4] w-full bg-[#330712]"
                  imgClassName="group-hover:scale-[1.03]"
                />
              </button>

              <button
                type="button"
                onClick={() => openPhotoById(secondCouplePortrait.id)}
                className="group block w-full border border-[#C59D4B]/55 bg-[#3B0815] p-2.5 text-left md:mt-10 focus-visible:outline-2 focus-visible:outline-[#E5C982]"
                aria-label={`Agrandir le portrait de couple de ${details.groomName} et ${details.brideName}`}
              >
                <PhotoFrame
                  photo={secondCouplePortrait}
                  className="aspect-[3/4] w-full bg-[#330712]"
                  imgClassName="group-hover:scale-[1.03]"
                />
              </button>
            </div>
          </div>
        </section>

        {/* Galerie Photo — Sans descriptions de tenues */}
        <section id="galerie" className="mx-auto max-w-[1280px] bg-white px-6 py-20 lg:px-10 lg:py-28">
          <div className="flex flex-col justify-between gap-6 border-b border-[#C59D4B]/40 pb-8 md:flex-row md:items-end">
            <div>
              <p className="text-[13px] font-medium text-[#8E691F]">Album souvenir</p>
              <h2
                className="mt-2 font-editorial text-[clamp(2.2rem,4vw,3.5rem)] font-medium leading-[1.08] text-[#4D0C1D]"
                style={{ textWrap: 'balance' }}
              >
                Galerie des mariés
              </h2>
            </div>

            <div
              role="group"
              aria-label="Filtrer les portraits"
              className="inline-flex w-fit flex-wrap items-center gap-1 border border-[#E8DFD1] bg-[#FAF7F5] p-1"
            >
              {(
                [
                  { id: 'all', label: `Toutes (${COUPLE_PHOTOS.length})` },
                  { id: 'couple', label: `Couple (${coupleCount})` },
                  { id: 'groom', label: `${groomShort} (${groomCount})` },
                  { id: 'bride', label: `${brideShort} (${brideCount})` },
                ] as const
              ).map((tab) => {
                const active = filter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setFilter(tab.id)}
                    className={`min-h-[38px] px-4 py-1.5 text-[12px] font-medium whitespace-nowrap shrink-0 tabular-nums transition-colors duration-200 ${
                      active ? 'bg-[#6A1228] text-white' : 'text-[#665458] hover:text-[#4D0C1D]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div
            className={`mt-10 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 ${
              filteredPhotos.length === 2
                ? 'lg:grid-cols-2 max-w-4xl mx-auto'
                : 'lg:grid-cols-3'
            }`}
          >
            {filteredPhotos.map((photo, index) => (
              <figure key={photo.id} className="group flex flex-col">
                <button
                  type="button"
                  onClick={() => openPhotoById(photo.id)}
                  className="w-full border border-[#E8DFD1] bg-white p-1.5 text-left transition-colors duration-200 group-hover:border-[#C59D4B] focus-visible:outline-2 focus-visible:outline-[#C59D4B]"
                  aria-label={`Ouvrir la photo ${index + 1} en plein écran`}
                >
                  <PhotoFrame
                    photo={photo}
                    className="aspect-[3/4] w-full"
                    imgClassName="group-hover:scale-[1.03]"
                  />
                </button>
                <figcaption className="mt-3 flex items-baseline justify-between gap-4 border-b border-[#E8DFD1] pb-2.5 text-xs">
                  <span className="font-medium text-[#4D0C1D]">{photoLabel(photo.category)}</span>
                  <span className="font-medium text-[#8E691F] tabular-nums shrink-0">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        {/* Livre d'Or / Vœux aux mariés */}
        <section id="voeux" className="border-t border-[#C59D4B]/35 bg-[#FAF7F5]">
          <div className="mx-auto max-w-[1280px] px-6 py-20 lg:px-10 lg:py-28">
            <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-5">
                <button
                  type="button"
                  onClick={() => openPhotoById(WISHES_COUPLE_PHOTO.id)}
                  className="group block w-full border border-[#C59D4B]/55 bg-white p-2 text-left"
                  aria-label={`Agrandir le portrait de couple de ${details.groomName} et ${details.brideName}`}
                >
                  <PhotoFrame
                    photo={WISHES_COUPLE_PHOTO}
                    className="aspect-[3/4] w-full"
                    imgClassName="group-hover:scale-[1.03]"
                  />
                </button>
              </div>

              <div className="lg:col-span-7">
                <p className="text-[13px] font-medium text-[#8E691F]">Livre d’or</p>
                <h2
                  className="mt-2 font-editorial text-[clamp(2.2rem,4vw,3.4rem)] font-medium leading-[1.08] text-[#4D0C1D]"
                  style={{ textWrap: 'balance' }}
                >
                  Vos vœux aux mariés
                </h2>
                <p className="mt-3 max-w-xl text-[15px] leading-[1.7] text-[#665458]">
                  Laissez un mot doux, une prière ou une bénédiction pour {groomShort} et{' '}
                  {brideShort}.
                </p>

                <form
                  onSubmit={handleWishSubmit}
                  className="mt-8 space-y-5 border-b border-[#C59D4B]/35 pb-10"
                >
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <label className="block">
                      <span className="text-[12px] font-medium text-[#665458]">Votre nom</span>
                      <input
                        type="text"
                        value={wishAuthor}
                        onChange={(event) => setWishAuthor(event.target.value)}
                        placeholder="Votre nom"
                        className="mt-1.5 w-full border-b border-[#D8CBB8] bg-transparent py-2.5 text-sm text-[#231418] transition-colors focus:border-[#6A1228] focus:outline-none"
                      />
                    </label>
                    <label className="block">
                      <span className="text-[12px] font-medium text-[#665458]">
                        Lien (optionnel)
                      </span>
                      <input
                        type="text"
                        value={wishRelation}
                        onChange={(event) => setWishRelation(event.target.value)}
                        placeholder="Ex. Famille, ami"
                        className="mt-1.5 w-full border-b border-[#D8CBB8] bg-transparent py-2.5 text-sm text-[#231418] transition-colors focus:border-[#6A1228] focus:outline-none"
                      />
                    </label>
                  </div>

                  <label className="block">
                    <span className="text-[12px] font-medium text-[#665458]">Votre message</span>
                    <textarea
                      rows={3}
                      value={wishMessage}
                      onChange={(event) => setWishMessage(event.target.value)}
                      placeholder={`Écrivez vos vœux pour ${groomShort} et ${brideShort}...`}
                      className="mt-1.5 w-full resize-none border border-[#E8DFD1] bg-white p-3.5 text-sm leading-relaxed text-[#231418] transition-colors focus:border-[#C59D4B] focus:outline-none"
                    />
                  </label>

                  {wishError && <p className="text-[13px] text-[#6A1228]">{wishError}</p>}

                  <button
                    type="submit"
                    className="inline-flex min-h-[44px] items-center justify-center bg-[#6A1228] px-6 py-2.5 text-[13px] font-medium text-white transition-colors duration-200 hover:bg-[#4D0C1D]"
                  >
                    Publier mon message
                  </button>
                </form>

                <div className="mt-8">
                  {wishes.length === 0 ? (
                    <p className="text-[14px] italic text-[#665458]">
                      Aucun message enregistré pour le moment. Soyez le premier à écrire un mot à{' '}
                      {groomShort} et {brideShort}.
                    </p>
                  ) : (
                    <ul className="divide-y divide-[#E8DFD1]">
                      {wishes.map((entry) => (
                        <li key={entry.id} className="py-5">
                          <div className="flex items-start justify-between gap-4">
                            <div>
                              <p className="font-editorial text-[23px] font-medium text-[#4D0C1D]">
                                {entry.author}
                              </p>
                              <p className="text-[12px] text-[#8E691F]">
                                {entry.relation ? `${entry.relation} · ` : ''}
                                {entry.createdAt}
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() => handleDeleteWish(entry.id)}
                              className="inline-flex h-9 w-9 items-center justify-center text-[#665458] transition-colors hover:text-[#6A1228]"
                              aria-label={`Supprimer le message de ${entry.author}`}
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                          <p className="mt-2.5 text-[14px] leading-[1.7] text-[#231418]/90">
                            {entry.message}
                          </p>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* RSVP — Confirmer sa présence */}
        <section id="rsvp" className="scroll-mt-16 border-t border-[#C59D4B]/40 bg-white">
          <div className="mx-auto max-w-2xl px-6 py-20 lg:py-28">
            <div className="text-center">
              <p className="text-[13px] font-medium text-[#8E691F]">Réponse souhaitée</p>
              <h2
                className="mt-2 font-editorial text-[clamp(2.2rem,4vw,3.4rem)] font-medium leading-[1.08] text-[#4D0C1D]"
                style={{ textWrap: 'balance' }}
              >
                Confirmer votre présence
              </h2>
              <div className="mx-auto mt-5 h-px w-16 bg-[#C59D4B]" aria-hidden="true" />
              <p className="mt-5 text-[15px] leading-[1.7] text-[#665458]">
                Merci de nous confirmer votre participation aux festivités des 1er et 2 janvier 2027 à{' '}
                {details.cityLabel}.
              </p>
            </div>

            {!rsvpEditing && rsvp ? (
              <div className="mt-10 border border-[#C59D4B]/60 bg-[#FAF7F5] p-8 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-[#C59D4B] bg-[#6A1228] text-white">
                  <Check className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-editorial text-[28px] font-medium text-[#4D0C1D]">
                  Merci, {rsvp.fullName}
                </h3>
                <p className="mt-2 text-[14px] leading-relaxed text-[#665458]">
                  {rsvp.attending === 'yes'
                    ? `Votre présence est enregistrée pour ${rsvp.guests} personne${
                        rsvp.guests > 1 ? 's' : ''
                      }. Nous avons hâte de célébrer avec vous.`
                    : 'Votre réponse a bien été enregistrée. Vous serez dans nos pensées pendant ces deux journées.'}
                </p>
                {rsvp.note && (
                  <p className="mt-3 text-[13px] italic text-[#8E691F]">« {rsvp.note} »</p>
                )}
                <button
                  type="button"
                  onClick={() => setRsvpEditing(true)}
                  className="mt-6 border-b border-[#C59D4B] pb-0.5 text-[13px] font-medium text-[#4D0C1D] transition-colors hover:border-[#6A1228] hover:text-[#6A1228]"
                >
                  Modifier ma réponse
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleRsvpSubmit}
                className="mt-10 space-y-6 border border-[#C59D4B]/45 bg-[#FAF7F5]/60 p-8 md:p-10"
              >
                <label className="block">
                  <span className="text-[12px] font-medium text-[#665458]">Prénom &amp; Nom</span>
                  <input
                    type="text"
                    value={rsvpName}
                    onChange={(event) => setRsvpName(event.target.value)}
                    placeholder="Votre nom complet"
                    className="mt-1.5 w-full border-b border-[#D8CBB8] bg-transparent py-2.5 text-sm text-[#231418] transition-colors focus:border-[#6A1228] focus:outline-none"
                  />
                </label>

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div>
                    <span className="block text-[12px] font-medium text-[#665458]">
                      Serez-vous présent ?
                    </span>
                    <div className="mt-2 inline-flex w-full border border-[#E8DFD1] bg-white p-1">
                      <button
                        type="button"
                        onClick={() => setRsvpAttending('yes')}
                        className={`flex-1 py-2 text-[13px] font-medium transition-colors ${
                          rsvpAttending === 'yes'
                            ? 'bg-[#6A1228] text-white'
                            : 'text-[#665458] hover:text-[#4D0C1D]'
                        }`}
                      >
                        Avec joie
                      </button>
                      <button
                        type="button"
                        onClick={() => setRsvpAttending('no')}
                        className={`flex-1 py-2 text-[13px] font-medium transition-colors ${
                          rsvpAttending === 'no'
                            ? 'bg-[#6A1228] text-white'
                            : 'text-[#665458] hover:text-[#4D0C1D]'
                        }`}
                      >
                        Avec regret
                      </button>
                    </div>
                  </div>

                  {rsvpAttending === 'yes' && (
                    <label className="block">
                      <span className="text-[12px] font-medium text-[#665458]">
                        Nombre de personnes
                      </span>
                      <select
                        value={rsvpGuests}
                        onChange={(event) => setRsvpGuests(Number(event.target.value))}
                        className="mt-2 w-full border-b border-[#D8CBB8] bg-transparent py-2.5 text-sm text-[#231418] tabular-nums focus:border-[#6A1228] focus:outline-none"
                      >
                        {[1, 2, 3, 4, 5, 6].map((count) => (
                          <option key={count} value={count}>
                            {count} personne{count > 1 ? 's' : ''}
                          </option>
                        ))}
                      </select>
                    </label>
                  )}
                </div>

                <label className="block">
                  <span className="text-[12px] font-medium text-[#665458]">
                    Message (optionnel)
                  </span>
                  <textarea
                    rows={3}
                    value={rsvpNote}
                    onChange={(event) => setRsvpNote(event.target.value)}
                    placeholder="Un mot pour les mariés..."
                    className="mt-1.5 w-full resize-none border border-[#E8DFD1] bg-white p-3.5 text-sm leading-relaxed text-[#231418] transition-colors focus:border-[#C59D4B] focus:outline-none"
                  />
                </label>

                {rsvpError && <p className="text-[13px] text-[#6A1228]">{rsvpError}</p>}

                <div className="pt-2 text-center">
                  <button
                    type="submit"
                    className="inline-flex min-h-[46px] w-full items-center justify-center border border-[#C59D4B]/60 bg-[#6A1228] px-8 py-3 text-[13px] font-medium tracking-[0.02em] text-white transition-colors duration-200 hover:bg-[#4D0C1D] sm:w-auto"
                  >
                    Envoyer ma confirmation
                  </button>
                </div>
              </form>
            )}
          </div>
        </section>
      </main>

      {/* Regal Bordeaux, Gold & White Footer */}
      <footer className="border-t border-[#C59D4B]/50 bg-[#4D0C1D] text-white">
        <div className="mx-auto flex max-w-[1280px] flex-col items-start justify-between gap-6 px-6 py-10 sm:flex-row sm:items-center lg:px-10">
          <div>
            <p className="font-editorial text-[26px] font-medium text-white">
              {details.groomName} <span className="text-[#E5C982]">&amp;</span> {details.brideName}
            </p>
            <p className="mt-0.5 text-[12px] text-[#E5C982] tabular-nums">
              {details.dateLabel}
              <span className="mx-2 text-white/40" aria-hidden="true">
                ·
              </span>
              <span className="text-white/80">{details.cityLabel}</span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-[12px] font-medium text-white/85">
            <button
              type="button"
              onClick={() => {
                window.scrollTo({ top: 0, behavior: 'auto' });
                setCurtainOpen(false);
              }}
              className="transition-colors hover:text-[#E5C982]"
            >
              Revoir l’entrée
            </button>
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex items-center gap-1.5 transition-colors hover:text-[#E5C982]"
            >
              <SlidersHorizontal className="h-3.5 w-3.5 text-[#E5C982]" />
              Personnaliser la page
            </button>
            <a href="#haut" className="transition-colors hover:text-[#E5C982]">
              Haut de page
            </a>
          </div>
        </div>
      </footer>

      <LightboxModal
        photos={COUPLE_PHOTOS}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onSelect={(idx) => setLightboxIndex(idx)}
        brideName={details.brideName}
        groomName={details.groomName}
      />

      <CustomizeDrawer
        isOpen={drawerOpen}
        details={details}
        onChange={setDetails}
        onReset={() => setDetails(DEFAULT_WEDDING_DETAILS)}
        onClose={() => setDrawerOpen(false)}
      />
    </div>
  );
}

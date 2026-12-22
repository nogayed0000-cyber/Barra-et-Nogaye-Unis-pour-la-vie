import type {RsvpEntry, WeddingConfig} from '../types/wedding';

export const DEFAULT_WEDDING_CONFIG: WeddingConfig = {
  partnerOne: 'Camille',
  partnerTwo: 'Laurent',
  kicker: 'Faire-part de mariage · Aix-en-Provence',
  heroSubtitle:
    'Nous avons la grande joie de vous convier à célébrer notre union, entourés de nos familles et de nos amis les plus chers.',
  weddingDate: '2027-06-19T15:30',
  heroPhotoSrc: '/src/assets/images/wedding_hero_couple_1797947389262.jpg',
  storyTitle: 'Un film pour vous inviter',
  storyText:
    'Quelques images volées avant le grand jour. Remplacez ce texte, vos photos et votre petite vidéo en un clic grâce au bouton « Personnaliser le faire-part ».',
  venueName: 'Bastide des Oliviers',
  venueCity: 'Aix-en-Provence',
  venueAddress: '1420 Chemin des Cyprès, 13100 Aix-en-Provence',
  venueAccessNote:
    'Parking privé sur place. Navettes prévues depuis le centre-ville d’Aix à 15h00 et retours réguliers à partir de 01h00.',
  venueMapsUrl: 'https://maps.google.com/?q=Aix-en-Provence',
  venuePhotoSrc: '/src/assets/images/wedding_venue_estate_1797947391747.jpg',
  dressCode: 'Tenue de soirée champêtre',
  rsvpDeadline: '1er mai 2027',
  contactEmail: 'camille.laurent@exemple.fr',
  video: {
    mode: 'none',
    url: '',
    posterSrc: '/src/assets/images/wedding_video_poster_1797947390876.jpg',
    title: 'Notre petite vidéo',
    caption: 'Tournée en lumière dorée · Prête à accueillir votre vidéo',
  },
  schedule: [
    {
      id: 'ceremonie',
      time: '15:30',
      title: 'Cérémonie laïque',
      location: 'Cour des oliviers',
      description: 'Accueil des invités dès 15h00 à l’ombre des arbres centenaires.',
    },
    {
      id: 'cocktail',
      time: '17:00',
      title: 'Vin d’honneur',
      location: 'Jardin en terrasse',
      description: 'Champagne, musique acoustique et photos de famille face au coucher du soleil.',
    },
    {
      id: 'diner',
      time: '20:00',
      title: 'Dîner de réception',
      location: 'Grande terrasse éclairée',
      description: 'Un dîner convivial aux saveurs méditerranéennes sous les guirlandes lumineuses.',
    },
    {
      id: 'soiree',
      time: '23:00',
      title: 'Ouverture du bal',
      location: 'Orangerie',
      description: 'Gâteau des mariés et soirée dansante jusqu’au bout de la nuit.',
    },
  ],
  gallery: [
    {
      id: 'photo-hero',
      src: '/src/assets/images/wedding_hero_couple_1797947389262.jpg',
      caption: 'L’instant volé dans la cour en pierre',
      featured: true,
    },
    {
      id: 'photo-rings',
      src: '/src/assets/images/wedding_gallery_rings_1797947391848.jpg',
      caption: 'Les alliances sur papier coton',
    },
    {
      id: 'photo-bouquet',
      src: '/src/assets/images/wedding_gallery_bouquet_1797947392207.jpg',
      caption: 'Roses de jardin et rameaux d’olivier',
    },
    {
      id: 'photo-path',
      src: '/src/assets/images/wedding_video_poster_1797947390876.jpg',
      caption: 'Promenade au crépuscule entre les cyprès',
    },
  ],
};

export function formatFrenchDate(isoDate: string): string {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return 'Date à confirmer';
  const formatted = new Intl.DateTimeFormat('fr-FR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date);
  return formatted.charAt(0).toUpperCase() + formatted.slice(1);
}

export function formatFrenchTime(isoDate: string): string {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return '';
  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');
  return `${hours}h${minutes}`;
}

export function extractVideoEmbed(
  rawUrl: string
): {kind: 'iframe' | 'video'; src: string} | null {
  const trimmed = rawUrl.trim();
  if (!trimmed) return null;

  // YouTube
  const ytMatch = trimmed.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/
  );
  if (ytMatch) {
    return {
      kind: 'iframe',
      src: `https://www.youtube-nocookie.com/embed/${ytMatch[1]}?autoplay=1&rel=0`,
    };
  }

  // Vimeo
  const vimeoMatch = trimmed.match(/vimeo\.com\/(?:video\/)?(\d+)/);
  if (vimeoMatch) {
    return {
      kind: 'iframe',
      src: `https://player.vimeo.com/video/${vimeoMatch[1]}?autoplay=1`,
    };
  }

  // Allow safe direct http(s) media URLs
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return {kind: 'video', src: parsed.toString()};
    }
  } catch {
    return null;
  }

  return null;
}

function escapeIcsText(value: string): string {
  return value.replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n');
}

function formatIcsUtc(date: Date): string {
  return date.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z');
}

export function downloadCalendarIcs(config: WeddingConfig): void {
  const start = new Date(config.weddingDate);
  if (Number.isNaN(start.getTime())) return;
  const end = new Date(start.getTime() + 8 * 60 * 60 * 1000);
  const title = `Mariage de ${config.partnerOne} & ${config.partnerTwo}`;
  const location = `${config.venueName}, ${config.venueAddress}`;
  const description = `${config.heroSubtitle}\n\nCode vestimentaire : ${config.dressCode}`;

  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Faire-part de Mariage//FR',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:${Date.now()}@faire-part-mariage`,
    `DTSTAMP:${formatIcsUtc(new Date())}`,
    `DTSTART:${formatIcsUtc(start)}`,
    `DTEND:${formatIcsUtc(end)}`,
    `SUMMARY:${escapeIcsText(title)}`,
    `LOCATION:${escapeIcsText(location)}`,
    `DESCRIPTION:${escapeIcsText(description)}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([ics], {type: 'text/calendar;charset=utf-8'});
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `mariage-${config.partnerOne.toLowerCase()}-${config.partnerTwo.toLowerCase()}.ics`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function downloadRsvpsCsv(rsvps: RsvpEntry[]): void {
  const header = ['Nom complet', 'Présence', 'Nombre de convives', 'Régime alimentaire', 'Message', 'Date de réponse'];
  const escape = (val: string | number) => `"${String(val).replace(/"/g, '""')}"`;
  const rows = rsvps.map((r) => [
    escape(r.fullName),
    escape(r.attending === 'yes' ? 'Présent(e)' : 'Absent(e)'),
    escape(r.attending === 'yes' ? r.guests : 0),
    escape(r.dietaryNotes),
    escape(r.message),
    escape(new Date(r.submittedAt).toLocaleString('fr-FR')),
  ].join(';'));
  const csv = [header.map(escape).join(';'), ...rows].join('\r\n');
  const blob = new Blob(['\uFEFF' + csv], {type: 'text/csv;charset=utf-8'});
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'reponses-mariage.csv';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

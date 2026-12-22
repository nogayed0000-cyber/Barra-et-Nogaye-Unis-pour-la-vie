import couplePortraitOne from '../assets/images/couple_exact_outfits_one_1797949015865.jpg';
import couplePortraitTwo from '../assets/images/couple_exact_outfits_two_1797949015523.jpg';

export type PhotoCategory = 'all' | 'couple' | 'bride' | 'groom';

export interface CouplePhoto {
  id: string;
  src: string;
  alt: string;
  category: 'couple' | 'bride' | 'groom';
  objectPosition: string;
  scaleClass?: string;
  trimLetterbox?: boolean;
  lightboxTrimRight?: boolean;
}

export interface CoupleVideo {
  id: string;
  src: string;
  title: string;
  alt: string;
  hasAudio?: boolean;
}

export interface WeddingDetails {
  brideName: string;
  groomName: string;
  heroEyebrow: string;
  heroHeadline: string;
  heroLead: string;
  dateLabel: string;
  cityLabel: string;
  venueName: string;
  venueAddress: string;
  coupleNote: string;
}

export interface WishEntry {
  id: string;
  author: string;
  relation: string;
  message: string;
  createdAt: string;
}

export interface RsvpSubmission {
  id: string;
  fullName: string;
  guests: number;
  attending: 'yes' | 'no';
  note: string;
  submittedAt: string;
}

export const WEDDING_START_ISO = '2027-01-01T00:00:00';

export const DEFAULT_WEDDING_DETAILS: WeddingDetails = {
  brideName: 'Nogaye Diop',
  groomName: 'Barra Diallo',
  heroEyebrow: 'Save the Date · 01 & 02 janvier 2027 · Ndomor',
  heroHeadline: 'Barra & Nogaye',
  heroLead:
    'Nous avons le bonheur de vous inviter à célébrer l’union de Barra Diallo et Nogaye Diop les 1er et 2 janvier 2027 à Ndomor.',
  dateLabel: '01 & 02 janvier 2027',
  cityLabel: 'Ndomor',
  venueName: 'Ndomor',
  venueAddress: 'Ndomor',
  coupleNote:
    'Deux cœurs unis par le respect, la tendresse et le désir de bâtir ensemble un foyer lumineux.',
};

export const COUPLE_VIDEOS: CoupleVideo[] = [
  {
    id: 'save-the-date-video',
    src: '/assets/aistudio/gemini_generated_video_86c84cf8_d2f44937.mp4',
    title: 'Faire-part animé',
    alt: 'Vidéo Save the Date de Barra Diallo et Nogaye Diop à Ndomor',
    hasAudio: true,
  },
  {
    id: 'couple-moment-video',
    src: '/assets/aistudio/WhatsApp_Video_2026-12-22_at_14.31.38_de77cff9.mp4',
    title: 'Instant de complicité',
    alt: 'Vidéo de Barra Diallo et Nogaye Diop ensemble',
    hasAudio: false,
  },
];

export const COUPLE_PORTRAITS: CouplePhoto[] = [
  {
    id: 'couple-exact-one',
    src: couplePortraitOne,
    alt: 'Portrait de couple de Barra Diallo et Nogaye Diop',
    category: 'couple',
    objectPosition: '50% 18%',
  },
  {
    id: 'couple-exact-two',
    src: couplePortraitTwo,
    alt: 'Portrait de couple de Barra Diallo et Nogaye Diop',
    category: 'couple',
    objectPosition: '50% 18%',
  },
];

export const COUPLE_PHOTOS: CouplePhoto[] = [
  // 2 photos de couple
  ...COUPLE_PORTRAITS,
  // 2 photos de Nogaye Diop
  {
    id: 'bride-lavender-front',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-22_at_14.25.02__3__ed6b1140.jpeg',
    alt: 'Portrait de Nogaye Diop',
    category: 'bride',
    objectPosition: '50% 18%',
  },
  {
    id: 'bride-rose-portrait',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-22_at_13.50.39_0d95158b.jpeg',
    alt: 'Portrait de Nogaye Diop',
    category: 'bride',
    objectPosition: '50% 18%',
  },
  // 2 photos de Barra Diallo
  {
    id: 'groom-tree-smile',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-22_at_14.22.51_709d2a32.jpeg',
    alt: 'Portrait de Barra Diallo',
    category: 'groom',
    objectPosition: '50% 18%',
  },
  {
    id: 'groom-paisley-profile',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-22_at_13.50.41_cbf59943.jpeg',
    alt: 'Portrait de Barra Diallo',
    category: 'groom',
    objectPosition: '50% 22%',
  },
];

export const WISHES_COUPLE_PHOTO = COUPLE_PORTRAITS[1];

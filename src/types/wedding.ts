export interface ScheduleItem {
  id: string;
  time: string;
  title: string;
  location: string;
  description: string;
}

export interface GalleryPhoto {
  id: string;
  /** Either a built-in path (/src/assets/...) or "idb:<key>" for uploaded media */
  src: string;
  caption: string;
  featured?: boolean;
}

export interface VideoConfig {
  /** "none" shows the poster with an invitation to add a video; "idb" loads a local blob; "url" loads a direct or embed URL */
  mode: 'none' | 'idb' | 'url';
  /** IndexedDB key when mode === "idb" */
  idbKey?: string;
  /** Direct MP4/WebM URL or YouTube/Vimeo link when mode === "url" */
  url: string;
  /** Original uploaded file name for display in editor */
  fileName?: string;
  /** Poster image path or "idb:<key>" */
  posterSrc: string;
  title: string;
  caption: string;
}

export interface WeddingConfig {
  partnerOne: string;
  partnerTwo: string;
  kicker: string;
  heroSubtitle: string;
  /** ISO local datetime string e.g. "2027-06-19T15:30" */
  weddingDate: string;
  heroPhotoSrc: string;
  storyTitle: string;
  storyText: string;
  venueName: string;
  venueCity: string;
  venueAddress: string;
  venueAccessNote: string;
  venueMapsUrl: string;
  venuePhotoSrc: string;
  dressCode: string;
  rsvpDeadline: string;
  contactEmail: string;
  video: VideoConfig;
  schedule: ScheduleItem[];
  gallery: GalleryPhoto[];
}

export interface RsvpEntry {
  id: string;
  fullName: string;
  attending: 'yes' | 'no';
  guests: number;
  dietaryNotes: string;
  message: string;
  submittedAt: string;
}

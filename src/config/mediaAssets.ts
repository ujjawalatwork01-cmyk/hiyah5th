export type PhotoAssetKey =
  | 'girlSolo1'
  | 'girlSolo2'
  | 'daddyDaughter'
  | 'mummyDaughter'
  | 'familyPhoto';

export type MediaAssetKey = PhotoAssetKey | 'birthdaySong';

export interface AssetDefinition {
  key: MediaAssetKey;
  label: string;
  slideLabel: string;
  defaultPath: string;
  accept: string;
  placeholderCaption: string;
  kind: 'image' | 'audio';
}

export const BIRTHDAY_GIRL_NAME = 'Heithvi';

/**
 * Centralized asset mapping for all 5 photographs and the custom birthday song.
 * Place your files in `/public/assets/` using these exact filenames, OR upload
 * them directly through the Parent Media Studio inside the app.
 */
export const MEDIA_ASSETS: Record<MediaAssetKey, AssetDefinition> = {
  girlSolo1: {
    key: 'girlSolo1',
    label: 'First Solo Photograph',
    slideLabel: 'Slide 01 · Welcome',
    defaultPath: '/assets/birthday-girl-1.jpg',
    accept: 'image/*',
    placeholderCaption: 'Heithvi · Turning 5',
    kind: 'image',
  },
  girlSolo2: {
    key: 'girlSolo2',
    label: 'Second Solo Photograph',
    slideLabel: 'Slide 05 · Five Years of Magic',
    defaultPath: '/assets/birthday-girl-2.jpg',
    accept: 'image/*',
    placeholderCaption: '5 Years of Pure Magic',
    kind: 'image',
  },
  daddyDaughter: {
    key: 'daddyDaughter',
    label: 'Heithvi with Daddy',
    slideLabel: "Slide 07 · Daddy's Little Princess",
    defaultPath: '/assets/daddy-daughter.jpg',
    accept: 'image/*',
    placeholderCaption: "Daddy's Little Princess",
    kind: 'image',
  },
  mummyDaughter: {
    key: 'mummyDaughter',
    label: 'Heithvi with Mumma',
    slideLabel: "Slide 07 · Mumma's Little World",
    defaultPath: '/assets/mummy-daughter.jpg',
    accept: 'image/*',
    placeholderCaption: "Mumma's Little World",
    kind: 'image',
  },
  familyPhoto: {
    key: 'familyPhoto',
    label: 'Family Photograph',
    slideLabel: 'Slide 09 · Grand Finale',
    defaultPath: '/assets/family-photo.jpg',
    accept: 'image/*',
    placeholderCaption: 'Our Greatest Happiness',
    kind: 'image',
  },
  birthdaySong: {
    key: 'birthdaySong',
    label: 'Custom Birthday Song',
    slideLabel: 'Global Soundtrack · All 9 Slides',
    defaultPath: '/assets/birthday-song.mp3',
    accept: 'audio/*',
    placeholderCaption: 'Custom Birthday Song',
    kind: 'audio',
  },
};

export const PHOTO_ASSET_KEYS: PhotoAssetKey[] = [
  'girlSolo1',
  'girlSolo2',
  'daddyDaughter',
  'mummyDaughter',
  'familyPhoto',
];

export const SLIDE_META = [
  { id: 0, shortTitle: 'Welcome' },
  { id: 1, shortTitle: 'Birthday Mystery' },
  { id: 2, shortTitle: 'Turning 5' },
  { id: 3, shortTitle: 'Wish Garden' },
  { id: 4, shortTitle: 'Five Magic Years' },
  { id: 5, shortTitle: 'Fun Zone' },
  { id: 6, shortTitle: 'World of Love' },
  { id: 7, shortTitle: 'Special Gift' },
  { id: 8, shortTitle: 'Grand Finale' },
] as const;

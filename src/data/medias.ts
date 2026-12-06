import type { Locale } from '../i18n/LocaleContext';
import { MEDIA_CATEGORIES_EN, OFFICIAL_VIDEOS_EN } from './en/medias';

export type MediaCategory =
  | 'Toutes'
  | 'Innovation & Vision'
  | 'Contactologie'
  | 'Congrès & Salons'
  | 'Santé & Services'
  | 'All'
  | 'Contactology'
  | 'Congresses & Trade Shows'
  | 'Health & Services';

export interface OfficialVideo {
  id: string;
  youtubeId: string;
  index: string;
  title: string;
  category: Exclude<MediaCategory, 'Toutes' | 'All'>;
  tag: string;
  thumbnail: string;
  summary: string;
  featured?: boolean;
}

export const MEDIA_CATEGORIES: MediaCategory[] = [
  'Toutes',
  'Innovation & Vision',
  'Contactologie',
  'Congrès & Salons',
  'Santé & Services',
];

export const OFFICIAL_VIDEOS: OfficialVideo[] = [
  {
    id: 'sfo-2026',
    youtubeId: '78U7EN-SJ6E',
    index: '01',
    title: 'Congrès SFO 2026 : Zoom sur les innovations Ophtalmic',
    category: 'Congrès & Salons',
    tag: 'Congrès SFO 2026',
    thumbnail: '/images/medias/video-01.webp',
    summary:
      'Immersion au Congrès de la Société Française d’Ophtalmologie autour des dernières avancées Ophtalmic Compagnie.',
    featured: true,
  },
  {
    id: 'ophtalmic-sante-dmla',
    youtubeId: 'fZxhB1Pq0kw',
    index: '02',
    title: 'Ophtalmic Santé : Nouvelle gamme Yeux Secs et Prévention DMLA',
    category: 'Santé & Services',
    tag: 'Ophtalmic Santé',
    thumbnail: '/images/medias/video-02.webp',
    summary:
      'Présentation des solutions dédiées au confort des yeux secs, à l’hygiène palpébrale et à la micronutrition oculaire.',
  },
  {
    id: 'ophtalmic-dynami',
    youtubeId: '93uqmwlK9ec',
    index: '03',
    title: 'Ophtalmic DYNAMI : Le progressif nouvelle génération',
    category: 'Innovation & Vision',
    tag: 'Ophtalmic Vision · Dynami OSM',
    thumbnail: '/images/medias/video-03.webp',
    summary:
      'La mesure dynamique œil-tête en réalité virtuelle au service d’un verre progressif véritablement sur-mesure.',
  },
  {
    id: 'freiner-myopie-enfants',
    youtubeId: 'U6A4GqG17nA',
    index: '04',
    title: 'Freiner la myopie des enfants : Le plus beau cadeau',
    category: 'Contactologie',
    tag: 'Freination myopique',
    thumbnail: '/images/medias/video-04.webp',
    summary:
      'Sensibilisation et solutions optiques de référence pour accompagner l’évolution visuelle des plus jeunes.',
  },
  {
    id: 'ophtalmic-ois',
    youtubeId: 'iTeb2D6dmCI',
    index: '05',
    title: 'Découvrez Ophtalmic Intelligence System',
    category: 'Innovation & Vision',
    tag: 'Instruments · OIS',
    thumbnail: '/images/medias/video-05.webp',
    summary:
      'Instruments de réfraction, unités d’examen et agencement sur-mesure pour les cabinets et magasins d’optique.',
  },
  {
    id: 'silmo-2025',
    youtubeId: 'XBQY2tJr0Dc',
    index: '06',
    title: 'Retour au SILMO 2025 : Reportage Ophtalmic Compagnie',
    category: 'Congrès & Salons',
    tag: 'SILMO Paris',
    thumbnail: '/images/medias/video-06.webp',
    summary:
      'Les temps forts, rencontres et innovations dévoilées par nos équipes au Salon Mondial de l’Optique à Paris.',
  },
  {
    id: 'rx-universel',
    youtubeId: 'xeeOq3wPwpM',
    index: '07',
    title: 'Ophtalmic RX Universel : Zoom sur les lentilles sur mesure',
    category: 'Contactologie',
    tag: 'Contactologie · RX Universel',
    thumbnail: '/images/medias/video-07.webp',
    summary:
      'Une géométrie haute précision pour répondre aux corrections complexes et à chaque profil cornéen.',
  },
  {
    id: 'entretien-lentilles',
    youtubeId: 'HyacoFVJPmU',
    index: '08',
    title: 'Comment mettre, retirer et entretenir les lentilles de contact',
    category: 'Santé & Services',
    tag: 'Conseils & Entretien',
    thumbnail: '/images/medias/video-08.webp',
    summary:
      'Les gestes essentiels au quotidien pour poser, retirer et préserver l’hygiène de vos lentilles en toute sérénité.',
  },
  {
    id: 'materiaux-sweet',
    youtubeId: 'dTLmct6fstk',
    index: '09',
    title: 'Les matériaux Ophtalmic Sweet',
    category: 'Contactologie',
    tag: 'Contactologie · Sweet',
    thumbnail: '/images/medias/video-09.webp',
    summary:
      'Découverte des matériaux biomimétiques et haute transmissibilité à l’oxygène au cœur de la gamme Sweet.',
  },
  {
    id: 'ophtalmic-myorelax',
    youtubeId: 'bfBqaimFRAM',
    index: '10',
    title: 'Ophtalmic MyoRelax',
    category: 'Contactologie',
    tag: 'Contactologie · MyoRelax',
    thumbnail: '/images/medias/video-10.webp',
    summary:
      'Présentation de la gamme MyoRelax conçue pour accompagner la freination de la myopie au quotidien.',
  },
  {
    id: 'vision-davenir',
    youtubeId: '4_zOGJR0Z80',
    index: '11',
    title: 'Ophtalmic Compagnie — Une vision d’avenir',
    category: 'Congrès & Salons',
    tag: 'Film institutionnel',
    thumbnail: '/images/medias/video-11.webp',
    summary:
      'Plongée au cœur de l’ADN, des métiers et des ambitions d’Ophtalmic Compagnie en France.',
  },
  {
    id: 'ophtalmic-sweet-clip',
    youtubeId: 'kZHI37qvIJo',
    index: '12',
    title: 'Ophtalmic Sweet — Clip officiel',
    category: 'Contactologie',
    tag: 'Contactologie · Sweet',
    thumbnail: '/images/medias/video-12.webp',
    summary:
      'Le film officiel de la gamme Ophtalmic Sweet, alliance de douceur, liberté et haute hydratation.',
  },
  {
    id: 'ofg-labo-agrandit',
    youtubeId: 'rllQjZt4EAM',
    index: '13',
    title: 'Origine France Garantie : Notre laboratoire s’agrandit',
    category: 'Innovation & Vision',
    tag: 'Laboratoire Villepinte · OFG',
    thumbnail: '/images/medias/video-13.webp',
    summary:
      'Extension de notre unité de production et de surfaçage numérique à Villepinte, certifiée Origine France Garantie.',
  },
  {
    id: 'screenrelax-technology',
    youtubeId: '66gyx8Ame8Y',
    index: '14',
    title: 'Ophtalmic ScreenRelax Technology',
    category: 'Innovation & Vision',
    tag: 'Ophtalmic Vision · Confort écrans',
    thumbnail: '/images/medias/video-14.webp',
    summary:
      'Une technologie optique conçue pour soulager la fatigue visuelle liée à l’usage intensif des écrans.',
  },
  {
    id: 'xtractive-flash',
    youtubeId: 'oaF4cu3eKRA',
    index: '15',
    title: 'Xtractive Flash Ophtalmic : 100% Tendance',
    category: 'Innovation & Vision',
    tag: 'Verres photochromiques',
    thumbnail: '/images/medias/video-15.webp',
    summary:
      'Des verres à teinte variable associés à des reflets miroirs flash pour allier style et protection.',
  },
  {
    id: 'ophtalmic-academy-temple',
    youtubeId: 'Ektu9stM3-c',
    index: '16',
    title: 'Ophtalmic Academy : Reportage au Temple de l’Optique',
    category: 'Santé & Services',
    tag: 'Ophtalmic Academy',
    thumbnail: '/images/medias/video-16.webp',
    summary:
      'Retour en images sur les formations et échanges dédiés aux professionnels de la vue avec Ophtalmic Academy.',
  },
  {
    id: 'nouveau-labo-ofg',
    youtubeId: '5TpChJk73N0',
    index: '17',
    title: 'Nouveau laboratoire Verres Ophtalmic Origine France Garantie',
    category: 'Innovation & Vision',
    tag: 'Laboratoire Villepinte · OFG',
    thumbnail: '/images/medias/video-17.webp',
    summary:
      'Visite guidée des lignes de fabrication haute précision de nos verres Origine France Garantie.',
  },
  {
    id: 'ophtalmic-cozylens',
    youtubeId: '2awTJyRkMb0',
    index: '18',
    title: 'Ophtalmic Cozylens : Le verre filtrant la lumière bleue et les UV',
    category: 'Innovation & Vision',
    tag: 'Ophtalmic Vision · Cozylens',
    thumbnail: '/images/medias/video-18.webp',
    summary:
      'Protection ciblée contre la lumière bleue nocive et les UV tout en préservant la clarté des couleurs.',
  },
  {
    id: 'hr-1-day-revolution',
    youtubeId: '5mXz71fGmC0',
    index: '19',
    title: 'Les lentilles journalières Ophtalmic HR 1 Day révolutionnent la vue !',
    category: 'Contactologie',
    tag: 'Contactologie · HR 1 Day',
    thumbnail: '/images/medias/video-19.webp',
    summary:
      'Haute respirabilité en silicone-hydrogel et confort longue durée en port journalier.',
  },
];

export function getMediaCategories(locale: Locale): MediaCategory[] {
  return locale === 'en' ? MEDIA_CATEGORIES_EN : MEDIA_CATEGORIES;
}

export function getOfficialVideos(locale: Locale): OfficialVideo[] {
  return locale === 'en' ? OFFICIAL_VIDEOS_EN : OFFICIAL_VIDEOS;
}

export function getMediasData(locale: Locale) {
  return {
    categories: getMediaCategories(locale),
    videos: getOfficialVideos(locale),
  };
}

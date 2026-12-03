export type MediaCategory =
  | 'Toutes'
  | 'Innovation & Vision'
  | 'Contactologie'
  | 'Congrès & Salons'
  | 'Santé & Services';

export interface OfficialVideo {
  id: string;
  youtubeId: string;
  index: string;
  title: string;
  category: Exclude<MediaCategory, 'Toutes'>;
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
];

import type { Locale } from '../i18n/LocaleContext';
import {
  ALL_LENS_PRODUCTS_EN,
  CORRECTION_FILTER_LABELS_EN,
  LENS_FAMILIES_EN,
} from './en/lentilles';

export type CorrectionFilter =
  | 'Toutes'
  | 'Myopes / Hypermétropes'
  | 'Astigmates'
  | 'Presbytes'
  | 'Freination de la myopie';

export type RenewalType =
  | 'Journalière'
  | 'Mensuelle'
  | 'RX Sur-mesure'
  | 'Daily'
  | 'Monthly'
  | 'Custom RX';

export type LensCategory =
  | 'Journalières'
  | 'Mensuelles'
  | 'RX Sur-mesure'
  | 'Freination'
  | 'Daily'
  | 'Monthly'
  | 'Custom RX'
  | 'Myopia Management';

export interface LensProduct {
  id: string;
  name: string;
  shortName: string;
  correction: string;
  correctionKey: Exclude<CorrectionFilter, 'Toutes'>[];
  renewal: RenewalType;
  material: string;
  tagline?: string;
}

export interface LensFamily {
  id: string;
  index: string;
  name: string;
  subtitle: string;
  category: LensCategory;
  materialBadge: string;
  description: string;
  accentTheme: 'dark' | 'light' | 'ivory';
  image: string;
  video?: string;
  imagePosition?: string;
  products: LensProduct[];
}

export const CORRECTION_FILTERS: CorrectionFilter[] = [
  'Toutes',
  'Myopes / Hypermétropes',
  'Astigmates',
  'Presbytes',
  'Freination de la myopie',
];

export const CORRECTION_FILTER_LABELS_FR: Record<CorrectionFilter, string> = {
  Toutes: 'Toutes',
  'Myopes / Hypermétropes': 'Myopes / Hypermétropes',
  Astigmates: 'Astigmates',
  Presbytes: 'Presbytes',
  'Freination de la myopie': 'Freination de la myopie',
};

export const LENS_FAMILIES: LensFamily[] = [
  {
    id: 'hr-perfexion',
    index: '01',
    name: 'Ophtalmic HR PerfeXion',
    subtitle: 'Un nouvel univers pour vos adaptations',
    category: 'Mensuelles',
    materialBadge: 'Silicone Hydrogel · Mensuelle & RX',
    description:
      'La gamme phare alliant haute perméabilité à l’oxygène et déclinaisons sur-mesure RX pour couvrir des adaptations standard aux combinaisons astigmates-presbytes exigeantes.',
    accentTheme: 'dark',
    image: '/images/master/visual-07-contactology.webp',
    video: '/videos/perfexion.mp4',
    imagePosition: '50% 52%',
    products: [
      {
        id: 'hr-perfexion-spheric',
        name: 'Ophtalmic HR PerfeXion Spheric',
        shortName: 'HR PerfeXion Spheric',
        correction: 'Myopes / Hypermétropes',
        correctionKey: ['Myopes / Hypermétropes'],
        renewal: 'Mensuelle',
        material: 'Silicone Hydrogel',
        tagline: 'Un nouvel univers pour vos adaptations',
      },
      {
        id: 'hr-perfexion-toric',
        name: 'Ophtalmic HR PerfeXion Toric',
        shortName: 'HR PerfeXion Toric',
        correction: 'Astigmates',
        correctionKey: ['Astigmates'],
        renewal: 'Mensuelle',
        material: 'Silicone Hydrogel',
        tagline: 'Un nouvel univers pour vos adaptations',
      },
      {
        id: 'hr-perfexion-progressive',
        name: 'Ophtalmic HR PerfeXion Progressive',
        shortName: 'HR PerfeXion Progressive',
        correction: 'Presbytes',
        correctionKey: ['Presbytes'],
        renewal: 'Mensuelle',
        material: 'Silicone Hydrogel',
        tagline: 'Un nouvel univers pour vos adaptations',
      },
      {
        id: 'hr-perfexion-rx-toric',
        name: 'Ophtalmic HR PerfeXion RX Toric',
        shortName: 'HR PerfeXion RX Toric',
        correction: 'Astigmates · Sur-mesure RX',
        correctionKey: ['Astigmates'],
        renewal: 'RX Sur-mesure',
        material: 'Silicone Hydrogel RX',
        tagline: 'Un nouvel univers pour vos adaptations',
      },
      {
        id: 'hr-perfexion-rx-toric-progressive',
        name: 'Ophtalmic HR PerfeXion RX Toric Progressive',
        shortName: 'HR PerfeXion RX Toric Progressive',
        correction: 'Astigmates & Presbytes · Sur-mesure RX',
        correctionKey: ['Astigmates', 'Presbytes'],
        renewal: 'RX Sur-mesure',
        material: 'Silicone Hydrogel RX',
        tagline: 'Un nouvel univers pour vos adaptations',
      },
    ],
  },
  {
    id: 'rx-universel',
    index: '02',
    name: 'Ophtalmic RX Universel',
    subtitle: 'Lentilles RX personnalisées Hydrogel & Silicone-Hydrogel',
    category: 'RX Sur-mesure',
    materialBadge: 'Hydrogel & Silicone-Hydrogel · RX',
    description:
      'Une architecture sur-mesure complète déclinée en double matériau — Hydrogel et Silicone-Hydrogel — pour répondre avec une précision millimétrique à chaque géométrie oculaire.',
    accentTheme: 'light',
    image: '/images/lentilles/rx-universel-monochrome.webp',
    video: '/videos/rx-universel.mp4',
    imagePosition: '50% 52%',
    products: [
      {
        id: 'rx-universel-spheric-hydrogel',
        name: 'Ophtalmic RX Universel Spheric Hydrogel',
        shortName: 'RX Universel Spheric Hydrogel',
        correction: 'Myopes / Hypermétropes',
        correctionKey: ['Myopes / Hypermétropes'],
        renewal: 'RX Sur-mesure',
        material: 'Hydrogel',
      },
      {
        id: 'rx-universel-toric-hydrogel',
        name: 'Ophtalmic RX Universel Toric Hydrogel',
        shortName: 'RX Universel Toric Hydrogel',
        correction: 'Astigmates',
        correctionKey: ['Astigmates'],
        renewal: 'RX Sur-mesure',
        material: 'Hydrogel',
      },
      {
        id: 'rx-universel-progressive-hydrogel',
        name: 'Ophtalmic RX Universel Progressive Hydrogel',
        shortName: 'RX Universel Progressive Hydrogel',
        correction: 'Myopes & Presbytes',
        correctionKey: ['Myopes / Hypermétropes', 'Presbytes'],
        renewal: 'RX Sur-mesure',
        material: 'Hydrogel',
      },
      {
        id: 'rx-universel-toric-progressive-hydrogel',
        name: 'Ophtalmic RX Universel Toric Progressive Hydrogel',
        shortName: 'RX Universel Toric Progressive Hydrogel',
        correction: 'Astigmates & Presbytes',
        correctionKey: ['Astigmates', 'Presbytes'],
        renewal: 'RX Sur-mesure',
        material: 'Hydrogel',
      },
      {
        id: 'rx-universel-spheric-sih',
        name: 'Ophtalmic RX Universel Spheric Silicone Hydrogel',
        shortName: 'RX Universel Spheric Silicone Hydrogel',
        correction: 'Myopes / Hypermétropes',
        correctionKey: ['Myopes / Hypermétropes'],
        renewal: 'RX Sur-mesure',
        material: 'Silicone Hydrogel',
      },
      {
        id: 'rx-universel-toric-sih',
        name: 'Ophtalmic RX Universel Toric Silicone-Hydrogel',
        shortName: 'RX Universel Toric Silicone-Hydrogel',
        correction: 'Astigmates',
        correctionKey: ['Astigmates'],
        renewal: 'RX Sur-mesure',
        material: 'Silicone Hydrogel',
      },
      {
        id: 'rx-universel-progressive-sih',
        name: 'Ophtalmic RX Universel Progressive Silicone Hydrogel',
        shortName: 'RX Universel Progressive Silicone Hydrogel',
        correction: 'Myopes & Presbytes',
        correctionKey: ['Myopes / Hypermétropes', 'Presbytes'],
        renewal: 'RX Sur-mesure',
        material: 'Silicone Hydrogel',
      },
      {
        id: 'rx-universel-toric-progressive-sih',
        name: 'Ophtalmic RX Universel Toric Progressive Silicone-Hydrogel',
        shortName: 'RX Universel Toric Progressive Silicone-Hydrogel',
        correction: 'Astigmates & Presbytes',
        correctionKey: ['Astigmates', 'Presbytes'],
        renewal: 'RX Sur-mesure',
        material: 'Silicone Hydrogel',
      },
    ],
  },
  {
    id: 'rx-universel-myorelax',
    index: '03',
    name: 'Ophtalmic RX Universel Myorelax',
    subtitle: 'Freination de la myopie',
    category: 'Freination',
    materialBadge: 'Spécialité Clinique · Freination',
    description:
      'Solutions contactologiques sur-mesure dédiées à la freination de la myopie, disponibles en géométrie sphérique et torique pour accompagner durablement l’évolution visuelle.',
    accentTheme: 'dark',
    image: '/images/lentilles/myorelax-enfant.webp',
    video: '/videos/myorelax.mp4?v=2',
    imagePosition: '50% 30%',
    products: [
      {
        id: 'rx-universel-myorelax',
        name: 'Ophtalmic RX Universel Myorelax',
        shortName: 'RX Universel Myorelax',
        correction: 'Myopes · Freination de la myopie',
        correctionKey: ['Myopes / Hypermétropes', 'Freination de la myopie'],
        renewal: 'RX Sur-mesure',
        material: 'Sur-mesure RX',
        tagline: 'Freination de la myopie',
      },
      {
        id: 'rx-universel-myorelax-toric',
        name: 'Ophtalmic RX Universel Myorelax Toric',
        shortName: 'RX Universel Myorelax Toric',
        correction: 'Myopes & Astigmates · Freination de la myopie',
        correctionKey: ['Myopes / Hypermétropes', 'Astigmates', 'Freination de la myopie'],
        renewal: 'RX Sur-mesure',
        material: 'Sur-mesure RX',
        tagline: 'Freination de la myopie',
      },
    ],
  },
  {
    id: 'sweet',
    index: '04',
    name: 'Ophtalmic Sweet',
    subtitle: 'Repousser les limites du confort · L’adaptation tout en douceur',
    category: 'Journalières',
    materialBadge: 'Journalières 1 Day & Mensuelles',
    description:
      'Plébiscitée par les porteurs actifs et les athlètes, la famille Sweet conjugue hydratation continue, liberté de mouvement et douceur d’adaptation en 1 Day comme en mensuelle.',
    accentTheme: 'ivory',
    image: '/images/lentilles/ophtalmic-sweet-editorial.webp?v=2',
    imagePosition: '50% 24%',
    products: [
      {
        id: 'sweet-1-day-spheric',
        name: 'Ophtalmic Sweet 1 Day Spheric',
        shortName: 'Sweet 1 Day Spheric',
        correction: 'Myopes / Hypermétropes',
        correctionKey: ['Myopes / Hypermétropes'],
        renewal: 'Journalière',
        material: 'Silicone Hydrogel',
        tagline: 'Repousser les limites du confort',
      },
      {
        id: 'sweet-1-day-progressive',
        name: 'Ophtalmic Sweet 1 Day Progressive',
        shortName: 'Sweet 1 Day Progressive',
        correction: 'Presbytes',
        correctionKey: ['Presbytes'],
        renewal: 'Journalière',
        material: 'Silicone Hydrogel',
        tagline: 'Repousser les limites du confort',
      },
      {
        id: 'sweet-spheric',
        name: 'Ophtalmic Sweet Spheric',
        shortName: 'Sweet Spheric',
        correction: 'Myopes / Hypermétropes',
        correctionKey: ['Myopes / Hypermétropes'],
        renewal: 'Mensuelle',
        material: 'Silicone Hydrogel',
        tagline: 'L’adaptation tout en douceur',
      },
      {
        id: 'sweet-toric',
        name: 'Ophtalmic Sweet Toric',
        shortName: 'Sweet Toric',
        correction: 'Astigmates',
        correctionKey: ['Astigmates'],
        renewal: 'Mensuelle',
        material: 'Silicone Hydrogel',
        tagline: 'L’adaptation tout en douceur',
      },
      {
        id: 'sweet-progressive',
        name: 'Ophtalmic Sweet Progressive',
        shortName: 'Sweet Progressive',
        correction: 'Presbytes',
        correctionKey: ['Presbytes'],
        renewal: 'Mensuelle',
        material: 'Silicone Hydrogel',
        tagline: 'L’adaptation tout en douceur',
      },
    ],
  },
  {
    id: 'hr-1-day',
    index: '05',
    name: 'Ophtalmic HR',
    subtitle: 'Journalières 1 Day haute oxygénation',
    category: 'Journalières',
    materialBadge: 'Silicone Hydrogel · 1 Day',
    description:
      'La liberté du renouvellement journalier associée à la haute respirabilité Silicone Hydrogel pour les myopes, hypermétropes, astigmates et presbytes.',
    accentTheme: 'light',
    image: '/images/lentilles/ophtalmic-hr-monochrome.webp',
    imagePosition: '50% 50%',
    products: [
      {
        id: 'hr-1-day',
        name: 'Ophtalmic HR 1 Day',
        shortName: 'HR 1 Day',
        correction: 'Myopes / Hypermétropes',
        correctionKey: ['Myopes / Hypermétropes'],
        renewal: 'Journalière',
        material: 'Silicone Hydrogel',
      },
      {
        id: 'hr-1-day-toric',
        name: 'Ophtalmic HR 1 Day Toric',
        shortName: 'HR 1 Day Toric',
        correction: 'Astigmates',
        correctionKey: ['Astigmates'],
        renewal: 'Journalière',
        material: 'Silicone Hydrogel',
      },
      {
        id: 'hr-1-day-progressive',
        name: 'Ophtalmic HR 1 Day Progressive',
        shortName: 'HR 1 Day Progressive',
        correction: 'Presbytes',
        correctionKey: ['Presbytes'],
        renewal: 'Journalière',
        material: 'Silicone Hydrogel',
      },
    ],
  },
  {
    id: 'hydrofeel-55',
    index: '06',
    name: 'Hydrofeel 55',
    subtitle: 'Hydratation & géométrie asphérique',
    category: 'Mensuelles',
    materialBadge: 'Hydrogel 55 % · Mensuelle',
    description:
      'Conçue pour préserver le confort hydrique tout au long du port, en géométrie asphérique pour la netteté des contrastes ou torique pour la stabilité de l’axe.',
    accentTheme: 'ivory',
    image: '/images/lentilles/hydrofeel-55-editorial.webp?v=2',
    imagePosition: '50% 50%',
    products: [
      {
        id: 'hydrofeel-55-aspheric',
        name: 'Ophtalmic Hydrofeel 55 Aspheric',
        shortName: 'Hydrofeel 55 Aspheric',
        correction: 'Myopes / Hypermétropes',
        correctionKey: ['Myopes / Hypermétropes'],
        renewal: 'Mensuelle',
        material: 'Hydrogel 55 %',
      },
      {
        id: 'hydrofeel-55-toric',
        name: 'Hydrofeel 55 Toric',
        shortName: 'Hydrofeel 55 Toric',
        correction: 'Astigmates',
        correctionKey: ['Astigmates'],
        renewal: 'Mensuelle',
        material: 'Hydrogel 55 %',
      },
    ],
  },
  {
    id: 'essentiels',
    index: '07',
    name: 'Ophtalmic SRT · Max2+ · Access',
    subtitle: 'Gammes sphériques & journalières essentielles',
    category: 'Journalières',
    materialBadge: 'Sphériques · 1 Day & Mensuelles',
    description:
      'Trois signatures complémentaires dédiées aux corrections sphériques des myopes et hypermétropes : Ophtalmic SRT Spheric, Ophtalmic Max2+ et Ophtalmic Access 1 Day.',
    accentTheme: 'light',
    image: '/images/lentilles/ophtalmic-srt-monochrome.webp',
    video: '/videos/3gammes.mp4',
    imagePosition: '50% 50%',
    products: [
      {
        id: 'srt-spheric',
        name: 'Ophtalmic SRT Spheric',
        shortName: 'SRT Spheric',
        correction: 'Myopes / Hypermétropes',
        correctionKey: ['Myopes / Hypermétropes'],
        renewal: 'Mensuelle',
        material: 'Silicone Hydrogel',
      },
      {
        id: 'max2-plus',
        name: 'Ophtalmic Max2+',
        shortName: 'Max2+',
        correction: 'Myopes / Hypermétropes',
        correctionKey: ['Myopes / Hypermétropes'],
        renewal: 'Mensuelle',
        material: 'Hydrogel',
      },
      {
        id: 'access-1-day',
        name: 'Ophtalmic Access 1 Day',
        shortName: 'Access 1 Day',
        correction: 'Myopes / Hypermétropes',
        correctionKey: ['Myopes / Hypermétropes'],
        renewal: 'Journalière',
        material: 'Hydrogel 1 Day',
      },
    ],
  },
];

export const ALL_LENS_PRODUCTS: (LensProduct & { familyName: string; familyId: string })[] =
  LENS_FAMILIES.flatMap((fam) =>
    fam.products.map((p) => ({
      ...p,
      familyName: fam.name,
      familyId: fam.id,
    }))
  );

export interface LentillesData {
  correctionFilters: CorrectionFilter[];
  correctionFilterLabels: Record<CorrectionFilter, string>;
  families: LensFamily[];
  allProducts: (LensProduct & { familyName: string; familyId: string })[];
}

export function getLentillesData(locale: Locale): LentillesData {
  if (locale === 'en') {
    return {
      correctionFilters: CORRECTION_FILTERS,
      correctionFilterLabels: CORRECTION_FILTER_LABELS_EN,
      families: LENS_FAMILIES_EN,
      allProducts: ALL_LENS_PRODUCTS_EN,
    };
  }
  return {
    correctionFilters: CORRECTION_FILTERS,
    correctionFilterLabels: CORRECTION_FILTER_LABELS_FR,
    families: LENS_FAMILIES,
    allProducts: ALL_LENS_PRODUCTS,
  };
}

export function getLensById(
  id: string,
  locale: Locale = 'fr'
): { product: LensProduct; family: LensFamily } | undefined {
  const families = locale === 'en' ? LENS_FAMILIES_EN : LENS_FAMILIES;
  for (const family of families) {
    const product = family.products.find((p) => p.id === id);
    if (product) return { product, family };
  }
  return undefined;
}

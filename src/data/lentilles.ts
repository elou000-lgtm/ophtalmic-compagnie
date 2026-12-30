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
  | 'Bimensuelle'
  | 'Mensuelle'
  | 'RX Sur-mesure'
  | 'Daily'
  | 'Bi-weekly'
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
    "id": "hr-perfexion",
    "index": "01",
    "name": "Ophtalmic HR PerfeXion",
    "subtitle": "Un nouvel univers pour vos adaptations",
    "category": "Mensuelles",
    "materialBadge": "Silicone Hydrogel · Mensuelles & RX",
    "description": "La gamme mensuelle permettant d’adapter les porteurs myopes, hypermétropes, astigmates et presbytes, avec une déclinaison fabriquée à la demande pour répondre aux besoins des astigmates presbytes.",
    "accentTheme": "dark",
    "image": "/images/master/visual-07-contactology.webp",
    "video": "/videos/perfexion.mp4",
    "imagePosition": "50% 52%",
    "products": [
      {
        "id": "hr-perfexion-spheric",
        "name": "Ophtalmic HR PerfeXion Spheric",
        "shortName": "Ophtalmic HR PerfeXion Spheric",
        "correction": "Myopes / Hypermétropes",
        "correctionKey": [
          "Myopes / Hypermétropes"
        ],
        "renewal": "Mensuelle",
        "material": "Silicone Hydrogel",
        "tagline": "Un nouvel univers pour vos adaptations"
      },
      {
        "id": "hr-perfexion-toric",
        "name": "Ophtalmic HR PerfeXion Toric",
        "shortName": "Ophtalmic HR PerfeXion Toric",
        "correction": "Astigmates",
        "correctionKey": [
          "Astigmates"
        ],
        "renewal": "Mensuelle",
        "material": "Silicone Hydrogel",
        "tagline": "Un nouvel univers pour vos adaptations"
      },
      {
        "id": "hr-perfexion-progressive",
        "name": "Ophtalmic HR PerfeXion Progressive",
        "shortName": "Ophtalmic HR PerfeXion Progressive",
        "correction": "Presbytes",
        "correctionKey": [
          "Presbytes"
        ],
        "renewal": "Mensuelle",
        "material": "Silicone Hydrogel",
        "tagline": "Un nouvel univers pour vos adaptations"
      },
      {
        "id": "hr-perfexion-rx-toric",
        "name": "Ophtalmic HR PerfeXion RX Toric",
        "shortName": "Ophtalmic HR PerfeXion RX Toric",
        "correction": "Astigmates - RX",
        "correctionKey": [
          "Astigmates"
        ],
        "renewal": "Mensuelle",
        "material": "Silicone Hydrogel",
        "tagline": "Un nouvel univers pour vos adaptations"
      },
      {
        "id": "hr-perfexion-rx-toric-progressive",
        "name": "Ophtalmic HR PerfeXion RX Toric Progressive",
        "shortName": "Ophtalmic HR PerfeXion RX Toric Progressive",
        "correction": "Astigmates & Presbytes RX",
        "correctionKey": [
          "Astigmates",
          "Presbytes"
        ],
        "renewal": "Mensuelle",
        "material": "Silicone Hydrogel",
        "tagline": "Un nouvel univers pour vos adaptations"
      }
    ]
  },
  {
    "id": "hr-1-day",
    "index": "02",
    "name": "Ophtalmic HR 1 Day",
    "subtitle": "Journalières 1 Day haute oxygénation",
    "category": "Journalières",
    "materialBadge": "Silicone Hydrogel · Journalières 1 Day",
    "description": "La liberté du renouvellement journalier associée à la haute respirabilité du silicone-hydrogel pour les myopes, hypermétropes, astigmates et presbytes.",
    "accentTheme": "light",
    "image": "/images/lentilles/ophtalmic-hr-monochrome.webp?v=2",
    "imagePosition": "50% 50%",
    "products": [
      {
        "id": "hr-1-day",
        "name": "Ophtalmic HR 1 Day",
        "shortName": "Ophtalmic HR 1 Day",
        "correction": "Myopes / Hypermétropes",
        "correctionKey": [
          "Myopes / Hypermétropes"
        ],
        "renewal": "Journalière",
        "material": "Silicone Hydrogel"
      },
      {
        "id": "hr-1-day-toric",
        "name": "Ophtalmic HR 1 Day Toric",
        "shortName": "Ophtalmic HR 1 Day Toric",
        "correction": "Astigmates",
        "correctionKey": [
          "Astigmates"
        ],
        "renewal": "Journalière",
        "material": "Silicone Hydrogel"
      },
      {
        "id": "hr-1-day-progressive",
        "name": "Ophtalmic HR 1 Day Progressive",
        "shortName": "Ophtalmic HR 1 Day Progressive",
        "correction": "Presbytes",
        "correctionKey": [
          "Presbytes"
        ],
        "renewal": "Journalière",
        "material": "Silicone Hydrogel"
      }
    ]
  },
  {
    "id": "sweet",
    "index": "03",
    "name": "Ophtalmic Sweet",
    "subtitle": "Repousser les limites du confort · L’adaptation tout en douceur",
    "category": "Journalières",
    "materialBadge": "Bimensuelles & Journalières",
    "description": "Plébiscitée par les porteurs actifs et les athlètes, la famille Sweet conjugue hydratation continue, liberté de mouvement et douceur d’adaptation en 1 Day comme en bimensuelle.",
    "accentTheme": "ivory",
    "image": "/images/lentilles/ophtalmic-sweet-editorial.webp?v=2",
    "imagePosition": "50% 24%",
    "products": [
      {
        "id": "sweet-1-day-spheric",
        "name": "Ophtalmic Sweet 1 Day Spheric",
        "shortName": "Ophtalmic Sweet 1 Day Spheric",
        "correction": "Myopes / Hypermétropes",
        "correctionKey": [
          "Myopes / Hypermétropes"
        ],
        "renewal": "Journalière",
        "material": "Silicone Hydrogel",
        "tagline": "Repousser les limites du confort"
      },
      {
        "id": "sweet-1-day-progressive",
        "name": "Ophtalmic Sweet 1 Day Progressive",
        "shortName": "Ophtalmic Sweet 1 Day Progressive",
        "correction": "Presbytes",
        "correctionKey": [
          "Presbytes"
        ],
        "renewal": "Journalière",
        "material": "Silicone Hydrogel",
        "tagline": "Repousser les limites du confort"
      },
      {
        "id": "sweet-spheric",
        "name": "Ophtalmic Sweet Spheric",
        "shortName": "Ophtalmic Sweet Spheric",
        "correction": "Myopes / Hypermétropes",
        "correctionKey": [
          "Myopes / Hypermétropes"
        ],
        "renewal": "Bimensuelle",
        "material": "Silicone Hydrogel",
        "tagline": "L’adaptation tout en douceur"
      },
      {
        "id": "sweet-toric",
        "name": "Ophtalmic Sweet Toric",
        "shortName": "Ophtalmic Sweet Toric",
        "correction": "Astigmates",
        "correctionKey": [
          "Astigmates"
        ],
        "renewal": "Bimensuelle",
        "material": "Silicone Hydrogel",
        "tagline": "L’adaptation tout en douceur"
      },
      {
        "id": "sweet-progressive",
        "name": "Ophtalmic Sweet Progressive",
        "shortName": "Ophtalmic Sweet Progressive",
        "correction": "Presbytes",
        "correctionKey": [
          "Presbytes"
        ],
        "renewal": "Bimensuelle",
        "material": "Silicone Hydrogel",
        "tagline": "L’adaptation tout en douceur"
      }
    ]
  },
  {
    "id": "rx-universel",
    "index": "04",
    "name": "Ophtalmic RX Universel",
    "subtitle": "Lentilles RX personnalisées Silicone-Hydrogel & Hydrogel",
    "category": "RX Sur-mesure",
    "materialBadge": "Hydrogel & Silicone-Hydrogel · RX",
    "description": "Une gamme sur-mesure complète déclinée en hydrogel et silicone-hydrogel pour répondre aux besoins spécifiques de chaque porteur.",
    "accentTheme": "dark",
    "image": "/images/lentilles/rx-universel-monochrome.webp",
    "video": "/videos/rx-universel.mp4",
    "imagePosition": "50% 52%",
    "products": [
      {
        "id": "rx-universel-spheric-hydrogel",
        "name": "Ophtalmic RX Universel Spheric Hydrogel",
        "shortName": "Ophtalmic RX Universel Spheric Hydrogel",
        "correction": "Myopes / Hypermétropes",
        "correctionKey": [
          "Myopes / Hypermétropes"
        ],
        "renewal": "Mensuelle",
        "material": "Hydrogel",
        "tagline": "Un nouvel univers pour vos adaptations"
      },
      {
        "id": "rx-universel-toric-hydrogel",
        "name": "Ophtalmic RX Universel Toric Hydrogel",
        "shortName": "Ophtalmic RX Universel Toric Hydrogel",
        "correction": "Astigmates",
        "correctionKey": [
          "Astigmates"
        ],
        "renewal": "Mensuelle",
        "material": "Hydrogel",
        "tagline": "Un nouvel univers pour vos adaptations"
      },
      {
        "id": "rx-universel-progressive-hydrogel",
        "name": "Ophtalmic RX Universel Progressive Hydrogel",
        "shortName": "Ophtalmic RX Universel Progressive Hydrogel",
        "correction": "Presbytes",
        "correctionKey": [
          "Presbytes"
        ],
        "renewal": "Mensuelle",
        "material": "Hydrogel",
        "tagline": "Un nouvel univers pour vos adaptations"
      },
      {
        "id": "rx-universel-toric-progressive-hydrogel",
        "name": "Ophtalmic RX Universel Toric Progressive Hydrogel",
        "shortName": "Ophtalmic RX Universel Toric Progressive Hydrogel",
        "correction": "Astigmates & Presbytes",
        "correctionKey": [
          "Astigmates",
          "Presbytes"
        ],
        "renewal": "Mensuelle",
        "material": "Hydrogel",
        "tagline": "Un nouvel univers pour vos adaptations"
      },
      {
        "id": "rx-universel-spheric-sih",
        "name": "Ophtalmic RX Universel Spheric Silicone Hydrogel",
        "shortName": "Ophtalmic RX Universel Spheric Silicone Hydrogel",
        "correction": "Myopes / Hypermétropes",
        "correctionKey": [
          "Myopes / Hypermétropes"
        ],
        "renewal": "Mensuelle",
        "material": "Silicone Hydrogel",
        "tagline": "Un nouvel univers pour vos adaptations"
      },
      {
        "id": "rx-universel-toric-sih",
        "name": "Ophtalmic RX Universel Toric Silicone-Hydrogel",
        "shortName": "Ophtalmic RX Universel Toric Silicone-Hydrogel",
        "correction": "Astigmates",
        "correctionKey": [
          "Astigmates"
        ],
        "renewal": "Mensuelle",
        "material": "Silicone Hydrogel",
        "tagline": "Un nouvel univers pour vos adaptations"
      },
      {
        "id": "rx-universel-progressive-sih",
        "name": "Ophtalmic RX Universel Progressive Silicone Hydrogel",
        "shortName": "Ophtalmic RX Universel Progressive Silicone Hydrogel",
        "correction": "Presbytes",
        "correctionKey": [
          "Presbytes"
        ],
        "renewal": "Mensuelle",
        "material": "Silicone Hydrogel",
        "tagline": "Un nouvel univers pour vos adaptations"
      },
      {
        "id": "rx-universel-toric-progressive-sih",
        "name": "Ophtalmic RX Universel Toric Progressive Silicone-Hydrogel",
        "shortName": "Ophtalmic RX Universel Toric Progressive Silicone-Hydrogel",
        "correction": "Astigmates & Presbytes",
        "correctionKey": [
          "Astigmates",
          "Presbytes"
        ],
        "renewal": "Mensuelle",
        "material": "Silicone Hydrogel",
        "tagline": "Un nouvel univers pour vos adaptations"
      }
    ]
  },
  {
    "id": "rx-universel-myorelax",
    "index": "05",
    "name": "Ophtalmic RX Universel Myorelax",
    "subtitle": "Freination de la myopie",
    "category": "Freination",
    "materialBadge": "Silicone Hydrogel · Freination de la myopie",
    "description": "Solutions contactologiques sur-mesure dédiées à la freination de la myopie, disponibles en géométrie sphérique et torique pour accompagner durablement l’évolution visuelle.",
    "accentTheme": "light",
    "image": "/images/lentilles/myorelax-enfant.webp",
    "video": "/videos/myorelax.mp4?v=2",
    "imagePosition": "50% 30%",
    "products": [
      {
        "id": "rx-universel-myorelax",
        "name": "Ophtalmic RX Universel Myorelax",
        "shortName": "Ophtalmic RX Universel Myorelax",
        "correction": "Myopes · Freination de la myopie",
        "correctionKey": [
          "Myopes / Hypermétropes",
          "Freination de la myopie"
        ],
        "renewal": "Mensuelle",
        "material": "Silicone Hydrogel",
        "tagline": "Freination de la myopie"
      },
      {
        "id": "rx-universel-myorelax-toric",
        "name": "Ophtalmic RX Universel Myorelax Toric",
        "shortName": "Ophtalmic RX Universel Myorelax Toric",
        "correction": "Myopes & Astigmates · Freination de la myopie",
        "correctionKey": [
          "Myopes / Hypermétropes",
          "Astigmates",
          "Freination de la myopie"
        ],
        "renewal": "Mensuelle",
        "material": "Silicone Hydrogel",
        "tagline": "Freination de la myopie"
      }
    ]
  },
  {
    "id": "srt",
    "index": "06",
    "name": "Ophtalmic SRT",
    "subtitle": "ScreenRelax Technology® · Confort numérique",
    "category": "Mensuelles",
    "materialBadge": "Silicone Hydrogel · Mensuelle",
    "description": "Conçue avec la technologie ScreenRelax Technology® pour soulager l’effort accommodatif devant les écrans et réduire les symptômes liés à la fatigue numérique.",
    "accentTheme": "ivory",
    "image": "/images/lentilles/ophtalmic-srt-monochrome.webp",
    "imagePosition": "50% 50%",
    "products": [
      {
        "id": "srt-spheric",
        "name": "Ophtalmic SRT Spheric",
        "shortName": "Ophtalmic SRT Spheric",
        "correction": "Myopes / Hypermétropes",
        "correctionKey": [
          "Myopes / Hypermétropes"
        ],
        "renewal": "Mensuelle",
        "material": "Silicone Hydrogel"
      }
    ]
  },
  {
    "id": "hydrofeel-55",
    "index": "07",
    "name": "Ophtalmic Hydrofeel 55",
    "subtitle": "Hydratation & géométrie asphérique",
    "category": "Mensuelles",
    "materialBadge": "Hydrogel 55 % · Mensuelle",
    "description": "Conçue pour préserver le confort hydrique tout au long du port, en géométrie asphérique pour la netteté des contrastes ou torique pour la stabilité de l’axe.",
    "accentTheme": "dark",
    "image": "/images/lentilles/hydrofeel-55-editorial.webp?v=2",
    "imagePosition": "50% 50%",
    "products": [
      {
        "id": "hydrofeel-55-aspheric",
        "name": "Ophtalmic Hydrofeel 55 Aspheric",
        "shortName": "Ophtalmic Hydrofeel 55 Aspheric",
        "correction": "Myopes / Hypermétropes",
        "correctionKey": [
          "Myopes / Hypermétropes"
        ],
        "renewal": "Mensuelle",
        "material": "Hydrogel"
      },
      {
        "id": "hydrofeel-55-toric",
        "name": "Ophtalmic Hydrofeel 55 Toric",
        "shortName": "Ophtalmic Hydrofeel 55 Toric",
        "correction": "Astigmates",
        "correctionKey": [
          "Astigmates"
        ],
        "renewal": "Mensuelle",
        "material": "Hydrogel"
      }
    ]
  },
  {
    "id": "max2-plus",
    "index": "08",
    "name": "Ophtalmic Max2+",
    "subtitle": "Un maximum de confort · Mouillabilité naturelle",
    "category": "Mensuelles",
    "materialBadge": "Silicone Hydrogel · Bimensuelle",
    "description": "Lentille bimensuelle en silicone-hydrogel dotée d’une mouillabilité naturelle sans traitement de surface ni agent mouillant pour préserver la physiologie oculaire.",
    "accentTheme": "light",
    "image": "/images/master/hero-scene2-lens.webp",
    "imagePosition": "50% 50%",
    "products": [
      {
        "id": "max2-plus",
        "name": "Ophtalmic Max2+",
        "shortName": "Ophtalmic Max2+",
        "correction": "Myopes / Hypermétropes",
        "correctionKey": [
          "Myopes / Hypermétropes"
        ],
        "renewal": "Bimensuelle",
        "material": "Silicone Hydrogel"
      }
    ]
  },
  {
    "id": "access",
    "index": "09",
    "name": "Ophtalmic Access",
    "subtitle": "Journalière silicone-hydrogel à prix accessible",
    "category": "Journalières",
    "materialBadge": "Silicone Hydrogel · Journalière 1 Day",
    "description": "La liberté d’une lentille journalière en silicone-hydrogel avec filtre UV dédiée aux myopes et hypermétropes à prix accessible.",
    "accentTheme": "dark",
    "image": "/images/lentilles/ophtalmic-hr-monochrome.webp?v=2",
    "imagePosition": "50% 50%",
    "products": [
      {
        "id": "access-1-day",
        "name": "Ophtalmic Access 1 Day",
        "shortName": "Ophtalmic Access 1 Day",
        "correction": "Myopes / Hypermétropes",
        "correctionKey": [
          "Myopes / Hypermétropes"
        ],
        "renewal": "Journalière",
        "material": "Silicone Hydrogel"
      }
    ]
  }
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

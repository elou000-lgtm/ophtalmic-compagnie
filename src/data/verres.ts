import type { Locale } from '../i18n/LocaleContext';
import {
  ALL_VERRE_PRODUCTS_EN,
  VERRE_CATEGORY_LABELS_EN,
  VERRE_FAMILIES_EN,
} from './en/verres';

export type VerreCategory = 'Tous' | 'Designs' | 'Traitements' | 'Matériaux' | 'Filtres' | 'Montures';

export interface VerreProduct {
  id: string;
  name: string;
  subtitle: string;
  category: Exclude<VerreCategory, 'Tous'>;
  image: string;
}

export interface VerreFamily {
  id: string;
  index: string;
  name: string;
  subtitle: string;
  category: Exclude<VerreCategory, 'Tous'>;
  materialBadge: string;
  description: string;
  accentTheme: 'dark' | 'light' | 'ivory';
  image: string;
  video?: string;
  imagePosition?: string;
  products: VerreProduct[];
}

export const VERRE_FILTERS: VerreCategory[] = [
  'Tous',
  'Designs',
  'Traitements',
  'Matériaux',
  'Filtres',
  'Montures',
];

export const VERRE_FAMILIES: VerreFamily[] = [
  {
    "id": "designs",
    "index": "01",
    "name": "Designs de Verres",
    "subtitle": "Progressifs sur-mesure, unifocaux digitaux & freination",
    "category": "Designs",
    "materialBadge": "Freeform Haute Résolution · Origine France Garantie",
    "description": "De la mesure 3D dynamique d’Ophtalmic Dynami OSM aux verres progressifs de précision, mi-distance et freination de la myopie MyoRelax : des géométries calculées au micron.",
    "accentTheme": "dark",
    "image": "/images/master/visual-04-manufacturing.webp",
    "video": "/videos/designs-verres.mp4",
    "imagePosition": "50% 48%",
    "products": [
      {
        "id": "mind",
        "name": "Mind",
        "subtitle": "Le progressif Multi-Design®",
        "category": "Designs",
        "image": "/images/verres/mind.webp"
      },
      {
        "id": "maxview",
        "name": "Maxview",
        "subtitle": "Verre progressif au design harmonisé",
        "category": "Designs",
        "image": "/images/verres/maxview.webp"
      },
      {
        "id": "insight",
        "name": "Insight",
        "subtitle": "Gamme Designs Ophtalmic Vision",
        "category": "Designs",
        "image": "/images/verres/insight.webp"
      },
      {
        "id": "dynami-osm",
        "name": "Dynami OSM",
        "subtitle": "Votre regard, notre précision",
        "category": "Designs",
        "image": "/images/verres/dynami-osm.webp"
      },
      {
        "id": "ophtalmic-myorelax",
        "name": "Ophtalmic MyoRelax",
        "subtitle": "Freiner la myopie de l'enfant",
        "category": "Designs",
        "image": "/images/verres/ophtalmic-myorelax.webp"
      },
      {
        "id": "colorsee",
        "name": "Colorsee",
        "subtitle": "Améliore la vision des daltoniens",
        "category": "Designs",
        "image": "/images/verres/colorsee.webp"
      },
      {
        "id": "b-fit",
        "name": "B-FIT",
        "subtitle": "Voyez large",
        "category": "Designs",
        "image": "/images/verres/b-fit.webp"
      },
      {
        "id": "eyes-3",
        "name": "Eyes 3",
        "subtitle": "Le confort inédit en vision spatiale",
        "category": "Designs",
        "image": "/images/verres/eyes-3.webp"
      },
      {
        "id": "kinetic-hr-plus",
        "name": "Kinetic HR+",
        "subtitle": "Verre progressif Haute Résolution Freeform",
        "category": "Designs",
        "image": "/images/verres/kinetic-hr-plus.webp?v=2"
      },
      {
        "id": "epsy",
        "name": "Epsy",
        "subtitle": "Le verre progressif digital efficace pour tous !",
        "category": "Designs",
        "image": "/images/verres/epsy.webp"
      },
      {
        "id": "ophtalmic-spacio",
        "name": "Ophtalmic Spacio",
        "subtitle": "Verre progressif d'intérieur pour presbytes",
        "category": "Designs",
        "image": "/images/verres/ophtalmic-spacio.webp"
      },
      {
        "id": "premid",
        "name": "PreMid",
        "subtitle": "Le verre mi-distance",
        "category": "Designs",
        "image": "/images/verres/premid.webp"
      },
      {
        "id": "osv-definition",
        "name": "OSV Définition",
        "subtitle": "Une vision plus vraie que nature",
        "category": "Designs",
        "image": "/images/verres/osv-definition.webp"
      },
      {
        "id": "osv-energie-20",
        "name": "OSV Energie 2.0",
        "subtitle": "Une vue connectée moins fatiguée",
        "category": "Designs",
        "image": "/images/verres/osv-energie-20.webp"
      }
    ]
  },
  {
    "id": "traitements",
    "index": "02",
    "name": "Traitements Optiques",
    "subtitle": "Transparence absolue, antireflet & bouclier lumière bleue",
    "category": "Traitements",
    "materialBadge": "Antireflet Haute Performance · Protection UV",
    "description": "Des traitements de surface de dernière génération — Achrome, Seaclear, Phasium CC2, Blufence UV — conjuguant pureté esthétique, résistance aux rayures et protection oculaire.",
    "accentTheme": "light",
    "image": "/images/master/hero-v2-prism.webp",
    "video": "/videos/traitements-optiques.mp4",
    "imagePosition": "50% 50%",
    "products": [
      {
        "id": "achrome",
        "name": "Achrome",
        "subtitle": "Sublime la couleur, révèle le regard",
        "category": "Traitements",
        "image": "/images/verres/achrome.webp"
      },
      {
        "id": "seaclear",
        "name": "Seaclear",
        "subtitle": "Antireflet ultra transparent",
        "category": "Traitements",
        "image": "/images/verres/seaclear.webp"
      },
      {
        "id": "phasium-cc2",
        "name": "Phasium CC2",
        "subtitle": "La protection pour vos verres et vos yeux",
        "category": "Traitements",
        "image": "/images/verres/phasium-cc2.webp"
      },
      {
        "id": "blufence-uv",
        "name": "Blufence UV",
        "subtitle": "Filtre intelligent contre la lumière bleue",
        "category": "Traitements",
        "image": "/images/verres/blufence-uv.webp?v=2"
      },
      {
        "id": "phasium",
        "name": "Phasium",
        "subtitle": "Pour des verres nets et propres plus longtemps",
        "category": "Traitements",
        "image": "/images/verres/phasium.webp"
      },
      {
        "id": "verso-uv",
        "name": "Verso UV",
        "subtitle": "Antireflet pour vos verres solaires",
        "category": "Traitements",
        "image": "/images/verres/verso-uv.webp"
      },
      {
        "id": "durci",
        "name": "Durci",
        "subtitle": "Protection contre les rayures",
        "category": "Traitements",
        "image": "/images/verres/durci.webp"
      },
      {
        "id": "verso",
        "name": "Verso",
        "subtitle": "Antireflet pour vos verres solaires",
        "category": "Traitements",
        "image": "/images/verres/verso.webp"
      }
    ]
  },
  {
    "id": "materiaux",
    "index": "03",
    "name": "Matériaux & Indices",
    "subtitle": "Finesse extrême, légèreté Trivex & protection intégrée",
    "category": "Matériaux",
    "materialBadge": "Indices 1.50 à 1.74 · Cozylens & Trilogy",
    "description": "Une sélection complète de matériaux organiques amincis, super-amincis et haute résistance aux chocs pour associer esthétique, confort de port et qualité optique.",
    "accentTheme": "ivory",
    "image": "/images/master/hero-v2-crystal-lens.webp",
    "video": "/videos/materiaux-trivex.mp4",
    "imagePosition": "50% 50%",
    "products": [
      {
        "id": "cozylens",
        "name": "Cozylens",
        "subtitle": "La protection au coeur du matériau",
        "category": "Matériaux",
        "image": "/images/verres/cozylens.webp?v=2"
      },
      {
        "id": "174",
        "name": "174",
        "subtitle": "Le plus mince de tous les verres",
        "category": "Matériaux",
        "image": "/images/verres/174.webp"
      },
      {
        "id": "167",
        "name": "167",
        "subtitle": "Le verre esthétique pour toutes les corrections",
        "category": "Matériaux",
        "image": "/images/verres/167.webp"
      },
      {
        "id": "160",
        "name": "160",
        "subtitle": "L'aminci simple accessible à tous",
        "category": "Matériaux",
        "image": "/images/verres/160.webp"
      },
      {
        "id": "poly",
        "name": "POLY",
        "subtitle": "Résistants aux chocs",
        "category": "Matériaux",
        "image": "/images/verres/poly.webp"
      },
      {
        "id": "trilogy",
        "name": "TRILOGY",
        "subtitle": "Trivex: Légèreté, qualité optique et résistance par excellence",
        "category": "Matériaux",
        "image": "/images/verres/trilogy.webp"
      },
      {
        "id": "150",
        "name": "150",
        "subtitle": "Le matériau accessible à tous",
        "category": "Matériaux",
        "image": "/images/verres/150.webp"
      }
    ]
  },
  {
    "id": "filtres",
    "index": "04",
    "name": "Filtres & Solaires",
    "subtitle": "Photochromiques Transitions GEN S, polarisants & basse vision",
    "category": "Filtres",
    "materialBadge": "Protection Solaire · Contraste & Confort Visuel",
    "description": "Des filtres intelligents et solaires haute précision qui s’adaptent instantanément à la lumière : Transitions GEN S, Drivewear, PolarPlus, colorations sur-mesure et filtres Basse Vision.",
    "accentTheme": "dark",
    "image": "/images/verres/filtres-solaires-editorial.webp",
    "imagePosition": "50% 28%",
    "products": [
      {
        "id": "transitions-gen-s",
        "name": "Transitions GEN S",
        "subtitle": "Les verres photochromiques à teintes variables ultra dynamiques",
        "category": "Filtres",
        "image": "/images/verres/transitions-gen-s.webp"
      },
      {
        "id": "basse-vision",
        "name": "Basse Vision",
        "subtitle": "Filtres teintés pour la déficience visuelle",
        "category": "Filtres",
        "image": "/images/verres/basse-vision.webp"
      },
      {
        "id": "drivewear",
        "name": "Drivewear",
        "subtitle": "Le verre polarisant photochromique conçu pour la route",
        "category": "Filtres",
        "image": "/images/verres/drivewear.webp"
      },
      {
        "id": "polarplus",
        "name": "PolarPlus",
        "subtitle": "La solution anti-éblouissement",
        "category": "Filtres",
        "image": "/images/verres/polarplus.webp"
      },
      {
        "id": "colorations",
        "name": "Colorations",
        "subtitle": "Un éventail de colorations pour toutes vos envies",
        "category": "Filtres",
        "image": "/images/verres/colorations.webp"
      }
    ]
  },
  {
    "id": "montures",
    "index": "05",
    "name": "Montures Exclusives",
    "subtitle": "Collections clés en main pensées pour les opticiens",
    "category": "Montures",
    "materialBadge": "La Ptite Collection · Collection Binôme",
    "description": "Des collections de montures au style affirmé — pour les enfants avec La Ptite Collection et pour hommes, femmes et mixtes avec la Collection Binôme — prêtes à équiper.",
    "accentTheme": "light",
    "image": "/images/master/hero-v2-portrait.webp",
    "imagePosition": "50% 24%",
    "products": [
      {
        "id": "la-ptite-collection",
        "name": "La Ptite Collection",
        "subtitle": "Gamme exclusive de montures",
        "category": "Montures",
        "image": "/images/verres/la-ptite-collection.webp"
      },
      {
        "id": "collection-binome",
        "name": "Collection Binôme",
        "subtitle": "Collection de 30 montures tendance hommes et femmes",
        "category": "Montures",
        "image": "/images/verres/collection-binome.webp?v=2"
      }
    ]
  }
];

export interface FlatVerreProduct extends VerreProduct {
  familyId: string;
  familyName: string;
}

export const ALL_VERRE_PRODUCTS: FlatVerreProduct[] = VERRE_FAMILIES.flatMap((fam) =>
  fam.products.map((p) => ({
    ...p,
    familyId: fam.id,
    familyName: fam.name,
  }))
);

export const VERRE_CATEGORY_LABELS_FR: Record<VerreCategory, string> = {
  Tous: 'Tous',
  Designs: 'Designs',
  Traitements: 'Traitements',
  Matériaux: 'Matériaux',
  Filtres: 'Filtres',
  Montures: 'Montures',
};

export function getVerreCategoryLabel(category: VerreCategory, locale: Locale = 'fr'): string {
  return locale === 'en' ? VERRE_CATEGORY_LABELS_EN[category] : VERRE_CATEGORY_LABELS_FR[category];
}

export function getVerresData(locale: Locale = 'fr') {
  return {
    filters: VERRE_FILTERS,
    categoryLabels: locale === 'en' ? VERRE_CATEGORY_LABELS_EN : VERRE_CATEGORY_LABELS_FR,
    families: locale === 'en' ? VERRE_FAMILIES_EN : VERRE_FAMILIES,
    allProducts: locale === 'en' ? ALL_VERRE_PRODUCTS_EN : ALL_VERRE_PRODUCTS,
  };
}

export function getVerreById(
  id: string,
  locale: Locale = 'fr'
): { product: VerreProduct; family: VerreFamily } | undefined {
  const families = locale === 'en' ? VERRE_FAMILIES_EN : VERRE_FAMILIES;
  for (const family of families) {
    const product = family.products.find((p) => p.id === id);
    if (product) return { product, family };
  }
  return undefined;
}

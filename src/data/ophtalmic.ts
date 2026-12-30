import type { Locale } from '../i18n/LocaleContext';
import {
  COMPANY_INFO_EN,
  EXPERTISE_AREAS_EN,
  FRENCH_EXPERTISE_FACTS_EN,
  MEGA_MENUS_EN,
  OPHTALMIC_ACADEMY_EN,
  PRODUCT_CATEGORIES_EN,
  PROFESSIONAL_ECOSYSTEM_EN,
} from './en/ophtalmic';

export const SITE_BASE =
  (import.meta.env.VITE_OPHTALMIC_BASE_URL as string | undefined) ??
  'https://www.ophtalmic-compagnie.fr';

export const siteUrl = (path: string): string => {
  if (path.startsWith('http://') || path.startsWith('https://') || path.startsWith('#')) {
    return path;
  }
  const normalizedBase = SITE_BASE.replace(/\/$/, '');
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  return `${normalizedBase}${normalizedPath}`;
};

export interface NavLinkItem {
  label: string;
  href: string;
  description?: string;
  external?: boolean;
  action?: 'ophtalbox';
  previewImage?: string;
  previewVideo?: string;
  previewCaption?: string;
  hoverLogo?: string;
}

export interface MegaMenuSection {
  id: string;
  label: string;
  href: string;
  eyebrow: string;
  summary: string;
  previewImage: string;
  previewCaption: string;
  links: NavLinkItem[];
}

export const MEGA_MENUS: Record<string, MegaMenuSection> = {
  metiers: {
    id: 'metiers',
    label: 'Nos pôles',
    href: '#metiers',
    eyebrow: 'Cinq pôles d’expertise',
    summary:
      'De la fabrication de verres de prescription à la contactologie et aux instruments de diagnostic, une maîtrise globale de la chaîne visuelle.',
    previewImage: '/images/lentilles/ophtalmic-hr-monochrome.webp?v=2',
    previewCaption: 'Ophtalmic Contactologie — Géométries de haute précision',
    links: [
      {
        label: 'Ophtalmic Contactologie',
        href: '/lentilles-de-contact',
        description: 'Conception et développement de lentilles innovantes',
        previewImage: '/images/lentilles/ophtalmic-hr-monochrome.webp?v=2',
        previewCaption: 'Ophtalmic Contactologie — Géométries de haute précision',
        hoverLogo: '/images/brand/icon-contactologie.png',
      },
      {
        label: 'Ophtalmic Vision',
        href: '/verres-et-montures',
        description: 'Verres ophtalmiques Freeform Origine France Garantie et montures',
        previewImage: '/images/mega/mega-vision.jpg?v=2',
        previewCaption: 'Ophtalmic Vision — Verres surfacés à Villepinte & montures',
        hoverLogo: '/images/brand/icon-vision.png',
      },
      {
        label: 'Ophtalmic Services',
        href: '/services',
        description: 'Distribution multimarques, logistique et accompagnement opticiens',
        previewImage: '/images/master/services-logistics.webp',
        previewCaption: 'Ophtalmic Services — Portail E-SPACE & logistique dédiée',
        hoverLogo: '/images/brand/icon-services.png',
      },
      {
        label: 'Ophtalmic Santé',
        href: '/sante',
        description: 'Gouttes Hydrofeel, lingettes, compléments alimentaires Kelior DHA',
        previewImage: '/images/mega/mega-sante.webp',
        previewCaption: 'Ophtalmic Santé — Confort, hydratation & pureté oculaire',
        hoverLogo: '/images/brand/icon-sante.png',
      },
      {
        label: 'Ophtalmic Intelligence System — OIS',
        href: '/instruments',
        description: 'Instruments d’examen, imagerie et unités connectées',
        previewImage: '/images/mega/mega-ois.jpg?v=3',
        previewCaption: 'OIS — Instrumentation de diagnostic & unités connectées',
        hoverLogo: '/images/brand/icon-ois.png',
      },
    ],
  },
  produits: {
    id: 'produits',
    label: 'Nos produits',
    href: '#produits',
    eyebrow: 'Solutions optiques & santé visuelle',
    summary:
      'Des gammes conçues pour répondre aux exigences cliniques et esthétiques des opticiens, ophtalmologistes et pharmaciens.',
    previewImage: '/images/mega/mega-contactologie.webp?v=2',
    previewCaption: 'Lentilles — Silicone-hydrogel HR, journalières & sur-mesure RX',
    links: [
      {
        label: 'Lentilles de contact',
        href: '/lentilles-de-contact',
        description: 'Gammes HR PerfeXion, RX Universel, Myorelax, Sweet 1 Day',
        previewImage: '/images/mega/mega-contactologie.webp?v=2',
        previewCaption: 'Lentilles — Silicone-hydrogel HR, journalières & sur-mesure RX',
      },
      {
        label: 'Verres',
        href: '/verres-et-montures',
        description: 'Progressifs Ophtalmic Dynami OSM, unifocaux, freination de la myopie',
        previewImage: '/images/mega/mega-verres.jpg',
        previewCaption: 'Verres — Surfaçage point par point & traitements haute transparence',
      },
      {
        label: 'Montures',
        href: '/montures',
        description: 'Portail Ophtalmic Eyewear, Collection Binôme & La Ptite Collection',
        previewImage: '/images/mega/mega-montures.jpg?v=2',
        previewCaption: 'Ophtalmic Eyewear — Collections optiques & solaires exclusives',
      },
      {
        label: 'Solutions d’entretien',
        href: '/solutions-dentretien',
        description: 'Formulations haute tolérance et gammes Ophtalmic Jazz',
        previewImage: '/images/solutions/jazz-essentiel-studio.webp',
        previewVideo: '/videos/jazz-essentiel.mp4',
        previewCaption: 'Solutions d’entretien — Biocompatibilité & gammes Ophtalmic Jazz',
      },
      {
        label: 'Santé',
        href: '/sante#sante-diagnostic',
        description: 'Gammes Hydrofeel Larmes, Gouttes, Lingettes et Kelior DHA',
        previewImage: '/images/mega/mega-sante.webp',
        previewCaption: 'Santé visuelle — Hydrofeel & Kelior DHA',
      },
      {
        label: 'Instruments et matériel',
        href: '/instruments',
        description: 'Équipements de réfraction, topographie et mobilier Ophtalbox',
        previewImage: '/images/mega/mega-ois.jpg?v=3',
        previewCaption: 'Instrumentation OIS — Réfraction, imagerie & mobilier Ophtalbox',
      },
      {
        label: 'Nettoyants et accessoires',
        href: '/clearplus',
        description: 'Gamme Ophtalmic ClearPlus® : sacs, étuis, sprays & microfibres',
        previewImage: '/images/mega/mega-clearplus.webp',
        previewCaption: 'Ophtalmic ClearPlus® — Accessoires optiques classiques & personnalisables',
      },
    ],
  },
  innovation: {
    id: 'innovation',
    label: 'Innovation',
    href: '/innovation',
    eyebrow: 'Recherche & ingénierie optique',
    summary:
      'Au cœur du Technopole Bordeaux Montesquieu et à Villepinte, nos équipes façonnent les solutions visuelles de demain.',
    previewImage: '/images/innovation/lab-hero.jpg',
    previewCaption: 'Ophtalmic R&D — Technopole Bordeaux Montesquieu',
    links: [
      {
        label: 'Ophtalmic R&D — Bordeaux',
        href: '/innovation',
        description: 'Laboratoire R&D, écoresponsabilité, matériovigilance & film laboratoire',
        previewImage: '/images/innovation/lab-hero.jpg',
        previewCaption: 'Ophtalmic R&D — La science au service de la santé visuelle',
      },
      {
        label: 'Ophtalmic Dynami OSM',
        href: '/verres-et-montures/dynami-osm',
        description: 'Verre progressif nominé aux SILMO d’Or 2026 — Catégorie Vision',
        previewImage: '/videos/dynami-casque-poster.webp?v=2',
        previewCaption: 'Ophtalmic Dynami OSM — Nominé SILMO d’Or 2026, catégorie Vision',
      },
      {
        label: 'Laboratoire de Villepinte',
        href: '',
        description: 'Unité de surfaçage Freeform certifiée Origine France Garantie',
        previewImage: '/images/master/visual-04-manufacturing.webp',
        previewCaption: 'Laboratoire de Villepinte — Surfaçage numérique AFNOR Cert. 83956',
      },
      {
        label: 'Rexon-Eye® — Technologie QMR®',
        href: '/instruments/rexon-eye',
        description: 'Traitement régénératif non invasif de la sécheresse oculaire · TFOS DEWS III',
        previewImage: '/images/mega/mega-rexon.jpg',
        previewCaption: 'Rexon-Eye® — Résonance Moléculaire Quantique · Distribution officielle OIS',
      },
    ],
  },
  groupe: {
    id: 'groupe',
    label: 'La Compagnie',
    href: '/historique',
    eyebrow: 'Entreprise indépendante depuis 1986',
    summary:
      'Quarante ans d’engagement français aux côtés des professionnels de la santé visuelle.',
    previewImage: '/images/mega/mega-historique-bw.webp',
    previewCaption: '1986 — 2026 · Quarante ans d’exigence optique française',
    links: [
      {
        label: 'Parcours',
        href: '/historique',
        description: 'De 1986 à aujourd’hui : 40 ans d’indépendance et d’innovation',
        previewImage: '/images/mega/mega-historique-bw.webp',
        previewCaption: '1986 — 2026 · Quarante ans de savoir-faire indépendant français',
      },
      {
        label: 'Le mot du Président',
        href: '/le-mot-du-president',
        description: 'Charli Tamsot — 40 ans d’exigence, d’innovation et de proximité',
        previewImage: '/images/mega/mega-president.webp',
        previewCaption: 'Charli Tamsot · Président Fondateur d’Ophtalmic Compagnie',
      },
      {
        label: 'Actualités & Presse',
        href: '/actualites',
        description: 'Lancements produits, SILMO Paris, Congrès SFO',
        previewImage: '/images/mega/mega-actualites.webp?v=2',
        previewCaption: 'Actualités, lancements produits & salons internationaux',
      },
      {
        label: 'Médias & Vidéos',
        href: '/medias-et-videos',
        description: 'Reportages salons, innovations et films officiels Ophtalmic',
        previewImage: '/images/mega/mega-medias.webp',
        previewCaption: 'Médiathèque officielle — Films, reportages & innovations',
      },
    ],
  },
};

export interface ExpertiseArea {
  index: string;
  id: string;
  title: string;
  subtitle: string;
  description: string;
  href: string;
  image: string;
  specimenImage?: string;
  specimenPosition?: string;
  imageAlt: string;
  layout: 'wide-left' | 'portrait-right' | 'wide-right' | 'split-balanced' | 'cinematic-full';
}

export const EXPERTISE_AREAS: ExpertiseArea[] = [
  {
    index: '01',
    id: 'contactologie',
    title: 'Ophtalmic Contactologie',
    subtitle: 'Laboratoire indépendant de lentilles',
    description:
      'Conception de géométries correctrices haute précision — journalières, mensuelles, toriques, multifocales et freination de la myopie — respectueuses de la physiologie oculaire.',
    href: '/lentilles-de-contact',
    image: '/images/solutions/water-hydration-editorial.webp',
    specimenImage: '/images/solutions/water-hydration-editorial.webp',
    specimenPosition: '50% 48%',
    imageAlt: 'Lentille de contact cristalline entourée de gouttes d’eau pure',
    layout: 'wide-left',
  },
  {
    index: '02',
    id: 'vision',
    title: 'Ophtalmic Vision',
    subtitle: 'Verres de prescription & solaires',
    description:
      'Conception et surfaçage Freeform de verres ophtalmiques et solaires Origine France Garantie au sein de notre laboratoire français de Villepinte.',
    href: '/verres-et-montures',
    image: '/images/verres/filtres-solaires-editorial.webp',
    specimenImage: '/images/verres/filtres-solaires-editorial.webp',
    specimenPosition: '50% 24%',
    imageAlt: 'Portrait éditorial ensoleillé portant une monture Ophtalmic Vision',
    layout: 'portrait-right',
  },
  {
    index: '03',
    id: 'montures',
    title: 'Ophtalmic Eyewear',
    subtitle: 'Montures optiques & solaires',
    description:
      'Collections optiques et solaires exclusives réunies au sein d’Ophtalmic Eyewear, alliant lignes architecturales, légèreté ergonomique et maîtrise des finitions.',
    href: '/montures',
    image: '/images/master/montures-act2.webp',
    specimenImage: '/images/specimens/specimen-montures.webp',
    specimenPosition: '50% 48%',
    imageAlt: 'Montures optiques sculpturales en acétate et titane Ophtalmic Eyewear',
    layout: 'portrait-right',
  },
  {
    index: '04',
    id: 'sante',
    title: 'Ophtalmic Santé',
    subtitle: 'Préservation & confort oculaire',
    description:
      'Une approche globale de la santé visuelle associant solutions d’entretien haute tolérance, gouttes lubrifiantes sans conservateur et micronutrition oculaire.',
    href: '/sante',
    image: '/images/sante/sante-botanical-editorial.webp',
    specimenImage: '/images/sante/sante-botanical-editorial.webp',
    specimenPosition: '54% 56%',
    imageAlt: 'Soin oculaire botanique, pipette en verre et gouttes dorées sur travertin',
    layout: 'split-balanced',
  },
  {
    index: '05',
    id: 'ois',
    title: 'Ophtalmic Intelligence System',
    subtitle: 'OIS — Instruments & unités d’examen',
    description:
      'Équipements de diagnostic ophtalmologique, topographie, réfraction automatisée et mobilier connecté Ophtalbox dédiés aux cabinets médicaux et opticiens experts.',
    href: '/instruments',
    image: '/images/specimens/specimen-05-ois.webp?v=2',
    specimenImage: '/images/specimens/specimen-05-ois.webp?v=2',
    specimenPosition: '50% 50%',
    imageAlt: 'Instrument de mesure et diagnostic ophtalmologique haute précision OIS',
    layout: 'cinematic-full',
  },
  {
    index: '06',
    id: 'clearplus',
    title: 'Ophtalmic ClearPlus',
    subtitle: 'Nettoyants & accessoires optiques',
    description:
      'Sacs opticiens, étuis à lunettes, sprays nettoyants, chiffonnettes microfibres, chaînes à lunettes, rangement et standers — disponibles en version classique ou personnalisée à l’image de votre magasin.',
    href: '/clearplus',
    image: '/images/mega/mega-clearplus.webp',
    specimenImage: '/images/mega/mega-clearplus.webp',
    specimenPosition: '50% 52%',
    imageAlt: 'Accessoires optiques Ophtalmic ClearPlus : sac, étui velours, sprays et chiffonnette',
    layout: 'split-balanced',
  },
];

export interface ProductCategory {
  index: string;
  id: string;
  title: string;
  signature: string;
  description: string;
  highlights: string[];
  href: string;
  image: string;
  imageAlt: string;
}

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  {
    index: '01',
    id: 'verres',
    title: 'Verres',
    signature: 'Surfaçage Freeform — Origine France Garantie',
    description:
      'Des géométries progressives et unifocales calculées point par point, incluant le verre progressif Ophtalmic Dynami OSM nominé aux SILMO d’Or 2026, les solutions de freination de la myopie et les traitements antireflets haute transparence.',
    highlights: ['Ophtalmic Dynami OSM', 'Origine France Garantie', 'Traitements Phasium & Seaclear'],
    href: '/verres-et-montures',
    image: '/images/showcase/prod-01.webp',
    imageAlt: 'Verres ophtalmiques cristallins en clair-obscur argentique sur pierre obsidienne',
  },
  {
    index: '02',
    id: 'montures',
    title: 'Montures',
    signature: 'Ophtalmic Eyewear — Un seul espace dédié',
    description:
      'Collections optiques et solaires exclusives réunies au sein du portail professionnel Ophtalmic Eyewear, alliant lignes contemporaines, équilibre ergonomique et maîtrise des finitions.',
    highlights: ['Portail Ophtalmic Eyewear', 'Collections exclusives', 'Équilibre & architecture'],
    href: '/montures',
    image: '/images/showcase/prod-02.webp',
    imageAlt: 'Portrait éditorial en noir et blanc portant une monture couture Ophtalmic Eyewear',
  },
  {
    index: '03',
    id: 'lentilles',
    title: 'Lentilles de contact',
    signature: 'Contactologie de précision & sur-mesure',
    description:
      'Une gamme complète de lentilles souples journalières, mensuelles, toriques, multifocales et spécialisées — dont Ophtalmic Sweet 1 Day, HR PerfeXion et RX Universel Myorelax.',
    highlights: ['Ophtalmic Sweet 1 Day', 'RX Universel Myorelax', 'Silicone-hydrogel HR'],
    href: '/lentilles-de-contact',
    image: '/images/showcase/prod-03.webp',
    imageAlt: 'Lentille de contact transparente en dôme cristallin sur ardoise sombre en monochrome',
  },
  {
    index: '04',
    id: 'solutions',
    title: 'Solutions d’entretien',
    signature: 'Pureté & tolérance biologique',
    description:
      'Solutions multifonctions et systèmes de décontamination développés pour préserver l’intégrité des matériaux, le confort de port prolongé et l’équilibre du film lacrymal.',
    highlights: ['Gamme Ophtalmic Jazz', 'Haute biocompatibilité', 'Tous types de lentilles'],
    href: '/solutions-dentretien',
    image: '/images/showcase/prod-04.webp',
    imageAlt: 'Flacon en verre dépoli, étui à lentilles et goutte cristalline sur ardoise en monochrome',
  },
  {
    index: '05',
    id: 'sante-produits',
    title: 'Santé',
    signature: 'Gouttes oculaires & micronutrition',
    description:
      'Formulations sans conservateur dédiées au soulagement de la sécheresse oculaire et compléments nutritionnels ciblés pour accompagner durablement la santé de la rétine.',
    highlights: ['Ophtalmic Hydrofeel', 'Ophtalmic Kelior DHA', 'Sans conservateur'],
    href: '/sante',
    image: '/images/showcase/prod-05.webp',
    imageAlt: 'Pipette en verre, goutte cristalline et flacon apothicaire sur ardoise en monochrome',
  },
  {
    index: '06',
    id: 'instruments',
    title: 'Instruments et matériel',
    signature: 'Ophtalmic Intelligence System — OIS',
    description:
      'Unités de consultation, instruments d’examen et de mesure oculaire de haute précision, ainsi que le meuble connecté de lentilles d’essai Ophtalbox pour les cabinets médicaux.',
    highlights: ['Unités de réfraction OIS', 'Diagnostic & imagerie', 'Meuble connecté Ophtalbox'],
    href: '/instruments',
    image: '/images/showcase/prod-06.webp',
    imageAlt: 'Réfracteur numérique et unité d’examen ophtalmologique OIS en clair-obscur argentique',
  },
];

export interface VerifiedMilestone {
  value: string;
  label: string;
  detail: string;
}

export const FRENCH_EXPERTISE_FACTS: VerifiedMilestone[] = [
  {
    value: '1986',
    label: 'Fondation en France',
    detail: 'Quarante ans d’indépendance aux côtés des professionnels de la vision.',
  },
  {
    value: 'OFG',
    label: 'Origine France Garantie',
    detail: 'Verres de prescription certifiés AFNOR Cert. 83956, surfacés en Île-de-France.',
  },
  {
    value: '2019',
    label: 'Laboratoire de Villepinte',
    detail: 'Unité industrielle de surfaçage numérique Freeform et traitements haute précision.',
  },
];

export interface PortalLink {
  name: string;
  logo?: string;
  description: string;
  href: string;
  action?: 'ophtalbox';
  external?: boolean;
}

export interface ProfessionalGroup {
  role: string;
  index: string;
  tag: string;
  image: string;
  imagePosition?: string;
  imageAlt: string;
  summary: string;
  portals: PortalLink[];
}

export const PROFESSIONAL_ECOSYSTEM: ProfessionalGroup[] = [
  {
    index: '01',
    role: 'Opticiens',
    tag: 'Commande & réseau',
    image: '/images/master/ecosystem-opticiens.webp',
    imagePosition: '50% 42%',
    imageAlt: 'Boutique d’opticien parisienne contemporaine — ajustement de monture optique',
    summary: 'Commandes centralisées, suivi en temps réel et mise en relation réseau.',
    portals: [
      {
        name: 'E-SPACE',
        logo: '/images/brand/espace-logo.png',
        description: 'Portail sécurisé de commande verres, lentilles, montures et suivi logistique.',
        href: 'https://www.ophtalmic-espace.fr',
        external: true,
      },
    ],
  },
  {
    index: '02',
    role: 'Ophtalmologistes',
    tag: 'Contactologie & OIS',
    image: '/images/master/visual-03-laboratory.webp',
    imagePosition: '50% 45%',
    imageAlt: 'Laboratoire optique et environnement clinique contemporain',
    summary: 'Outils d’adaptation contactologique, lentilles d’essai et instrumentation.',
    portals: [
      {
        name: 'OPHTALWEB',
        logo: '/images/brand/ophtalweb-logo.png',
        description: 'Portail contactologie dédié : commande de lentilles d’essai et calculateurs.',
        href: 'https://www.ophtalweb.fr',
        external: true,
      },
      {
        name: 'DATABOX',
        logo: '/images/brand/databox-logo.png?v=2',
        description:
          'Le puissant calculateur mis à disposition des professionnels de la vue pour simplifier l’adaptation et la commande de lentilles de contact.',
        href: 'https://databox.ophtalmic-compagnie.fr/',
        external: true,
      },
    ],
  },
  {
    index: '03',
    role: 'Pharmaciens',
    tag: 'Officines & santé',
    image: '/images/master/ecosystem-pharmaciens.webp',
    imagePosition: '50% 50%',
    imageAlt: 'Flacon apothicaire en verre givré, pipette cristalline et capsules oméga-3 sur travertin',
    summary: 'Accès direct aux gammes d’entretien, hydratation et micronutrition oculaire.',
    portals: [
      {
        name: 'E-PHARMA',
        logo: '/images/brand/epharma-logo.png',
        description: 'Plateforme dédiée aux officines pour les solutions, gouttes et compléments santé.',
        href: 'https://epharma.ophtalmic.fr',
        external: true,
      },
      {
        name: 'Gammes Santé & Hydratation',
        logo: '/images/brand/ophtalmic-sante-logo.svg',
        description: 'Gouttes Hydrofeel sans conservateur, solutions Jazz et micronutrition Kelior DHA.',
        href: '/sante',
        external: false,
      },
    ],
  },
];

export const OPHTALMIC_ACADEMY = {
  eyebrow: 'Formation continue',
  title: 'Ophtalmic Academy',
  description:
    'La plateforme de formation en ligne dédiée aux professionnels de la vue : modules experts en contactologie, verres techniques et accompagnement patient.',
  href: 'https://ophtalmic.elmg.net/',
};

export const COMPANY_INFO = {
  name: 'Ophtalmic Compagnie',
  founded: 1986,
  addressLines: [
    'Paris Nord II — Bâtiment Eddington',
    '33 rue des Vanesses',
    'CS 55306 Villepinte',
    '95940 Roissy CDG Cedex',
  ],
  phoneDisplay: '+33 1 49 90 75 00',
  phoneHref: 'tel:+33149907500',
  citeo: 'Citeo FR233036_03PXOY',
  copyright: '© 2026 Ophtalmic Compagnie. Tous droits réservés.',
  legalLinks: [
    { label: 'Mentions légales', href: '/mentions-legales' },
    { label: 'Sunshine Act', href: '/sunshine-act' },
    { label: 'Égalité professionnelle', href: '/egalite-professionnelle' },
  ],
  socialLinks: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/company/ophtalmic-compagnie' },
    { label: 'Instagram', href: 'https://www.instagram.com/ophtalmic_compagnie/' },
    { label: 'YouTube', href: 'https://www.youtube.com/c/ophtalmiccompagnie' },
    { label: 'Facebook', href: 'https://www.facebook.com/Ophtalmic.Compagnie/' },
    { label: 'X', href: 'https://twitter.com/Ophtalmic_Lab' },
  ],
};

export function getMegaMenus(locale: Locale): Record<string, MegaMenuSection> {
  return locale === 'en' ? MEGA_MENUS_EN : MEGA_MENUS;
}

export function getExpertiseAreas(locale: Locale): ExpertiseArea[] {
  return locale === 'en' ? EXPERTISE_AREAS_EN : EXPERTISE_AREAS;
}

export function getProductCategories(locale: Locale): ProductCategory[] {
  return locale === 'en' ? PRODUCT_CATEGORIES_EN : PRODUCT_CATEGORIES;
}

export function getFrenchExpertiseFacts(locale: Locale): VerifiedMilestone[] {
  return locale === 'en' ? FRENCH_EXPERTISE_FACTS_EN : FRENCH_EXPERTISE_FACTS;
}

export function getProfessionalEcosystem(locale: Locale): ProfessionalGroup[] {
  return locale === 'en' ? PROFESSIONAL_ECOSYSTEM_EN : PROFESSIONAL_ECOSYSTEM;
}

export function getOphtalmicAcademy(locale: Locale): typeof OPHTALMIC_ACADEMY {
  return locale === 'en' ? OPHTALMIC_ACADEMY_EN : OPHTALMIC_ACADEMY;
}

export function getCompanyInfo(locale: Locale): typeof COMPANY_INFO {
  return locale === 'en' ? COMPANY_INFO_EN : COMPANY_INFO;
}

export function getOphtalmicData(locale: Locale) {
  return {
    megaMenus: getMegaMenus(locale),
    expertiseAreas: getExpertiseAreas(locale),
    productCategories: getProductCategories(locale),
    frenchExpertiseFacts: getFrenchExpertiseFacts(locale),
    professionalEcosystem: getProfessionalEcosystem(locale),
    ophtalmicAcademy: getOphtalmicAcademy(locale),
    companyInfo: getCompanyInfo(locale),
  };
}

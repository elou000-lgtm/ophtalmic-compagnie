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
  previewCaption?: string;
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
    label: 'Nos métiers',
    href: '#metiers',
    eyebrow: 'Cinq pôles d’expertise',
    summary:
      'De la fabrication de verres de prescription à la contactologie et aux instruments de diagnostic, une maîtrise globale de la chaîne visuelle.',
    previewImage: '/images/mega/mega-contactologie.webp',
    previewCaption: 'Ophtalmic Contactologie — Géométries de haute précision',
    links: [
      {
        label: 'Ophtalmic Contactologie',
        href: '/lentilles-de-contact',
        description: 'Conception et développement de lentilles innovantes',
        previewImage: '/images/mega/mega-contactologie.webp',
        previewCaption: 'Ophtalmic Contactologie — Géométries de haute précision',
      },
      {
        label: 'Ophtalmic Vision',
        href: '/verres-et-montures',
        description: 'Verres ophtalmiques Freeform Origine France Garantie et montures',
        previewImage: '/images/mega/mega-vision.webp?v=2',
        previewCaption: 'Ophtalmic Vision — Verres surfacés à Villepinte & montures',
      },
      {
        label: 'Ophtalmic Services',
        href: '/services',
        description: 'Distribution multimarques, logistique et accompagnement opticiens',
        previewImage: '/images/master/services-logistics.webp',
        previewCaption: 'Ophtalmic Services — Portail E-SPACE & logistique dédiée',
      },
      {
        label: 'Ophtalmic Santé',
        href: '/sante',
        description: 'Gouttes Hydrofeel, lingettes, compléments alimentaires Kelior DHA',
        previewImage: '/images/mega/mega-sante.webp',
        previewCaption: 'Ophtalmic Santé — Confort, hydratation & pureté oculaire',
      },
      {
        label: 'Ophtalmic Intelligence System — OIS',
        href: '/instruments',
        description: 'Instruments d’examen, imagerie et unités connectées',
        previewImage: '/images/mega/mega-ois.webp?v=2',
        previewCaption: 'OIS — Instrumentation de diagnostic & unités connectées',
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
    previewImage: '/images/mega/mega-contactologie.webp',
    previewCaption: 'Lentilles — Silicone-hydrogel HR, journalières & sur-mesure RX',
    links: [
      {
        label: 'Lentilles de contact',
        href: '/lentilles-de-contact',
        description: 'Gammes HR PerfeXion, RX Universel, Myorelax, Sweet 1 Day',
        previewImage: '/images/mega/mega-contactologie.webp',
        previewCaption: 'Lentilles — Silicone-hydrogel HR, journalières & sur-mesure RX',
      },
      {
        label: 'Verres',
        href: '/verres-et-montures',
        description: 'Progressifs Ophtalmic Dynami OSM, unifocaux, freination de la myopie',
        previewImage: '/images/mega/mega-vision.webp?v=2',
        previewCaption: 'Verres — Surfaçage point par point & traitements haute transparence',
      },
      {
        label: 'Montures',
        href: '/montures',
        description: 'Portail Ophtalmic Eyewear, Collection Binôme & La Ptite Collection',
        previewImage: '/images/master/montures-act2.webp',
        previewCaption: 'Ophtalmic Eyewear — Collections optiques & solaires exclusives',
      },
      {
        label: 'Solutions d’entretien',
        href: '/solutions-dentretien',
        description: 'Formulations haute tolérance et gammes Ophtalmic Jazz',
        previewImage: '/images/mega/mega-solutions-entretien.webp',
        previewCaption: 'Solutions d’entretien — Biocompatibilité & gammes Ophtalmic Jazz',
      },
      {
        label: 'Santé',
        href: '/sante',
        description: 'Gammes Hydrofeel Larmes, Gouttes, Lingettes et Kelior DHA',
        previewImage: '/images/mega/mega-sante.webp',
        previewCaption: 'Santé visuelle — Hydrofeel & Kelior DHA',
      },
      {
        label: 'Instruments et matériel',
        href: '/instruments',
        description: 'Équipements de réfraction, topographie et mobilier Ophtalbox',
        previewImage: '/images/mega/mega-ois.webp?v=2',
        previewCaption: 'Instrumentation OIS — Réfraction, imagerie & mobilier Ophtalbox',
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
        href: '#savoir-faire',
        description: 'Unité de surfaçage Freeform certifiée Origine France Garantie',
        previewImage: '/images/master/visual-04-manufacturing.webp',
        previewCaption: 'Laboratoire de Villepinte — Surfaçage numérique AFNOR Cert. 83956',
      },
      {
        label: 'Ophtalbox',
        href: '#ecosysteme',
        description: 'Meuble intelligent et connecté de lentilles d’essai',
        action: 'ophtalbox',
        previewImage: '/images/mega/mega-ois.webp?v=2',
        previewCaption: 'Ophtalbox — Recherche & réassort connectés en cabinet',
      },
      {
        label: 'Ophtalmic Academy',
        href: 'https://ophtalmic.elmg.net/',
        description: 'Formation continue en contactologie et optique de précision',
        external: true,
        previewImage: '/images/master/visual-08-research.webp',
        previewCaption: 'Ophtalmic Academy — Modules experts pour professionnels de la vue',
      },
    ],
  },
  groupe: {
    id: 'groupe',
    label: 'La Compagnie',
    href: '/historique',
    eyebrow: 'Maison indépendante depuis 1986',
    summary:
      'Quarante ans d’engagement français aux côtés des professionnels de la santé visuelle.',
    previewImage: '/images/mega/mega-historique-bw.webp',
    previewCaption: '1986 — 2026 · Quarante ans d’exigence optique française',
    links: [
      {
        label: 'Historique',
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
        previewImage: '/images/master/montures-act2.webp',
        previewCaption: 'Actualités, lancements produits & salons internationaux',
      },
      {
        label: 'Médias & Vidéos',
        href: '/medias-et-videos',
        description: 'Reportages salons, innovations et films officiels Ophtalmic',
        previewImage: '/images/medias/video-01.webp',
        previewCaption: 'Médiathèque officielle — Films, reportages & innovations',
      },
      {
        label: 'Recrutement',
        href: '/recrutement',
        description: 'Rejoindre nos équipes à Villepinte et en France',
        previewImage: '/images/mega/mega-recrutement.webp',
        previewCaption: 'Carrières — Rejoindre les équipes d’Ophtalmic Compagnie',
      },
      {
        label: 'Questions fréquentes',
        href: '/questions-frequentes',
        description: 'Réponses sur les verres, lentilles de contact et la santé oculaire',
        previewImage: '/images/mega/mega-faq.webp',
        previewCaption: 'Questions fréquentes — Verres, lentilles, port & santé visuelle',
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
    id: 'vision',
    title: 'Ophtalmic Vision',
    subtitle: 'Verres de prescription & montures',
    description:
      'Conception et surfaçage Freeform de verres ophtalmiques et solaires au sein de notre laboratoire français de Villepinte, complétés par l’univers montures Ophtalmic Eyewear.',
    href: '/verres-et-montures',
    image: '/images/master/visual-06-eyewear.webp',
    specimenImage: '/images/master/visual-06-eyewear.webp',
    specimenPosition: '50% 24%',
    imageAlt: 'Portrait éditorial monochrome portant une fine monture optique',
    layout: 'portrait-right',
  },
  {
    index: '02',
    id: 'contactologie',
    title: 'Ophtalmic Contactologie',
    subtitle: 'Laboratoire indépendant de lentilles',
    description:
      'Conception de géométries correctrices haute précision — journalières, mensuelles, toriques, multifocales et freination de la myopie — respectueuses de la physiologie oculaire.',
    href: '/lentilles-de-contact',
    image: '/images/master/visual-07-contactology.webp',
    specimenImage: '/images/master/visual-07-contactology.webp',
    specimenPosition: '50% 52%',
    imageAlt: 'Lentille de contact cristalline posée sur surface miroir noire',
    layout: 'wide-left',
  },
  {
    index: '03',
    id: 'sante',
    title: 'Ophtalmic Santé',
    subtitle: 'Préservation & confort oculaire',
    description:
      'Une approche globale de la santé visuelle associant solutions d’entretien haute tolérance, gouttes lubrifiantes sans conservateur et micronutrition oculaire.',
    href: '/sante',
    image: '/images/master/visual-section-eye.webp',
    specimenImage: '/images/master/visual-section-eye.webp',
    specimenPosition: '50% 48%',
    imageAlt: 'Macrophotographie monochrome d’un regard aux reflets cristallins',
    layout: 'split-balanced',
  },
  {
    index: '04',
    id: 'ois',
    title: 'Ophtalmic Intelligence System',
    subtitle: 'OIS — Instruments & unités d’examen',
    description:
      'Équipements de diagnostic ophtalmologique, topographie, réfraction automatisée et mobilier connecté Ophtalbox dédiés aux cabinets médicaux et opticiens experts.',
    href: '/instruments',
    image: '/images/mega/mega-ois.webp?v=2',
    specimenImage: '/images/mega/mega-ois.webp?v=2',
    specimenPosition: '64% 52%',
    imageAlt: 'Réfracteur numérique et instrumentation ophtalmologique professionnelle OIS',
    layout: 'cinematic-full',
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
    image: '/images/master/verres-precision-studio.webp',
    imageAlt: 'Trois verres ophtalmiques cristallins aux traitements antireflets saphir et émeraude sur pierre obsidienne',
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
    image: '/images/master/montures-act2.webp',
    imageAlt: 'Deux montures optiques sculptées en acétate cristallin et titane brossé sur pierre volcanique noire',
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
    image: '/images/master/visual-07-contactology.webp',
    imageAlt: 'Lentille de contact transparente en macrophotographie sur surface noire réfléchissante',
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
    image: '/images/mega/mega-solutions-entretien.webp',
    imageAlt: 'Flacon en verre dépoli, étui à lentilles et goutte de solution cristalline sur ardoise noire',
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
    image: '/images/master/visual-section-eye.webp',
    imageAlt: 'Macrophotographie monochrome d’un œil humain mettant en valeur la clarté du regard',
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
    image: '/images/mega/mega-ois.webp?v=2',
    imageAlt: 'Réfracteur numérique et unité d’examen ophtalmologique OIS',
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
        description: 'Portail sécurisé de commande verres, lentilles, montures et suivi logistique.',
        href: 'https://www.ophtalmic-espace.fr',
        external: true,
      },
      {
        name: 'Opticiens partenaires',
        description: 'Réseau national de référencement et localisation des opticiens partenaires.',
        href: siteUrl('/compagnie/Opticiens-Partenaires/'),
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
        description: 'Portail contactologie dédié : commande de lentilles d’essai et calculateurs.',
        href: 'https://www.ophtalweb.fr',
        external: true,
      },
      {
        name: 'OPHTALBOX',
        description: 'Meuble connecté de lentilles d’essai avec recherche et réassort automatisés.',
        href: 'https://www.youtube.com/watch?v=-9ep-YdoIJk',
        action: 'ophtalbox',
      },
    ],
  },
  {
    index: '03',
    role: 'Pharmaciens',
    tag: 'Officines & santé',
    image: '/images/master/visual-07-contactology.webp',
    imagePosition: '50% 52%',
    imageAlt: 'Lentille de contact cristalline posée sur surface miroir noire',
    summary: 'Accès direct aux gammes d’entretien, hydratation et micronutrition oculaire.',
    portals: [
      {
        name: 'E-PHARMA',
        description: 'Plateforme dédiée aux officines pour les solutions, gouttes et compléments santé.',
        href: 'https://epharma.ophtalmic.fr',
        external: true,
      },
      {
        name: 'Gammes Santé & Hydratation',
        description: 'Gouttes Hydrofeel sans conservateur, solutions Jazz et micronutrition Kelior DHA.',
        href: siteUrl('/Nos-produits/Gouttes-et-complements-alimentaires/'),
        external: true,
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
    { label: 'Questions fréquentes', href: '/questions-frequentes' },
    { label: 'Recrutement', href: '/recrutement' },
  ],
  socialLinks: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/company/ophtalmic-compagnie' },
    { label: 'Instagram', href: 'https://www.instagram.com/ophtalmic_compagnie/' },
    { label: 'YouTube', href: 'https://www.youtube.com/c/ophtalmiccompagnie' },
    { label: 'Facebook', href: 'https://www.facebook.com/Ophtalmic.Compagnie/' },
    { label: 'X', href: 'https://twitter.com/Ophtalmic_Lab' },
  ],
};

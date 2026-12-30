import type {
  ExpertiseArea,
  MegaMenuSection,
  ProductCategory,
  ProfessionalGroup,
  VerifiedMilestone,
} from '../ophtalmic';

export const MEGA_MENUS_EN: Record<string, MegaMenuSection> = {
  metiers: {
    id: 'metiers',
    label: 'Our Divisions',
    href: '#metiers',
    eyebrow: 'Five Pillars of Expertise',
    summary:
      'From prescription lens manufacturing to contactology and diagnostic instrumentation, complete mastery of the visual care chain.',
    previewImage: '/images/lentilles/ophtalmic-hr-monochrome.webp?v=2',
    previewCaption: 'Ophtalmic Contactologie — High-precision lens geometries',
    links: [
      {
        label: 'Ophtalmic Contactologie',
        href: '/lentilles-de-contact',
        description: 'Design and development of innovative contact lenses',
        previewImage: '/images/lentilles/ophtalmic-hr-monochrome.webp?v=2',
        previewCaption: 'Ophtalmic Contactologie — High-precision lens geometries',
        hoverLogo: '/images/brand/icon-contactologie.png',
      },
      {
        label: 'Ophtalmic Vision',
        href: '/verres-et-montures',
        description: 'Origine France Garantie Freeform ophthalmic lenses and frames',
        previewImage: '/images/mega/mega-vision.jpg?v=2',
        previewCaption: 'Ophtalmic Vision — Lenses surfaced in Villepinte & eyewear',
        hoverLogo: '/images/brand/icon-vision.png',
      },
      {
        label: 'Ophtalmic Services',
        href: '/services',
        description: 'Multi-brand distribution, logistics, and dedicated optician support',
        previewImage: '/images/master/services-logistics.webp',
        previewCaption: 'Ophtalmic Services — E-SPACE portal & dedicated logistics',
        hoverLogo: '/images/brand/icon-services.png',
      },
      {
        label: 'Ophtalmic Santé',
        href: '/sante',
        description: 'Hydrofeel drops, eyelid wipes, and Kelior DHA nutritional supplements',
        previewImage: '/images/mega/mega-sante.webp',
        previewCaption: 'Ophtalmic Santé — Comfort, hydration & ocular purity',
        hoverLogo: '/images/brand/icon-sante.png',
      },
      {
        label: 'Ophtalmic Intelligence System — OIS',
        href: '/instruments',
        description: 'Examination instruments, imaging systems, and connected refraction units',
        previewImage: '/images/mega/mega-ois.jpg?v=3',
        previewCaption: 'OIS — Diagnostic instrumentation & connected examination units',
        hoverLogo: '/images/brand/icon-ois.png',
      },
    ],
  },
  produits: {
    id: 'produits',
    label: 'Our Products',
    href: '#produits',
    eyebrow: 'Optical & Visual Health Solutions',
    summary:
      'Product ranges engineered to meet the clinical and aesthetic standards of opticians, ophthalmologists, and pharmacists.',
    previewImage: '/images/mega/mega-contactologie.webp?v=2',
    previewCaption: 'Contact Lenses — Silicone hydrogel HR, daily disposables & custom RX',
    links: [
      {
        label: 'Contact Lenses',
        href: '/lentilles-de-contact',
        description: 'HR PerfeXion, RX Universel, MyoRelax, and Sweet 1 Day ranges',
        previewImage: '/images/mega/mega-contactologie.webp?v=2',
        previewCaption: 'Contact Lenses — Silicone hydrogel HR, daily disposables & custom RX',
      },
      {
        label: 'Ophthalmic Lenses',
        href: '/verres-et-montures',
        description: 'Ophtalmic Dynami OSM progressives, single-vision, and myopia control',
        previewImage: '/images/mega/mega-verres.jpg',
        previewCaption: 'Ophthalmic Lenses — Point-by-point surfacing & ultra-clear coatings',
      },
      {
        label: 'Frames',
        href: '/montures',
        description: 'Ophtalmic Eyewear portal, Binôme Collection & La Ptite Collection',
        previewImage: '/images/mega/mega-montures.jpg?v=2',
        previewCaption: 'Ophtalmic Eyewear — Exclusive optical & sun collections',
      },
      {
        label: 'Lens Care Solutions',
        href: '/solutions-dentretien',
        description: 'High-tolerance formulations and Ophtalmic Jazz lens care ranges',
        previewImage: '/images/solutions/jazz-essentiel-studio.webp',
        previewVideo: '/videos/jazz-essentiel.mp4',
        previewCaption: 'Lens Care Solutions — Biocompatibility & Ophtalmic Jazz ranges',
      },
      {
        label: 'Eye Health',
        href: '/sante#sante-diagnostic',
        description: 'Hydrofeel Larmes, Eye Drops, Eyelid Wipes, and Kelior DHA ranges',
        previewImage: '/images/mega/mega-sante.webp',
        previewCaption: 'Visual Health — Hydrofeel & Kelior DHA',
      },
      {
        label: 'Instruments & Equipment',
        href: '/instruments',
        description: 'Refraction instruments, corneal topography, and Ophtalbox furniture',
        previewImage: '/images/mega/mega-ois.jpg?v=3',
        previewCaption: 'OIS Instrumentation — Refraction, imaging & Ophtalbox cabinets',
      },
      {
        label: 'Cleaners & Accessories',
        href: '/clearplus',
        description: 'Ophtalmic ClearPlus® range: bags, cases, cleaning sprays & microfiber cloths',
        previewImage: '/images/mega/mega-clearplus.webp',
        previewCaption: 'Ophtalmic ClearPlus® — Classic & custom-branded optical accessories',
      },
    ],
  },
  innovation: {
    id: 'innovation',
    label: 'Innovation',
    href: '/innovation',
    eyebrow: 'Optical Research & Engineering',
    summary:
      'At the heart of the Bordeaux Montesquieu Technopole and in Villepinte, our teams shape the visual solutions of tomorrow.',
    previewImage: '/images/innovation/lab-hero.jpg',
    previewCaption: 'Ophtalmic R&D — Bordeaux Montesquieu Technopole',
    links: [
      {
        label: 'Ophtalmic R&D — Bordeaux',
        href: '/innovation',
        description: 'R&D laboratory, eco-responsibility, materiovigilance & laboratory film',
        previewImage: '/images/innovation/lab-hero.jpg',
        previewCaption: 'Ophtalmic R&D — Science dedicated to visual health',
      },
      {
        label: 'Ophtalmic Dynami OSM',
        href: '/verres-et-montures/dynami-osm',
        description: "Progressive lens nominated for the 2026 Silmo d'Or — Vision Category",
        previewImage: '/videos/dynami-casque-poster.webp?v=2',
        previewCaption: "Ophtalmic Dynami OSM — 2026 Silmo d'Or Nominee, Vision Category",
      },
      {
        label: 'Villepinte Laboratory',
        href: '',
        description: 'Freeform surfacing facility certified Origine France Garantie',
        previewImage: '/images/master/visual-04-manufacturing.webp',
        previewCaption: 'Villepinte Laboratory — Digital surfacing AFNOR Cert. 83956',
      },
      {
        label: 'Rexon-Eye® — QMR® Technology',
        href: '/instruments/rexon-eye',
        description: 'Non-invasive regenerative dry eye treatment · TFOS DEWS III',
        previewImage: '/images/mega/mega-rexon.jpg',
        previewCaption: 'Rexon-Eye® — Quantum Molecular Resonance · Official OIS Distributor',
      },
    ],
  },
  groupe: {
    id: 'groupe',
    label: 'The Company',
    href: '/historique',
    eyebrow: 'Independent Company Since 1986',
    summary:
      'Forty years of French commitment alongside eye care professionals.',
    previewImage: '/images/mega/mega-historique-bw.webp',
    previewCaption: '1986 — 2026 · Forty years of French optical craftsmanship',
    links: [
      {
        label: 'Our Heritage',
        href: '/historique',
        description: 'From 1986 to today: 40 years of independence and innovation',
        previewImage: '/images/mega/mega-historique-bw.webp',
        previewCaption: '1986 — 2026 · Forty years of independent French expertise',
      },
      {
        label: "President's Message",
        href: '/le-mot-du-president',
        description: 'Charli Tamsot — 40 years of excellence, innovation, and proximity',
        previewImage: '/images/mega/mega-president.webp',
        previewCaption: 'Charli Tamsot · Founder & President of Ophtalmic Compagnie',
      },
      {
        label: 'News & Press',
        href: '/actualites',
        description: 'Product launches, SILMO Paris, and SFO Congress',
        previewImage: '/images/mega/mega-actualites.webp?v=2',
        previewCaption: 'News, product launches & international trade shows',
      },
      {
        label: 'Media & Videos',
        href: '/medias-et-videos',
        description: 'Trade show coverage, innovations, and official Ophtalmic films',
        previewImage: '/images/mega/mega-medias.webp',
        previewCaption: 'Official Media Library — Films, reports & innovations',
      },
    ],
  },
};

export const EXPERTISE_AREAS_EN: ExpertiseArea[] = [
  {
    index: '01',
    id: 'contactologie',
    title: 'Ophtalmic Contactologie',
    subtitle: 'Independent contact lens laboratory',
    description:
      'Engineering of high-precision corrective geometries — daily disposable, monthly, toric, multifocal, and myopia management lenses — designed in harmony with ocular physiology.',
    href: '/lentilles-de-contact',
    image: '/images/solutions/water-hydration-editorial.webp',
    specimenImage: '/images/solutions/water-hydration-editorial.webp',
    specimenPosition: '50% 48%',
    imageAlt: 'Crystalline contact lens surrounded by pure water droplets',
    layout: 'wide-left',
  },
  {
    index: '02',
    id: 'vision',
    title: 'Ophtalmic Vision',
    subtitle: 'Prescription & sun lenses',
    description:
      'Design and Freeform digital surfacing of Origine France Garantie ophthalmic and sun lenses at our French laboratory in Villepinte.',
    href: '/verres-et-montures',
    image: '/images/verres/filtres-solaires-editorial.webp',
    specimenImage: '/images/verres/filtres-solaires-editorial.webp',
    specimenPosition: '50% 24%',
    imageAlt: 'Sunlit editorial portrait wearing an Ophtalmic Vision frame',
    layout: 'portrait-right',
  },
  {
    index: '03',
    id: 'montures',
    title: 'Ophtalmic Eyewear',
    subtitle: 'Optical & sun frames',
    description:
      'Exclusive optical and sun frame collections united within Ophtalmic Eyewear, combining architectural lines, ergonomic balance, and refined finishing.',
    href: '/montures',
    image: '/images/master/montures-act2.webp',
    specimenImage: '/images/specimens/specimen-montures.webp',
    specimenPosition: '50% 48%',
    imageAlt: 'Sculptural acetate and titanium Ophtalmic Eyewear optical frames',
    layout: 'portrait-right',
  },
  {
    index: '04',
    id: 'sante',
    title: 'Ophtalmic Santé',
    subtitle: 'Ocular preservation & comfort',
    description:
      'A holistic approach to visual health combining high-tolerance lens care solutions, preservative-free lubricating drops, and targeted ocular micronutrition.',
    href: '/sante',
    image: '/images/sante/sante-botanical-editorial.webp',
    specimenImage: '/images/sante/sante-botanical-editorial.webp',
    specimenPosition: '54% 56%',
    imageAlt: 'Botanical eye care, glass pipette, and golden drops on travertine stone',
    layout: 'split-balanced',
  },
  {
    index: '05',
    id: 'ois',
    title: 'Ophtalmic Intelligence System',
    subtitle: 'OIS — Examination instruments & units',
    description:
      'Ophthalmic diagnostic equipment, corneal topography, automated refraction, and Ophtalbox connected cabinets tailored for medical practices and specialist opticians.',
    href: '/instruments',
    image: '/images/specimens/specimen-05-ois.webp?v=2',
    specimenImage: '/images/specimens/specimen-05-ois.webp?v=2',
    specimenPosition: '50% 50%',
    imageAlt: 'OIS high-precision ophthalmic measurement and diagnostic instrument',
    layout: 'cinematic-full',
  },
  {
    index: '06',
    id: 'clearplus',
    title: 'Ophtalmic ClearPlus',
    subtitle: 'Cleaners & optical accessories',
    description:
      'Optical shopping bags, eyewear cases, lens cleaning sprays, microfiber cloths, eyewear chains, storage, and display stands — available in classic neutral or custom-branded editions.',
    href: '/clearplus',
    image: '/images/mega/mega-clearplus.webp',
    specimenImage: '/images/mega/mega-clearplus.webp',
    specimenPosition: '50% 52%',
    imageAlt: 'Ophtalmic ClearPlus optical accessories: bag, velvet case, sprays and microfiber cloth',
    layout: 'split-balanced',
  },
];

export const PRODUCT_CATEGORIES_EN: ProductCategory[] = [
  {
    index: '01',
    id: 'verres',
    title: 'Ophthalmic Lenses',
    signature: 'Freeform Surfacing — Origine France Garantie',
    description:
      "Point-by-point calculated progressive and single-vision geometries, including the 2026 Silmo d'Or-nominated Ophtalmic Dynami OSM progressive lens, myopia control solutions, and ultra-transparent anti-reflective coatings.",
    highlights: ['Ophtalmic Dynami OSM', 'Origine France Garantie', 'Phasium & Seaclear Coatings'],
    href: '/verres-et-montures',
    image: '/images/showcase/prod-01.webp',
    imageAlt: 'Crystalline ophthalmic lenses in silver-gelatin chiaroscuro on obsidian stone',
  },
  {
    index: '02',
    id: 'montures',
    title: 'Frames',
    signature: 'Ophtalmic Eyewear — One Dedicated Space',
    description:
      'Exclusive optical and sun collections united within the Ophtalmic Eyewear professional portal, blending contemporary silhouettes, ergonomic balance, and refined finishing.',
    highlights: ['Ophtalmic Eyewear Portal', 'Exclusive Collections', 'Balance & Architecture'],
    href: '/montures',
    image: '/images/showcase/prod-02.webp',
    imageAlt: 'Black-and-white editorial portrait wearing a couture Ophtalmic Eyewear frame',
  },
  {
    index: '03',
    id: 'lentilles',
    title: 'Contact Lenses',
    signature: 'Precision & Custom-Made Contactology',
    description:
      'A comprehensive portfolio of daily disposable, monthly, toric, multifocal, and specialty soft lenses — including Ophtalmic Sweet 1 Day, HR PerfeXion, and RX Universel MyoRelax.',
    highlights: ['Ophtalmic Sweet 1 Day', 'RX Universel MyoRelax', 'Silicone Hydrogel HR'],
    href: '/lentilles-de-contact',
    image: '/images/showcase/prod-03.webp',
    imageAlt: 'Transparent contact lens dome on dark slate in monochrome',
  },
  {
    index: '04',
    id: 'solutions',
    title: 'Lens Care Solutions',
    signature: 'Purity & Biological Tolerance',
    description:
      'Multipurpose solutions and disinfection systems developed to safeguard lens material integrity, support extended wearing comfort, and respect tear film balance.',
    highlights: ['Ophtalmic Jazz Range', 'High Biocompatibility', 'All Lens Types'],
    href: '/solutions-dentretien',
    image: '/images/showcase/prod-04.webp',
    imageAlt: 'Frosted glass bottle, lens case, and crystal drop on slate in monochrome',
  },
  {
    index: '05',
    id: 'sante-produits',
    title: 'Eye Health',
    signature: 'Eye Drops & Micronutrition',
    description:
      'Preservative-free formulations designed to relieve dry eye symptoms and targeted nutritional supplements supporting long-term retinal health.',
    highlights: ['Ophtalmic Hydrofeel', 'Ophtalmic Kelior DHA', 'Preservative-Free'],
    href: '/sante',
    image: '/images/showcase/prod-05.webp',
    imageAlt: 'Glass dropper, crystal drop, and apothecary bottle on slate in monochrome',
  },
  {
    index: '06',
    id: 'instruments',
    title: 'Instruments & Equipment',
    signature: 'Ophtalmic Intelligence System — OIS',
    description:
      'Consultation units, high-precision ocular examination and measurement instruments, and the Ophtalbox connected trial-lens cabinet for medical practices.',
    highlights: ['OIS Refraction Units', 'Diagnostics & Imaging', 'Ophtalbox Connected Cabinet'],
    href: '/instruments',
    image: '/images/showcase/prod-06.webp',
    imageAlt: 'Digital phoropter and OIS ophthalmic examination unit in silver chiaroscuro',
  },
];

export const FRENCH_EXPERTISE_FACTS_EN: VerifiedMilestone[] = [
  {
    value: '1986',
    label: 'Founded in France',
    detail: 'Forty years of independence alongside eye care professionals.',
  },
  {
    value: 'OFG',
    label: 'Origine France Garantie',
    detail: 'Prescription lenses certified AFNOR Cert. 83956, surfaced in the Paris region.',
  },
  {
    value: '2019',
    label: 'Villepinte Laboratory',
    detail: 'Industrial Freeform digital surfacing and high-precision coating facility.',
  },
];

export const PROFESSIONAL_ECOSYSTEM_EN: ProfessionalGroup[] = [
  {
    index: '01',
    role: 'Opticians',
    tag: 'Ordering & Network',
    image: '/images/master/ecosystem-opticiens.webp',
    imagePosition: '50% 42%',
    imageAlt: 'Contemporary Parisian optical boutique — optical frame adjustment',
    summary: 'Centralized ordering, real-time tracking, and partner network support.',
    portals: [
      {
        name: 'E-SPACE',
        logo: '/images/brand/espace-logo.png',
        description: 'Secure ordering portal for ophthalmic lenses, contact lenses, frames, and logistics tracking.',
        href: 'https://www.ophtalmic-espace.fr',
        external: true,
      },
    ],
  },
  {
    index: '02',
    role: 'Ophthalmologists',
    tag: 'Contactology & OIS',
    image: '/images/master/visual-03-laboratory.webp',
    imagePosition: '50% 45%',
    imageAlt: 'Optical laboratory and contemporary clinical environment',
    summary: 'Contact lens fitting tools, trial lenses, and diagnostic instrumentation.',
    portals: [
      {
        name: 'OPHTALWEB',
        logo: '/images/brand/ophtalweb-logo.png',
        description: 'Dedicated contactology portal: trial lens ordering and fitting calculators.',
        href: 'https://www.ophtalweb.fr',
        external: true,
      },
      {
        name: 'DATABOX',
        logo: '/images/brand/databox-logo.png?v=2',
        description:
          'The powerful calculator made available to eye care professionals to simplify contact lens fitting and ordering.',
        href: 'https://databox.ophtalmic-compagnie.fr/',
        external: true,
      },
    ],
  },
  {
    index: '03',
    role: 'Pharmacists',
    tag: 'Pharmacies & Eye Health',
    image: '/images/master/ecosystem-pharmaciens.webp',
    imagePosition: '50% 50%',
    imageAlt: 'Frosted glass apothecary bottle, crystal pipette and omega-3 capsules on travertine',
    summary: 'Direct access to lens care, ocular hydration, and micronutrition ranges.',
    portals: [
      {
        name: 'E-PHARMA',
        logo: '/images/brand/epharma-logo.png',
        description: 'Dedicated pharmacy platform for lens care solutions, eye drops, and health supplements.',
        href: 'https://epharma.ophtalmic.fr',
        external: true,
      },
      {
        name: 'Eye Health & Hydration Ranges',
        logo: '/images/brand/ophtalmic-sante-logo.svg',
        description: 'Preservative-free Hydrofeel drops, Jazz solutions, and Kelior DHA micronutrition.',
        href: '/sante',
        external: false,
      },
    ],
  },
];

export const OPHTALMIC_ACADEMY_EN = {
  eyebrow: 'Continuing Education',
  title: 'Ophtalmic Academy',
  description:
    'The online training platform dedicated to eye care professionals: expert modules in contactology, technical lenses, and patient care.',
  href: 'https://ophtalmic.elmg.net/',
};

export const COMPANY_INFO_EN = {
  name: 'Ophtalmic Compagnie',
  founded: 1986,
  addressLines: [
    'Paris Nord II — Bâtiment Eddington',
    '33 rue des Vanesses',
    'CS 55306 Villepinte',
    '95940 Roissy CDG Cedex, France',
  ],
  phoneDisplay: '+33 1 49 90 75 00',
  phoneHref: 'tel:+33149907500',
  citeo: 'Citeo FR233036_03PXOY',
  copyright: '© 2026 Ophtalmic Compagnie. All rights reserved.',
  legalLinks: [
    { label: 'Legal Notice', href: '/mentions-legales' },
    { label: 'Sunshine Act', href: '/sunshine-act' },
    { label: 'Gender Equality Index', href: '/egalite-professionnelle' },
  ],
  socialLinks: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/company/ophtalmic-compagnie' },
    { label: 'Instagram', href: 'https://www.instagram.com/ophtalmic_compagnie/' },
    { label: 'YouTube', href: 'https://www.youtube.com/c/ophtalmiccompagnie' },
    { label: 'Facebook', href: 'https://www.facebook.com/Ophtalmic.Compagnie/' },
    { label: 'X', href: 'https://twitter.com/Ophtalmic_Lab' },
  ],
};

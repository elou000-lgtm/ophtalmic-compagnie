import type { Locale } from '../i18n/LocaleContext';
import { JAZZ_SOLUTIONS_EN } from './en/solutions';

export interface ActiveIngredient {
  name: string;
  action: string;
}

export interface LogBarDatum {
  label: string;
  value: number;
  max: number;
  isoLimit: number;
  group: 'bacteries' | 'champignons';
}

export interface AmoebaDatum {
  species: string;
  form: string;
  pct: string;
}

export interface SolutionProduct {
  id: 'essentiel' | 'aquasensitive' | 'peroxyde-2h' | 'comfort';
  num: string;
  name: string;
  shortName: string;
  tagline: string;
  system: string;
  accent: string;
  image: string;
  pdfUrl?: string;
  summary: string;
  details: string[];
  indications: string;
  lenses: string;
  rubRequired: string;
  soakTime: string;
  targetProfile: string;
  formats: string[];
  ingredients: ActiveIngredient[];
  highlights: { label: string; value: string; note: string }[];
  logData?: LogBarDatum[];
  amoebaData?: AmoebaDatum[];
  clinicalBars?: { label: string; pct: number }[];
  ceNotice: string;
}

export const JAZZ_SOLUTIONS: SolutionProduct[] = [
  {
    id: 'essentiel',
    num: '01',
    name: 'Ophtalmic Jazz Essentiel',
    shortName: 'Jazz Essentiel',
    tagline: 'L’essentiel pour le confort et la planète.',
    system: 'Solution multifonctions',
    accent: '#2c7a67',
    image: '/images/solutions/jazz-essentiel.png',
    summary:
      'Solution multifonctions pour l’entretien de tous types de lentilles de contact souples, associant double synergie hydratante et décontamination respectueuse de la physiologie oculaire.',
    details: [
      'Adaptée aux yeux sensibles grâce à la synergie de deux agents de confort complémentaires : l’hypromellose aux propriétés lubrifiantes et le hyaluronate de sodium aux propriétés hydratantes, de rétention d’eau et anti-inflammatoires.',
      'Décontamine efficacement tous types de lentilles souples tout en préservant la physiologie oculaire grâce à la combinaison idéale en PHMB (0,0002 %) et Polyquaternium, ainsi qu’un tampon citrate permettant de mieux solubiliser le calcium que les tampons phosphates.',
    ],
    indications: 'Nettoyage, décontamination, conservation, rinçage, hydratation et lubrification.',
    lenses: 'Toutes lentilles souples (hydrogel & silicone-hydrogel)',
    rubRequired: 'Massage mécanique recommandé au retrait',
    soakTime: 'Cycle complet standard (4 à 6h)',
    targetProfile: 'Confort quotidien, yeux sensibles & démarche éco-responsable',
    formats: ['Flacon 400 ml + étui', 'Flacon voyage 100 ml + étui'],
    ingredients: [
      { name: 'Hyaluronate de sodium', action: 'Hydrate, retient l’eau et apaise (action anti-inflammatoire)' },
      { name: 'Hypromellose (HPMC)', action: 'Lubrifie la surface de la lentille dès la pose' },
      { name: 'PHMB (0,0002 %) + Polyquaternium', action: 'Double décontamination haute tolérance' },
      { name: 'Tampon citrate', action: 'Stabilise le pH et solubilise mieux le calcium que les tampons phosphates' },
    ],
    highlights: [
      { label: 'Double confort', value: '2 actifs', note: 'Hypromellose + Hyaluronate de sodium' },
      { label: 'Tampon minéral', value: 'Citrate', note: 'Meilleure solubilisation du calcium' },
      { label: 'Format généreux', value: '400 ml', note: 'Disponible aussi en flacon voyage 100 ml' },
    ],
    ceNotice:
      'Dispositif médical de Classe IIb destiné à l’entretien des lentilles de contact souples. Lire attentivement la notice d’utilisation.',
  },
  {
    id: 'aquasensitive',
    num: '02',
    name: 'Ophtalmic Jazz AquaSensitive®',
    shortName: 'Jazz AquaSensitive®',
    tagline: 'Décontamination haute performance ISO 14729 & confort prolongé.',
    system: 'Solution multifonctions · Yeux sensibles',
    accent: '#1888a6',
    image: '/images/solutions/jazz-aquasensitive.png',
    pdfUrl: 'https://www.ophtalmic-compagnie.fr/PDF/SolutionJAZZAquaSensitive',
    summary:
      'Recommandée pour les yeux sensibles, Jazz AquaSensitive® allie une concentration idéale en PHMB (0,0001 %) à la combinaison visco-élastique du hyaluronate de sodium et du PVP 90.',
    details: [
      'Sa décontamination sur les bactéries et les champignons est largement supérieure aux exigences de la norme ISO 14729, tout en préservant l’équilibre physiologique de la surface oculaire.',
      'Le poloxamère 0,25 % optimise l’acuité visuelle en éliminant les dépôts lipidiques et protéiques et inhibe l’adhérence des micro-organismes. Le massage mécanique au retrait élimine jusqu’à 90 % des dépôts.',
      'La combinaison du PVP 90 et du hyaluronate de sodium accroît la viscosité et prolonge le confort naturel du port tout au long de la journée.',
    ],
    indications: 'Nettoyage, décontamination, conservation, hydratation, lubrification et rinçage.',
    lenses: 'Toutes lentilles souples (hydrogel & silicone-hydrogel)',
    rubRequired: 'Massage mécanique obligatoire (élimine 90 % des dépôts)',
    soakTime: 'Cycle complet 6h (testé amibes à 6h)',
    targetProfile: 'Yeux sensibles recherchant une sécurité microbiologique maximale',
    formats: ['Kit voyage 2 × 60 ml + étui', 'Kit voyage 100 ml + étui', 'Flacon 350 ml + étui', 'Pack 6 mois (3 × 350 ml + 3 étuis)'],
    ingredients: [
      { name: 'PHMB (0,0001 %)', action: 'Décontamine au-delà des exigences ISO 14729' },
      { name: 'Hyaluronate de sodium', action: 'Hydrate, lubrifie et protège contre les lésions oxydatives' },
      { name: 'PVP 90', action: 'Accroît la viscosité et prolonge le confort de port' },
      { name: 'Poloxamère (0,25 %)', action: 'Élimine dépôts lipidiques/protéiques et inhibe l’adhérence microbienne' },
      { name: 'EDTA (0,10 %)', action: 'Agent chélateur renforçant l’action nettoyante' },
      { name: 'Tampon borate', action: 'Stabilise le pH physiologique de la solution' },
    ],
    highlights: [
      { label: 'Concentration PHMB', value: '0,0001 %', note: 'Dosage minimal haute tolérance' },
      { label: 'Acanthamoeba (6h)', value: '99,60 %', note: 'Élimination forme trophozoïte Castellani' },
      { label: 'Action massage', value: '90 %', note: 'Des dépôts éliminés au retrait' },
    ],
    logData: [
      { label: 'S. Aureus', value: 5.92, max: 7, isoLimit: 3, group: 'bacteries' },
      { label: 'P. Aeruginosa', value: 5.92, max: 7, isoLimit: 3, group: 'bacteries' },
      { label: 'S. Marcescens', value: 4.94, max: 7, isoLimit: 3, group: 'bacteries' },
      { label: 'C. Albicans', value: 5.87, max: 7, isoLimit: 1, group: 'champignons' },
      { label: 'F. Solani', value: 3.28, max: 7, isoLimit: 1, group: 'champignons' },
    ],
    amoebaData: [
      { species: 'Acanthamoeba Castellani', form: 'Forme trophozoïte', pct: '99,60 %' },
      { species: 'Acanthamoeba Castellani', form: 'Forme kystique', pct: '97,20 %' },
      { species: 'Acanthamoeba Polyphaga', form: 'Forme trophozoïte', pct: '96,72 %' },
      { species: 'Acanthamoeba Polyphaga', form: 'Forme kystique', pct: '98,63 %' },
    ],
    ceNotice:
      'Fabricant : Ophtalmic Compagnie. Dispositif médical de Classe IIb portant le marquage CE 0068. Non pris en charge par l’Assurance Maladie.',
  },
  {
    id: 'peroxyde-2h',
    num: '03',
    name: 'Ophtalmic Jazz PerOxyde 2H®',
    shortName: 'Jazz PerOxyde 2H®',
    tagline: '3 fois plus rapide : décontamination & neutralisation complètes en 2 heures, sans conservateur.',
    system: 'Solution oxydante · 1 étape sans conservateur',
    accent: '#c4453d',
    image: '/images/solutions/jazz-peroxyde-2h.png',
    pdfUrl: 'https://www.ophtalmic-compagnie.fr/PDF/SolutionJAZZPeroxyde2H',
    summary:
      'Système oxydant au peroxyde d’hydrogène 3 % pour lentilles souples ET rigides (particulièrement indiqué en orthokératologie). Sans conservateur à la pose, avec indicateur coloré naturel.',
    details: [
      'Phase blanche du comprimé : action enzymatique (Subtilisine A) qui nettoie et déprotéinise en profondeur sans massage, amplifiant l’efficacité décontaminante du peroxyde au-delà de la norme ISO 14729.',
      'Phase verte du comprimé : neutralisation complète du peroxyde en 2 heures (contre 6 heures pour les systèmes oxydants standards) grâce à l’enzyme catalase. La chlorophylle et la vitamine B2 colorent naturellement la solution en jaune-vert pour garantir visuellement que la neutralisation a bien eu lieu.',
      'Hypoallergénique et totalement sans conservateur à la pose : aucun rinçage requis avant de poser la lentille sur l’œil.',
    ],
    indications: 'Nettoyage, décontamination et déprotéinisation quotidienne sans massage.',
    lenses: 'Lentilles souples ET rigides (dont orthokératologie)',
    rubRequired: 'Sans massage (déprotéinisation enzymatique intégrée)',
    soakTime: '2 heures chrono (3× plus rapide que les oxydants 6h)',
    targetProfile: 'Porteurs allergiques/intolérants aux conservateurs, lentilles rigides & ortho-K',
    formats: ['Flacon 225 ml (30 jours) + 30 comprimés', 'Pack 3 mois (2 × 350 ml) + 90 comprimés'],
    ingredients: [
      { name: 'Peroxyde d’hydrogène (3 %)', action: 'Décontamination renforcée en profondeur' },
      { name: 'Enzyme catalase', action: 'Neutralisation complète du peroxyde en 2 heures' },
      { name: 'Subtilisine A', action: 'Déprotéinisation & élimination des protéines et lipides' },
      { name: 'Chlorophylle & Vitamine B2', action: 'Indicateur coloré naturel jaune-vert (témoin de sécurité)' },
      { name: 'Sels de chlorure de sodium & borate', action: 'Osmolarité et pH équivalents aux larmes naturelles' },
      { name: 'PVP', action: 'Accroît la viscosité et prolonge le confort de port' },
    ],
    highlights: [
      { label: 'Neutralisation', value: '2 heures', note: '3× plus rapide que les solutions 6h' },
      { label: 'À la pose', value: '0 %', note: 'Sans conservateur — hypoallergénique' },
      { label: 'Acanthamoeba', value: '99,99 %', note: 'Élimination Castellani (étude Biolab Madrid)' },
    ],
    amoebaData: [
      { species: 'Acanthamoeba Castellani', form: 'Forme trophozoïte', pct: '99,99 %' },
      { species: 'Acanthamoeba Castellani', form: 'Forme kystique', pct: '98,22 %' },
      { species: 'Acanthamoeba Polyphaga', form: 'Forme trophozoïte', pct: '99,90 %' },
      { species: 'Acanthamoeba Polyphaga', form: 'Forme kystique', pct: '95,32 %' },
    ],
    ceNotice:
      'Fabricant : Avizor. Dispositif médical de Classe IIb portant le marquage CE 0318. Non pris en charge par l’Assurance Maladie.',
  },
  {
    id: 'comfort',
    num: '04',
    name: 'Ophtalmic Jazz Comfort®',
    shortName: 'Jazz Comfort®',
    tagline: 'Complexe unique Acide Hyaluronique + Allantoïne pour un confort prolongé.',
    system: 'Solution multifonctions · Sensation d’œil sec',
    accent: '#7c65a6',
    image: '/images/solutions/jazz-comfort.png',
    pdfUrl: 'https://www.ophtalmic-compagnie.fr/PDF/OC/BrochureJAZZComfort',
    summary:
      'Formulation unique associant deux molécules naturelles reconnues en ophtalmologie — l’acide hyaluronique et l’allantoïne — spécialement recommandée aux yeux sensibles ou sujets à la sensation d’œil sec.',
    details: [
      'L’acide hyaluronique, naturellement présent dans les larmes, possède une forte affinité avec l’eau et des propriétés visco-élastiques qui participent au maintien de l’intégrité cornéenne.',
      'L’allantoïne complète cette action par ses effets apaisants, anti-irritants et cicatrisants, tout en augmentant la capacité des cellules cornéennes à capter l’eau.',
      'Étude clinique menée sur 30 porteurs pendant 1 mois (primo-porteurs, anciens porteurs et porteurs avec anomalies du film lacrymal) : 95 % ne ressentent aucune sensation de la lentille, avec une diminution nette des piquetés et de la sécheresse à la lampe à fente.',
    ],
    indications: 'Nettoyage, décontamination, déprotéinisation, conservation, rinçage, hydratation et lubrification.',
    lenses: 'Toutes lentilles souples (hydrogel & silicone-hydrogel)',
    rubRequired: 'Massage mécanique obligatoire',
    soakTime: 'Cycle complet standard (4 à 6h)',
    targetProfile: 'Porteurs sur écrans, air conditionné, yeux sensibles ou sensation d’œil sec',
    formats: ['Kit voyage 100 ml + étui', 'Flacon 360 ml + étui', 'Pack 6 mois (3 × 360 ml + 3 étuis)'],
    ingredients: [
      { name: 'Acide hyaluronique', action: 'Hydrate, lubrifie (visco-élasticité) et antioxydant' },
      { name: 'Allantoïne', action: 'Apaise, hydrate et exerce un effet cicatrisant anti-irritant' },
      { name: 'PHMB (0,0002 %)', action: 'Décontamine bactéries et champignons' },
      { name: 'Poloxamer', action: 'Élimine dépôts lipidiques/protéiques et inhibe l’adhérence microbienne' },
      { name: 'EDTA (0,01 %)', action: 'Renforce l’action du poloxamer et la sensibilité des micro-organismes' },
      { name: 'Tampon phosphate', action: 'Stabilise le pH de la solution d’entretien' },
    ],
    highlights: [
      { label: 'Étude clinique', value: '95 %', note: 'Aucune sensation de la lentille au port' },
      { label: 'Tolérance', value: '0 %', note: 'Aucune brûlure, rougeur ni gêne constatée' },
      { label: 'Complexe actif', value: 'AH + Allantoïne', note: 'Hydratation & apaisement cornéen' },
    ],
    clinicalBars: [
      { label: 'Aucune sensation de la lentille', pct: 95 },
      { label: 'Sensation légère de la lentille', pct: 5 },
      { label: 'Sensation modérée de la lentille', pct: 0 },
      { label: 'Forte sensation de la lentille', pct: 0 },
    ],
    ceNotice:
      'Fabricant : Lapis Lazuli. Dispositif médical de Classe IIb portant le marquage CE 0413. Non pris en charge par l’Assurance Maladie.',
  },
];

export function getJazzSolutions(locale: Locale): SolutionProduct[] {
  return locale === 'en' ? JAZZ_SOLUTIONS_EN : JAZZ_SOLUTIONS;
}

export function getSolutionsData(locale: Locale) {
  return {
    solutions: getJazzSolutions(locale),
  };
}

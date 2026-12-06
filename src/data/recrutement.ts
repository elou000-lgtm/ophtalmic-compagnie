import type { Locale } from '../i18n/LocaleContext';
import { CULTURE_PILLARS_EN, JOB_OFFERS_EN } from './en/recrutement';

export interface CulturePillar {
  index: string;
  value: string;
  title: string;
  detail: string;
}

export interface JobSection {
  heading: string;
  items: string[];
}

export interface JobOffer {
  id: string;
  index: string;
  title: string;
  updated?: string;
  contract: string;
  location: string;
  department: string;
  intro: string;
  sections: JobSection[];
  email: string;
  emailSubject: string;
  applyNote: string;
}

export const CULTURE_PILLARS: CulturePillar[] = [
  {
    index: '01',
    value: '160',
    title: 'Collaborateurs passionnés',
    detail: 'Au siège de Villepinte (6 300 m² — Paris Nord 2), au laboratoire R&D de Bordeaux et sur le terrain.',
  },
  {
    index: '02',
    value: '40 ans',
    title: 'D’indépendance française',
    detail: 'Acteur central du secteur de l’optique depuis 1986, guidé par l’innovation et la proximité.',
  },
  {
    index: '03',
    value: '2026',
    title: 'Charte Cancer@Work',
    detail: 'Engagement concret pour l’inclusion, le maintien dans l’emploi et l’accompagnement des collaborateurs.',
  },
  {
    index: '04',
    value: 'Humain',
    title: 'Esprit d’équipe & sourire',
    detail: 'Autant d’attention portée aux compétences professionnelles qu’aux qualités humaines et à la convivialité.',
  },
];

export const JOB_OFFERS: JobOffer[] = [
  {
    id: 'comptable-general',
    index: '01',
    title: 'Comptable Général H/F',
    updated: 'Mise à jour · Novembre 2026',
    contract: 'CDI · Temps plein en présentiel',
    location: 'Villepinte — Paris Nord 2 (95)',
    department: 'Finance & Comptabilité',
    intro:
      'Acteur central du secteur de l’optique depuis 40 ans, Ophtalmic Compagnie s’est construite autour de valeurs humaines fortes et d’un engagement constant en faveur de l’innovation. Dans le cadre de notre développement, nous recherchons un(e) Comptable Général H/F polyvalent(e) pour rejoindre nos équipes. Rattaché(e) au Responsable Comptable, vous êtes garant(e) de la bonne tenue et de la fiabilité de la comptabilité générale de l’entreprise.',
    sections: [
      {
        heading: 'Comptabilité générale et auxiliaire',
        items: [
          'Saisie, contrôle et lettrage des factures fournisseurs et clients.',
          'Suivi des règlements, gestion des encaissements et relances clients.',
          'Réalisation des rapprochements bancaires.',
          'Suivi et contrôle des comptes auxiliaires.',
        ],
      },
      {
        heading: 'Déclarations fiscales et obligations réglementaires',
        items: [
          'Préparation et établissement des déclarations fiscales périodiques : TVA, CFE, taxes sur les véhicules, états récapitulatifs TVA, EMEBI, etc.',
          'Veille au respect des échéances fiscales et réglementaires.',
        ],
      },
      {
        heading: 'Travaux de clôture',
        items: [
          'Participation active aux clôtures mensuelles, trimestrielles et annuelles.',
          'Préparation des éléments nécessaires à l’établissement du bilan et de la liasse fiscale, en collaboration avec l’expert-comptable et le commissaire aux comptes.',
          'Analyse et justification des comptes.',
        ],
      },
      {
        heading: 'Trésorerie, outils et amélioration des processus',
        items: [
          'Suivi de la trésorerie.',
          'Participation à l’amélioration des processus et des outils comptables.',
          'Contribution à la dématérialisation des flux et des documents comptables.',
          'Participation à la mise en œuvre et au suivi de la facturation électronique.',
        ],
      },
      {
        heading: 'Votre profil & compétences',
        items: [
          'Formation : Bac+2 à Bac+4/5 en comptabilité (BTS Comptabilité et Gestion, DCG, DSCG ou équivalent).',
          'Expérience : 5 ans minimum sur un poste similaire, idéalement acquise en entreprise.',
          'Maîtrise des principes de la comptabilité française, des règles de TVA et d’Excel (formules, TCD). La connaissance de Sage X3 est un réel atout.',
          'Savoir-être : rigueur, autonomie, discrétion, esprit d’équipe, proactivité et pragmatisme.',
        ],
      },
    ],
    email: 'cv@ophtalmic.fr',
    emailSubject: 'Comptable — Candidature',
    applyNote:
      'Prise de poste : dès que possible · Envoyez votre CV et lettre de motivation à cv@ophtalmic.fr en indiquant la référence « Comptable ».',
  },
  {
    id: 'responsable-secteur-normandie',
    index: '02',
    title: 'Responsable Secteur NORMANDIE H/F',
    contract: 'CDI · Statut Cadre avec RTT',
    location: 'Normandie & alentours (14, 27, 60, 61, 72, 76, 80)',
    department: 'Direction Marketing & Commerciale',
    intro:
      'Rattaché(e) à la Direction Marketing & Commerciale, vous êtes le/la responsable à part entière de votre secteur et contribuez directement à la croissance de nos activités auprès des ophtalmologistes et opticiens de votre zone.',
    sections: [
      {
        heading: 'Votre mission',
        items: [
          'Visitez les ophtalmologistes et opticiens de votre zone.',
          'Développez la vente des lentilles de contact et produits Ophtalmic Compagnie.',
          'Construisez des relations durables avec vos clients et gérez votre portefeuille en autonomie.',
        ],
      },
      {
        heading: 'Votre secteur',
        items: [
          'Normandie et alentours : départements 14, 27, 60, 61, 72, 76, 80.',
          'Lieu de résidence idéal : Calvados (14).',
        ],
      },
      {
        heading: 'Votre profil',
        items: [
          'Un excellent relationnel et le goût du terrain.',
          'Le sens du challenge et de l’ambition.',
          'L’esprit d’équipe.',
          'Une bonne maîtrise des nouveaux outils de communication.',
        ],
      },
      {
        heading: 'Ce que nous vous offrons',
        items: [
          'Rémunération motivante.',
          'Contrat CDI, statut Cadre avec RTT.',
          'Véhicule de fonction.',
          'Smartphone (iPhone Pro Max) et ordinateur portable.',
          'Carte bancaire professionnelle pour vos frais & mutuelle.',
        ],
      },
    ],
    email: 'cv@ophtalmic.fr',
    emailSubject: 'Responsable Secteur Normandie — Candidature',
    applyNote:
      'Envoyez votre CV et votre lettre de motivation directement à cv@ophtalmic.fr.',
  },
];

export function getRecrutementData(locale: Locale): {
  culturePillars: CulturePillar[];
  jobOffers: JobOffer[];
} {
  return locale === 'en'
    ? { culturePillars: CULTURE_PILLARS_EN, jobOffers: JOB_OFFERS_EN }
    : { culturePillars: CULTURE_PILLARS, jobOffers: JOB_OFFERS };
}

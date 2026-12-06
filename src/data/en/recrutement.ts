import type { CulturePillar, JobOffer } from '../recrutement';

export const CULTURE_PILLARS_EN: CulturePillar[] = [
  {
    index: '01',
    value: '160',
    title: 'Dedicated Team Members',
    detail: 'Across our Villepinte headquarters (6,300 m² — Paris Nord 2), our Bordeaux R&D laboratory, and nationwide in the field.',
  },
  {
    index: '02',
    value: '40 yrs',
    title: 'Of French Independence',
    detail: 'A central force in French optics since 1986, guided by innovation, scientific rigour, and close human proximity.',
  },
  {
    index: '03',
    value: '2026',
    title: 'Cancer@Work Charter',
    detail: 'A tangible commitment to workplace inclusion, job retention, and compassionate support for every team member.',
  },
  {
    index: '04',
    value: 'Human',
    title: 'Team Spirit & Warmth',
    detail: 'Equal value placed on professional excellence, human qualities, and an inspiring, collegial work environment.',
  },
];

export const JOB_OFFERS_EN: JobOffer[] = [
  {
    id: 'comptable-general',
    index: '01',
    title: 'General Accountant (M/F)',
    updated: 'Updated · November 2026',
    contract: 'Permanent (CDI) · Full-time on-site',
    location: 'Villepinte — Paris Nord 2 (95)',
    department: 'Finance & Accounting',
    intro:
      'A cornerstone of the French optical sector for 40 years, Ophtalmic Compagnie has been built on strong human values and an unwavering commitment to innovation. As part of our continued growth, we are seeking a versatile General Accountant (M/F) to join our finance team. Reporting to the Accounting Manager, you will ensure the accuracy, compliance, and reliability of the company’s general accounting.',
    sections: [
      {
        heading: 'General & Subsidiary Ledger Accounting',
        items: [
          'Entry, verification, and reconciliation of supplier and customer invoices.',
          'Monitoring of payments, cash receipts, and customer credit control.',
          'Execution of monthly bank reconciliations.',
          'Monitoring and review of accounts payable and receivable ledgers.',
        ],
      },
      {
        heading: 'Tax Filings & Regulatory Compliance',
        items: [
          'Preparation and filing of periodic tax returns: VAT, CFE, company vehicle taxes, EC Sales Lists, EMEBI declarations, and related filings.',
          'Ensuring strict compliance with fiscal and regulatory deadlines.',
        ],
      },
      {
        heading: 'Period-End Closings',
        items: [
          'Active contribution to monthly, quarterly, and year-end closings.',
          'Preparation of supporting documentation for annual financial statements and tax packages, in collaboration with external accountants and statutory auditors.',
          'Account analysis and balance-sheet justification.',
        ],
      },
      {
        heading: 'Treasury, Systems & Process Optimisation',
        items: [
          'Cash-flow and treasury monitoring.',
          'Continuous improvement of accounting workflows and software tools.',
          'Contribution to the digitalisation of accounting flows and documentation.',
          'Participation in the rollout and monitoring of e-invoicing compliance.',
        ],
      },
      {
        heading: 'Your Profile & Qualifications',
        items: [
          'Education: 2- to 5-year degree in accounting (BTS Comptabilité et Gestion, DCG, DSCG, or equivalent).',
          'Experience: Minimum 5 years in a similar role, ideally within a corporate environment.',
          'Strong command of French GAAP, VAT regulations, and Microsoft Excel (formulas, pivot tables). Familiarity with Sage X3 is a distinct advantage.',
          'Key qualities: precision, autonomy, discretion, team spirit, proactivity, and pragmatism.',
        ],
      },
    ],
    email: 'cv@ophtalmic.fr',
    emailSubject: 'General Accountant — Application',
    applyNote:
      'Start date: as soon as possible · Please send your CV and cover letter to cv@ophtalmic.fr quoting the reference “Comptable”.',
  },
  {
    id: 'responsable-secteur-normandie',
    index: '02',
    title: 'Territory Manager — NORMANDY (M/F)',
    contract: 'Permanent (CDI) · Executive status (Cadre) with RTT',
    location: 'Normandy & surrounding departments (14, 27, 60, 61, 72, 76, 80)',
    department: 'Marketing & Commercial Division',
    intro:
      'Reporting to the Marketing & Commercial Division, you will take full ownership of your territory and directly drive the growth of our portfolio among ophthalmologists and partner opticians across your region.',
    sections: [
      {
        heading: 'Your Mission',
        items: [
          'Conduct regular field visits to ophthalmologists and opticians across your territory.',
          'Drive sales growth for Ophtalmic Compagnie contact lenses and optical solutions.',
          'Cultivate lasting client partnerships and manage your portfolio with full autonomy.',
        ],
      },
      {
        heading: 'Your Territory',
        items: [
          'Normandy and neighbouring areas: departments 14, 27, 60, 61, 72, 76, and 80.',
          'Ideal base of residence: Calvados (14).',
        ],
      },
      {
        heading: 'Your Profile',
        items: [
          'Outstanding interpersonal skills and a genuine passion for field work.',
          'Drive, ambition, and a taste for commercial challenge.',
          'Strong collaborative spirit.',
          'Proficiency with modern digital and communication tools.',
        ],
      },
      {
        heading: 'What We Offer',
        items: [
          'Competitive, performance-rewarding compensation package.',
          'Permanent contract (CDI), Executive status (Cadre) with RTT leave.',
          'Company car.',
          'Smartphone (iPhone Pro Max) and laptop.',
          'Corporate expense card and comprehensive health insurance.',
        ],
      },
    ],
    email: 'cv@ophtalmic.fr',
    emailSubject: 'Territory Manager Normandy — Application',
    applyNote:
      'Please send your CV and cover letter directly to cv@ophtalmic.fr.',
  },
];

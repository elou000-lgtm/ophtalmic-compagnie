import type { ServiceMetric, ServicePillarItem } from '../services';

export const SERVICE_METRICS_EN: ServiceMetric[] = [
  {
    value: '#1',
    label: 'Multi-brand contact lens distribution platform in France',
  },
  {
    value: '24/7',
    label: 'Continuous order intake and calls handled in real time',
  },
  {
    value: '12,000',
    label: 'Partner opticians supported continuously nationwide',
  },
  {
    value: '50',
    label: 'Dedicated sales representatives managing orders',
  },
  {
    value: 'D+0',
    label: 'Same-day transport solution systematically proposed',
  },
  {
    value: '24h',
    label: 'After-sales callback commitment & immediate credit note',
  },
];

export const ORDER_TO_DELIVERY_STEPS_EN: ServicePillarItem[] = [
  {
    index: '01',
    title: '24/7 Order Intake',
    badge: 'Real time',
    description:
      'Orders are accepted 24 hours a day, 7 days a week, with incoming calls handled in real time.',
  },
  {
    index: '02',
    title: 'Dedicated Sales Team',
    badge: '50 specialists',
    description:
      'A 50-strong sales team across France ensures seamless management of every order.',
  },
  {
    index: '03',
    title: 'Order Desk & Dedicated Hotline',
    badge: 'Personal follow-up',
    description:
      'Our sales administration team ensures swift, accurate order processing with a dedicated hotline for personalized support.',
  },
  {
    index: '04',
    title: 'Responsive Transport Desk',
    badge: 'Same day',
    description:
      'Our transport department systematically provides a same-day logistics solution.',
  },
  {
    index: '05',
    title: 'After-Sales & Returns',
    badge: '24h callback',
    description:
      'Our after-sales team commits to calling back within 24 hours. Returned merchandise is processed upon receipt, generating a credit note valid for the following month.',
  },
];

export const DISTRIBUTION_EXPERTISE_CARDS_EN: ServicePillarItem[] = [
  {
    index: '01',
    title: 'Nationwide Support',
    badge: '12,000 opticians',
    description:
      'Our sales and technical teams support 12,000 opticians across France at every stage, from order placement to technical assistance and inventory management.',
  },
  {
    index: '02',
    title: 'Technical Assistance Desk',
    badge: 'Specialty lenses',
    description:
      'Our Technical Assistance Desk specializes in managing all technical contact lens orders — specialty lens ordering, fitting support, and expert advice for partner opticians.',
  },
  {
    index: '03',
    title: 'Bespoke VIP Desk',
    badge: 'Privileged contacts',
    description:
      'A dedicated VIP desk delivers tailored support for key accounts, providing privileged contacts and customized commercial offers aligned with their clients’ expectations.',
  },
  {
    index: '04',
    title: 'EDI Flows, Retail Chains & Buying Groups',
    badge: 'IT engineering',
    description:
      'Following delivery, multi-brand product management runs via EDI, backed by an IT team supporting data integration and system development for optical chains and buying groups.',
  },
];

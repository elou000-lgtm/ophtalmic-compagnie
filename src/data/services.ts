import type { Locale } from '../i18n/LocaleContext';
import {
  DISTRIBUTION_EXPERTISE_CARDS_EN,
  ORDER_TO_DELIVERY_STEPS_EN,
  SERVICE_METRICS_EN,
} from './en/services';

export interface ServiceMetric {
  value: string;
  label: string;
}

export interface ServicePillarItem {
  index: string;
  title: string;
  badge: string;
  description: string;
}

export const SERVICE_METRICS: ServiceMetric[] = [
  {
    value: '1ʳᵉ',
    label: 'Plate-forme de distribution multimarques de lentilles en France',
  },
  {
    value: '24/7',
    label: 'Commandes prises en continu et appels traités en temps réel',
  },
  {
    value: '12 000',
    label: 'Opticiens accompagnés en permanence sur tout le territoire',
  },
  {
    value: '50',
    label: 'Collaborateurs commerciaux dédiés à la gestion des commandes',
  },
  {
    value: 'J+0',
    label: 'Solution transport systématiquement proposée dans la journée',
  },
  {
    value: '24 h',
    label: 'Engagement de rappel du Service Après-Vente & avoir immédiat',
  },
];

export const ORDER_TO_DELIVERY_STEPS: ServicePillarItem[] = [
  {
    index: '01',
    title: 'Prise de commande 24h/24 · 7j/7',
    badge: 'Temps réel',
    description:
      'Les commandes sont prises 24 heures sur 24, 7 jours sur 7 et les appels entrants traités en temps réel.',
  },
  {
    index: '02',
    title: 'Équipe commerciale dédiée',
    badge: '50 collaborateurs',
    description:
      'Une équipe commerciale de 50 collaborateurs en France garantit la parfaite gestion des commandes.',
  },
  {
    index: '03',
    title: 'Service ADV & Hotline dédiée',
    badge: 'Suivi personnalisé',
    description:
      'Le service ADV assure le traitement rapide et efficace des commandes via une hotline et une équipe à disposition pour un suivi personnalisé.',
  },
  {
    index: '04',
    title: 'Service Transport réactif',
    badge: 'Dans la journée',
    description:
      'Le service transport propose systématiquement une solution dans la journée.',
  },
  {
    index: '05',
    title: 'Service Après-Vente & Retours',
    badge: 'Rappel sous 24h',
    description:
      'Le service après-vente s’engage à rappeler sous 24 H. En cas d’un retour de marchandise, notre équipe assure son traitement dès la réception en générant un avoir valable le mois suivant.',
  },
];

export const DISTRIBUTION_EXPERTISE_CARDS: ServicePillarItem[] = [
  {
    index: '01',
    title: 'Accompagnement national',
    badge: '12 000 opticiens',
    description:
      'Nos équipes commerciales et techniques sont à la disposition des 12 000 opticiens de France pour les accompagner en permanence de la prise de commande à l’assistance technique et la gestion des produits.',
  },
  {
    index: '02',
    title: 'Pôle Assistance Technique',
    badge: 'Lentilles spécialisées',
    description:
      'Notre pôle Assistance Technique spécialisé dans le traitement de l’ensemble des commandes de lentilles techniques (prise de commande sur lentilles spécialisées, aide à l’adaptation, etc.) intervient ainsi pour répondre aux demandes des opticiens partenaires.',
  },
  {
    index: '03',
    title: 'Pôle VIP sur mesure',
    badge: 'Contacts privilégiés',
    description:
      'Un pôle VIP permet un accompagnement sur mesure de clients spécifiques. Les opticiens bénéficient de contacts privilégiés et d’offres commerciales personnalisées, adaptées aux demandes de leurs clients.',
  },
  {
    index: '04',
    title: 'Flux EDI, Enseignes & Centrales',
    badge: 'Équipe informatique',
    description:
      'À l’issue de la livraison, la gestion des produits multimarques se fait par EDI, une équipe informatique aidant à la mise en place et au développement de l’information au sein des enseignes et des centrales d’opticiens.',
  },
];

export function getServiceMetrics(locale: Locale): ServiceMetric[] {
  return locale === 'en' ? SERVICE_METRICS_EN : SERVICE_METRICS;
}

export function getOrderToDeliverySteps(locale: Locale): ServicePillarItem[] {
  return locale === 'en' ? ORDER_TO_DELIVERY_STEPS_EN : ORDER_TO_DELIVERY_STEPS;
}

export function getDistributionExpertiseCards(locale: Locale): ServicePillarItem[] {
  return locale === 'en' ? DISTRIBUTION_EXPERTISE_CARDS_EN : DISTRIBUTION_EXPERTISE_CARDS;
}

export function getServicesData(locale: Locale) {
  return {
    metrics: getServiceMetrics(locale),
    orderToDeliverySteps: getOrderToDeliverySteps(locale),
    distributionExpertiseCards: getDistributionExpertiseCards(locale),
  };
}

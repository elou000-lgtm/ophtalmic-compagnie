import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { useLocale } from '../i18n/LocaleContext';

interface VisualAdvisorSectionProps {
  onNavigateTo: (selector: string) => void;
  standalone?: boolean;
}

type NeedId = 'presbytie' | 'correction' | 'protection' | 'myopie-enfant' | 'lentilles' | 'sante';
type PriorityId = 'precision' | 'confort' | 'actif' | 'essentiel';

interface CompanionItem {
  category: string;
  categoryEn: string;
  name: string;
  desc: string;
  descEn: string;
  href: string;
}

interface Recommendation {
  badge: string;
  badgeEn: string;
  name: string;
  tagline: string;
  taglineEn: string;
  description: string;
  descriptionEn: string;
  highlights: { fr: string; en: string }[];
  href: string;
  image: string;
  companions: CompanionItem[];
}

interface SubOption {
  id: string;
  title: string;
  titleEn: string;
  desc: string;
  descEn: string;
  icon: ReactNode;
}

const ICONS = {
  eye: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 12s3.8-6 10-6 10 6 10 6-3.8 6-10 6-10-6-10-6z" />
      <circle cx="12" cy="12" r="2.8" />
    </svg>
  ),
  glasses: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="7.5" cy="12.5" r="4" />
      <circle cx="16.5" cy="12.5" r="4" />
      <path d="M11.5 12.5h1" />
    </svg>
  ),
  screen: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="4.5" width="18" height="12" rx="1.5" />
      <path d="M8 20h8M12 16.5V20" />
    </svg>
  ),
  shield: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6l7-3z" />
      <circle cx="12" cy="11" r="2.2" />
    </svg>
  ),
  lens: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="8.5" />
      <path d="M8.5 9.2a5.2 5.2 0 0 1 7 0" strokeOpacity="0.65" />
    </svg>
  ),
  drop: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3.5C12 3.5 6.5 10 6.5 14.2a5.5 5.5 0 0 0 11 0C17.5 10 12 3.5 12 3.5z" />
      <path d="M9.6 14.8a2.5 2.5 0 0 0 2.1 2.1" strokeOpacity="0.6" />
    </svg>
  ),
  sun: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2.5v2.5M12 19v2.5M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M2.5 12H5M19 12h2.5M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8" />
    </svg>
  ),
  target: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 3.5v4M12 16.5v4M3.5 12h4M16.5 12h4" />
      <circle cx="12" cy="12" r="1.5" />
    </svg>
  ),
  wave: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 12c2-4 4-4 6 0s4 4 6 0 4-4 6 0 2 2 2 0" />
      <circle cx="12" cy="12" r="9" strokeOpacity="0.28" />
    </svg>
  ),
  spark: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="12 3 14.5 9.5 21 12 14.5 14.5 12 21 9.5 14.5 3 12 9.5 9.5 12 3" />
    </svg>
  ),
  heart: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 20s-7-4.4-7-10a4.2 4.2 0 0 1 7-3.1A4.2 4.2 0 0 1 19 10c0 5.6-7 10-7 10z" />
    </svg>
  ),
};

const SUB_OPTIONS_BY_NEED: Record<NeedId, SubOption[]> = {
  presbytie: [
    {
      id: 'prog-verre',
      title: 'Des lunettes pour tout voir sans changer de paire',
      titleEn: 'Glasses for every distance without switching pairs',
      desc: 'Voir net de près, sur écran et au loin avec une seule monture',
      descEn: 'Clear reading, screen and distance vision in one pair',
      icon: ICONS.glasses,
    },
    {
      id: 'prog-bureau',
      title: 'Des lunettes dédiées au bureau et à la lecture',
      titleEn: 'Glasses dedicated to desk work and reading',
      desc: 'Un confort optimal devant l’ordinateur et en intérieur',
      descEn: 'Effortless comfort at your desk and indoors',
      icon: ICONS.screen,
    },
    {
      id: 'prog-lentilles-1d',
      title: 'Des lentilles neuves chaque matin',
      titleEn: 'Fresh daily lenses every morning',
      desc: 'Aucun entretien et une vision fluide de près comme de loin',
      descEn: 'Zero maintenance and smooth clarity near and far',
      icon: ICONS.lens,
    },
    {
      id: 'prog-lentilles-m',
      title: 'Des lentilles mensuelles longue durée',
      titleEn: 'Long-lasting monthly lenses',
      desc: 'Confort respirant tout au long du mois, y compris sur-mesure',
      descEn: 'Breathable comfort all month long, including custom fits',
      icon: ICONS.target,
    },
  ],
  correction: [
    {
      id: 'unifocal-hd',
      title: 'Des verres nets et confortables au quotidien',
      titleEn: 'Crisp, comfortable everyday lenses',
      desc: 'Une vision claire et reposante du matin jusqu’au soir',
      descEn: 'Clear, restful vision from morning until night',
      icon: ICONS.glasses,
    },
    {
      id: 'forte-correction',
      title: 'Des verres très fins et légers',
      titleEn: 'Ultra-thin, lightweight lenses',
      desc: 'Idéal si votre correction est importante, pour plus d’esthétique',
      descEn: 'Ideal for stronger prescriptions, lighter and slimmer',
      icon: ICONS.spark,
    },
    {
      id: 'lentilles-toric',
      title: 'Des lentilles stables pour vision floue',
      titleEn: 'Steady lenses for blurred or astigmatic vision',
      desc: 'Une vision nette en permanence, même en mouvement',
      descEn: 'Consistently sharp vision, even on the move',
      icon: ICONS.lens,
    },
    {
      id: 'lentilles-rx',
      title: 'Des lentilles faites sur-mesure',
      titleEn: 'Custom-made contact lenses',
      desc: 'Adaptées aux corrections particulières ou importantes',
      descEn: 'Tailored to unique or stronger prescriptions',
      icon: ICONS.target,
    },
  ],
  protection: [
    {
      id: 'prot-ecrans',
      title: 'Moins de fatigue devant les écrans',
      titleEn: 'Less fatigue in front of screens',
      desc: 'Confort visuel prolongé sur ordinateur, tablette et smartphone',
      descEn: 'Lasting visual comfort on computers, tablets and phones',
      icon: ICONS.screen,
    },
    {
      id: 'prot-soleil',
      title: 'Des verres qui se teintent au soleil',
      titleEn: 'Lenses that tint in sunlight',
      desc: 'Clairs en intérieur, solaires en quelques secondes dehors',
      descEn: 'Clear indoors, turning into sunglasses outdoors in seconds',
      icon: ICONS.sun,
    },
    {
      id: 'prot-conduite',
      title: 'Mieux voir en conduisant',
      titleEn: 'See more clearly while driving',
      desc: 'Moins d’éblouissements sur la route et meilleurs contrastes',
      descEn: 'Reduced road glare and sharper visual contrast',
      icon: ICONS.eye,
    },
    {
      id: 'prot-daltonisme',
      title: 'Mieux distinguer les couleurs ou les contrastes',
      titleEn: 'Distinguish colours or contrasts more clearly',
      desc: 'Solutions dédiées au daltonisme et aux yeux fragiles',
      descEn: 'Dedicated solutions for colour blindness and sensitive sight',
      icon: ICONS.spark,
    },
  ],
  'myopie-enfant': [
    {
      id: 'myo-verres',
      title: 'Des lunettes pour ralentir sa myopie',
      titleEn: 'Glasses to help slow myopia',
      desc: 'Des verres doux et confortables fabriqués en France',
      descEn: 'Gentle, comfortable lenses crafted in France',
      icon: ICONS.glasses,
    },
    {
      id: 'myo-lentilles',
      title: 'Des lentilles pour ses activités et le sport',
      titleEn: 'Contact lenses for sports and daily life',
      desc: 'Une vraie liberté de mouvement à l’école comme sur le terrain',
      descEn: 'True freedom of movement at school and on the pitch',
      icon: ICONS.lens,
    },
    {
      id: 'myo-lentilles-toric',
      title: 'Des lentilles adaptées à une vue plus complexe',
      titleEn: 'Lenses tailored to a more complex prescription',
      desc: 'Une adaptation sur-mesure pour les jeunes porteurs',
      descEn: 'A custom-made fit designed for young wearers',
      icon: ICONS.target,
    },
    {
      id: 'myo-pack',
      title: 'Des lunettes complètes (verres + monture enfant)',
      titleEn: 'Complete glasses (lenses + kids frame)',
      desc: 'Légères, résistantes et pensées pour le visage des enfants',
      descEn: 'Lightweight, durable and designed for children’s faces',
      icon: ICONS.shield,
    },
  ],
  lentilles: [
    {
      id: 'len-1day',
      title: 'Des lentilles journalières (sans entretien)',
      titleEn: 'Daily lenses (no cleaning needed)',
      desc: 'Une paire neuve chaque matin, simple et hygiénique',
      descEn: 'A fresh pair every morning—simple and hygienic',
      icon: ICONS.sun,
    },
    {
      id: 'len-mensuelle',
      title: 'Des lentilles mensuelles très respirantes',
      titleEn: 'Highly breathable monthly lenses',
      desc: 'Un confort doux qui laisse respirer vos yeux tout le mois',
      descEn: 'Soft comfort that lets your eyes breathe all month',
      icon: ICONS.lens,
    },
    {
      id: 'len-toric',
      title: 'Des lentilles stables pour vision floue',
      titleEn: 'Steady lenses for astigmatism',
      desc: 'Une vision nette en continu, même lorsque vous bougez',
      descEn: 'Consistently sharp vision, even when moving',
      icon: ICONS.target,
    },
    {
      id: 'len-rx',
      title: 'Des lentilles sur-mesure',
      titleEn: 'Custom-made contact lenses',
      desc: 'Conçues pour les yeux exigeants et les fortes corrections',
      descEn: 'Designed for demanding eyes and stronger prescriptions',
      icon: ICONS.spark,
    },
  ],
  sante: [
    {
      id: 'sante-hydratation',
      title: 'Des gouttes hydratantes sans conservateur',
      titleEn: 'Preservative-free soothing eye drops',
      desc: 'Pour soulager rapidement les yeux secs, fatigués ou irrités',
      descEn: 'Quick, gentle relief for dry, tired or irritated eyes',
      icon: ICONS.drop,
    },
    {
      id: 'sante-rexon',
      title: 'Un soin complet en cabinet spécialisé',
      titleEn: 'In-office dry eye care',
      desc: 'Une prise en charge douce et indolore contre la sécheresse installée',
      descEn: 'Gentle, painless care for persistent dry eyes',
      icon: ICONS.wave,
    },
    {
      id: 'sante-micro',
      title: 'Prendre soin de mes yeux de l’intérieur',
      titleEn: 'Nourish and protect my eyes from within',
      desc: 'Des compléments ciblés pour le confort et la santé visuelle',
      descEn: 'Targeted supplements for ocular comfort and health',
      icon: ICONS.heart,
    },
    {
      id: 'sante-entretien',
      title: 'Un produit d’entretien doux pour mes lentilles',
      titleEn: 'Gentle care solution for my lenses',
      desc: 'Nettoyage efficace et respectueux des yeux sensibles',
      descEn: 'Effective cleansing tailored for sensitive eyes',
      icon: ICONS.shield,
    },
  ],
};

function resolveRecommendation(need: NeedId, sub: string, priority: PriorityId): Recommendation {
  // ── 1. PRESBYTIE ────────────────────────────────────────────────────────
  if (need === 'presbytie') {
    if (sub === 'prog-bureau') {
      if (priority === 'essentiel') {
        return {
          badge: 'Ophtalmic Vision · Mi-distance',
          badgeEn: 'Ophtalmic Vision · Mid-Distance',
          name: 'Ophtalmic PreMid',
          tagline: 'Le verre de proximité pour un confort immédiat au bureau.',
          taglineEn: 'The near-and-mid lens for effortless office comfort.',
          description:
            'Conçu pour les activités de près et intermédiaires, Ophtalmic PreMid offre une posture naturelle devant les écrans et documents sans effort cervical.',
          descriptionEn:
            'Designed for near and intermediate tasks, Ophtalmic PreMid supports a natural posture in front of screens and documents without neck strain.',
          highlights: [
            { fr: 'Vision large de la lecture jusqu’à l’écran d’ordinateur', en: 'Wide clarity from reading distance to computer screen' },
            { fr: 'Adaptation immédiate en environnement professionnel', en: 'Immediate adaptation in professional environments' },
            { fr: 'Façonné en France au laboratoire de Villepinte', en: 'Crafted in France at the Villepinte laboratory' },
          ],
          href: '/verres-et-montures/premid',
          image: '/images/verres/premid.webp',
          companions: [
            { category: 'Traitement', categoryEn: 'Coating', name: 'Blufence UV', desc: 'Protection lumière bleue & UV', descEn: 'Blue light & UV protection', href: '/verres-et-montures/blufence-uv' },
            { category: 'Intérieur premium', categoryEn: 'Premium Indoor', name: 'Ophtalmic Spacio', desc: 'Progressif d’intérieur élargi', descEn: 'Expanded indoor progressive', href: '/verres-et-montures/ophtalmic-spacio' },
          ],
        };
      }
      return {
        badge: 'Ophtalmic Vision · Progressif d’intérieur',
        badgeEn: 'Ophtalmic Vision · Indoor Progressive',
        name: 'Ophtalmic Spacio',
        tagline: 'Le verre progressif d’intérieur dédié aux presbytes exigeants.',
        taglineEn: 'The indoor progressive lens tailored for discerning presbyopes.',
        description:
          'Ophtalmic Spacio déploie des champs visuels généreux de la lecture jusqu’à l’ensemble de la pièce, idéal pour le bureau, les réunions et les activités créatives.',
        descriptionEn:
          'Ophtalmic Spacio opens up generous visual fields from reading distance across the entire room—ideal for office work, meetings and creative tasks.',
        highlights: [
          { fr: 'Champs de vision intermédiaire et proche largement ouverts', en: 'Generously expanded near and intermediate fields' },
          { fr: 'Confort postural prolongé devant plusieurs écrans', en: 'Lasting postural comfort across multi-screen setups' },
          { fr: 'Certifié Origine France Garantie · Villepinte', en: 'Origine France Garantie certified · Villepinte' },
        ],
        href: '/verres-et-montures/ophtalmic-spacio',
        image: '/images/verres/ophtalmic-spacio.webp',
        companions: [
          { category: 'Traitement', categoryEn: 'Coating', name: 'Blufence UV', desc: 'Filtration lumière bleue & antireflet', descEn: 'Blue-light filtration & anti-reflective', href: '/verres-et-montures/blufence-uv' },
          { category: 'Toutes distances', categoryEn: 'All Distances', name: 'Ophtalmic MIND®', desc: 'Progressif Multi-Design® quotidien', descEn: 'Everyday Multi-Design® progressive', href: '/verres-et-montures/mind' },
          { category: 'Santé oculaire', categoryEn: 'Ocular Health', name: 'Ophtalmic Hydrofeel®', desc: 'Gouttes hydratantes sans conservateur', descEn: 'Preservative-free hydrating drops', href: '/sante#hydrofeel' },
        ],
      };
    }

    if (sub === 'prog-lentilles-1d') {
      if (priority === 'actif' || priority === 'precision') {
        return {
          badge: 'Ophtalmic Contactologie · Journalières SiH',
          badgeEn: 'Ophtalmic Contactology · Daily Silicone Hydrogel',
          name: 'Ophtalmic HR 1 Day Progressive',
          tagline: 'Haute respirabilité silicone-hydrogel en lentille journalière progressive.',
          taglineEn: 'High-breathability silicone hydrogel in a daily progressive lens.',
          description:
            'Alliant l’oxygénation supérieure du silicone-hydrogel à la praticité du renouvellement journalier, HR 1 Day Progressive accompagne les journées intenses à toutes distances.',
          descriptionEn:
            'Combining superior silicone-hydrogel oxygenation with daily disposable convenience, HR 1 Day Progressive supports active days across every distance.',
          highlights: [
            { fr: 'Silicone-hydrogel haute transmissibilité à l’oxygène', en: 'High oxygen-transmissibility silicone hydrogel' },
            { fr: 'Vision fluide de près, écrans et de loin', en: 'Smooth near, screen and distance clarity' },
            { fr: 'Filtre UV intégré · Zéro entretien', en: 'Built-in UV filter · Zero maintenance' },
          ],
          href: '/lentilles-de-contact/hr-1-day-progressive',
          image: '/images/lentilles/hr-1-day-progressive.webp',
          companions: [
            { category: 'Alternative douceur', categoryEn: 'Softness Option', name: 'Sweet 1 Day Progressive', desc: 'Journalière ultra-hydratante', descEn: 'Ultra-hydrating daily progressive', href: '/lentilles-de-contact/sweet-1-day-progressive' },
            { category: 'Hydratation', categoryEn: 'Hydration', name: 'Ophtalmic Hydrofeel®', desc: 'Compatible port de lentilles', descEn: 'Contact lens compatible', href: '/sante#hydrofeel' },
          ],
        };
      }
      return {
        badge: 'Ophtalmic Contactologie · Journalières',
        badgeEn: 'Ophtalmic Contactology · Daily Disposables',
        name: 'Ophtalmic Sweet 1 Day Progressive',
        tagline: 'La douceur quotidienne à toutes distances, sans entretien.',
        taglineEn: 'Daily softness across every distance, with zero maintenance.',
        description:
          'Conçue pour les presbytes en quête de confort immédiat, Sweet 1 Day Progressive associe une géométrie progressive douce à la fraîcheur d’une lentille neuve chaque matin.',
        descriptionEn:
          'Designed for presbyopes seeking immediate comfort, Sweet 1 Day Progressive pairs a smooth progressive design with the freshness of a new lens each morning.',
        highlights: [
          { fr: 'Transition naturelle lecture, écrans et vision lointaine', en: 'Natural transitions across reading, screens and distance' },
          { fr: 'Hydratation prolongée du matin jusqu’au soir', en: 'Lasting hydration from morning through evening' },
          { fr: 'Hygiène irréprochable · Renouvellement journalier', en: 'Impeccable hygiene · Daily replacement' },
        ],
        href: '/lentilles-de-contact/sweet-1-day-progressive',
        image: '/images/lentilles/sweet-1-day-progressive.webp',
        companions: [
          { category: 'Haute respirabilité', categoryEn: 'High Breathability', name: 'Ophtalmic HR 1 Day Progressive', desc: 'Silicone-hydrogel journalière', descEn: 'Daily silicone hydrogel', href: '/lentilles-de-contact/hr-1-day-progressive' },
          { category: 'En lunettes', categoryEn: 'Eyeglass Option', name: 'Ophtalmic MIND®', desc: 'Verre progressif Multi-Design®', descEn: 'Multi-Design® progressive lens', href: '/verres-et-montures/mind' },
        ],
      };
    }

    if (sub === 'prog-lentilles-m') {
      if (priority === 'precision') {
        return {
          badge: 'Ophtalmic Contactologie · Sur-mesure RX',
          badgeEn: 'Ophtalmic Contactology · Custom RX',
          name: 'Ophtalmic HR PerfeXion RX Toric Progressive',
          tagline: 'La haute précision mensuelle pour presbytes astigmates ou corrections complexes.',
          taglineEn: 'Monthly high precision for astigmatic presbyopes and complex prescriptions.',
          description:
            'Fabriquée sur-mesure en silicone-hydrogel haute performance, HR PerfeXion RX Toric Progressive conjugue stabilisation torique, vision multifocale et oxygénation optimale.',
          descriptionEn:
            'Custom-crafted in high-performance silicone hydrogel, HR PerfeXion RX Toric Progressive unites toric stability, multifocal clarity and optimal oxygenation.',
          highlights: [
            { fr: 'Correction simultanée de la presbytie et de l’astigmatisme', en: 'Simultaneous presbyopia and astigmatism correction' },
            { fr: 'Silicone-hydrogel mensuel haute respirabilité', en: 'High-breathability monthly silicone hydrogel' },
            { fr: 'Paramètres individualisés par votre adaptateur', en: 'Individualised parameters fitted by your specialist' },
          ],
          href: '/lentilles-de-contact/hr-perfexion-rx-toric-progressive',
          image: '/images/lentilles/hr-perfexion-rx-toric-progressive.webp',
          companions: [
            { category: 'Entretien dédié', categoryEn: 'Dedicated Care', name: 'Jazz Essentiel', desc: 'Solution multifonction haute tolérance', descEn: 'High-tolerance multipurpose solution', href: '/solutions-dentretien#jazz-essentiel' },
            { category: 'Sans astigmatisme', categoryEn: 'Non-Toric', name: 'HR PerfeXion Progressive', desc: 'Mensuelle silicone-hydrogel', descEn: 'Monthly silicone hydrogel', href: '/lentilles-de-contact/hr-perfexion-progressive' },
          ],
        };
      }
      return {
        badge: 'Ophtalmic Contactologie · Mensuelles SiH',
        badgeEn: 'Ophtalmic Contactology · Monthly Silicone Hydrogel',
        name: 'Ophtalmic HR PerfeXion Progressive',
        tagline: 'Vision multifocale de précision et confort respirant tout au long du mois.',
        taglineEn: 'Precision multifocal vision and breathable comfort all month long.',
        description:
          'Conçue en silicone-hydrogel dernière génération, HR PerfeXion Progressive assure une netteté équilibrée à toutes distances avec un respect exemplaire de la physiologie oculaire.',
        descriptionEn:
          'Crafted in next-generation silicone hydrogel, HR PerfeXion Progressive delivers balanced clarity at all distances with exemplary respect for ocular physiology.',
        highlights: [
          { fr: 'Silicone-hydrogel haute transmissibilité à l’oxygène', en: 'High oxygen-transmissibility silicone hydrogel' },
          { fr: 'Confort constant jusqu’en fin de journée', en: 'Consistent comfort well into the evening' },
          { fr: 'Entretien simplifié avec la gamme Jazz', en: 'Effortless care with the Jazz range' },
        ],
        href: '/lentilles-de-contact/hr-perfexion-progressive',
        image: '/images/lentilles/hr-perfexion-progressive.webp',
        companions: [
          { category: 'Entretien', categoryEn: 'Lens Care', name: 'Jazz Essentiel', desc: 'Nettoyage & hydratation quotidienne', descEn: 'Daily cleansing & hydration', href: '/solutions-dentretien#jazz-essentiel' },
          { category: 'Alternative bimensuelle', categoryEn: 'Bi-weekly Option', name: 'Ophtalmic Sweet Progressive', desc: 'Confort doux bimensuel', descEn: 'Soft bi-weekly progressive', href: '/lentilles-de-contact/sweet-progressive' },
        ],
      };
    }

    // prog-verre (default presbytie glasses)
    if (priority === 'precision') {
      return {
        badge: 'Ophtalmic Vision · Mesure Dynamique 3D',
        badgeEn: 'Ophtalmic Vision · 3D Dynamic Measurement',
        name: 'Ophtalmic Dynami OSM',
        tagline: 'Le verre progressif individualisé selon la dynamique réelle de votre regard.',
        taglineEn: 'The bespoke progressive lens tailored to your real gaze dynamics.',
        description:
          'Calculé au micron à partir de votre mesure dynamique 3D chez votre opticien partenaire, Ophtalmic Dynami OSM épouse votre posture naturelle et vos mouvements oculaires.',
        descriptionEn:
          'Calculated to the micron from your 3D dynamic measurement at your partner optician, Ophtalmic Dynami OSM matches your natural posture and eye movements.',
        highlights: [
          { fr: 'Individualisation 3D de votre comportement visuel', en: '3D customisation to your visual behaviour' },
          { fr: 'Champs de vision élargis et adaptation instinctive', en: 'Expanded visual fields and instinctive adaptation' },
          { fr: 'Origine France Garantie · Laboratoire de Villepinte', en: 'Origine France Garantie · Villepinte Laboratory' },
        ],
        href: '/verres-et-montures/dynami-osm',
        image: '/images/verres/dynami-osm.webp',
        companions: [
          { category: 'Traitement signature', categoryEn: 'Signature Coating', name: 'Achrome', desc: 'Antireflet ultra-transparent sans reflet résiduel', descEn: 'Ultra-clear zero-tint anti-reflective', href: '/verres-et-montures/achrome' },
          { category: 'Multi-Design®', categoryEn: 'Multi-Design®', name: 'Ophtalmic MIND®', desc: 'Progressif harmonisé haute fluidité', descEn: 'High-fluidity harmonised progressive', href: '/verres-et-montures/mind' },
          { category: 'Photochromique', categoryEn: 'Photochromic', name: 'Transitions GEN S', desc: 'Adaptation lumineuse ultra-rapide', descEn: 'Ultra-fast light adaptation', href: '/verres-et-montures/transitions-gen-s' },
        ],
      };
    }

    if (priority === 'essentiel') {
      return {
        badge: 'Ophtalmic Vision · Progressif Digital',
        badgeEn: 'Ophtalmic Vision · Digital Progressive',
        name: 'Ophtalmic Maxview',
        tagline: 'Un verre progressif au design harmonisé et à la prise en main immédiate.',
        taglineEn: 'A harmonised progressive lens with effortless everyday adaptation.',
        description:
          'Équilibré et polyvalent, Ophtalmic Maxview associe géométrie Freeform haute résolution et douceur de transition pour accompagner sereinement chaque moment de la journée.',
        descriptionEn:
          'Balanced and versatile, Ophtalmic Maxview pairs high-resolution Freeform geometry with smooth transitions for serene clarity throughout the day.',
        highlights: [
          { fr: 'Design progressif harmonisé et accessible', en: 'Harmonised, approachable progressive design' },
          { fr: 'Adaptation rapide en vision de près comme de loin', en: 'Quick adaptation across near and distance' },
          { fr: 'Fabrication française · Laboratoire de Villepinte', en: 'Crafted in France · Villepinte Laboratory' },
        ],
        href: '/verres-et-montures/maxview',
        image: '/images/verres/maxview.webp',
        companions: [
          { category: 'Alternative', categoryEn: 'Alternative', name: 'Kinetic HR+', desc: 'Progressif Haute Résolution Freeform', descEn: 'High-Resolution Freeform progressive', href: '/verres-et-montures/kinetic-hr-plus' },
          { category: 'Traitement', categoryEn: 'Coating', name: 'Phasium CC2', desc: 'Antireflet haute résistance & facilité d’entretien', descEn: 'High-resistance easy-clean coating', href: '/verres-et-montures/phasium-cc2' },
          { category: 'Montures', categoryEn: 'Frames', name: 'Collection Binôme', desc: 'Montures dessinées en France', descEn: 'Frames designed in France', href: '/verres-et-montures/collection-binome' },
        ],
      };
    }

    return {
      badge: 'Ophtalmic Vision · Progressif Multi-Design®',
      badgeEn: 'Ophtalmic Vision · Multi-Design® Progressive',
      name: 'Ophtalmic MIND®',
      tagline: 'Le verre progressif pensé pour la fluidité absolue de votre quotidien.',
      taglineEn: 'The progressive lens crafted for effortless everyday clarity.',
      description:
        'Grâce à son architecture Multi-Design®, Ophtalmic MIND® équilibre vision de près, écrans et vision lointaine tout en réduisant sensiblement les effets de tangage dès les premiers instants.',
      descriptionEn:
        'With its Multi-Design® architecture, Ophtalmic MIND® balances near, screen and distance vision while noticeably reducing swim effects from the very first moment.',
      highlights: [
        { fr: 'Conception Multi-Design® pour un confort immédiat', en: 'Multi-Design® architecture for immediate comfort' },
        { fr: 'Transition douce entre lecture, écrans et extérieur', en: 'Smooth transition between reading, screens and outdoors' },
        { fr: 'Façonné en France au laboratoire de Villepinte', en: 'Crafted in France at the Villepinte laboratory' },
      ],
      href: '/verres-et-montures/mind',
      image: '/images/verres/mind.webp',
      companions: [
        { category: 'Traitement', categoryEn: 'Coating', name: priority === 'actif' ? 'Transitions GEN S' : 'Blufence UV', desc: priority === 'actif' ? 'Photochromique ultra-réactif' : 'Protection lumière bleue & UV', descEn: priority === 'actif' ? 'Ultra-responsive photochromic' : 'Blue-light & UV protection', href: priority === 'actif' ? '/verres-et-montures/transitions-gen-s' : '/verres-et-montures/blufence-uv' },
        { category: 'Sur-mesure 3D', categoryEn: '3D Bespoke', name: 'Ophtalmic Dynami OSM', desc: 'Individualisation dynamique du regard', descEn: 'Dynamic gaze personalisation', href: '/verres-et-montures/dynami-osm' },
        { category: 'Champs larges', categoryEn: 'Wide Fields', name: 'B-FIT', desc: 'Confort spatial élargi', descEn: 'Expanded spatial comfort', href: '/verres-et-montures/b-fit' },
      ],
    };
  }

  // ── 2. MYOPIE, HYPERMÉTROPIE OU ASTIGMATISME ────────────────────────────
  if (need === 'correction') {
    if (sub === 'forte-correction') {
      return {
        badge: 'Ophtalmic Vision · Matériaux & Indices',
        badgeEn: 'Ophtalmic Vision · Materials & Indices',
        name: 'Verre Ultra-Aminci Indice 1.74',
        tagline: 'Finesse extrême, légèreté et esthétique préservée pour fortes corrections.',
        taglineEn: 'Extreme thinness, lightness and refined aesthetics for high prescriptions.',
        description:
          'L’indice 1.74 réduit significativement l’épaisseur et le poids des verres de forte myopie ou hypermétropie, tout en offrant une transparence cristalline associé à notre antireflet Achrome.',
        descriptionEn:
          'Index 1.74 dramatically reduces thickness and weight for strong myopia or hyperopia, delivering crystal clarity when paired with our Achrome anti-reflective coating.',
        highlights: [
          { fr: 'Amincissement maximal pour un regard naturel sans effet loupe', en: 'Maximum thinning for a natural appearance' },
          { fr: 'Légèreté remarquable pour le confort sur l’arête nasale', en: 'Remarkable lightness for all-day bridge comfort' },
          { fr: 'Compatible avec tous nos designs Freeform et traitements', en: 'Compatible with all Freeform designs and coatings' },
        ],
        href: '/verres-et-montures/174',
        image: '/images/verres/174.webp',
        companions: [
          { category: 'Traitement', categoryEn: 'Coating', name: 'Achrome', desc: 'Transparence absolue sans reflet coloré', descEn: 'Absolute clarity without coloured sheen', href: '/verres-et-montures/achrome' },
          { category: 'Alternative indice', categoryEn: 'Index Option', name: 'Indice 1.67', desc: 'Équilibre finesse & résistance', descEn: 'Balance of thinness & resilience', href: '/verres-et-montures/167' },
          { category: 'Design unifocal', categoryEn: 'Single Vision', name: 'OSV Définition', desc: 'Précision optique Freeform', descEn: 'Freeform optical precision', href: '/verres-et-montures/osv-definition' },
        ],
      };
    }

    if (sub === 'lentilles-toric') {
      return {
        badge: 'Ophtalmic Contactologie · Astigmatisme',
        badgeEn: 'Ophtalmic Contactology · Astigmatism',
        name: priority === 'actif' ? 'Ophtalmic HR 1 Day Toric' : 'Ophtalmic HR PerfeXion Toric',
        tagline:
          priority === 'actif'
            ? 'La précision torique en lentille journalière silicone-hydrogel.'
            : 'Stabilisation torique haute précision et respirabilité mensuelle.',
        taglineEn:
          priority === 'actif'
            ? 'Toric precision in a daily silicone-hydrogel lens.'
            : 'High-precision toric stabilisation and monthly breathability.',
        description:
          'Conçue pour corriger l’astigmatisme avec une netteté constante même en mouvement, la géométrie torique HR garantit un positionnement rapide et un confort respirant durable.',
        descriptionEn:
          'Engineered to correct astigmatism with rock-steady clarity even in motion, HR toric geometry ensures rapid stabilisation and lasting breathable comfort.',
        highlights: [
          { fr: 'Stabilisation rapide pour une vision nette sans fluctuation', en: 'Rapid stabilisation for steady, crisp vision' },
          { fr: 'Matériau silicone-hydrogel haute oxygénation', en: 'High-oxygen silicone hydrogel material' },
          { fr: 'Adaptée au travail sur écran comme au sport', en: 'Suited to both screen work and sports' },
        ],
        href: priority === 'actif' ? '/lentilles-de-contact/hr-1-day-toric' : '/lentilles-de-contact/hr-perfexion-toric',
        image: priority === 'actif' ? '/images/lentilles/hr-1-day-toric.webp' : '/images/lentilles/hr-perfexion-toric.webp',
        companions: [
          { category: 'Alternative douceur', categoryEn: 'Soft Option', name: 'Ophtalmic Sweet Toric', desc: 'Bimensuelle torique haute douceur', descEn: 'Soft bi-weekly toric lens', href: '/lentilles-de-contact/sweet-toric' },
          { category: 'Hydrogel', categoryEn: 'Hydrogel', name: 'Ophtalmic Hydrofeel 55 Toric', desc: 'Hydratation 55 % pour yeux sensibles', descEn: '55% hydration for sensitive eyes', href: '/lentilles-de-contact/hydrofeel-55-toric' },
          { category: 'Entretien', categoryEn: 'Lens Care', name: 'Jazz Essentiel', desc: 'Solution multifonction quotidienne', descEn: 'Daily multipurpose solution', href: '/solutions-dentretien#jazz-essentiel' },
        ],
      };
    }

    if (sub === 'lentilles-rx') {
      return {
        badge: 'Ophtalmic Contactologie · Sur-mesure RX',
        badgeEn: 'Ophtalmic Contactology · Custom RX',
        name: 'Ophtalmic RX Universel Silicone Hydrogel',
        tagline: 'La référence française des lentilles souples sur-mesure.',
        taglineEn: 'The French benchmark for custom-made soft contact lenses.',
        description:
          'Déclinée en sphérique, torique et progressive, la gamme RX Universel répond aux corrections hors normes et aux géométries cornéennes spécifiques avec une précision millimétrée.',
        descriptionEn:
          'Available in spherical, toric and progressive designs, the RX Universel range addresses complex prescriptions and unique corneal geometries with millimetre precision.',
        highlights: [
          { fr: 'Plage de puissances et d’axes exceptionnellement étendue', en: 'Exceptionally wide range of powers and axes' },
          { fr: 'Disponible en Silicone-Hydrogel ou Hydrogel biomimétique', en: 'Available in Silicone Hydrogel or biomimetic Hydrogel' },
          { fr: 'Accompagnement technique dédié pour votre adaptateur', en: 'Dedicated technical support for your fitter' },
        ],
        href: '/lentilles-de-contact/rx-universel-spheric-sih',
        image: '/images/lentilles/rx-universel-spheric-sih.webp',
        companions: [
          { category: 'Astigmatisme RX', categoryEn: 'RX Toric', name: 'RX Universel Toric SiH', desc: 'Sur-mesure torique respirante', descEn: 'Breathable custom toric', href: '/lentilles-de-contact/rx-universel-toric-sih' },
          { category: 'Haute tolérance', categoryEn: 'High Tolerance', name: 'RX Universel Hydrogel', desc: 'Alternative hydrogel sur-mesure', descEn: 'Custom hydrogel option', href: '/lentilles-de-contact/rx-universel-spheric-hydrogel' },
          { category: 'Entretien', categoryEn: 'Lens Care', name: 'Jazz Peroxyde', desc: 'Décontamination en profondeur', descEn: 'Deep peroxide disinfection', href: '/solutions-dentretien' },
        ],
      };
    }

    // unifocal-hd
    return {
      badge: 'Ophtalmic Vision · Unifocal Haute Définition',
      badgeEn: 'Ophtalmic Vision · High-Definition Single Vision',
      name: priority === 'confort' ? 'OSV Energie 2.0' : 'OSV Définition',
      tagline:
        priority === 'confort'
          ? 'Un verre unifocal boosté pour soulager les yeux sollicités toute la journée.'
          : 'La précision Freeform sur toute la surface du verre, sans distorsion.',
      taglineEn:
        priority === 'confort'
          ? 'An enhanced single-vision lens to relieve hard-working eyes all day.'
          : 'Freeform precision across the entire lens surface without distortion.',
      description:
        'Façonné au laboratoire de Villepinte, notre verre unifocal haute définition corrige myopie, hypermétropie et astigmatisme avec un piqué remarquable jusque sur les bords de la monture.',
      descriptionEn:
        'Crafted at our Villepinte laboratory, our high-definition single-vision lens corrects myopia, hyperopia and astigmatism with crisp sharpness right to the frame edges.',
      highlights: [
        { fr: 'Surfaçage Freeform numérique haute résolution', en: 'High-resolution digital Freeform surfacing' },
        { fr: 'Réduction des aberrations périphériques', en: 'Reduced peripheral optical aberrations' },
        { fr: 'Origine France Garantie · Laboratoire de Villepinte', en: 'Origine France Garantie · Villepinte Laboratory' },
      ],
      href: priority === 'confort' ? '/verres-et-montures/osv-energie-20' : '/verres-et-montures/osv-definition',
      image: priority === 'confort' ? '/images/verres/osv-energie-20.webp' : '/images/verres/osv-definition.webp',
      companions: [
        { category: 'Traitement', categoryEn: 'Coating', name: 'Achrome', desc: 'Antireflet ultra-transparent', descEn: 'Ultra-clear anti-reflective', href: '/verres-et-montures/achrome' },
        { category: 'Matériau', categoryEn: 'Material', name: 'Cozylens', desc: 'Confort lumineux & douceur visuelle', descEn: 'Light comfort & visual softness', href: '/verres-et-montures/cozylens' },
        { category: 'Montures', categoryEn: 'Frames', name: 'Collection Binôme', desc: 'Montures françaises exclusives', descEn: 'Exclusive French frames', href: '/verres-et-montures/collection-binome' },
      ],
    };
  }

  // ── 3. ÉCRANS, SOLEIL & CONDUITE ────────────────────────────────────────
  if (need === 'protection') {
    if (sub === 'prot-soleil') {
      return {
        badge: 'Ophtalmic Vision · Filtres Photochromiques',
        badgeEn: 'Ophtalmic Vision · Photochromic Filters',
        name: 'Transitions GEN S',
        tagline: 'Des verres intelligents qui s’adaptent instantanément à chaque lumière.',
        taglineEn: 'Smart lenses that adapt instantaneously to every light condition.',
        description:
          'Parfaitement clairs en intérieur et teintés en quelques secondes au soleil, Transitions GEN S protège vos yeux des UV et de la lumière vive sans jamais changer de lunettes.',
        descriptionEn:
          'Crystal clear indoors and tinted in seconds in sunlight, Transitions GEN S shields your eyes from UV and bright light without ever switching glasses.',
        highlights: [
          { fr: 'Transition clair-foncé ultra-rapide et retour rapide à la transparence', en: 'Ultra-fast darkening and rapid fade-back indoors' },
          { fr: 'Protection 100 % UVA / UVB et confort face aux éblouissements', en: '100% UVA/UVB protection and glare comfort' },
          { fr: 'Disponible sur tous nos verres unifocaux et progressifs', en: 'Available across all single-vision and progressive lenses' },
        ],
        href: '/verres-et-montures/transitions-gen-s',
        image: '/images/verres/transitions-gen-s.webp',
        companions: [
          { category: 'Traitement', categoryEn: 'Coating', name: 'Verso UV', desc: 'Protection UV face interne', descEn: 'Back-surface UV protection', href: '/verres-et-montures/verso-uv' },
          { category: 'Solaire polarisant', categoryEn: 'Polarised Sun', name: 'PolarPlus', desc: 'Filtration maximale des reflets', descEn: 'Maximum glare filtration', href: '/verres-et-montures/polarplus' },
          { category: 'Confort visuel', categoryEn: 'Visual Comfort', name: 'Cozylens', desc: 'Matériau filtre haute douceur', descEn: 'Soft-filtering lens material', href: '/verres-et-montures/cozylens' },
        ],
      };
    }

    if (sub === 'prot-conduite') {
      return {
        badge: 'Ophtalmic Vision · Conduite & Solaire',
        badgeEn: 'Ophtalmic Vision · Driving & Sun',
        name: priority === 'actif' ? 'Drivewear' : 'PolarPlus',
        tagline:
          priority === 'actif'
            ? 'Le verre photochromique polarisant conçu spécifiquement pour la conduite.'
            : 'Des verres solaires polarisants pour supprimer les reflets éblouissants.',
        taglineEn:
          priority === 'actif'
            ? 'The polarised photochromic lens engineered specifically for driving.'
            : 'Polarised sun lenses that eliminate blinding reflections.',
        description:
          'En éliminant les reflets parasites sur la route mouillée, le pare-brise ou l’eau, nos verres polarisants rehaussent les contrastes et sécurisent vos déplacements par tous les temps.',
        descriptionEn:
          'By eliminating harsh reflections off wet roads, windscreens and water, our polarised lenses enhance contrast and make every journey safer in all conditions.',
        highlights: [
          { fr: 'Suppression efficace de l’éblouissement horizontal', en: 'Effective elimination of horizontal glare' },
          { fr: 'Perception accrue des reliefs, distances et contrastes', en: 'Sharper depth, distance and contrast perception' },
          { fr: 'Protection solaire UV intégrale', en: 'Full UV solar protection' },
        ],
        href: priority === 'actif' ? '/verres-et-montures/drivewear' : '/verres-et-montures/polarplus',
        image: priority === 'actif' ? '/images/verres/drivewear.webp' : '/images/verres/polarplus.webp',
        companions: [
          { category: 'Nuit & intérieur', categoryEn: 'Night & Indoor', name: 'Achrome', desc: 'Antireflet haute transparence conduite de nuit', descEn: 'High-clarity night driving anti-reflective', href: '/verres-et-montures/achrome' },
          { category: 'Sur-mesure teinté', categoryEn: 'Custom Tints', name: 'Colorations', desc: 'Palette de teintes solaires sur-mesure', descEn: 'Bespoke sun tint palette', href: '/verres-et-montures/colorations' },
          { category: 'Matériau résistant', categoryEn: 'Resilient Material', name: 'TRILOGY', desc: 'Légèreté et résistance aux chocs', descEn: 'Lightweight impact resistance', href: '/verres-et-montures/trilogy' },
        ],
      };
    }

    if (sub === 'prot-daltonisme') {
      return {
        badge: 'Ophtalmic Vision · Optique Spécialisée',
        badgeEn: 'Ophtalmic Vision · Specialised Optics',
        name: priority === 'confort' ? 'Basse Vision' : 'Colorsee',
        tagline:
          priority === 'confort'
            ? 'Des filtres thérapeutiques sélectifs pour préserver les contrastes.'
            : 'Le verre conçu pour améliorer la perception des couleurs chez les daltoniens.',
        taglineEn:
          priority === 'confort'
            ? 'Selective therapeutic filters to preserve visual contrast.'
            : 'The lens designed to enhance colour perception for colour-blind wearers.',
        description:
          'Développés avec notre expertise optique française, nos verres spécialisés améliorent la distinction des teintes ou protègent les rétines sensibles tout en rehaussant le confort visuel.',
        descriptionEn:
          'Developed with our French optical expertise, our specialised lenses improve colour distinction or shield sensitive retinas while elevating visual comfort.',
        highlights: [
          { fr: 'Filtration spectrale de haute précision', en: 'High-precision spectral filtration' },
          { fr: 'Disponible à votre correction optique', en: 'Available with your prescription' },
          { fr: 'Essai et accompagnement chez nos opticiens partenaires', en: 'Trial and guidance at our partner opticians' },
        ],
        href: priority === 'confort' ? '/verres-et-montures/basse-vision' : '/verres-et-montures/colorsee',
        image: priority === 'confort' ? '/images/verres/basse-vision.webp' : '/images/verres/colorsee.webp',
        companions: [
          { category: 'Complément', categoryEn: 'Companion', name: priority === 'confort' ? 'Colorsee' : 'Basse Vision', desc: priority === 'confort' ? 'Amélioration vision des couleurs' : 'Filtres thérapeutiques sélectifs', descEn: priority === 'confort' ? 'Enhanced colour perception' : 'Selective therapeutic filters', href: priority === 'confort' ? '/verres-et-montures/colorsee' : '/verres-et-montures/basse-vision' },
          { category: 'Micronutrition', categoryEn: 'Micronutrition', name: 'Ophtalmic Santé · Kelior DHA', desc: 'Soutien nutritionnel rétinien', descEn: 'Retinal nutritional support', href: '/sante' },
        ],
      };
    }

    // prot-ecrans
    return {
      badge: 'Ophtalmic Vision · Confort Digital',
      badgeEn: 'Ophtalmic Vision · Digital Comfort',
      name: 'Ophtalmic Eyes 3',
      tagline: 'Une vision spatiale apaisée face aux écrans et à la fatigue visuelle.',
      taglineEn: 'Relaxed spatial vision against screens and digital eye strain.',
      description:
        'Optimisé pour les journées rythmées par les ordinateurs et smartphones, Ophtalmic Eyes 3 soutient l’accommodation naturelle de vos yeux et se marie idéalement au traitement Blufence UV.',
      descriptionEn:
        'Optimised for days shaped by computers and smartphones, Ophtalmic Eyes 3 supports natural eye accommodation and pairs seamlessly with our Blufence UV coating.',
      highlights: [
        { fr: 'Soulage durablement la fatigue visuelle numérique', en: 'Relieves digital visual fatigue long-term' },
        { fr: 'Idéal avec le traitement Blufence UV contre la lumière bleue', en: 'Ideal with Blufence UV blue-light coating' },
        { fr: 'Fabrication française · Laboratoire de Villepinte', en: 'Crafted in France · Villepinte Laboratory' },
      ],
      href: '/verres-et-montures/eyes-3',
      image: '/images/verres/eyes-3.webp',
      companions: [
        { category: 'Traitement clé', categoryEn: 'Key Coating', name: 'Blufence UV', desc: 'Filtration sélective de la lumière bleue', descEn: 'Selective blue-light filtration', href: '/verres-et-montures/blufence-uv' },
        { category: 'Antireflet', categoryEn: 'Anti-Reflective', name: 'Seaclear', desc: 'Effet déperlant & clarté longue durée', descEn: 'Water-repellent & lasting clarity', href: '/verres-et-montures/seaclear' },
        { category: 'Hydratation', categoryEn: 'Hydration', name: 'Ophtalmic Hydrofeel®', desc: 'Apaise les yeux secs devant l’écran', descEn: 'Soothes dry eyes at the screen', href: '/sante#hydrofeel' },
      ],
    };
  }

  // ── 4. MYOPIE DE L'ENFANT ───────────────────────────────────────────────
  if (need === 'myopie-enfant') {
    if (sub === 'myo-lentilles' || sub === 'myo-lentilles-toric') {
      const isToric = sub === 'myo-lentilles-toric';
      return {
        badge: 'Contactologie · Freination Myopique',
        badgeEn: 'Contactology · Myopia Management',
        name: isToric ? 'Ophtalmic RX Universel MyoRelax Toric' : 'Ophtalmic RX Universel MyoRelax',
        tagline: isToric
          ? 'Lentilles souples de freination myopique sur-mesure pour enfants astigmates.'
          : 'Lentilles souples mensuelles de freination myopique sur-mesure.',
        taglineEn: isToric
          ? 'Custom myopia-control soft lenses for astigmatic children.'
          : 'Custom monthly soft contact lenses for myopia management.',
        description:
          'Conçues pour accompagner la croissance visuelle des enfants et adolescents actifs, nos lentilles RX Universel MyoRelax offrent une liberté totale au sport tout en freinant l’évolution de la myopie.',
        descriptionEn:
          'Designed to support the visual growth of active children and teenagers, RX Universel MyoRelax lenses offer total freedom during sports while helping slow myopia progression.',
        highlights: [
          { fr: 'Géométrie optique dédiée à la freination myopique', en: 'Optical geometry dedicated to myopia control' },
          { fr: 'Fabrication sur-mesure adaptée à chaque cornée', en: 'Custom-made fit tailored to every cornea' },
          { fr: 'Suivi encadré par ophtalmologiste et opticien', en: 'Guided follow-up with ophthalmologist & optician' },
        ],
        href: isToric ? '/lentilles-de-contact/rx-universel-myorelax-toric' : '/lentilles-de-contact/rx-universel-myorelax',
        image: isToric ? '/images/lentilles/rx-universel-myorelax-toric.webp' : '/images/lentilles/rx-universel-myorelax.webp',
        companions: [
          { category: 'En lunettes', categoryEn: 'Eyeglasses', name: 'Verres Ophtalmic MyoRelax', desc: 'Relais lunettes au quotidien', descEn: 'Everyday eyeglass companion', href: '/verres-et-montures/ophtalmic-myorelax' },
          { category: 'Entretien doux', categoryEn: 'Gentle Care', name: 'Jazz Essentiel', desc: 'Solution multifonction haute tolérance', descEn: 'High-tolerance multipurpose solution', href: '/solutions-dentretien#jazz-essentiel' },
        ],
      };
    }

    return {
      badge: 'Ophtalmic Vision · Origine France Garantie',
      badgeEn: 'Ophtalmic Vision · Origine France Garantie',
      name: 'Ophtalmic MyoRelax',
      tagline: 'Le verre conçu pour accompagner et freiner la myopie de l’enfant.',
      taglineEn: 'The eyeglass lens designed to support and manage childhood myopia.',
      description:
        'Façonnés au laboratoire de Villepinte, les verres Ophtalmic MyoRelax allient vision nette au centre et défocalisation périphérique douce pour soulager les efforts de près et accompagner la vue des plus jeunes.',
      descriptionEn:
        'Crafted in our Villepinte laboratory, Ophtalmic MyoRelax lenses combine sharp central vision with gentle peripheral defocus to ease near-vision strain and support young wearers.',
      highlights: [
        { fr: 'Technologie de freination myopique non invasive', en: 'Non-invasive myopia management technology' },
        { fr: 'Adaptation immédiate à l’école et aux loisirs', en: 'Effortless adaptation for school and play' },
        { fr: 'Fabrication française · Laboratoire de Villepinte', en: 'Crafted in France · Villepinte Laboratory' },
      ],
      href: '/verres-et-montures/ophtalmic-myorelax',
      image: '/images/verres/ophtalmic-myorelax.webp',
      companions: [
        { category: 'Montures enfant', categoryEn: 'Kids Frames', name: 'La Ptite Collection', desc: 'Montures légères adaptées aux enfants', descEn: 'Lightweight frames tailored for children', href: '/verres-et-montures/la-ptite-collection' },
        { category: 'Résistance chocs', categoryEn: 'Impact Resistant', name: 'Matériau POLY', desc: 'Sécurité maximale pour les jeux & le sport', descEn: 'Maximum safety for play & sports', href: '/verres-et-montures/poly' },
        { category: 'Alternative lentilles', categoryEn: 'Lens Option', name: 'RX Universel MyoRelax', desc: 'Lentilles souples de freination', descEn: 'Soft myopia-control lenses', href: '/lentilles-de-contact/rx-universel-myorelax' },
      ],
    };
  }

  // ── 5. CONFORT EN LENTILLES ─────────────────────────────────────────────
  if (need === 'lentilles') {
    if (sub === 'len-1day') {
      if (priority === 'precision' || priority === 'actif') {
        return {
          badge: 'Ophtalmic Contactologie · Journalières SiH',
          badgeEn: 'Ophtalmic Contactology · Daily Silicone Hydrogel',
          name: 'Ophtalmic HR 1 Day',
          tagline: 'L’oxygénation silicone-hydrogel dans le confort d’une lentille journalière.',
          taglineEn: 'Silicone-hydrogel oxygenation with daily disposable convenience.',
          description:
            'Idéale pour les journées intenses, le sport et les écrans, HR 1 Day offre une haute transmissibilité à l’oxygène avec un filtre UV intégré et aucun entretien.',
          descriptionEn:
            'Ideal for busy days, sports and screens, HR 1 Day offers high oxygen transmissibility with an integrated UV filter and zero maintenance.',
          highlights: [
            { fr: 'Silicone-hydrogel haute respirabilité cornéenne', en: 'High corneal-breathability silicone hydrogel' },
            { fr: 'Filtre UV intégré pour les activités extérieures', en: 'Integrated UV filter for outdoor activities' },
            { fr: 'Existe aussi en Toric et Progressive', en: 'Also available in Toric and Progressive' },
          ],
          href: '/lentilles-de-contact/hr-1-day',
          image: '/images/lentilles/hr-1-day.webp',
          companions: [
            { category: 'Douceur biomimétique', categoryEn: 'Biomimetic Softness', name: 'Sweet 1 Day Spheric', desc: 'Hydratation soyeuse au quotidien', descEn: 'Silky everyday hydration', href: '/lentilles-de-contact/sweet-1-day-spheric' },
            { category: 'Essentiel', categoryEn: 'Essential', name: 'Access 1 Day', desc: 'Journalière accessible & pratique', descEn: 'Accessible, practical daily lens', href: '/lentilles-de-contact/access-1-day' },
          ],
        };
      }
      if (priority === 'essentiel') {
        return {
          badge: 'Ophtalmic Contactologie · Journalières',
          badgeEn: 'Ophtalmic Contactology · Daily Disposables',
          name: 'Ophtalmic Access 1 Day',
          tagline: 'Simplicité, fraîcheur et liberté en lentille journalière.',
          taglineEn: 'Simplicity, freshness and freedom in a daily disposable lens.',
          description:
            'Parfaite pour un port quotidien comme occasionnel (sport, voyages, soirées), Access 1 Day combine manipulation intuitive et confort fiable à prix maîtrisé.',
          descriptionEn:
            'Ideal for both daily and occasional wear (sports, travel, evenings), Access 1 Day combines easy handling with reliable comfort.',
          highlights: [
            { fr: 'Idéale en port quotidien ou en alternance avec des lunettes', en: 'Ideal for daily wear or alternating with glasses' },
            { fr: 'Manipulation simple et pose intuitive', en: 'Simple handling and intuitive insertion' },
            { fr: 'Zéro entretien · Une paire neuve à chaque port', en: 'Zero maintenance · A fresh pair every wear' },
          ],
          href: '/lentilles-de-contact/access-1-day',
          image: '/images/lentilles/access-1-day.webp',
          companions: [
            { category: 'Confort supérieur', categoryEn: 'Superior Comfort', name: 'Sweet 1 Day Spheric', desc: 'Hydratation biomimétique longue durée', descEn: 'Long-lasting biomimetic hydration', href: '/lentilles-de-contact/sweet-1-day-spheric' },
            { category: 'Hydratation', categoryEn: 'Hydration', name: 'Ophtalmic Hydrofeel®', desc: 'Gouttes de confort compatibles lentilles', descEn: 'Lens-compatible comfort drops', href: '/sante#hydrofeel' },
          ],
        };
      }
      return {
        badge: 'Ophtalmic Contactologie · Journalières',
        badgeEn: 'Ophtalmic Contactology · Daily Disposables',
        name: 'Ophtalmic Sweet 1 Day Spheric',
        tagline: 'Douceur immédiate et hydratation prolongée, chaque jour.',
        taglineEn: 'Instant softness and lasting hydration, every single day.',
        description:
          'Conçue pour les yeux sensibles et les journées bien remplies, Sweet 1 Day Spheric associe un matériau hautement hydratant à une sensation naturelle du matin jusqu’au soir.',
        descriptionEn:
          'Designed for sensitive eyes and full days, Sweet 1 Day Spheric pairs a highly hydrating material with a natural feel from morning through night.',
        highlights: [
          { fr: 'Confort hydratant dès la pose et en fin de journée', en: 'Hydrating comfort from insertion through evening' },
          { fr: 'Hygiène parfaite · Une lentille neuve chaque matin', en: 'Perfect hygiene · A fresh lens each morning' },
          { fr: 'Filtre UV intégré', en: 'Built-in UV filter' },
        ],
        href: '/lentilles-de-contact/sweet-1-day-spheric',
        image: '/images/lentilles/sweet-1-day-spheric.webp',
        companions: [
          { category: 'Silicone-Hydrogel', categoryEn: 'Silicone Hydrogel', name: 'Ophtalmic HR 1 Day', desc: 'Haute oxygénation journalière', descEn: 'High-oxygen daily lens', href: '/lentilles-de-contact/hr-1-day' },
          { category: 'Hydratation', categoryEn: 'Hydration', name: 'Ophtalmic Hydrofeel®', desc: 'Confort oculaire sans conservateur', descEn: 'Preservative-free ocular comfort', href: '/sante#hydrofeel' },
        ],
      };
    }

    if (sub === 'len-toric') {
      return {
        badge: 'Ophtalmic Contactologie · Astigmatisme',
        badgeEn: 'Ophtalmic Contactology · Astigmatism',
        name: priority === 'actif' ? 'Ophtalmic HR 1 Day Toric' : 'Ophtalmic HR PerfeXion Toric',
        tagline: 'Vision stable et nette pour les porteurs astigmates.',
        taglineEn: 'Stable, crisp vision for astigmatic wearers.',
        description:
          'Grâce à sa géométrie de stabilisation avancée et son matériau silicone-hydrogel respirant, notre gamme HR Toric maintient une clarté constante dans tous vos mouvements.',
        descriptionEn:
          'With advanced stabilisation geometry and breathable silicone hydrogel, our HR Toric range maintains constant clarity through every movement.',
        highlights: [
          { fr: 'Stabilisation rapide et axe optique constant', en: 'Rapid stabilisation and steady optical axis' },
          { fr: 'Respirabilité élevée pour les longues journées', en: 'High breathability for long days' },
          { fr: 'Disponible en journalière, mensuelle et sur-mesure RX', en: 'Available in daily, monthly and custom RX' },
        ],
        href: priority === 'actif' ? '/lentilles-de-contact/hr-1-day-toric' : '/lentilles-de-contact/hr-perfexion-toric',
        image: priority === 'actif' ? '/images/lentilles/hr-1-day-toric.webp' : '/images/lentilles/hr-perfexion-toric.webp',
        companions: [
          { category: 'Mensuelle douceur', categoryEn: 'Soft Monthly', name: 'Sweet Toric', desc: 'Confort hydratant mensuel', descEn: 'Hydrating monthly comfort', href: '/lentilles-de-contact/sweet-toric' },
          { category: 'Hydrogel', categoryEn: 'Hydrogel', name: 'Ophtalmic Hydrofeel 55 Toric', desc: 'Haute teneur en eau', descEn: 'High water content', href: '/lentilles-de-contact/hydrofeel-55-toric' },
          { category: 'Entretien', categoryEn: 'Lens Care', name: 'Jazz Essentiel', desc: 'Solution multifonction dédiée', descEn: 'Dedicated multipurpose solution', href: '/solutions-dentretien#jazz-essentiel' },
        ],
      };
    }

    if (sub === 'len-rx') {
      return {
        badge: 'Ophtalmic Contactologie · Sur-mesure RX',
        badgeEn: 'Ophtalmic Contactology · Custom RX',
        name: 'Ophtalmic RX Universel Silicone Hydrogel',
        tagline: 'Le sur-mesure français pour toutes les géométries cornéennes.',
        taglineEn: 'French custom-made contactology for every corneal geometry.',
        description:
          'Disponible en sphérique, torique, progressive et torique progressive, RX Universel offre une précision d’adaptation inégalée pour les fortes corrections ou paramètres spécifiques.',
        descriptionEn:
          'Available in spherical, toric, progressive and toric progressive, RX Universel offers unmatched fitting precision for high prescriptions and unique parameters.',
        highlights: [
          { fr: 'Large choix de rayons, diamètres et puissances', en: 'Wide choice of base curves, diameters and powers' },
          { fr: 'Silicone-hydrogel haute perméabilité ou hydrogel doux', en: 'High-permeability silicone hydrogel or soft hydrogel' },
          { fr: 'Expertise contactologique Ophtalmic depuis 1986', en: 'Ophtalmic contactology expertise since 1986' },
        ],
        href: '/lentilles-de-contact/rx-universel-spheric-sih',
        image: '/images/lentilles/rx-universel-spheric-sih.webp',
        companions: [
          { category: 'Torique RX', categoryEn: 'RX Toric', name: 'HR PerfeXion RX Toric', desc: 'Astigmatisme complexe haute respirabilité', descEn: 'High-breathability complex astigmatism', href: '/lentilles-de-contact/hr-perfexion-rx-toric' },
          { category: 'Hydrogel RX', categoryEn: 'RX Hydrogel', name: 'RX Universel Hydrogel', desc: 'Version hydrogel haute douceur', descEn: 'Soft hydrogel version', href: '/lentilles-de-contact/rx-universel-spheric-hydrogel' },
          { category: 'Entretien', categoryEn: 'Lens Care', name: 'Jazz Peroxyde', desc: 'Décontamination haute sécurité', descEn: 'High-safety peroxide care', href: '/solutions-dentretien' },
        ],
      };
    }

    // len-mensuelle
    return {
      badge: 'Ophtalmic Contactologie · Mensuelles SiH',
      badgeEn: 'Ophtalmic Contactology · Monthly Silicone Hydrogel',
      name: priority === 'confort' ? 'Ophtalmic Sweet Spheric' : 'Ophtalmic HR PerfeXion Spheric',
      tagline:
        priority === 'confort'
          ? 'La mensuelle pensée pour une hydratation soyeuse toute la journée.'
          : 'Silicone-hydrogel mensuelle d’exception pour une oxygénation optimale.',
      taglineEn:
        priority === 'confort'
          ? 'The monthly lens crafted for silky all-day hydration.'
          : 'Exceptional monthly silicone hydrogel for optimal oxygenation.',
      description:
        'Alliant confort longue durée, optique haute définition et respect de la santé cornéenne, notre gamme mensuelle s’adapte au rythme des porteurs réguliers.',
      descriptionEn:
        'Combining long-lasting comfort, high-definition optics and corneal health, our monthly range adapts effortlessly to regular wearers.',
      highlights: [
        { fr: 'Confort constant du premier au dernier jour du mois', en: 'Consistent comfort from day one to day thirty' },
        { fr: 'Vision haute définition de jour comme de nuit', en: 'High-definition vision day and night' },
        { fr: 'Synergie idéale avec la solution Jazz Essentiel', en: 'Ideal synergy with Jazz Essentiel solution' },
      ],
      href: priority === 'confort' ? '/lentilles-de-contact/sweet-spheric' : '/lentilles-de-contact/hr-perfexion-spheric',
      image: priority === 'confort' ? '/images/lentilles/sweet-spheric.webp' : '/images/lentilles/hr-perfexion-spheric.webp',
      companions: [
        { category: 'Entretien', categoryEn: 'Lens Care', name: 'Jazz Essentiel', desc: 'Nettoyage, rinçage & hydratation', descEn: 'Cleansing, rinsing & hydration', href: '/solutions-dentretien#jazz-essentiel' },
        { category: 'Hydrogel', categoryEn: 'Hydrogel', name: 'Ophtalmic Hydrofeel 55 Aspheric', desc: 'Teneur en eau 55 % haute tolérance', descEn: '55% water content high tolerance', href: '/lentilles-de-contact/hydrofeel-55-aspheric' },
        { category: 'Bi-mensuelle', categoryEn: 'Bi-Weekly', name: 'Ophtalmic Max2+', desc: 'Renouvellement bi-mensuel', descEn: 'Bi-weekly replacement', href: '/lentilles-de-contact/max2-plus' },
      ],
    };
  }

  // ── 6. SÉCHERESSE & SANTÉ OCULAIRE ──────────────────────────────────────
  if (sub === 'sante-rexon') {
    return {
      badge: 'Ophtalmic Intelligence System · Technologie QMR',
      badgeEn: 'Ophtalmic Intelligence System · QMR Technology',
      name: 'RexonEye®',
      tagline: 'La résonance non invasive contre la sécheresse oculaire.',
      taglineEn: 'Non-invasive resonance against dry eye syndrome.',
      description:
        'Distribué officiellement en France par Ophtalmic Intelligence System, le dispositif médical CE RexonEye® propose en cabinet une prise en charge douce et indolore de la sécheresse oculaire par technologie QMR.',
      descriptionEn:
        'Officially distributed in France by Ophtalmic Intelligence System, the CE medical device RexonEye® provides gentle, painless in-office dry eye care powered by QMR technology.',
      highlights: [
        { fr: 'Protocole non invasif et indolore en cabinet spécialisé', en: 'Non-invasive, painless in-office protocol' },
        { fr: 'Technologie brevetée de Résonance Moléculaire Quantique', en: 'Patented Quantum Molecular Resonance technology' },
        { fr: 'Complémentaire des soins quotidiens Ophtalmic Hydrofeel®', en: 'Complements daily Ophtalmic Hydrofeel® care' },
      ],
      href: '/instruments#rexon-eye',
      image: '/images/ois/rexon-eye-poster.webp',
      companions: [
        { category: 'Relais domicile', categoryEn: 'Home Care', name: 'Ophtalmic Hydrofeel®', desc: 'Gouttes sans conservateur & lingettes', descEn: 'Preservative-free drops & wipes', href: '/sante#hydrofeel' },
        { category: 'Micronutrition', categoryEn: 'Micronutrition', name: 'Ophtalmic Santé · Kelior DHA', desc: 'Soutien lipidique & confort lacrymal', descEn: 'Lipid & tear-film nutritional support', href: '/sante' },
      ],
    };
  }

  if (sub === 'sante-entretien') {
    return {
      badge: 'Ophtalmic Contactologie · Entretien',
      badgeEn: 'Ophtalmic Contactology · Lens Care',
      name: priority === 'precision' ? 'Ophtalmic Jazz Peroxyde' : 'Ophtalmic Jazz Essentiel',
      tagline:
        priority === 'precision'
          ? 'Décontamination en profondeur sans conservateur pour une pureté absolue.'
          : 'La solution multifonction tout-en-un respectueuse des yeux sensibles.',
      taglineEn:
        priority === 'precision'
          ? 'Preservative-free deep disinfection for absolute purity.'
          : 'The all-in-one multipurpose solution gentle on sensitive eyes.',
      description:
        'Formulée pour préserver la mouillabilité des lentilles souples et le confort cornéen, la gamme Jazz nettoie, décontamine et hydrate vos lentilles jour après jour.',
      descriptionEn:
        'Formulated to preserve soft lens wettability and corneal comfort, the Jazz range cleanses, disinfects and hydrates your lenses day after day.',
      highlights: [
        { fr: 'Haute tolérance pour porteurs aux yeux sensibles', en: 'High tolerance for wearers with sensitive eyes' },
        { fr: 'Préserve la clarté et la souplesse des lentilles', en: 'Preserves lens clarity and softness' },
        { fr: 'Compatible silicone-hydrogel et hydrogel', en: 'Compatible with silicone hydrogel and hydrogel' },
      ],
      href: '/solutions-dentretien#jazz-essentiel',
      image: priority === 'precision' ? '/images/solutions/jazz-peroxyde-studio.webp' : '/images/solutions/jazz-essentiel-studio.webp',
      companions: [
        { category: 'Hydratation', categoryEn: 'Hydration', name: 'Ophtalmic Hydrofeel®', desc: 'Gouttes compatibles port de lentilles', descEn: 'Contact lens compatible drops', href: '/sante#hydrofeel' },
        { category: 'Lentilles mensuelles', categoryEn: 'Monthly Lenses', name: 'HR PerfeXion', desc: 'Silicone-hydrogel haute respirabilité', descEn: 'High-breathability silicone hydrogel', href: '/lentilles-de-contact/hr-perfexion-spheric' },
      ],
    };
  }

  if (sub === 'sante-micro') {
    return {
      badge: 'Ophtalmic Santé · Micronutrition Oculaire',
      badgeEn: 'Ophtalmic Santé · Ocular Micronutrition',
      name: 'Ophtalmic Kelior DHA & Hydrofeel® Larmes',
      tagline: 'Des formules scientifiques ciblées pour nourrir et protéger vos yeux.',
      taglineEn: 'Science-backed formulas designed to nourish and protect your eyes.',
      description:
        'Appuyée sur les études de référence en santé oculaire (AREDS), notre gamme micronutrition associe DHA d’origine 100 % végétale, lutéine, zéaxanthine et antioxydants essentiels.',
      descriptionEn:
        'Grounded in landmark ocular health studies (AREDS), our micronutrition range combines 100% plant-based DHA, lutein, zeaxanthin and essential antioxidants.',
      highlights: [
        { fr: 'Formules scientifiques dosées avec précision', en: 'Precisely dosed science-backed formulas' },
        { fr: 'DHA micro-algues & capsule végétale (Hydrofeel® Larmes)', en: 'Micro-algae DHA & plant capsule (Hydrofeel® Larmes)' },
        { fr: 'Disponible en pharmacie et chez les opticiens partenaires', en: 'Available in pharmacies and partner opticians' },
      ],
      href: '/sante',
      image: '/images/sante/kelior-hydrofeel-duo.webp',
      companions: [
        { category: 'Gouttes hydratantes', categoryEn: 'Hydrating Drops', name: 'Ophtalmic Hydrofeel®', desc: 'Hydratation sans conservateur', descEn: 'Preservative-free hydration', href: '/sante#hydrofeel' },
        { category: 'Protection écran', categoryEn: 'Screen Shield', name: 'Blufence UV', desc: 'Filtration lumière bleue sur verres', descEn: 'Blue-light lens filtration', href: '/verres-et-montures/blufence-uv' },
      ],
    };
  }

  // sante-hydratation (default)
  return {
    badge: 'Ophtalmic Santé · Hydratation & Confort',
    badgeEn: 'Ophtalmic Santé · Hydration & Comfort',
    name: 'Ophtalmic Hydrofeel®',
    tagline: 'Hydratation oculaire sans conservateur et soin quotidien des paupières.',
    taglineEn: 'Preservative-free ocular hydration and daily eyelid care.',
    description:
      'Formulé pour apaiser durablement les yeux secs, fatigués ou exposés aux écrans et à la climatisation, le protocole Ophtalmic Hydrofeel® associe gouttes hydratantes sans conservateur, lingettes palpébrales et micronutrition.',
    descriptionEn:
      'Formulated to deliver lasting relief for dry, tired eyes exposed to screens and air conditioning, the Ophtalmic Hydrofeel® protocol combines preservative-free drops, eyelid wipes and micronutrition.',
    highlights: [
      { fr: 'Formules sans conservateur haute tolérance', en: 'High-tolerance preservative-free formulas' },
      { fr: 'Compatible avec le port de lentilles de contact', en: 'Compatible with contact lens wear' },
      { fr: 'Complémentaire d’une prise en charge RexonEye® en cabinet', en: 'Complements in-office RexonEye® care' },
    ],
    href: '/sante#hydrofeel',
    image: '/images/sante/hydrofeel-gouttes-studio.webp',
    companions: [
      { category: 'En cabinet', categoryEn: 'In-Office', name: 'RexonEye® (QMR)', desc: 'Traitement non invasif de la sécheresse oculaire', descEn: 'Non-invasive dry eye treatment', href: '/instruments#rexon-eye' },
      { category: 'Micronutrition', categoryEn: 'Micronutrition', name: 'Kelior DHA', desc: 'Soutien nutritionnel oculaire', descEn: 'Ocular nutritional support', href: '/sante' },
      { category: 'Entretien lentilles', categoryEn: 'Lens Care', name: 'Jazz Essentiel', desc: 'Solution multifonction haute douceur', descEn: 'Gentle multipurpose solution', href: '/solutions-dentretien#jazz-essentiel' },
    ],
  };
}

export function VisualAdvisorSection({ onNavigateTo, standalone = false }: VisualAdvisorSectionProps) {
  const { t } = useLocale();
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [need, setNeed] = useState<NeedId | null>(null);
  const [sub, setSub] = useState<string | null>(null);
  const [priority, setPriority] = useState<PriorityId | null>(null);
  const isFirstStepRender = useRef(true);

  useEffect(() => {
    if (isFirstStepRender.current) {
      isFirstStepRender.current = false;
      return;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
    document.documentElement.scrollTop = 0;
  }, [step]);

  const needs: { id: NeedId; title: string; desc: string; icon: ReactNode }[] = [
    {
      id: 'presbytie',
      title: t('Voir net de près comme de loin', 'See clearly near and far'),
      desc: t('Lecture, écrans et vision lointaine sans changer de lunettes', 'Reading, screens and distance without switching glasses'),
      icon: ICONS.eye,
    },
    {
      id: 'correction',
      title: t('Corriger ma vue au quotidien', 'Correct my everyday vision'),
      desc: t('Voir net de loin ou de près, verres fins ou lentilles adaptées', 'Clear distance or near vision, thin lenses or tailored contacts'),
      icon: ICONS.glasses,
    },
    {
      id: 'protection',
      title: t('Protéger mes yeux', 'Protect my eyes'),
      desc: t('Fatigue devant les écrans, soleil, conduite ou éblouissements', 'Screen fatigue, sunlight, driving or harsh glare'),
      icon: ICONS.sun,
    },
    {
      id: 'myopie-enfant',
      title: t('Protéger la vue de mon enfant', 'Protect my child’s vision'),
      desc: t('Accompagner et ralentir l’évolution de la myopie', 'Support and help slow down myopia progression'),
      icon: ICONS.shield,
    },
    {
      id: 'lentilles',
      title: t('Porter des lentilles confortables', 'Wear comfortable contact lenses'),
      desc: t('Au quotidien, pour le sport ou en alternance avec des lunettes', 'Every day, for sports or alternating with glasses'),
      icon: ICONS.lens,
    },
    {
      id: 'sante',
      title: t('Apaiser mes yeux secs ou fatigués', 'Soothe dry or tired eyes'),
      desc: t('Hydratation douce, bien-être oculaire et entretien des lentilles', 'Gentle hydration, ocular comfort and lens care'),
      icon: ICONS.drop,
    },
  ];

  const subOptions = need ? SUB_OPTIONS_BY_NEED[need] : [];

  const priorities: { id: PriorityId; title: string; desc: string; icon: ReactNode }[] = [
    {
      id: 'precision',
      title: t('Une précision sur-mesure', 'Tailored precision'),
      desc: t('La meilleure qualité de vision possible, adaptée à votre regard', 'The sharpest possible vision, tailored to your eyes'),
      icon: ICONS.target,
    },
    {
      id: 'confort',
      title: t('Un confort tout en douceur', 'Gentle all-day comfort'),
      desc: t('Idéal pour les yeux sensibles et les longues journées', 'Ideal for sensitive eyes and long days'),
      icon: ICONS.heart,
    },
    {
      id: 'actif',
      title: t('Une protection pour bouger et travailler', 'Protection for work and life'),
      desc: t('Écrans, soleil, conduite et activités en plein air', 'Screens, sunlight, driving and outdoor activities'),
      icon: ICONS.sun,
    },
    {
      id: 'essentiel',
      title: t('La simplicité au quotidien', 'Everyday simplicity'),
      desc: t('Facile à vivre, efficace et sans contrainte', 'Easy to live with, reliable and effortless'),
      icon: ICONS.spark,
    },
  ];

  const recommendation = useMemo(() => {
    if (!need || !sub || !priority) return null;
    return resolveRecommendation(need, sub, priority);
  }, [need, sub, priority]);

  const progressPct = step === 1 ? 33 : step === 2 ? 66 : 100;

  const handleReset = () => {
    setStep(1);
    setNeed(null);
    setSub(null);
    setPriority(null);
  };

  return (
    <section
      id="trouver-ma-solution"
      data-header-theme="dark"
      className={`section-dark advisor-fullscreen ${standalone ? 'advisor-section--standalone' : ''}`}
      aria-labelledby="advisor-question-heading"
    >
      <div className="advisor-wizard-glow" aria-hidden="true" />

      <div className="advisor-bar-track" aria-hidden="true">
        <div className="advisor-bar-fill" style={{ width: `${progressPct}%` }} />
      </div>

      <div className="shell advisor-fs-inner">
        {/* Step 1 */}
        {step === 1 && (
          <div key="step-1" className="advisor-stage">
            <div className="advisor-stage-head advisor-stage-head--center">
              <h1 id="advisor-question-heading" className="advisor-question">
                {t('De quoi vos yeux ont-ils ', 'What do your eyes ')}
                <em>{t('besoin aujourd’hui ?', 'need today?')}</em>
              </h1>
              <span className="advisor-head-rule" aria-hidden="true" />
            </div>
            <div className="advisor-options advisor-options--2">
              {needs.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  className={`advisor-option ${need === opt.id ? 'is-selected' : ''}`}
                  onClick={() => {
                    setNeed(opt.id);
                    setSub(null);
                    setStep(2);
                  }}
                >
                  <strong>{opt.title}</strong>
                  <em aria-hidden="true">→</em>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 2 — Dynamic per need */}
        {step === 2 && (
          <div key={`step-2-${need}`} className="advisor-stage">
            <div className="advisor-stage-head advisor-stage-head--center">
              <div className="advisor-fs-nav">
                <button type="button" className="advisor-back-btn" onClick={() => setStep(1)}>
                  ← {t('Retour', 'Back')}
                </button>
              </div>
              <h1 id="advisor-question-heading" className="advisor-question">
                {t('Que préférez-vous ', 'What feels best ')}
                <em>{t('au quotidien ?', 'in your daily life?')}</em>
              </h1>
              <span className="advisor-head-rule" aria-hidden="true" />
            </div>
            <div className="advisor-options advisor-options--2">
              {subOptions.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  className={`advisor-option ${sub === opt.id ? 'is-selected' : ''}`}
                  onClick={() => {
                    setSub(opt.id);
                    setStep(3);
                  }}
                >
                  <strong>{t(opt.title, opt.titleEn)}</strong>
                  <em aria-hidden="true">→</em>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 3 */}
        {step === 3 && (
          <div key="step-3" className="advisor-stage">
            <div className="advisor-stage-head advisor-stage-head--center">
              <div className="advisor-fs-nav">
                <button type="button" className="advisor-back-btn" onClick={() => setStep(2)}>
                  ← {t('Retour', 'Back')}
                </button>
              </div>
              <h1 id="advisor-question-heading" className="advisor-question">
                {t('Qu’est-ce qui compte ', 'What matters ')}
                <em>{t('le plus pour vous ?', 'most to you?')}</em>
              </h1>
              <span className="advisor-head-rule" aria-hidden="true" />
            </div>
            <div className="advisor-options advisor-options--2">
              {priorities.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  className={`advisor-option ${priority === opt.id ? 'is-selected' : ''}`}
                  onClick={() => {
                    setPriority(opt.id);
                    setStep(4);
                  }}
                >
                  <strong>{opt.title}</strong>
                  <em aria-hidden="true">→</em>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 4: Full-Catalog Personalized Recommendation */}
        {step === 4 && recommendation && (
          <div key="step-4" className="advisor-stage">
            <div className="advisor-result">
              <div
                className={`advisor-result-media ${
                  recommendation.image === '/images/verres/ophtalmic-myorelax.webp'
                    ? 'advisor-result-media--light'
                    : ''
                }`}
              >
                <img src={recommendation.image} alt={recommendation.name} />
              </div>

              <div className="advisor-result-body">
                <span className="advisor-result-badge">
                  {t(recommendation.badge, recommendation.badgeEn)}
                </span>
                <h1 id="advisor-question-heading" className="advisor-result-name">
                  {recommendation.name}
                </h1>
                <p className="advisor-result-tagline">
                  {t(recommendation.tagline, recommendation.taglineEn)}
                </p>
                <p className="advisor-result-desc">
                  {t(recommendation.description, recommendation.descriptionEn)}
                </p>

                <ul className="advisor-result-points">
                  {recommendation.highlights.map((pt, i) => (
                    <li key={i}>{t(pt.fr, pt.en)}</li>
                  ))}
                </ul>

                <div className="advisor-result-actions">
                  <button
                    type="button"
                    className="cta-luxury"
                    onClick={() => onNavigateTo(recommendation.href)}
                  >
                    <span>{t('Découvrir la fiche produit', 'View product sheet')}</span>
                    <span className="cta-arrow" aria-hidden="true">→</span>
                  </button>
                  <button
                    type="button"
                    className="btn-lux btn-lux-ghost-light"
                    onClick={() => onNavigateTo('/opticiens-partenaires')}
                  >
                    {t('Trouver un opticien partenaire →', 'Find a partner optician →')}
                  </button>
                </div>
              </div>
            </div>

            {/* Associated / Complementary Catalog Products */}
            {recommendation.companions.length > 0 && (
              <div className="advisor-companions">
                <div className="advisor-companions-head">
                  <span>{t('Compléments & alternatives de la gamme Ophtalmic', 'Complementary & alternative Ophtalmic solutions')}</span>
                  <button type="button" className="advisor-reset-btn" onClick={handleReset}>
                    ↺ {t('Nouveau diagnostic', 'Start over')}
                  </button>
                </div>
                <div className="advisor-companions-grid">
                  {recommendation.companions.map((comp) => (
                    <button
                      key={`${comp.name}-${comp.href}`}
                      type="button"
                      className="advisor-comp-card"
                      onClick={() => onNavigateTo(comp.href)}
                    >
                      <span className="advisor-comp-cat">{t(comp.category, comp.categoryEn)}</span>
                      <strong>{comp.name}</strong>
                      <span className="advisor-comp-desc">{t(comp.desc, comp.descEn)}</span>
                      <em aria-hidden="true">→</em>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        <p className="advisor-disclaimer">
          {t(
            'Ce guide a une vocation purement indicative et informative. Il ne constitue pas un avis médical et ne remplace en aucun cas un examen de la vue réalisé par un ophtalmologiste ni le conseil personnalisé de votre opticien.',
            'This guide is provided for informational and indicative purposes only. It does not constitute medical advice and is no substitute for an eye examination by an ophthalmologist or personalised guidance from your optician.'
          )}
        </p>
      </div>
    </section>
  );
}

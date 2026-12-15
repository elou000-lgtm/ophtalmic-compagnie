export interface BookCasePage {
  id: string;
  productId: string;
  chapterNum: string;
  familyFr: string;
  familyEn: string;
  title: string;
  subtitleFr: string;
  subtitleEn: string;
  specBadge: string;
  boxImage: string;
  videoSrc: string;
  accent: string;
  bgDark: string;
  bgLight: string;
}

export interface BookSpreadData {
  id: string;
  labelFr: string;
  labelEn: string;
  left: BookCasePage;
  right: BookCasePage;
}

export const LENS_BOOK_SPREADS: BookSpreadData[] = [
  {
    id: 'hr-perfexion',
    labelFr: 'HR PerfeXion',
    labelEn: 'HR PerfeXion',
    left: {
      id: 'hr-perfexion-spheric',
      productId: 'hr-perfexion-spheric',
      chapterNum: '01',
      familyFr: 'MENSUELLE SILICONE-HYDROGEL',
      familyEn: 'MONTHLY SILICONE-HYDROGEL',
      title: 'HR PerfeXion Spheric',
      subtitleFr: 'Haute oxygénation · Hydratation longue durée',
      subtitleEn: 'High oxygenation · Long-lasting hydration',
      specBadge: 'Dk/t 140 · Hydrophilie 48 %',
      boxImage: '/images/lentilles/hr-perfexion-spheric.webp',
      videoSrc: '/videos/perfexion.mp4',
      accent: '#4ea8de',
      bgDark: '#0b1824',
      bgLight: '#17364e',
    },
    right: {
      id: 'hr-perfexion-progressive',
      productId: 'hr-perfexion-progressive',
      chapterNum: '01B',
      familyFr: 'PRESBYTIE HAUTE RÉSOLUTION',
      familyEn: 'HIGH-RESOLUTION PRESBYOPIA',
      title: 'HR PerfeXion Progressive',
      subtitleFr: 'Vision fluide de près, intermédiaire et de loin',
      subtitleEn: 'Seamless near, intermediate and distance vision',
      specBadge: 'Mensuelle · Filtre UV',
      boxImage: '/images/lentilles/hr-perfexion-progressive.webp',
      videoSrc: '/videos/perfexion.mp4',
      accent: '#7cc6fe',
      bgDark: '#0d1b2a',
      bgLight: '#1b3b5c',
    },
  },
  {
    id: 'rx-universel',
    labelFr: 'RX Universel',
    labelEn: 'RX Universel',
    left: {
      id: 'rx-universel-spheric-sih',
      productId: 'rx-universel-spheric-sih',
      chapterNum: '02',
      familyFr: 'SUR-MESURE HAUTE PRÉCISION',
      familyEn: 'BESPOKE HIGH-PRECISION RX',
      title: 'RX Universel SiH',
      subtitleFr: 'Paramètres étendus pour géométries cornéennes uniques',
      subtitleEn: 'Extended parameters for unique corneal geometries',
      specBadge: 'Trimestrielle · Sur-mesure',
      boxImage: '/images/lentilles/rx-universel-spheric-sih.webp',
      videoSrc: '/videos/rx-universel.mp4',
      accent: '#d6c193',
      bgDark: '#161412',
      bgLight: '#2c2620',
    },
    right: {
      id: 'rx-universel-toric-progressive-sih',
      productId: 'rx-universel-toric-progressive-sih',
      chapterNum: '02B',
      familyFr: 'TORIQUE PROGRESSIVE RX',
      familyEn: 'TORIC PROGRESSIVE RX',
      title: 'RX Toric Progressive',
      subtitleFr: 'Astigmatisme & presbytie sans compromis',
      subtitleEn: 'Astigmatism & presbyopia without compromise',
      specBadge: 'Silicone-Hydrogel · Fabrication FR',
      boxImage: '/images/lentilles/rx-universel-toric-progressive-sih.webp',
      videoSrc: '/videos/rx-universel.mp4',
      accent: '#e0ca98',
      bgDark: '#121316',
      bgLight: '#252830',
    },
  },
  {
    id: 'myorelax',
    labelFr: 'RX MyoRelax',
    labelEn: 'RX MyoRelax',
    left: {
      id: 'rx-universel-myorelax',
      productId: 'rx-universel-myorelax',
      chapterNum: '03',
      familyFr: 'FREINATION DE LA MYOPIE',
      familyEn: 'MYOPIA MANAGEMENT',
      title: 'RX Universel MyoRelax',
      subtitleFr: 'Défocalisation périphérique sur mesure pour l’enfant',
      subtitleEn: 'Bespoke peripheral defocus for pediatric myopia control',
      specBadge: 'Trimestrielle · Contrôle myopique',
      boxImage: '/images/lentilles/rx-universel-myorelax.webp',
      videoSrc: '/videos/myorelax.mp4',
      accent: '#52b788',
      bgDark: '#0b1d17',
      bgLight: '#153a2e',
    },
    right: {
      id: 'rx-universel-myorelax-toric',
      productId: 'rx-universel-myorelax-toric',
      chapterNum: '03B',
      familyFr: 'FREINATION ASTIGMATE',
      familyEn: 'ASTIGMATIC MYOPIA CONTROL',
      title: 'RX MyoRelax Toric',
      subtitleFr: 'Stabilité axiale et accompagnement clinique dédié',
      subtitleEn: 'Axial stability with dedicated clinical follow-up',
      specBadge: 'Sur-mesure · Suivi ophtalmologiste',
      boxImage: '/images/lentilles/rx-universel-myorelax-toric.webp',
      videoSrc: '/videos/myorelax.mp4',
      accent: '#74c69d',
      bgDark: '#0d1f1b',
      bgLight: '#194037',
    },
  },
  {
    id: 'sweet-hr1day',
    labelFr: 'Sweet & HR 1 Day',
    labelEn: 'Sweet & HR 1 Day',
    left: {
      id: 'sweet-spheric',
      productId: 'sweet-spheric',
      chapterNum: '04',
      familyFr: 'HYDROGEL BIOMIMÉTIQUE',
      familyEn: 'BIOMIMETIC HYDROGEL',
      title: 'Ophtalmic Sweet',
      subtitleFr: 'Douceur naturelle et tolérance remarquable',
      subtitleEn: 'Natural softness and remarkable ocular tolerance',
      specBadge: 'Mensuelle · Acide hyaluronique',
      boxImage: '/images/lentilles/sweet-spheric.webp',
      videoSrc: '/videos/3gammes.mp4',
      accent: '#e07a9a',
      bgDark: '#1f1018',
      bgLight: '#3c1e2e',
    },
    right: {
      id: 'hr-1-day',
      productId: 'hr-1-day',
      chapterNum: '04B',
      familyFr: 'JOURNALIÈRE 3E GÉNÉRATION',
      familyEn: '3RD-GEN DAILY DISPOSABLE',
      title: 'Ophtalmic HR 1 Day',
      subtitleFr: 'Fraîcheur quotidienne et oxygénation optimale',
      subtitleEn: 'Everyday freshness with optimal oxygenation',
      specBadge: 'Journalière · Silicone-Hydrogel',
      boxImage: '/images/lentilles/hr-1-day.webp',
      videoSrc: '/videos/3gammes.mp4',
      accent: '#56cfe1',
      bgDark: '#0b1c22',
      bgLight: '#153a46',
    },
  },
  {
    id: 'hydrofeel-essentiels',
    labelFr: 'Hydrofeel 55 & SRT',
    labelEn: 'Hydrofeel 55 & SRT',
    left: {
      id: 'hydrofeel-55-aspheric',
      productId: 'hydrofeel-55-aspheric',
      chapterNum: '05',
      familyFr: 'HAUTE HYDRATATION 55 %',
      familyEn: 'HIGH HYDRATION 55%',
      title: 'Hydrofeel 55 Aspheric',
      subtitleFr: 'Confort hydratant continu et géométrie asphérique',
      subtitleEn: 'Continuous hydrating comfort & aspheric precision',
      specBadge: 'Mensuelle · Hydrophilie 55 %',
      boxImage: '/images/lentilles/hydrofeel-55-aspheric.webp',
      videoSrc: '/videos/hydrofeel-vertical.mp4',
      accent: '#48cae4',
      bgDark: '#0a1924',
      bgLight: '#13354c',
    },
    right: {
      id: 'srt-spheric',
      productId: 'srt-spheric',
      chapterNum: '05B',
      familyFr: 'ESSENTIELS & ENTRETIEN',
      familyEn: 'ESSENTIALS & LENS CARE',
      title: 'Ophtalmic SRT Spheric',
      subtitleFr: 'Fiabilité éprouvée et compatibilité gamme Jazz',
      subtitleEn: 'Proven reliability paired with Jazz care solutions',
      specBadge: 'Trimestrielle · Confort durable',
      boxImage: '/images/lentilles/srt-spheric.webp',
      videoSrc: '/videos/jazz-essentiel.mp4',
      accent: '#c9a96e',
      bgDark: '#171512',
      bgLight: '#2e2922',
    },
  },
];

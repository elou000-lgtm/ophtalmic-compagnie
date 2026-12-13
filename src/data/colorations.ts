export interface ColorSwatch {
  name: string;
  image: string;
  hex: string;
}

export interface ColorGroup {
  titleFr: string;
  titleEn?: string;
  noteFr?: string;
  noteEn?: string;
  swatches: ColorSwatch[];
}

export interface FrameSwatchItem {
  name: string;
  frameImage: string;
  swatchImage: string;
  recommendedBase?: string;
  hex: string;
}

export type ColorCollectionId =
  | 'classiques'
  | 'degrades'
  | 'bi-degrades'
  | 'cocktails'
  | 'styles'
  | 'flashs'
  | 'photochromiques';

export interface ColorCollectionMeta {
  id: ColorCollectionId;
  index: string;
  labelFr: string;
  labelEn: string;
  taglineFr: string;
  taglineEn: string;
  descriptionFr: string;
  descriptionEn: string;
  count: number;
  previewImage: string;
  accentHex: string;
  heroImage: string;
  heroVideo?: string;
  secondaryImage?: string;
}

export const COLOR_COLLECTIONS_META: ColorCollectionMeta[] = [
  {
    id: 'classiques',
    index: '01',
    labelFr: 'Les Classiques',
    labelEn: 'Classics',
    taglineFr: 'Osez le classique',
    taglineEn: 'Timeless precision',
    descriptionFr:
      'Notre large choix de colorations unies, disponible sur tous les matériaux de la gamme, même en fort indice, des catégories 0 à 4.',
    descriptionEn:
      'Our complete palette of solid tints, available across all lens materials including high-index, from categories 0 to 4.',
    count: 39,
    previewImage: '/images/colorations/les-classiques/brun-3-.png',
    accentHex: '#9c6b43',
    heroImage: '/images/colorations/editorial/classiques-hero.jpg',
    heroVideo: '/videos/colorations/classiques.mp4',
  },
  {
    id: 'degrades',
    index: '02',
    labelFr: 'Les Dégradés',
    labelEn: 'Gradients',
    taglineFr: 'Choisissez votre nuance',
    taglineEn: 'Choose your nuance',
    descriptionFr:
      'Dégradés de catégorie 3 en haut du verre à parfaitement clair en bas du verre. Également disponibles en dégradés 2, 1, 2-1 et 3-2-1.',
    descriptionEn:
      'Category 3 gradient from top to crystal-clear bottom, also crafted in gradient categories 2, 1, 2-1, and 3-2-1.',
    count: 32,
    previewImage: '/images/colorations/les-degrades/cobalt-degrade-3.png',
    accentHex: '#4a7bb5',
    heroImage: '/images/colorations/editorial/degrades-hero.jpg',
    heroVideo: '/videos/colorations/degrades.mp4',
  },
  {
    id: 'bi-degrades',
    index: '03',
    labelFr: 'Les Bi-Dégradés',
    labelEn: 'Bi-Gradients',
    taglineFr: 'Deux teintes en harmonie',
    taglineEn: 'Two tones in harmony',
    descriptionFr:
      'Transitions bicolores subtiles en catégorie 2-3, mariant profondeur solaire en partie haute et douceur chromatique en partie basse.',
    descriptionEn:
      'Subtle dual-tone transitions in category 2-3, uniting sun depth at the top with chromatic softness below.',
    count: 7,
    previewImage: '/images/colorations/bi-degrades/bi-deg-graphite-hortensia-768x768.png',
    accentHex: '#9b6ca6',
    heroImage: '/images/colorations/editorial/bidegrades-hero.jpg',
  },
  {
    id: 'cocktails',
    index: '04',
    labelFr: 'Les Cocktails',
    labelEn: 'Cocktails',
    taglineFr: 'Tentez un shot de couleurs',
    taglineEn: 'Radiant chromatic energy',
    descriptionFr:
      'Des couleurs qui rayonnent et des teintes qui illuminent votre regard — déclinées en unies catégorie 1, dégradées et bicolores.',
    descriptionEn:
      'Luminous hues that brighten your gaze — available in solid category 1, gradient, and dual-tone finishes.',
    count: 24,
    previewImage: '/images/colorations/les-cocktails/corail-768x768.png',
    accentHex: '#e07a5f',
    heroImage: '/images/colorations/editorial/cocktails-hero.jpg',
    heroVideo: '/videos/colorations/cocktails.mp4',
  },
  {
    id: 'styles',
    index: '05',
    labelFr: 'Les Styles',
    labelEn: 'Styles',
    taglineFr: 'Démarquez-vous',
    taglineEn: 'Stand apart',
    descriptionFr:
      '59 teintes créatives unies et dégradées pour affirmer une signature optique singulière, disponibles sur tous les matériaux de la gamme.',
    descriptionEn:
      '59 signature solid and gradient hues to express a distinctive optical aesthetic across every lens material.',
    count: 59,
    previewImage: '/images/colorations/les-styles/emeraude-degrade-2.png',
    accentHex: '#3d9a8b',
    heroImage: '/images/colorations/editorial/styles-hero.jpg',
    heroVideo: '/videos/colorations/styles.mp4',
  },
  {
    id: 'flashs',
    index: '06',
    labelFr: 'Les Flashs',
    labelEn: 'Flash Mirrors',
    taglineFr: 'Brillez avec style',
    taglineEn: 'Luminous mirror finish',
    descriptionFr:
      '12 effets miroités tendance Flash Miroir et Transitions® XTRActive® Flash, avec traitement Antireflet Verso systématique en face arrière.',
    descriptionEn:
      '12 signature Flash Mirror and Transitions® XTRActive® Flash hues with standard backside anti-reflective Verso coating.',
    count: 12,
    previewImage: '/images/colorations/les-flashs/flash-fire-3-2.png',
    accentHex: '#d96b38',
    heroImage: '/images/colorations/editorial/flashs-hero.jpg',
    heroVideo: '/videos/colorations/xtractive-flash.mp4',
    secondaryImage: '/images/colorations/editorial/flashs-poolside.jpg',
  },
  {
    id: 'photochromiques',
    index: '07',
    labelFr: 'Les Photochromiques',
    labelEn: 'Photochromic',
    taglineFr: 'Adoptez la lumière',
    taglineEn: 'Embrace the light',
    descriptionFr:
      'Plano Sunshine — verres photochromiques teintés dégradés qui s’adaptent de l’intérieur à l’extérieur — et la gamme Transitions® GEN S™.',
    descriptionEn:
      'Plano Sunshine — tinted gradient photochromic lenses adapting from indoors to outdoors — alongside Transitions® GEN S™.',
    count: 20,
    previewImage: '/images/colorations/plano-sunshine/palm-spring.png',
    accentHex: '#7aa899',
    heroImage: '/images/colorations/editorial/plano-hero.jpg',
    heroVideo: '/videos/colorations/plano-sunshine.mp4',
    secondaryImage: '/images/colorations/editorial/plano-panama.jpg',
  },
];

export const COLORATIONS_GROUPS: Record<
  'classiques' | 'degrades' | 'bi-degrades' | 'cocktails' | 'styles',
  ColorGroup[]
> = {
  classiques: [
  {
    "titleFr": "Catégorie 0",
    "swatches": [
      {
        "name": "Bleu 0",
        "image": "/images/colorations/les-classiques/bleu-0-1.png",
        "hex": "#b79b63"
      },
      {
        "name": "Brun 0",
        "image": "/images/colorations/les-classiques/brun-0-1.png",
        "hex": "#b79b63"
      },
      {
        "name": "Burgundy 0",
        "image": "/images/colorations/les-classiques/burgundy-0-1.png",
        "hex": "#b79b63"
      },
      {
        "name": "Colorado 0",
        "image": "/images/colorations/les-classiques/colorado-0-1.png",
        "hex": "#b79b63"
      },
      {
        "name": "Graphite 0",
        "image": "/images/colorations/les-classiques/graphite-0-1.png",
        "hex": "#b79b63"
      },
      {
        "name": "Gris 0",
        "image": "/images/colorations/les-classiques/gris-0-1.png",
        "hex": "#b79b63"
      },
      {
        "name": "Gris-vert 0",
        "image": "/images/colorations/les-classiques/gris-vert-0-2.png",
        "hex": "#b79b63"
      }
    ]
  },
  {
    "titleFr": "Catégorie 1",
    "swatches": [
      {
        "name": "Bleu 1",
        "image": "/images/colorations/les-classiques/bleu-1-.png",
        "hex": "#b79b63"
      },
      {
        "name": "Brun 1",
        "image": "/images/colorations/les-classiques/brun-1-.png",
        "hex": "#b79b63"
      },
      {
        "name": "Burgundy 1",
        "image": "/images/colorations/les-classiques/burgundy-1-.png",
        "hex": "#7e2034"
      },
      {
        "name": "Cobalt 1",
        "image": "/images/colorations/les-classiques/colbat-1-.png",
        "hex": "#487fbe"
      },
      {
        "name": "Colorado 1",
        "image": "/images/colorations/les-classiques/colorado-1-.png",
        "hex": "#b79b63"
      },
      {
        "name": "Graphite 1",
        "image": "/images/colorations/les-classiques/graphite-1-.png",
        "hex": "#b79b63"
      },
      {
        "name": "Gris 1",
        "image": "/images/colorations/les-classiques/gris-1-.png",
        "hex": "#b79b63"
      },
      {
        "name": "Gris-vert 1",
        "image": "/images/colorations/les-classiques/gris-vert-1-.png",
        "hex": "#b79b63"
      }
    ]
  },
  {
    "titleFr": "Catégorie 2",
    "swatches": [
      {
        "name": "Bleu 2",
        "image": "/images/colorations/les-classiques/bleu-2-.png",
        "hex": "#38599b"
      },
      {
        "name": "Brun 2",
        "image": "/images/colorations/les-classiques/brun-2-.png",
        "hex": "#6b4e3e"
      },
      {
        "name": "Burgundy 2",
        "image": "/images/colorations/les-classiques/burgundy-2-.png",
        "hex": "#6b0b24"
      },
      {
        "name": "Cobalt 2",
        "image": "/images/colorations/les-classiques/colbat-2-.png",
        "hex": "#0069b1"
      },
      {
        "name": "Colorado 2",
        "image": "/images/colorations/les-classiques/colorado-2-.png",
        "hex": "#7d4038"
      },
      {
        "name": "Graphite 2",
        "image": "/images/colorations/les-classiques/graphite-2-.png",
        "hex": "#6b6b6b"
      },
      {
        "name": "Gris 2",
        "image": "/images/colorations/les-classiques/gris-2-.png",
        "hex": "#45576b"
      },
      {
        "name": "Gris-vert 2",
        "image": "/images/colorations/les-classiques/gris-vert-2-.png",
        "hex": "#646b48"
      }
    ]
  },
  {
    "titleFr": "Catégorie 3",
    "swatches": [
      {
        "name": "Bleu 3",
        "image": "/images/colorations/les-classiques/bleu-3-.png",
        "hex": "#184a96"
      },
      {
        "name": "Brun 3",
        "image": "/images/colorations/les-classiques/brun-3-.png",
        "hex": "#6b3f26"
      },
      {
        "name": "Burgundy 3",
        "image": "/images/colorations/les-classiques/burgundy-3-.png",
        "hex": "#6b0d24"
      },
      {
        "name": "Cobalt 3",
        "image": "/images/colorations/les-classiques/colbat-3-.png",
        "hex": "#0067af"
      },
      {
        "name": "Colorado 3",
        "image": "/images/colorations/les-classiques/colorado-3-.png",
        "hex": "#6b1e19"
      },
      {
        "name": "Graphite 3",
        "image": "/images/colorations/les-classiques/graphite-3-.png",
        "hex": "#6b6b6b"
      },
      {
        "name": "Gris-vert 3",
        "image": "/images/colorations/les-classiques/gris-vert-3-.png",
        "hex": "#566b33"
      },
      {
        "name": "Gris 3",
        "image": "/images/colorations/les-classiques/gris3-.png",
        "hex": "#1b4d6b"
      }
    ]
  },
  {
    "titleFr": "Catégorie 4",
    "swatches": [
      {
        "name": "Bleu 4",
        "image": "/images/colorations/les-classiques/bleu-4-.png",
        "hex": "#0f4695"
      },
      {
        "name": "Brun 4",
        "image": "/images/colorations/les-classiques/brun-4-.png",
        "hex": "#6b3e21"
      },
      {
        "name": "Burgundy 4",
        "image": "/images/colorations/les-classiques/burgundy-4-.png",
        "hex": "#6b0d21"
      },
      {
        "name": "Cobalt 4",
        "image": "/images/colorations/les-classiques/colbat-4-.png",
        "hex": "#0064ae"
      },
      {
        "name": "Colorado 4",
        "image": "/images/colorations/les-classiques/colorado-4-.png",
        "hex": "#6b1b15"
      },
      {
        "name": "Graphite 4",
        "image": "/images/colorations/les-classiques/graphite-4-.png",
        "hex": "#6b6b6b"
      },
      {
        "name": "Gris-vert 4",
        "image": "/images/colorations/les-classiques/gris-vert-4-.png",
        "hex": "#556b32"
      },
      {
        "name": "Gris 4",
        "image": "/images/colorations/les-classiques/gris4-.png",
        "hex": "#114b6b"
      }
    ],
    "noteFr": "Disponibles uniquement en indice 1.50, les teintes de catégorie 4 sont interdites pour la conduite"
  }
],
  degrades: [
  {
    "titleFr": "Catégorie 1",
    "swatches": [
      {
        "name": "Bleu dégradé 1",
        "image": "/images/colorations/les-degrades/bleu-degrade-1.png",
        "hex": "#b79b63"
      },
      {
        "name": "Brun dégradé 1",
        "image": "/images/colorations/les-degrades/brun-degrade-1.png",
        "hex": "#b79b63"
      },
      {
        "name": "Burgundy dégradé 1",
        "image": "/images/colorations/les-degrades/burgundy-degrade-1.png",
        "hex": "#7f1c33"
      },
      {
        "name": "Cobalt dégradé 1",
        "image": "/images/colorations/les-degrades/cobalt-degrade-1.png",
        "hex": "#5988c3"
      },
      {
        "name": "Colorado dégradé 1",
        "image": "/images/colorations/les-degrades/colorado-degrade-1.png",
        "hex": "#b79b63"
      },
      {
        "name": "Graphite dégradé 1",
        "image": "/images/colorations/les-degrades/graphite-degrade-1.png",
        "hex": "#b79b63"
      },
      {
        "name": "Gris dégradé 1",
        "image": "/images/colorations/les-degrades/gris-degrade-1.png",
        "hex": "#b79b63"
      },
      {
        "name": "Gris-vert dégradé 1",
        "image": "/images/colorations/les-degrades/gris-vert-degrade-1.png",
        "hex": "#b79b63"
      }
    ]
  },
  {
    "titleFr": "Catégorie 2",
    "swatches": [
      {
        "name": "Bleu dégradé 2",
        "image": "/images/colorations/les-degrades/bleu-degrade-2.png",
        "hex": "#4361a4"
      },
      {
        "name": "Brun dégradé 2",
        "image": "/images/colorations/les-degrades/brun-degrade-2.png",
        "hex": "#6b5040"
      },
      {
        "name": "Burgundy dégradé 2",
        "image": "/images/colorations/les-degrades/burgundy-degrade-2.png",
        "hex": "#6b0b24"
      },
      {
        "name": "Cobalt dégradé 2",
        "image": "/images/colorations/les-degrades/cobalt-degrade-2.png",
        "hex": "#006bb4"
      },
      {
        "name": "Colorado dégradé 2",
        "image": "/images/colorations/les-degrades/colorado-degrade-2.png",
        "hex": "#81453c"
      },
      {
        "name": "Graphite dégradé 2",
        "image": "/images/colorations/les-degrades/graphite-degrade-2.png",
        "hex": "#6b6b6b"
      },
      {
        "name": "Gris dégradé 2",
        "image": "/images/colorations/les-degrades/gris-degrade-2.png",
        "hex": "#47576b"
      },
      {
        "name": "Gris-vert dégradé 2",
        "image": "/images/colorations/les-degrades/gris-vert-degrade-2.png",
        "hex": "#666b4b"
      }
    ]
  },
  {
    "titleFr": "Catégorie 2-1",
    "swatches": [
      {
        "name": "Bleu Jaune",
        "image": "/images/colorations/les-degrades/bleu-jaune-2-768x768.png",
        "hex": "#4180c3"
      }
    ]
  },
  {
    "titleFr": "Catégorie 3",
    "swatches": [
      {
        "name": "Bleu dégradé 3",
        "image": "/images/colorations/les-degrades/bleu-degrade-3.png",
        "hex": "#124b99"
      },
      {
        "name": "Brun dégradé 3",
        "image": "/images/colorations/les-degrades/brun-degrade-3.png",
        "hex": "#6b3c24"
      },
      {
        "name": "Burgundy dégradé 3",
        "image": "/images/colorations/les-degrades/burgundy-degrade-3.png",
        "hex": "#6b0d24"
      },
      {
        "name": "Cobalt dégradé 3",
        "image": "/images/colorations/les-degrades/cobalt-degrade-3.png",
        "hex": "#0067b1"
      },
      {
        "name": "Colorado dégradé 3",
        "image": "/images/colorations/les-degrades/colorado-degrade-3.png",
        "hex": "#6b1c17"
      },
      {
        "name": "Graphite dégradé 3",
        "image": "/images/colorations/les-degrades/graphite-degrade-3.png",
        "hex": "#6b6b6b"
      },
      {
        "name": "Gris dégradé 3",
        "image": "/images/colorations/les-degrades/gris-degrade-3.png",
        "hex": "#174c6b"
      },
      {
        "name": "Gris-vert dégradé 3",
        "image": "/images/colorations/les-degrades/gris-vert-degrade-3.png",
        "hex": "#546b31"
      }
    ]
  },
  {
    "titleFr": "Catégorie 3-2-1",
    "swatches": [
      {
        "name": "Bleu cobalt",
        "image": "/images/colorations/les-degrades/bleu-cobalt-768x768.png",
        "hex": "#0744fd"
      },
      {
        "name": "Bleu",
        "image": "/images/colorations/les-degrades/bleu-768x768.png",
        "hex": "#00398d"
      },
      {
        "name": "Brun",
        "image": "/images/colorations/les-degrades/brun-768x768.png",
        "hex": "#823c18"
      },
      {
        "name": "Burgundy",
        "image": "/images/colorations/les-degrades/burgundy-768x768.png",
        "hex": "#7c3247"
      },
      {
        "name": "Graphite",
        "image": "/images/colorations/les-degrades/graphite-768x768.png",
        "hex": "#70665a"
      },
      {
        "name": "Gris vert",
        "image": "/images/colorations/les-degrades/gris-vert-768x768.png",
        "hex": "#6f7963"
      },
      {
        "name": "Gris",
        "image": "/images/colorations/les-degrades/gris-768x768.png",
        "hex": "#747b81"
      }
    ]
  }
],
  'bi-degrades': [
  {
    "titleFr": "Catégorie 2-3",
    "swatches": [
      {
        "name": "Bi Dégradé gris jaune",
        "image": "/images/colorations/bi-degrades/bi-deg-gris-jaune-768x768.png",
        "hex": "#75708c"
      },
      {
        "name": "Bi Dégradé graphite hortensia",
        "image": "/images/colorations/bi-degrades/bi-deg-graphite-hortensia-768x768.png",
        "hex": "#a0738f"
      },
      {
        "name": "Dégradé Bleu Brun",
        "image": "/images/colorations/bi-degrades/degrade-bleu-brun-4.png",
        "hex": "#9c7f78"
      },
      {
        "name": "Dégradé Brun Praline",
        "image": "/images/colorations/bi-degrades/degrade-brun-praline-3.png",
        "hex": "#85493b"
      },
      {
        "name": "Bi Dégradé Graphite Brun",
        "image": "/images/colorations/bi-degrades/bi-degrade-graphite-brum-2-2.png",
        "hex": "#9d726c"
      },
      {
        "name": "Bi Dégradé Bleu Gris",
        "image": "/images/colorations/bi-degrades/bi-degrade-bleu-gris-3.png",
        "hex": "#776d83"
      },
      {
        "name": "Dégradé Bleu Blanc Rouge",
        "image": "/images/colorations/bi-degrades/degrade-bleu-blanc-rouge-5.png",
        "hex": "#49418e"
      }
    ]
  }
],
  cocktails: [
  {
    "titleFr": "Catégorie 1",
    "swatches": [
      {
        "name": "Caramel",
        "image": "/images/colorations/les-cocktails/caramel-768x768.png",
        "hex": "#e16e31"
      },
      {
        "name": "Cassis",
        "image": "/images/colorations/les-cocktails/cassis-768x768.png",
        "hex": "#47256c"
      },
      {
        "name": "Corail",
        "image": "/images/colorations/les-cocktails/corail-768x768.png",
        "hex": "#e38f93"
      },
      {
        "name": "Curacao",
        "image": "/images/colorations/les-cocktails/curacao-768x768.png",
        "hex": "#b6dcef"
      },
      {
        "name": "Kir",
        "image": "/images/colorations/les-cocktails/kir-768x768.png",
        "hex": "#dcbad7"
      },
      {
        "name": "Litchi",
        "image": "/images/colorations/les-cocktails/litchi-768x768.png",
        "hex": "#f8dce6"
      },
      {
        "name": "Pêche",
        "image": "/images/colorations/les-cocktails/peche-768x768.png",
        "hex": "#f9c8bd"
      },
      {
        "name": "Praline",
        "image": "/images/colorations/les-cocktails/praline-768x768.png",
        "hex": "#d69967"
      },
      {
        "name": "Prune",
        "image": "/images/colorations/les-cocktails/prune-768x768.png",
        "hex": "#ea6d9f"
      },
      {
        "name": "Rosée",
        "image": "/images/colorations/les-cocktails/rosee-768x768.png",
        "hex": "#f3bdc8"
      },
      {
        "name": "Violine",
        "image": "/images/colorations/les-cocktails/violine-768x768.png",
        "hex": "#9b63a3"
      }
    ]
  },
  {
    "titleFr": "Cocktails Dégradés",
    "swatches": [
      {
        "name": "Litchi dégradé",
        "image": "/images/colorations/les-cocktails/litchi-degrade-768x768.png",
        "hex": "#f8dfe8"
      },
      {
        "name": "Kir dégradé",
        "image": "/images/colorations/les-cocktails/kir-degrade-768x768.png",
        "hex": "#e1c1db"
      },
      {
        "name": "Curacao dégradé",
        "image": "/images/colorations/les-cocktails/curacao-degrade-768x768.png",
        "hex": "#bbdef2"
      },
      {
        "name": "Corail dégradé",
        "image": "/images/colorations/les-cocktails/corail-degrade-768x768.png",
        "hex": "#f1adb8"
      },
      {
        "name": "Caramel dégradé",
        "image": "/images/colorations/les-cocktails/caramel-degrade-768x768.png",
        "hex": "#e87e3a"
      },
      {
        "name": "Cassis dégradé",
        "image": "/images/colorations/les-cocktails/cassis-degrade-768x768.png",
        "hex": "#47256c"
      },
      {
        "name": "Praline dégradé",
        "image": "/images/colorations/les-cocktails/praline-degrade-768x768.png",
        "hex": "#d79b6a"
      },
      {
        "name": "Prune dégradé",
        "image": "/images/colorations/les-cocktails/prune-degrade-768x768.png",
        "hex": "#eb6fa0"
      },
      {
        "name": "Violine dégradé",
        "image": "/images/colorations/les-cocktails/violine-degrade-768x768.png",
        "hex": "#a16aa8"
      }
    ]
  },
  {
    "titleFr": "Cocktails Bicolores",
    "swatches": [
      {
        "name": "Cassis prune",
        "image": "/images/colorations/les-cocktails/cassis-prune-3.png",
        "hex": "#683b7d"
      },
      {
        "name": "Gris pêche",
        "image": "/images/colorations/les-cocktails/gris-peche-3.png",
        "hex": "#a6a6a5"
      },
      {
        "name": "Praliné rosé",
        "image": "/images/colorations/les-cocktails/praline-rose-3.png",
        "hex": "#dcaa7f"
      },
      {
        "name": "Violine caramel",
        "image": "/images/colorations/les-cocktails/violine-caramel-3.png",
        "hex": "#b384b7"
      }
    ]
  }
],
  styles: [
  {
    "titleFr": "Style",
    "swatches": [
      {
        "name": "Anis",
        "image": "/images/colorations/les-styles/anis-.png",
        "hex": "#cfda74"
      },
      {
        "name": "Aurore",
        "image": "/images/colorations/les-styles/aurore-.png",
        "hex": "#e32318"
      },
      {
        "name": "Automne",
        "image": "/images/colorations/les-styles/automne-.png",
        "hex": "#6f2a1b"
      },
      {
        "name": "Bleuet",
        "image": "/images/colorations/les-styles/bleuet-.png",
        "hex": "#322a6b"
      },
      {
        "name": "Blossom",
        "image": "/images/colorations/les-styles/blossom-.png",
        "hex": "#f7d8dc"
      },
      {
        "name": "Blush",
        "image": "/images/colorations/les-styles/blush-.png",
        "hex": "#ea6382"
      },
      {
        "name": "Bonbon",
        "image": "/images/colorations/les-styles/bonbon-.png",
        "hex": "#e32f5e"
      },
      {
        "name": "Bouteille",
        "image": "/images/colorations/les-styles/bouteille-.png",
        "hex": "#00803a"
      },
      {
        "name": "Brun rouille",
        "image": "/images/colorations/les-styles/brun-rouille-.png",
        "hex": "#9f4719"
      },
      {
        "name": "Cerise",
        "image": "/images/colorations/les-styles/cerise-.png",
        "hex": "#e43136"
      },
      {
        "name": "Ciel rose",
        "image": "/images/colorations/les-styles/ciel-rose-.png",
        "hex": "#9facd4"
      },
      {
        "name": "Émeraude",
        "image": "/images/colorations/les-styles/emeraude-.png",
        "hex": "#76c4bf"
      },
      {
        "name": "Feu",
        "image": "/images/colorations/les-styles/feu-.png",
        "hex": "#fddd00"
      },
      {
        "name": "Fraise",
        "image": "/images/colorations/les-styles/fraise-.png",
        "hex": "#c71d20"
      },
      {
        "name": "Granny",
        "image": "/images/colorations/les-styles/granny-.png",
        "hex": "#9fc876"
      },
      {
        "name": "Griotte",
        "image": "/images/colorations/les-styles/griotte-.png",
        "hex": "#93181a"
      },
      {
        "name": "Hortensia",
        "image": "/images/colorations/les-styles/hortensia-.png",
        "hex": "#e885a8"
      },
      {
        "name": "Indigo",
        "image": "/images/colorations/les-styles/indigo-.png",
        "hex": "#4b3d90"
      },
      {
        "name": "Jade 1",
        "image": "/images/colorations/les-styles/jade1-.png",
        "hex": "#b79b63"
      },
      {
        "name": "Jade 2",
        "image": "/images/colorations/les-styles/jade2-.png",
        "hex": "#619998"
      },
      {
        "name": "Kaki",
        "image": "/images/colorations/les-styles/kaki-.png",
        "hex": "#6b5c45"
      },
      {
        "name": "Lagune",
        "image": "/images/colorations/les-styles/lagune-.png",
        "hex": "#007994"
      },
      {
        "name": "Lilas",
        "image": "/images/colorations/les-styles/lilas-.png",
        "hex": "#c3b2cd"
      },
      {
        "name": "Lin",
        "image": "/images/colorations/les-styles/lin-.png",
        "hex": "#ebd9d5"
      },
      {
        "name": "Magenta",
        "image": "/images/colorations/les-styles/magenta-.png",
        "hex": "#c01f3e"
      },
      {
        "name": "Malibu",
        "image": "/images/colorations/les-styles/malibu-.png",
        "hex": "#b6c1af"
      },
      {
        "name": "Olive",
        "image": "/images/colorations/les-styles/olive-.png",
        "hex": "#98661e"
      },
      {
        "name": "Opaline",
        "image": "/images/colorations/les-styles/opaline-.png",
        "hex": "#e1bdd4"
      },
      {
        "name": "Pink",
        "image": "/images/colorations/les-styles/pink-.png",
        "hex": "#e74271"
      },
      {
        "name": "Pivoine",
        "image": "/images/colorations/les-styles/pivoine-.png",
        "hex": "#901952"
      },
      {
        "name": "Rose",
        "image": "/images/colorations/les-styles/rose-.png",
        "hex": "#d95569"
      },
      {
        "name": "Rouge",
        "image": "/images/colorations/les-styles/rouge-.png",
        "hex": "#cc191a"
      },
      {
        "name": "Saumon",
        "image": "/images/colorations/les-styles/saumon-.png",
        "hex": "#ef8152"
      },
      {
        "name": "Sienne",
        "image": "/images/colorations/les-styles/sienne-.png",
        "hex": "#963118"
      },
      {
        "name": "Tangerine",
        "image": "/images/colorations/les-styles/tangerine-.png",
        "hex": "#ef8913"
      },
      {
        "name": "Violet",
        "image": "/images/colorations/les-styles/violet-.png",
        "hex": "#ba589c"
      }
    ]
  },
  {
    "titleFr": "Dégradés",
    "swatches": [
      {
        "name": "Anis dégradé",
        "image": "/images/colorations/les-styles/anis-degrade-.png",
        "hex": "#dbe080"
      },
      {
        "name": "Blossom dégradé",
        "image": "/images/colorations/les-styles/blossom-degrade-.png",
        "hex": "#f8d9dd"
      },
      {
        "name": "Bouteille dégradé",
        "image": "/images/colorations/les-styles/bouteille-degrade-.png",
        "hex": "#00813b"
      },
      {
        "name": "Brun rouille dégradé",
        "image": "/images/colorations/les-styles/brun-rouille-degrade-.png",
        "hex": "#a0471a"
      },
      {
        "name": "Cerise dégradé",
        "image": "/images/colorations/les-styles/cerise-degrade-.png",
        "hex": "#e43136"
      },
      {
        "name": "Granny dégradé",
        "image": "/images/colorations/les-styles/granny-degrade-.png",
        "hex": "#a1ca77"
      },
      {
        "name": "Hortensia dégradé",
        "image": "/images/colorations/les-styles/hortensia-degrade-.png",
        "hex": "#ee95b5"
      },
      {
        "name": "Indigo dégradé",
        "image": "/images/colorations/les-styles/indigo-degrade-.png",
        "hex": "#4b3d90"
      },
      {
        "name": "Lagune dégradé",
        "image": "/images/colorations/les-styles/lagune-degrade-.png",
        "hex": "#007c98"
      },
      {
        "name": "Lilas dégradé",
        "image": "/images/colorations/les-styles/lilas-degrade-.png",
        "hex": "#c4b4ce"
      },
      {
        "name": "Lin dégradé",
        "image": "/images/colorations/les-styles/lin-degrade-.png",
        "hex": "#ecdad6"
      },
      {
        "name": "Magenta dégradé",
        "image": "/images/colorations/les-styles/magenta-degrade-.png",
        "hex": "#c01f3e"
      },
      {
        "name": "Opaline dégradé",
        "image": "/images/colorations/les-styles/opaline-degrade-.png",
        "hex": "#e8c9dd"
      },
      {
        "name": "Pink dégradé",
        "image": "/images/colorations/les-styles/pink-degrade-.png",
        "hex": "#e9527c"
      },
      {
        "name": "Rose dégradé",
        "image": "/images/colorations/les-styles/rose-degrade-.png",
        "hex": "#da556a"
      },
      {
        "name": "Rouge dégradé",
        "image": "/images/colorations/les-styles/rouge-degrade-.png",
        "hex": "#cb1819"
      },
      {
        "name": "Saumon dégradé",
        "image": "/images/colorations/les-styles/saumon-degrade-.png",
        "hex": "#ef8152"
      },
      {
        "name": "Sienne dégradé",
        "image": "/images/colorations/les-styles/sienne-degrade-.png",
        "hex": "#973018"
      },
      {
        "name": "Tangerine dégradé",
        "image": "/images/colorations/les-styles/tangerine-degrade-.png",
        "hex": "#ef8913"
      },
      {
        "name": "Violet dégradé",
        "image": "/images/colorations/les-styles/violet-degrade-.png",
        "hex": "#ba599c"
      },
      {
        "name": "Émeraude dégradé",
        "image": "/images/colorations/les-styles/emeraude-degrade-2.png",
        "hex": "#52bdb6"
      },
      {
        "name": "Orange 3 2 1",
        "image": "/images/colorations/les-styles/orange-3-2-1.png",
        "hex": "#6c1512"
      },
      {
        "name": "Violet 3 2 1",
        "image": "/images/colorations/les-styles/violet-3-2-1.png",
        "hex": "#573174"
      }
    ]
  }
],
};

export const FLASH_MIROIR_ITEMS: FrameSwatchItem[] = [
  {
    "name": "Blue",
    "frameImage": "/images/colorations/les-flashs/monturesflash-blue.png",
    "swatchImage": "/images/colorations/les-flashs/flash-blue-3-2.png",
    "hex": "#0aa4d6",
    "recommendedBase": "Gris 3"
  },
  {
    "name": "Pink",
    "frameImage": "/images/colorations/les-flashs/monturesflash-pink.png",
    "swatchImage": "/images/colorations/les-flashs/flash-pink-3-2.png",
    "hex": "#b99aa7",
    "recommendedBase": "Brun 3"
  },
  {
    "name": "Green",
    "frameImage": "/images/colorations/les-flashs/monturesflash-green.png",
    "swatchImage": "/images/colorations/les-flashs/flash-green-3-2.png",
    "hex": "#a5b733",
    "recommendedBase": "Gris 3"
  },
  {
    "name": "Fire",
    "frameImage": "/images/colorations/les-flashs/monturesflash-fire.png",
    "swatchImage": "/images/colorations/les-flashs/flash-fire-3-2.png",
    "hex": "#c56849",
    "recommendedBase": "Gris 3"
  },
  {
    "name": "Violet",
    "frameImage": "/images/colorations/les-flashs/monturesflash-violet.png",
    "swatchImage": "/images/colorations/les-flashs/flash-violet-4-2.png",
    "hex": "#956792",
    "recommendedBase": "Gris 3"
  },
  {
    "name": "Arctik",
    "frameImage": "/images/colorations/les-flashs/monturesflash-arctik.png",
    "swatchImage": "/images/colorations/les-flashs/flash-arctik-3-2.png",
    "hex": "#6facb3",
    "recommendedBase": "Gris 3"
  },
  {
    "name": "Gold",
    "frameImage": "/images/colorations/les-flashs/monturesflash-gold.png",
    "swatchImage": "/images/colorations/les-flashs/flash-gold-3-2.png",
    "hex": "#bca852",
    "recommendedBase": "Brun 3"
  },
  {
    "name": "Silver",
    "frameImage": "/images/colorations/les-flashs/monturesflash-silver.png",
    "swatchImage": "/images/colorations/les-flashs/flash-silver-4-2.png",
    "hex": "#747c84",
    "recommendedBase": "Gris 3"
  },
  {
    "name": "Silver Métal",
    "frameImage": "/images/colorations/les-flashs/monturesflash-metal.png",
    "swatchImage": "/images/colorations/les-flashs/flash-metallic-2.png",
    "hex": "#7f898f",
    "recommendedBase": "Gris 3"
  },
  {
    "name": "Saphir",
    "frameImage": "/images/colorations/les-flashs/monturesflash-saphir.png",
    "swatchImage": "/images/colorations/les-flashs/flash-saphir-5-2.png",
    "hex": "#609cb6",
    "recommendedBase": "Gris 3"
  },
  {
    "name": "Bronze",
    "frameImage": "/images/colorations/les-flashs/monturesflash-bronze.png",
    "swatchImage": "/images/colorations/les-flashs/flash-bronze-2-2.png",
    "hex": "#dcad28",
    "recommendedBase": "Brun 3"
  },
  {
    "name": "Yellow",
    "frameImage": "/images/colorations/les-flashs/monturesflash-yellow.png",
    "swatchImage": "/images/colorations/les-flashs/flash-yellow-3-2.png",
    "hex": "#c5c36b",
    "recommendedBase": "Gris 3"
  }
];

export const PLANO_SUNSHINE_GRIS: FrameSwatchItem[] = [
  {
    "name": "Cocoa",
    "frameImage": "/images/colorations/plano-sunshine/monturecocoa-1.png",
    "swatchImage": "/images/colorations/plano-sunshine/cocoa-1.png",
    "hex": "#addff6"
  },
  {
    "name": "Fortmyers",
    "frameImage": "/images/colorations/plano-sunshine/monturefortmyers.png",
    "swatchImage": "/images/colorations/plano-sunshine/fortmyers-1.png",
    "hex": "#a5d8ff"
  },
  {
    "name": "Everglade",
    "frameImage": "/images/colorations/plano-sunshine/montureeverglade.png",
    "swatchImage": "/images/colorations/plano-sunshine/everglade.png",
    "hex": "#d1e6f3"
  },
  {
    "name": "Jacksonville",
    "frameImage": "/images/colorations/plano-sunshine/monturejacksonville.png",
    "swatchImage": "/images/colorations/plano-sunshine/jacksonville.png",
    "hex": "#787bd6"
  },
  {
    "name": "Miami",
    "frameImage": "/images/colorations/plano-sunshine/monturemiami.png",
    "swatchImage": "/images/colorations/plano-sunshine/miami.png",
    "hex": "#cbccf7"
  },
  {
    "name": "Palm Spring",
    "frameImage": "/images/colorations/plano-sunshine/monturepalm-spring.png",
    "swatchImage": "/images/colorations/plano-sunshine/palm-spring.png",
    "hex": "#ffdca1"
  },
  {
    "name": "Seaside",
    "frameImage": "/images/colorations/plano-sunshine/montureseaside.png",
    "swatchImage": "/images/colorations/plano-sunshine/seaside.png",
    "hex": "#b7d9ea"
  },
  {
    "name": "Venice",
    "frameImage": "/images/colorations/plano-sunshine/monturevenice.png",
    "swatchImage": "/images/colorations/plano-sunshine/venice-1.png",
    "hex": "#fecfe8"
  }
];

export const PLANO_SUNSHINE_BLEU_ROSE: FrameSwatchItem[] = [
  {
    "name": "Catalina",
    "frameImage": "/images/colorations/plano-sunshine/monturecatalina-1.png",
    "swatchImage": "/images/colorations/plano-sunshine/catalina-1.png",
    "hex": "#8eacff"
  },
  {
    "name": "Key West",
    "frameImage": "/images/colorations/plano-sunshine/monturekey-west.png",
    "swatchImage": "/images/colorations/plano-sunshine/key-west.png",
    "hex": "#94c7ff"
  },
  {
    "name": "Panama City",
    "frameImage": "/images/colorations/plano-sunshine/monturepanama-city.png",
    "swatchImage": "/images/colorations/plano-sunshine/panama-city-1.png",
    "hex": "#c1d5e2"
  },
  {
    "name": "Tampa",
    "frameImage": "/images/colorations/plano-sunshine/monturetampa.png",
    "swatchImage": "/images/colorations/plano-sunshine/tampa-1.png",
    "hex": "#f0dbef"
  }
];

export const PLANO_SUNSHINE_COMPARE = {
  "indoorImage": "/images/colorations/plano-sunshine/monture-palm-spring-face.png",
  "outdoorImage": "/images/colorations/plano-sunshine/monture-palm-spring-face-active.png"
};

export const PLANO_SUNSHINE_SPECS = [
  { labelFr: 'Type', labelEn: 'Type', valueFr: 'Verre stock', valueEn: 'Stock lens' },
  { labelFr: 'Puissance', labelEn: 'Power', valueFr: 'Plano +0.00', valueEn: 'Plano +0.00' },
  { labelFr: 'Indice', labelEn: 'Index', valueFr: '1.60', valueEn: '1.60' },
  { labelFr: 'Traitement', labelEn: 'Coating', valueFr: 'Anti-reflet', valueEn: 'Anti-reflective' },
  { labelFr: 'Diamètre', labelEn: 'Diameter', valueFr: '75 mm', valueEn: '75 mm' },
  { labelFr: 'Base', labelEn: 'Base curve', valueFr: 'Base 4', valueEn: 'Base 4' },
];

export const TRANSITIONS_GENS_COLORS = {
  "heroImage": "/images/colorations/plano-sunshine/transitions_gens.jpg",
  "swatches": [
    {
      "nameFr": "Gris",
      "nameEn": "Grey",
      "image": "/images/colorations/plano-sunshine/grey.jpg",
        "hex": "#7a7e81"
    },
    {
      "nameFr": "Améthyste",
      "nameEn": "Amethyst",
      "image": "/images/colorations/plano-sunshine/amethyst.jpg",
        "hex": "#5a386b"
    },
    {
      "nameFr": "Gris-vert",
      "nameEn": "Graphite Green",
      "image": "/images/colorations/plano-sunshine/graphitegreen.jpg",
        "hex": "#66755a"
    },
    {
      "nameFr": "Ambre",
      "nameEn": "Amber",
      "image": "/images/colorations/plano-sunshine/amber.jpg",
        "hex": "#755114"
    },
    {
      "nameFr": "Brun",
      "nameEn": "Brown",
      "image": "/images/colorations/plano-sunshine/brown.jpg",
        "hex": "#6b5034"
    },
    {
      "nameFr": "Émeraude",
      "nameEn": "Emerald",
      "image": "/images/colorations/plano-sunshine/emerald.jpg",
        "hex": "#366b58"
    },
    {
      "nameFr": "Saphir",
      "nameEn": "Sapphire",
      "image": "/images/colorations/plano-sunshine/sapphire.jpg",
        "hex": "#25486b"
    },
    {
      "nameFr": "Rubis",
      "nameEn": "Ruby",
      "image": "/images/colorations/plano-sunshine/ruby.jpg",
        "hex": "#6b1c3d"
    }
  ]
};

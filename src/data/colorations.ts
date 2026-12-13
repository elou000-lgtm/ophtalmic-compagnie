export interface ColorSwatch {
  name: string;
  image: string;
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
        "image": "/images/colorations/les-classiques/bleu-0-1.png"
      },
      {
        "name": "Brun 0",
        "image": "/images/colorations/les-classiques/brun-0-1.png"
      },
      {
        "name": "Burgundy 0",
        "image": "/images/colorations/les-classiques/burgundy-0-1.png"
      },
      {
        "name": "Colorado 0",
        "image": "/images/colorations/les-classiques/colorado-0-1.png"
      },
      {
        "name": "Graphite 0",
        "image": "/images/colorations/les-classiques/graphite-0-1.png"
      },
      {
        "name": "Gris 0",
        "image": "/images/colorations/les-classiques/gris-0-1.png"
      },
      {
        "name": "Gris-vert 0",
        "image": "/images/colorations/les-classiques/gris-vert-0-2.png"
      }
    ]
  },
  {
    "titleFr": "Catégorie 1",
    "swatches": [
      {
        "name": "Bleu 1",
        "image": "/images/colorations/les-classiques/bleu-1-.png"
      },
      {
        "name": "Brun 1",
        "image": "/images/colorations/les-classiques/brun-1-.png"
      },
      {
        "name": "Burgundy 1",
        "image": "/images/colorations/les-classiques/burgundy-1-.png"
      },
      {
        "name": "Cobalt 1",
        "image": "/images/colorations/les-classiques/colbat-1-.png"
      },
      {
        "name": "Colorado 1",
        "image": "/images/colorations/les-classiques/colorado-1-.png"
      },
      {
        "name": "Graphite 1",
        "image": "/images/colorations/les-classiques/graphite-1-.png"
      },
      {
        "name": "Gris 1",
        "image": "/images/colorations/les-classiques/gris-1-.png"
      },
      {
        "name": "Gris-vert 1",
        "image": "/images/colorations/les-classiques/gris-vert-1-.png"
      }
    ]
  },
  {
    "titleFr": "Catégorie 2",
    "swatches": [
      {
        "name": "Bleu 2",
        "image": "/images/colorations/les-classiques/bleu-2-.png"
      },
      {
        "name": "Brun 2",
        "image": "/images/colorations/les-classiques/brun-2-.png"
      },
      {
        "name": "Burgundy 2",
        "image": "/images/colorations/les-classiques/burgundy-2-.png"
      },
      {
        "name": "Cobalt 2",
        "image": "/images/colorations/les-classiques/colbat-2-.png"
      },
      {
        "name": "Colorado 2",
        "image": "/images/colorations/les-classiques/colorado-2-.png"
      },
      {
        "name": "Graphite 2",
        "image": "/images/colorations/les-classiques/graphite-2-.png"
      },
      {
        "name": "Gris 2",
        "image": "/images/colorations/les-classiques/gris-2-.png"
      },
      {
        "name": "Gris-vert 2",
        "image": "/images/colorations/les-classiques/gris-vert-2-.png"
      }
    ]
  },
  {
    "titleFr": "Catégorie 3",
    "swatches": [
      {
        "name": "Bleu 3",
        "image": "/images/colorations/les-classiques/bleu-3-.png"
      },
      {
        "name": "Brun 3",
        "image": "/images/colorations/les-classiques/brun-3-.png"
      },
      {
        "name": "Burgundy 3",
        "image": "/images/colorations/les-classiques/burgundy-3-.png"
      },
      {
        "name": "Cobalt 3",
        "image": "/images/colorations/les-classiques/colbat-3-.png"
      },
      {
        "name": "Colorado 3",
        "image": "/images/colorations/les-classiques/colorado-3-.png"
      },
      {
        "name": "Graphite 3",
        "image": "/images/colorations/les-classiques/graphite-3-.png"
      },
      {
        "name": "Gris-vert 3",
        "image": "/images/colorations/les-classiques/gris-vert-3-.png"
      },
      {
        "name": "Gris 3",
        "image": "/images/colorations/les-classiques/gris3-.png"
      }
    ]
  },
  {
    "titleFr": "Catégorie 4",
    "swatches": [
      {
        "name": "Bleu 4",
        "image": "/images/colorations/les-classiques/bleu-4-.png"
      },
      {
        "name": "Brun 4",
        "image": "/images/colorations/les-classiques/brun-4-.png"
      },
      {
        "name": "Burgundy 4",
        "image": "/images/colorations/les-classiques/burgundy-4-.png"
      },
      {
        "name": "Cobalt 4",
        "image": "/images/colorations/les-classiques/colbat-4-.png"
      },
      {
        "name": "Colorado 4",
        "image": "/images/colorations/les-classiques/colorado-4-.png"
      },
      {
        "name": "Graphite 4",
        "image": "/images/colorations/les-classiques/graphite-4-.png"
      },
      {
        "name": "Gris-vert 4",
        "image": "/images/colorations/les-classiques/gris-vert-4-.png"
      },
      {
        "name": "Gris 4",
        "image": "/images/colorations/les-classiques/gris4-.png"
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
        "image": "/images/colorations/les-degrades/bleu-degrade-1.png"
      },
      {
        "name": "Brun dégradé 1",
        "image": "/images/colorations/les-degrades/brun-degrade-1.png"
      },
      {
        "name": "Burgundy dégradé 1",
        "image": "/images/colorations/les-degrades/burgundy-degrade-1.png"
      },
      {
        "name": "Cobalt dégradé 1",
        "image": "/images/colorations/les-degrades/cobalt-degrade-1.png"
      },
      {
        "name": "Colorado dégradé 1",
        "image": "/images/colorations/les-degrades/colorado-degrade-1.png"
      },
      {
        "name": "Graphite dégradé 1",
        "image": "/images/colorations/les-degrades/graphite-degrade-1.png"
      },
      {
        "name": "Gris dégradé 1",
        "image": "/images/colorations/les-degrades/gris-degrade-1.png"
      },
      {
        "name": "Gris-vert dégradé 1",
        "image": "/images/colorations/les-degrades/gris-vert-degrade-1.png"
      }
    ]
  },
  {
    "titleFr": "Catégorie 2",
    "swatches": [
      {
        "name": "Bleu dégradé 2",
        "image": "/images/colorations/les-degrades/bleu-degrade-2.png"
      },
      {
        "name": "Brun dégradé 2",
        "image": "/images/colorations/les-degrades/brun-degrade-2.png"
      },
      {
        "name": "Burgundy dégradé 2",
        "image": "/images/colorations/les-degrades/burgundy-degrade-2.png"
      },
      {
        "name": "Cobalt dégradé 2",
        "image": "/images/colorations/les-degrades/cobalt-degrade-2.png"
      },
      {
        "name": "Colorado dégradé 2",
        "image": "/images/colorations/les-degrades/colorado-degrade-2.png"
      },
      {
        "name": "Graphite dégradé 2",
        "image": "/images/colorations/les-degrades/graphite-degrade-2.png"
      },
      {
        "name": "Gris dégradé 2",
        "image": "/images/colorations/les-degrades/gris-degrade-2.png"
      },
      {
        "name": "Gris-vert dégradé 2",
        "image": "/images/colorations/les-degrades/gris-vert-degrade-2.png"
      }
    ]
  },
  {
    "titleFr": "Catégorie 2-1",
    "swatches": [
      {
        "name": "Bleu Jaune",
        "image": "/images/colorations/les-degrades/bleu-jaune-2-768x768.png"
      }
    ]
  },
  {
    "titleFr": "Catégorie 3",
    "swatches": [
      {
        "name": "Bleu dégradé 3",
        "image": "/images/colorations/les-degrades/bleu-degrade-3.png"
      },
      {
        "name": "Brun dégradé 3",
        "image": "/images/colorations/les-degrades/brun-degrade-3.png"
      },
      {
        "name": "Burgundy dégradé 3",
        "image": "/images/colorations/les-degrades/burgundy-degrade-3.png"
      },
      {
        "name": "Cobalt dégradé 3",
        "image": "/images/colorations/les-degrades/cobalt-degrade-3.png"
      },
      {
        "name": "Colorado dégradé 3",
        "image": "/images/colorations/les-degrades/colorado-degrade-3.png"
      },
      {
        "name": "Graphite dégradé 3",
        "image": "/images/colorations/les-degrades/graphite-degrade-3.png"
      },
      {
        "name": "Gris dégradé 3",
        "image": "/images/colorations/les-degrades/gris-degrade-3.png"
      },
      {
        "name": "Gris-vert dégradé 3",
        "image": "/images/colorations/les-degrades/gris-vert-degrade-3.png"
      }
    ]
  },
  {
    "titleFr": "Catégorie 3-2-1",
    "swatches": [
      {
        "name": "Bleu cobalt",
        "image": "/images/colorations/les-degrades/bleu-cobalt-768x768.png"
      },
      {
        "name": "Bleu",
        "image": "/images/colorations/les-degrades/bleu-768x768.png"
      },
      {
        "name": "Brun",
        "image": "/images/colorations/les-degrades/brun-768x768.png"
      },
      {
        "name": "Burgundy",
        "image": "/images/colorations/les-degrades/burgundy-768x768.png"
      },
      {
        "name": "Graphite",
        "image": "/images/colorations/les-degrades/graphite-768x768.png"
      },
      {
        "name": "Gris vert",
        "image": "/images/colorations/les-degrades/gris-vert-768x768.png"
      },
      {
        "name": "Gris",
        "image": "/images/colorations/les-degrades/gris-768x768.png"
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
        "image": "/images/colorations/bi-degrades/bi-deg-gris-jaune-768x768.png"
      },
      {
        "name": "Bi Dégradé graphite hortensia",
        "image": "/images/colorations/bi-degrades/bi-deg-graphite-hortensia-768x768.png"
      },
      {
        "name": "Dégradé Bleu Brun",
        "image": "/images/colorations/bi-degrades/degrade-bleu-brun-4.png"
      },
      {
        "name": "Dégradé Brun Praline",
        "image": "/images/colorations/bi-degrades/degrade-brun-praline-3.png"
      },
      {
        "name": "Bi Dégradé Graphite Brun",
        "image": "/images/colorations/bi-degrades/bi-degrade-graphite-brum-2-2.png"
      },
      {
        "name": "Bi Dégradé Bleu Gris",
        "image": "/images/colorations/bi-degrades/bi-degrade-bleu-gris-3.png"
      },
      {
        "name": "Dégradé Bleu Blanc Rouge",
        "image": "/images/colorations/bi-degrades/degrade-bleu-blanc-rouge-5.png"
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
        "image": "/images/colorations/les-cocktails/caramel-768x768.png"
      },
      {
        "name": "Cassis",
        "image": "/images/colorations/les-cocktails/cassis-768x768.png"
      },
      {
        "name": "Corail",
        "image": "/images/colorations/les-cocktails/corail-768x768.png"
      },
      {
        "name": "Curacao",
        "image": "/images/colorations/les-cocktails/curacao-768x768.png"
      },
      {
        "name": "Kir",
        "image": "/images/colorations/les-cocktails/kir-768x768.png"
      },
      {
        "name": "Litchi",
        "image": "/images/colorations/les-cocktails/litchi-768x768.png"
      },
      {
        "name": "Pêche",
        "image": "/images/colorations/les-cocktails/peche-768x768.png"
      },
      {
        "name": "Praline",
        "image": "/images/colorations/les-cocktails/praline-768x768.png"
      },
      {
        "name": "Prune",
        "image": "/images/colorations/les-cocktails/prune-768x768.png"
      },
      {
        "name": "Rosée",
        "image": "/images/colorations/les-cocktails/rosee-768x768.png"
      },
      {
        "name": "Violine",
        "image": "/images/colorations/les-cocktails/violine-768x768.png"
      }
    ]
  },
  {
    "titleFr": "Cocktails Dégradés",
    "swatches": [
      {
        "name": "Litchi dégradé",
        "image": "/images/colorations/les-cocktails/litchi-degrade-768x768.png"
      },
      {
        "name": "Kir dégradé",
        "image": "/images/colorations/les-cocktails/kir-degrade-768x768.png"
      },
      {
        "name": "Curacao dégradé",
        "image": "/images/colorations/les-cocktails/curacao-degrade-768x768.png"
      },
      {
        "name": "Corail dégradé",
        "image": "/images/colorations/les-cocktails/corail-degrade-768x768.png"
      },
      {
        "name": "Caramel dégradé",
        "image": "/images/colorations/les-cocktails/caramel-degrade-768x768.png"
      },
      {
        "name": "Cassis dégradé",
        "image": "/images/colorations/les-cocktails/cassis-degrade-768x768.png"
      },
      {
        "name": "Praline dégradé",
        "image": "/images/colorations/les-cocktails/praline-degrade-768x768.png"
      },
      {
        "name": "Prune dégradé",
        "image": "/images/colorations/les-cocktails/prune-degrade-768x768.png"
      },
      {
        "name": "Violine dégradé",
        "image": "/images/colorations/les-cocktails/violine-degrade-768x768.png"
      }
    ]
  },
  {
    "titleFr": "Cocktails Bicolores",
    "swatches": [
      {
        "name": "Cassis prune",
        "image": "/images/colorations/les-cocktails/cassis-prune-3.png"
      },
      {
        "name": "Gris pêche",
        "image": "/images/colorations/les-cocktails/gris-peche-3.png"
      },
      {
        "name": "Praliné rosé",
        "image": "/images/colorations/les-cocktails/praline-rose-3.png"
      },
      {
        "name": "Violine caramel",
        "image": "/images/colorations/les-cocktails/violine-caramel-3.png"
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
        "image": "/images/colorations/les-styles/anis-.png"
      },
      {
        "name": "Aurore",
        "image": "/images/colorations/les-styles/aurore-.png"
      },
      {
        "name": "Automne",
        "image": "/images/colorations/les-styles/automne-.png"
      },
      {
        "name": "Bleuet",
        "image": "/images/colorations/les-styles/bleuet-.png"
      },
      {
        "name": "Blossom",
        "image": "/images/colorations/les-styles/blossom-.png"
      },
      {
        "name": "Blush",
        "image": "/images/colorations/les-styles/blush-.png"
      },
      {
        "name": "Bonbon",
        "image": "/images/colorations/les-styles/bonbon-.png"
      },
      {
        "name": "Bouteille",
        "image": "/images/colorations/les-styles/bouteille-.png"
      },
      {
        "name": "Brun rouille",
        "image": "/images/colorations/les-styles/brun-rouille-.png"
      },
      {
        "name": "Cerise",
        "image": "/images/colorations/les-styles/cerise-.png"
      },
      {
        "name": "Ciel rose",
        "image": "/images/colorations/les-styles/ciel-rose-.png"
      },
      {
        "name": "Émeraude",
        "image": "/images/colorations/les-styles/emeraude-.png"
      },
      {
        "name": "Feu",
        "image": "/images/colorations/les-styles/feu-.png"
      },
      {
        "name": "Fraise",
        "image": "/images/colorations/les-styles/fraise-.png"
      },
      {
        "name": "Granny",
        "image": "/images/colorations/les-styles/granny-.png"
      },
      {
        "name": "Griotte",
        "image": "/images/colorations/les-styles/griotte-.png"
      },
      {
        "name": "Hortensia",
        "image": "/images/colorations/les-styles/hortensia-.png"
      },
      {
        "name": "Indigo",
        "image": "/images/colorations/les-styles/indigo-.png"
      },
      {
        "name": "Jade 1",
        "image": "/images/colorations/les-styles/jade1-.png"
      },
      {
        "name": "Jade 2",
        "image": "/images/colorations/les-styles/jade2-.png"
      },
      {
        "name": "Kaki",
        "image": "/images/colorations/les-styles/kaki-.png"
      },
      {
        "name": "Lagune",
        "image": "/images/colorations/les-styles/lagune-.png"
      },
      {
        "name": "Lilas",
        "image": "/images/colorations/les-styles/lilas-.png"
      },
      {
        "name": "Lin",
        "image": "/images/colorations/les-styles/lin-.png"
      },
      {
        "name": "Magenta",
        "image": "/images/colorations/les-styles/magenta-.png"
      },
      {
        "name": "Malibu",
        "image": "/images/colorations/les-styles/malibu-.png"
      },
      {
        "name": "Olive",
        "image": "/images/colorations/les-styles/olive-.png"
      },
      {
        "name": "Opaline",
        "image": "/images/colorations/les-styles/opaline-.png"
      },
      {
        "name": "Pink",
        "image": "/images/colorations/les-styles/pink-.png"
      },
      {
        "name": "Pivoine",
        "image": "/images/colorations/les-styles/pivoine-.png"
      },
      {
        "name": "Rose",
        "image": "/images/colorations/les-styles/rose-.png"
      },
      {
        "name": "Rouge",
        "image": "/images/colorations/les-styles/rouge-.png"
      },
      {
        "name": "Saumon",
        "image": "/images/colorations/les-styles/saumon-.png"
      },
      {
        "name": "Sienne",
        "image": "/images/colorations/les-styles/sienne-.png"
      },
      {
        "name": "Tangerine",
        "image": "/images/colorations/les-styles/tangerine-.png"
      },
      {
        "name": "Violet",
        "image": "/images/colorations/les-styles/violet-.png"
      }
    ]
  },
  {
    "titleFr": "Dégradés",
    "swatches": [
      {
        "name": "Anis dégradé",
        "image": "/images/colorations/les-styles/anis-degrade-.png"
      },
      {
        "name": "Blossom dégradé",
        "image": "/images/colorations/les-styles/blossom-degrade-.png"
      },
      {
        "name": "Bouteille dégradé",
        "image": "/images/colorations/les-styles/bouteille-degrade-.png"
      },
      {
        "name": "Brun rouille dégradé",
        "image": "/images/colorations/les-styles/brun-rouille-degrade-.png"
      },
      {
        "name": "Cerise dégradé",
        "image": "/images/colorations/les-styles/cerise-degrade-.png"
      },
      {
        "name": "Granny dégradé",
        "image": "/images/colorations/les-styles/granny-degrade-.png"
      },
      {
        "name": "Hortensia dégradé",
        "image": "/images/colorations/les-styles/hortensia-degrade-.png"
      },
      {
        "name": "Indigo dégradé",
        "image": "/images/colorations/les-styles/indigo-degrade-.png"
      },
      {
        "name": "Lagune dégradé",
        "image": "/images/colorations/les-styles/lagune-degrade-.png"
      },
      {
        "name": "Lilas dégradé",
        "image": "/images/colorations/les-styles/lilas-degrade-.png"
      },
      {
        "name": "Lin dégradé",
        "image": "/images/colorations/les-styles/lin-degrade-.png"
      },
      {
        "name": "Magenta dégradé",
        "image": "/images/colorations/les-styles/magenta-degrade-.png"
      },
      {
        "name": "Opaline dégradé",
        "image": "/images/colorations/les-styles/opaline-degrade-.png"
      },
      {
        "name": "Pink dégradé",
        "image": "/images/colorations/les-styles/pink-degrade-.png"
      },
      {
        "name": "Rose dégradé",
        "image": "/images/colorations/les-styles/rose-degrade-.png"
      },
      {
        "name": "Rouge dégradé",
        "image": "/images/colorations/les-styles/rouge-degrade-.png"
      },
      {
        "name": "Saumon dégradé",
        "image": "/images/colorations/les-styles/saumon-degrade-.png"
      },
      {
        "name": "Sienne dégradé",
        "image": "/images/colorations/les-styles/sienne-degrade-.png"
      },
      {
        "name": "Tangerine dégradé",
        "image": "/images/colorations/les-styles/tangerine-degrade-.png"
      },
      {
        "name": "Violet dégradé",
        "image": "/images/colorations/les-styles/violet-degrade-.png"
      },
      {
        "name": "Émeraude dégradé",
        "image": "/images/colorations/les-styles/emeraude-degrade-2.png"
      },
      {
        "name": "Orange 3 2 1",
        "image": "/images/colorations/les-styles/orange-3-2-1.png"
      },
      {
        "name": "Violet 3 2 1",
        "image": "/images/colorations/les-styles/violet-3-2-1.png"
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
    "recommendedBase": "Gris 3"
  },
  {
    "name": "Pink",
    "frameImage": "/images/colorations/les-flashs/monturesflash-pink.png",
    "swatchImage": "/images/colorations/les-flashs/flash-pink-3-2.png",
    "recommendedBase": "Brun 3"
  },
  {
    "name": "Green",
    "frameImage": "/images/colorations/les-flashs/monturesflash-green.png",
    "swatchImage": "/images/colorations/les-flashs/flash-green-3-2.png",
    "recommendedBase": "Gris 3"
  },
  {
    "name": "Fire",
    "frameImage": "/images/colorations/les-flashs/monturesflash-fire.png",
    "swatchImage": "/images/colorations/les-flashs/flash-fire-3-2.png",
    "recommendedBase": "Gris 3"
  },
  {
    "name": "Violet",
    "frameImage": "/images/colorations/les-flashs/monturesflash-violet.png",
    "swatchImage": "/images/colorations/les-flashs/flash-violet-4-2.png",
    "recommendedBase": "Gris 3"
  },
  {
    "name": "Arctik",
    "frameImage": "/images/colorations/les-flashs/monturesflash-arctik.png",
    "swatchImage": "/images/colorations/les-flashs/flash-arctik-3-2.png",
    "recommendedBase": "Gris 3"
  },
  {
    "name": "Gold",
    "frameImage": "/images/colorations/les-flashs/monturesflash-gold.png",
    "swatchImage": "/images/colorations/les-flashs/flash-gold-3-2.png",
    "recommendedBase": "Brun 3"
  },
  {
    "name": "Silver",
    "frameImage": "/images/colorations/les-flashs/monturesflash-silver.png",
    "swatchImage": "/images/colorations/les-flashs/flash-silver-4-2.png",
    "recommendedBase": "Gris 3"
  },
  {
    "name": "Silver Métal",
    "frameImage": "/images/colorations/les-flashs/monturesflash-metal.png",
    "swatchImage": "/images/colorations/les-flashs/flash-metallic-2.png",
    "recommendedBase": "Gris 3"
  },
  {
    "name": "Saphir",
    "frameImage": "/images/colorations/les-flashs/monturesflash-saphir.png",
    "swatchImage": "/images/colorations/les-flashs/flash-saphir-5-2.png",
    "recommendedBase": "Gris 3"
  },
  {
    "name": "Bronze",
    "frameImage": "/images/colorations/les-flashs/monturesflash-bronze.png",
    "swatchImage": "/images/colorations/les-flashs/flash-bronze-2-2.png",
    "recommendedBase": "Brun 3"
  },
  {
    "name": "Yellow",
    "frameImage": "/images/colorations/les-flashs/monturesflash-yellow.png",
    "swatchImage": "/images/colorations/les-flashs/flash-yellow-3-2.png",
    "recommendedBase": "Gris 3"
  }
];

export const PLANO_SUNSHINE_GRIS: FrameSwatchItem[] = [
  {
    "name": "Cocoa",
    "frameImage": "/images/colorations/plano-sunshine/monturecocoa-1.png",
    "swatchImage": "/images/colorations/plano-sunshine/cocoa-1.png"
  },
  {
    "name": "Fortmyers",
    "frameImage": "/images/colorations/plano-sunshine/monturefortmyers.png",
    "swatchImage": "/images/colorations/plano-sunshine/fortmyers-1.png"
  },
  {
    "name": "Everglade",
    "frameImage": "/images/colorations/plano-sunshine/montureeverglade.png",
    "swatchImage": "/images/colorations/plano-sunshine/everglade.png"
  },
  {
    "name": "Jacksonville",
    "frameImage": "/images/colorations/plano-sunshine/monturejacksonville.png",
    "swatchImage": "/images/colorations/plano-sunshine/jacksonville.png"
  },
  {
    "name": "Miami",
    "frameImage": "/images/colorations/plano-sunshine/monturemiami.png",
    "swatchImage": "/images/colorations/plano-sunshine/miami.png"
  },
  {
    "name": "Palm Spring",
    "frameImage": "/images/colorations/plano-sunshine/monturepalm-spring.png",
    "swatchImage": "/images/colorations/plano-sunshine/palm-spring.png"
  },
  {
    "name": "Seaside",
    "frameImage": "/images/colorations/plano-sunshine/montureseaside.png",
    "swatchImage": "/images/colorations/plano-sunshine/seaside.png"
  },
  {
    "name": "Venice",
    "frameImage": "/images/colorations/plano-sunshine/monturevenice.png",
    "swatchImage": "/images/colorations/plano-sunshine/venice-1.png"
  }
];

export const PLANO_SUNSHINE_BLEU_ROSE: FrameSwatchItem[] = [
  {
    "name": "Catalina",
    "frameImage": "/images/colorations/plano-sunshine/monturecatalina-1.png",
    "swatchImage": "/images/colorations/plano-sunshine/catalina-1.png"
  },
  {
    "name": "Key West",
    "frameImage": "/images/colorations/plano-sunshine/monturekey-west.png",
    "swatchImage": "/images/colorations/plano-sunshine/key-west.png"
  },
  {
    "name": "Panama City",
    "frameImage": "/images/colorations/plano-sunshine/monturepanama-city.png",
    "swatchImage": "/images/colorations/plano-sunshine/panama-city-1.png"
  },
  {
    "name": "Tampa",
    "frameImage": "/images/colorations/plano-sunshine/monturetampa.png",
    "swatchImage": "/images/colorations/plano-sunshine/tampa-1.png"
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
      "image": "/images/colorations/plano-sunshine/grey.jpg"
    },
    {
      "nameFr": "Améthyste",
      "nameEn": "Amethyst",
      "image": "/images/colorations/plano-sunshine/amethyst.jpg"
    },
    {
      "nameFr": "Gris-vert",
      "nameEn": "Graphite Green",
      "image": "/images/colorations/plano-sunshine/graphitegreen.jpg"
    },
    {
      "nameFr": "Ambre",
      "nameEn": "Amber",
      "image": "/images/colorations/plano-sunshine/amber.jpg"
    },
    {
      "nameFr": "Brun",
      "nameEn": "Brown",
      "image": "/images/colorations/plano-sunshine/brown.jpg"
    },
    {
      "nameFr": "Émeraude",
      "nameEn": "Emerald",
      "image": "/images/colorations/plano-sunshine/emerald.jpg"
    },
    {
      "nameFr": "Saphir",
      "nameEn": "Sapphire",
      "image": "/images/colorations/plano-sunshine/sapphire.jpg"
    },
    {
      "nameFr": "Rubis",
      "nameEn": "Ruby",
      "image": "/images/colorations/plano-sunshine/ruby.jpg"
    }
  ]
};

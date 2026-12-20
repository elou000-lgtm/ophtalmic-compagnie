import type { Locale } from '../i18n/LocaleContext';
import { LENS_DETAILS_EN } from './en/lentillesDetails';

export interface LensSpec {
  label: string;
  value: string;
}

export interface LensDetailContent {
  subtitle: string;
  paragraphs: string[];
  specs: LensSpec[];
}

export const LENS_DETAILS: Record<string, LensDetailContent> = {
  "hr-perfexion-spheric": {
    "subtitle": "Un nouvel univers pour vos adaptations",
    "paragraphs": [
      "Les lentilles pour myopes et hypermétropes Ophtalmic HR PerfeXion Sphéric font partie de la nouvelle gamme Ophtalmic HR PerfeXion.",
      "Destinées aux myopes ou hypermétropes, les lentilles Ophtalmic HR PerfeXion Spheric permettent d'adapter la majorité des porteurs en toute simplicité. Leur matériau en silicone-hydrogel et leur renouvellement mensuel permet d'optimiser le confort de port."
    ],
    "specs": [
      {
        "label": "Gamme",
        "value": "Ophtalmic HR PerfeXion"
      },
      {
        "label": "Matériau",
        "value": "Fanfilcon A Silicone Hydrogel"
      },
      {
        "label": "Couleur",
        "value": "Non"
      },
      {
        "label": "Amétropie",
        "value": "Myopie/Hypermétropie"
      },
      {
        "label": "Filtre UV",
        "value": "Oui"
      },
      {
        "label": "Diamètre",
        "value": "14.20mm"
      },
      {
        "label": "Rayons",
        "value": "8.40 mm"
      },
      {
        "label": "Puissances",
        "value": "-12.00 à -6.50 /+6.50 à +8.00 par 0.50D et -6.00 à +6.00 par 0.25 D"
      },
      {
        "label": "Teneur en eau",
        "value": "55%"
      },
      {
        "label": "Conditionnement",
        "value": "Boites de 6 lentilles"
      },
      {
        "label": "Renouvellement",
        "value": "Mensuelle"
      },
      {
        "label": "Durée de port",
        "value": "Journalier"
      }
    ]
  },
  "hr-perfexion-toric": {
    "subtitle": "Un nouvel univers pour vos adaptations",
    "paragraphs": [
      "Les lentilles pour astigmates Ophtalmic HR PerfeXion Toric font partie de la nouvelle gamme HR PerfeXion.",
      "Destinées aux astigmates, les lentilles Ophtalmic HR PerfeXion Toric permettent d'adapter la majorité des porteurs en toute simplicité. Leur matériau en silicone-hydrogel et leur renouvellement mensuel permet d'optimiser le confort de port."
    ],
    "specs": [
      {
        "label": "Gamme",
        "value": "Ophtalmic HR PerfeXion"
      },
      {
        "label": "Matériau",
        "value": "Comfilcon A Silicone Hydrogel"
      },
      {
        "label": "Couleur",
        "value": "Non"
      },
      {
        "label": "Amétropie",
        "value": "Astigmatisme"
      },
      {
        "label": "Filtre UV",
        "value": "Non"
      },
      {
        "label": "Diamètre",
        "value": "14.50 mm"
      },
      {
        "label": "Rayons",
        "value": "8.70 mm"
      },
      {
        "label": "Puissances",
        "value": "-10.00 a-6.50/+6.50 a 8.00 par 0.50 D et -6.00 a +8.00 par 0.25 D"
      },
      {
        "label": "Cylindre",
        "value": "-2.25 a -0.75 par 0.50 D"
      },
      {
        "label": "Axe",
        "value": "Tous les 10°"
      },
      {
        "label": "Teneur en eau",
        "value": "48%"
      },
      {
        "label": "Conditionnement",
        "value": "Boite de 6 lentilles"
      },
      {
        "label": "Renouvellement",
        "value": "Mensuelle"
      },
      {
        "label": "Durée de port",
        "value": "Journalier"
      }
    ]
  },
  "hr-perfexion-progressive": {
    "subtitle": "Un nouvel univers pour vos adaptations",
    "paragraphs": [
      "Les lentilles pour presbytes, Ophtalmic HR PerfeXion Progressive font partie de la nouvelle gamme HR PerfeXion.",
      "Destinées aux presbytes, les lentilles Ophtalmic HR PerfeXion Progressive permettent d'adapter la majorité des porteurs en toute simplicité. Leur matériau en silicone-hydrogel et leur renouvellement mensuel permet d'optimiser le confort de port."
    ],
    "specs": [
      {
        "label": "Gamme",
        "value": "Ophtalmic HR PerfeXion"
      },
      {
        "label": "Matériau",
        "value": "Comfilcon A Silicone Hydrogel"
      },
      {
        "label": "Couleur",
        "value": "Non"
      },
      {
        "label": "Amétropie",
        "value": "Presbytie"
      },
      {
        "label": "Filtre UV",
        "value": "Non"
      },
      {
        "label": "Diamètre",
        "value": "14.00 mm"
      },
      {
        "label": "Rayons",
        "value": "8.60 mm"
      },
      {
        "label": "Puissances",
        "value": "-10.00 a -6.50 a 0.50 D et -6.00 a +6.00 par 0.25 D"
      },
      {
        "label": "Addition",
        "value": "+1,00 à +2,50 par +0,50D\nEn VP ou VL centrale"
      },
      {
        "label": "Teneur en eau",
        "value": "48%"
      },
      {
        "label": "Conditionnement",
        "value": "Boite de 6 lentilles"
      },
      {
        "label": "Renouvellement",
        "value": "Mensuelle"
      },
      {
        "label": "Durée de port",
        "value": "Journalier"
      }
    ]
  },
  "hr-perfexion-rx-toric": {
    "subtitle": "Un nouvel univers pour vos adaptations",
    "paragraphs": [
      "Les lentilles pour astigmates Ophtalmic HR PerfeXion RX Toric font partie de la nouvelle gamme HR PerfeXion.",
      "Destinées aux astigmates, les lentilles Ophtalmic HR PerfeXion RX Toric à paramètres élargis permettent d'adapter la majorité des porteurs en toute simplicité. Leur matériau en silicone-hydrogel et leur renouvellement mensuel permet d'optimiser le confort de port."
    ],
    "specs": [
      {
        "label": "Gamme",
        "value": "Ophtalmic HR PerfeXion"
      },
      {
        "label": "Matériau",
        "value": "Comfilcon A Silicone Hydrogel"
      },
      {
        "label": "Couleur",
        "value": "Non"
      },
      {
        "label": "Amétropie",
        "value": "Astigmatisme"
      },
      {
        "label": "Filtre UV",
        "value": "Non"
      },
      {
        "label": "Diamètre",
        "value": "14.50mm"
      },
      {
        "label": "Rayons",
        "value": "8.70mm"
      },
      {
        "label": "Puissances",
        "value": "-20,00 à +20,00 par 0,50/0,25 pour les cylindres de -2,75 à -5,75 par 0,50D\n-20.00 à-10,50  et +8.50 à +20,00 par 0.50D cylindres de -0,75 à -2,75 par 0,50D"
      },
      {
        "label": "Cylindre",
        "value": "-5.75 à -0.75 par 0.50D"
      },
      {
        "label": "Axe",
        "value": "Tous par 5°"
      },
      {
        "label": "Teneur en eau",
        "value": "48%"
      },
      {
        "label": "Conditionnement",
        "value": "Boite de 6 lentilles"
      },
      {
        "label": "Renouvellement",
        "value": "Mensuelle"
      },
      {
        "label": "Durée de port",
        "value": "Journalier"
      }
    ]
  },
  "hr-perfexion-rx-toric-progressive": {
    "subtitle": "Un nouvel univers pour vos adaptations",
    "paragraphs": [
      "Les lentilles pour presbytes Ophtalmic HR PerfeXion RX Toric Progressive font partie de la nouvelle gamme HR PerfeXion.",
      "Destinées aux presbytes, les lentilles Ophtalmic HR PerfeXion RX Toric Progressive à paramètres élargis permettent d'adapter la majorité des porteurs en toute simplicité. Leur matériau en silicone-hydrogel et leur renouvellement mensuel permet d'optimiser le confort de port."
    ],
    "specs": [
      {
        "label": "Gamme",
        "value": "Ophtalmic HR PerfeXion"
      },
      {
        "label": "Matériau",
        "value": "Comfilcon A Silicone Hydrogel"
      },
      {
        "label": "Couleur",
        "value": "Non"
      },
      {
        "label": "Amétropie",
        "value": "Astigmatisme et Presbytie"
      },
      {
        "label": "Filtre UV",
        "value": "Non"
      },
      {
        "label": "Diamètre",
        "value": "14.50mm"
      },
      {
        "label": "Rayons",
        "value": "8.70mm"
      },
      {
        "label": "Puissances",
        "value": "+10.00 à -10.00 par 0.5/0.25D"
      },
      {
        "label": "Cylindre",
        "value": "-5.75 à -0.75 par 0.50D"
      },
      {
        "label": "Axe",
        "value": "Tous par 5°"
      },
      {
        "label": "Addition",
        "value": "+1,00 à +2,50 par +0,50D\nEn VP ou VL centrale"
      },
      {
        "label": "Teneur en eau",
        "value": "48%"
      },
      {
        "label": "Conditionnement",
        "value": "Boite de 6 lentilles"
      },
      {
        "label": "Renouvellement",
        "value": "Mensuelle"
      },
      {
        "label": "Durée de port",
        "value": "Journalier"
      }
    ]
  },
  "hr-1-day": {
    "subtitle": "",
    "paragraphs": [
      "Destinées aux myopes ou hypermétropes, les lentilles Ophtalmic HR 1 Day sont des lentilles journalières qui s'adaptent à votre mode de vie et vos loisirs. Ces lentilles sont conçues avec un matériau silicone-hydrogel pour une sécurité et un confort de port optimisés.",
      "Equipée d'un filtre UV pour protéger vos yeux.*",
      "Elles sont également disponible en renouvellement mensuel.",
      "*Les lentilles de contact ne peuvent se substituer au port de lunettes avec filtre UV car elles ne recouvrent pas la totalité des tissus oculaires."
    ],
    "specs": [
      {
        "label": "Gamme",
        "value": "Ophtalmic HR 1 day"
      },
      {
        "label": "Matériau",
        "value": "Somofilcon A"
      },
      {
        "label": "Amétropie",
        "value": "Myope ou Hypermétrope"
      },
      {
        "label": "Filtre UV",
        "value": "Oui"
      },
      {
        "label": "Diamètre",
        "value": "14,10"
      },
      {
        "label": "Rayons",
        "value": "8,60"
      },
      {
        "label": "Puissances",
        "value": "-10.00/+8.00 D"
      },
      {
        "label": "Teneur en eau",
        "value": "56%"
      },
      {
        "label": "Conditionnement",
        "value": "Boîte de 30 ou de 90 lentilles"
      },
      {
        "label": "Renouvellement",
        "value": "Journalière"
      },
      {
        "label": "Durée de port",
        "value": "Journalier"
      }
    ]
  },
  "hr-1-day-toric": {
    "subtitle": "",
    "paragraphs": [
      "Destinées aux astigmates, les lentilles journalières Ophtalmic HR 1 Day Toric ont une géométrie permettant une bonne stabilisation de la lentille ainsi qu'une vision nette même à faible contraste. Ces lentilles sont conçues avec un matériau silicone-hydrogel pour une sécurité et un confort de port optimisés. Equipées d'un filtre UV pour protéger vos yeux*, elles sont également disponibles en renouvellement mensuel.",
      "*Les lentilles de contact ne peuvent se substituer au port de lunettes avec filtre UV car elles ne recouvrent pas la totalité des tissus oculaires."
    ],
    "specs": [
      {
        "label": "Gamme",
        "value": "Ophtalmic HR 1 day"
      },
      {
        "label": "Matériau",
        "value": "Somofilcon A"
      },
      {
        "label": "Amétropie",
        "value": "Astigmate"
      },
      {
        "label": "Filtre UV",
        "value": "Oui"
      },
      {
        "label": "Diamètre",
        "value": "14,30"
      },
      {
        "label": "Rayons",
        "value": "8.60"
      },
      {
        "label": "Teneur en eau",
        "value": "56%"
      },
      {
        "label": "Conditionnement",
        "value": "Boîte de 30 ou de 90 lentilles"
      },
      {
        "label": "Renouvellement",
        "value": "Journalière"
      },
      {
        "label": "Durée de port",
        "value": "Journalier"
      }
    ]
  },
  "hr-1-day-progressive": {
    "subtitle": "",
    "paragraphs": [
      "Destinées aux presbytes, les lentilles journalière Ophtalmic HR 1Day Progressive ont une géométrie progressive et asphérique qui permet une vision nette à toutes les distances même en faible contraste. Leur matériau silicone-hydrogel procure une sécurité et un confort de port optimisés.",
      "Equipée d'un filtre UV pour protéger vos yeux.*",
      "Existe également en renouvellement mensuel.",
      "*Les lentilles de contact ne peuvent se substituer au port de lunettes avec filtre UV car elles ne recouvrent pas la totalité des tissus oculaires."
    ],
    "specs": [
      {
        "label": "Gamme",
        "value": "Ophtalmic HR 1 day"
      },
      {
        "label": "Matériau",
        "value": "Somofilcon A"
      },
      {
        "label": "Amétropie",
        "value": "Presbyte"
      },
      {
        "label": "Filtre UV",
        "value": "Oui"
      },
      {
        "label": "Diamètre",
        "value": "14,10"
      },
      {
        "label": "Rayons",
        "value": "8.60"
      },
      {
        "label": "Puissances",
        "value": "-6.00/+5.00 D"
      },
      {
        "label": "Teneur en eau",
        "value": "56%"
      },
      {
        "label": "Conditionnement",
        "value": "Boîte de 30 ou de 90 lentilles"
      },
      {
        "label": "Renouvellement",
        "value": "Journalière"
      },
      {
        "label": "Durée de port",
        "value": "Journalier"
      }
    ]
  },
  "sweet-1-day-spheric": {
    "subtitle": "Repousser les limites du confort",
    "paragraphs": [
      "Les lentilles journalières Ophtalmic Sweet 1 Day ont un design asphérique offrant aux myopes et hypermétropes une vision Haute Définition et un confort accru.",
      "Les lentilles journalières Ophtalmic Sweet 1 Day Spheric sont conçues avec un matériau silicone-hydrogel associé à la Technologie S'WET (Surface Wetting Equilibrium Technology) permettant de repousser les limites du confort sans compromis sur la sécurité ! Ophtalmic Sweet 1 Day permet ainsi un confort de port tout au long de la journée même pour les yeux les plus sensibles. Elles intègrent également un filtre UV* Classe 1 FDA.",
      "Disponibles dans la même gamme, en renouvellement bimensuel: Ophtalmic Sweet Spheric.",
      "*Les lentilles de contact ne peuvent se substituer au port de lunettes avec filtre UV car elles ne recouvrent pas la totalité des tissus oculaires"
    ],
    "specs": [
      {
        "label": "Gamme",
        "value": "Ophtalmic Sweet 1 day"
      },
      {
        "label": "Matériau",
        "value": "Silicone-Hydrogel"
      },
      {
        "label": "Amétropie",
        "value": "Myopie / Hypermétropie"
      },
      {
        "label": "Filtre UV",
        "value": "Oui"
      },
      {
        "label": "Diamètre",
        "value": "14.2"
      },
      {
        "label": "Rayons",
        "value": "8.6"
      },
      {
        "label": "Puissances",
        "value": "- 12.00D à +6.00D"
      },
      {
        "label": "Teneur en eau",
        "value": "45 %"
      },
      {
        "label": "Conditionnement",
        "value": "Boîte de 30 ou 90 lentilles"
      },
      {
        "label": "Renouvellement",
        "value": "Journalière"
      },
      {
        "label": "Durée de port",
        "value": "Journalier"
      }
    ]
  },
  "sweet-1-day-progressive": {
    "subtitle": "Repousser les limites du confort",
    "paragraphs": [
      "Les lentilles Ophtalmic Sweet 1 Day Progressive sont les 1ères journalières pour presbytes avec quatre additions pour une adaptation au plus près des besoins visuels.",
      "Les lentilles journalières pour presbytes Ophtalmic Sweet 1 Progressive sont conçues avec un matériau silicone-hydrogel associé à la Technologie S'WET (Surface Wetting Equilibrium Technology) permettant de repousser les limites du confort sans compromis sur la sécurité ! Les lentilles Ophtalmic Sweet 1 Progressive s'adaptent aussi simplement que des verres progressifs grâce à leur géométrie asphérique et progressive ainsi que la vision de près centrale. Elles intègrent également un filtre UV* Classe 1 FDA.",
      "Disponibles dans la même gamme, en renouvellement bimensuel: Ophtalmic Sweet Progressive.",
      "*Les lentilles de contact ne peuvent se substituer au port de lunettes avec filtre UV car elles ne recouvrent pas la totalité des tissus oculaires"
    ],
    "specs": [
      {
        "label": "Gamme",
        "value": "Ophtalmic Sweet 1 day"
      },
      {
        "label": "Matériau",
        "value": "Silicone-Hydrogel"
      },
      {
        "label": "Amétropie",
        "value": "Presbytie"
      },
      {
        "label": "Filtre UV",
        "value": "Oui"
      },
      {
        "label": "Diamètre",
        "value": "14.2"
      },
      {
        "label": "Rayons",
        "value": "8.6"
      },
      {
        "label": "Puissances",
        "value": "- 12.00 à + 6.00 | 4 additions"
      },
      {
        "label": "Addition",
        "value": "add max 1,25 à 2,75 par 0,50"
      },
      {
        "label": "Teneur en eau",
        "value": "45 %"
      },
      {
        "label": "Conditionnement",
        "value": "Boîte de 30 ou 90 lentilles"
      },
      {
        "label": "Renouvellement",
        "value": "Journalière"
      },
      {
        "label": "Durée de port",
        "value": "Journalier"
      }
    ]
  },
  "sweet-spheric": {
    "subtitle": "L’adaptation tout en douceur",
    "paragraphs": [
      "Ophtalmic Sweet Spheric est une lentille de contact bimensuelle pour myopes ou hypermétropes.",
      "Destinée aux myopes et hypermétropes, Ophtalmic Sweet Spheric est une nouvelle lentille bimensuelle* conçue avec un matériau silicone-hydrogel novateur.",
      "Contenant du hyaluronate de sodium, la lentille Ophtalmic Sweet Spheric assure un confort de port tout au long de la journée même pour les yeux les plus sensibles.",
      "*Les lentilles à renouvellement bimensuel et port journalier doivent être renouvellées tous les 15 jours.",
      "Elles sont également disponibles en renouvellement journalier : Ophtalmic Sweet 1Day spheric"
    ],
    "specs": [
      {
        "label": "Gamme",
        "value": "Ophtalmic Sweet"
      },
      {
        "label": "Matériau",
        "value": "Silicone-Hydrogel"
      },
      {
        "label": "Amétropie",
        "value": "Myopie / Hypermétropie"
      },
      {
        "label": "Diamètre",
        "value": "14.2"
      },
      {
        "label": "Rayons",
        "value": "8.6"
      },
      {
        "label": "Puissances",
        "value": "- 12.00D à +8.00D"
      },
      {
        "label": "Teneur en eau",
        "value": "45 %"
      },
      {
        "label": "Conditionnement",
        "value": "Boîte de 6 lentilles"
      },
      {
        "label": "Renouvellement",
        "value": "Bimensuelle"
      },
      {
        "label": "Durée de port",
        "value": "Journalier"
      }
    ]
  },
  "sweet-toric": {
    "subtitle": "L’adaptation tout en douceur",
    "paragraphs": [
      "Ophtalmic Sweet Toric est une lentille bimensuelle pour astigmates, conçue avec une géométrie de face avant monocourbe et un système de stabilisation dynamique.",
      "Destinée aux astigmates, Ophtalmic Sweet Toric est une lentille bimensuelle* conçue avec un matériau silicone-hydrogel novateur.",
      "Contenant du hyaluronate de sodium, la lentille Ophtalmic Sweet Toric assure un confort de port tout au long de la journée même pour les yeux les plus sensibles. Sa géométrie permet une vision nette et stable à toutes les distances.",
      "*Les lentilles à renouvellement bimensuel et port journalier doivent être renouvellées tous les 15 jours."
    ],
    "specs": [
      {
        "label": "Gamme",
        "value": "Ophtalmic Sweet"
      },
      {
        "label": "Matériau",
        "value": "Silicone-Hydrogel"
      },
      {
        "label": "Amétropie",
        "value": "Astigmatisme"
      },
      {
        "label": "Diamètre",
        "value": "14.2"
      },
      {
        "label": "Rayons",
        "value": "8.6"
      },
      {
        "label": "Puissances",
        "value": "-9,00D à +6,00D"
      },
      {
        "label": "Cylindre",
        "value": "-0,75 à -2,25 par 0,50"
      },
      {
        "label": "Axe",
        "value": "Tous par 10°"
      },
      {
        "label": "Teneur en eau",
        "value": "45 %"
      },
      {
        "label": "Conditionnement",
        "value": "Boîte de 6 lentilles"
      },
      {
        "label": "Renouvellement",
        "value": "Bimensuelle"
      },
      {
        "label": "Durée de port",
        "value": "Journalier"
      }
    ]
  },
  "sweet-progressive": {
    "subtitle": "L’adaptation tout en douceur",
    "paragraphs": [
      "Ophtalmic Sweet Progressive permet d'adapter les presbytes en lentilles de contact aussi simplement que pour des lunettes progressives !",
      "Destinée aux presbytes, Ophtalmic Sweet Progressive est une nouvelle lentille bimensuelle* à vision de près centrale, disponible en 4 additions pour une adaptation au plus près de vos besoins! Conçue avec un matériau silicone-hydrogel novateur contenant du hyaluronate de sodium, la lentille Ophtalmic Sweet Progressive assure un confort de port tout au long de la journée même pour les yeux les plus sensibles.",
      "*Les lentilles à renouvellement bimensuel et port journalier doivent être renouvelées tous les 15 jours.",
      "Elles sont également disponibles en renouvellement journalier : Ophtalmic Sweet 1D Progressive"
    ],
    "specs": [
      {
        "label": "Gamme",
        "value": "Ophtalmic Sweet"
      },
      {
        "label": "Matériau",
        "value": "Silicone-Hydrogel"
      },
      {
        "label": "Amétropie",
        "value": "Presbytie"
      },
      {
        "label": "Diamètre",
        "value": "14.2"
      },
      {
        "label": "Rayons",
        "value": "8.6"
      },
      {
        "label": "Puissances",
        "value": "- 12.00D à +6.00D"
      },
      {
        "label": "Addition",
        "value": "add max 1,25 à 2,75 par 0,50"
      },
      {
        "label": "Teneur en eau",
        "value": "45 %"
      },
      {
        "label": "Conditionnement",
        "value": "Boîte de 6 lentilles"
      },
      {
        "label": "Renouvellement",
        "value": "Bimensuelle"
      },
      {
        "label": "Durée de port",
        "value": "Journalier"
      }
    ]
  },
  "rx-universel-spheric-hydrogel": {
    "subtitle": "Un nouvel univers pour vos adaptations",
    "paragraphs": [
      "Les lentilles pour myopes et hypermétropes Ophtalmic RX Universel Spheric Hydrogel font partie de l'innovante gamme Ophtalmic RX Universel à paramètres élargis.",
      "Destinées aux myopes ou hypermétropes, les lentilles Ophtalmic RX Universel Spheric Hydrogel à paramètres élargis permettent d'adapter la majorité des porteurs en toute simplicité. Leur matériau en hydrogel et leur renouvellement mensuel permet d'optimiser le confort de port. Leur teinte bleutée discrète facilite la manipulation de la lentille lors de la pose, du retrait et de l'entretien.",
      "Cette nouvelle gamme \"sur mesure\" équipée d'un filtre UV est également disponible en silicone hydrogel."
    ],
    "specs": [
      {
        "label": "Gamme",
        "value": "Ophtalmic RX Universel"
      },
      {
        "label": "Matériau",
        "value": "Hydrogel | Filcon 2"
      },
      {
        "label": "Amétropie",
        "value": "Myopie/Hypermétropie"
      },
      {
        "label": "Filtre UV",
        "value": "Oui"
      },
      {
        "label": "Diamètre",
        "value": "13.00 à 16.00 mm par 0,50 mm"
      },
      {
        "label": "Rayons",
        "value": "7,10 à 9,80 mm par 0,30 mm"
      },
      {
        "label": "Puissances",
        "value": "-30,00 à +30,00 par 0,25 D"
      },
      {
        "label": "Teneur en eau",
        "value": "59%"
      },
      {
        "label": "Conditionnement",
        "value": "Boîte de 6 lentilles"
      },
      {
        "label": "Renouvellement",
        "value": "Mensuelle"
      },
      {
        "label": "Durée de port",
        "value": "Journalier"
      }
    ]
  },
  "rx-universel-toric-hydrogel": {
    "subtitle": "Un nouvel univers pour vos adaptations",
    "paragraphs": [
      "Les lentilles pour astigmates Ophtalmic RX Universel Toric Hydrogel font partie de l'innovante gamme Universel à paramètres élargis.",
      "Destinées aux astigmates, les lentilles Ophtalmic RX Universel Toric Hydrogel à paramètres élargis permettent d'adapter la majorité des porteurs avec une précision de l'ordre du nanomètre. Leur matériau en hydrogel et leur renouvellement mensuel permet d'optimiser le confort de port. La teinte bleutée discrète facilite la manipulation de la lentille lors de la pose, du retrait et de l'entretien.",
      "Cette nouvelle gamme \"sur mesure\" équipée d'un filtre UV est également disponible en silicone hydrogel."
    ],
    "specs": [
      {
        "label": "Gamme",
        "value": "Ophtalmic RX Universel"
      },
      {
        "label": "Matériau",
        "value": "Hydrogel | Filcon 2"
      },
      {
        "label": "Amétropie",
        "value": "Astigmate"
      },
      {
        "label": "Filtre UV",
        "value": "Oui"
      },
      {
        "label": "Diamètre",
        "value": "13.00 à 16.00 mm par 0,50 mm"
      },
      {
        "label": "Rayons",
        "value": "7,10 à 9,80 mm par 0,30 mm"
      },
      {
        "label": "Puissances",
        "value": "-30,00 à +30,00 par 0,25 D"
      },
      {
        "label": "Cylindre",
        "value": "-0,75 à -8,00 par 0,25D"
      },
      {
        "label": "Axe",
        "value": "Tous par 1°"
      },
      {
        "label": "Teneur en eau",
        "value": "59%"
      },
      {
        "label": "Conditionnement",
        "value": "Boîte de 6 lentilles"
      },
      {
        "label": "Renouvellement",
        "value": "Mensuelle"
      },
      {
        "label": "Durée de port",
        "value": "Journalier"
      }
    ]
  },
  "rx-universel-progressive-hydrogel": {
    "subtitle": "Un nouvel univers pour vos adaptations",
    "paragraphs": [
      "Les lentilles pour presbytes Ophtalmic RX Universel Progressive Hydrogel font partie de l'innovante gamme RX Universel à paramètres élargis.",
      "Destinées aux presbytes, les lentilles Ophtalmic RX Universel Hydrogel Progressive à paramètres élargis permettent d'adapter la majorité des porteurs en toute simplicité. Leur matériau en hydrogel et leur renouvellement mensuel permet d'optimiser le confort de port.",
      "Leur géométrie progressive à vision de près centrale combinée à la multitude des additions disponibles, permettent de personnaliser l'adaptation au plus près de vos besoins. La teinte bleutée discrète facilite la manipulation de la lentille lors de la pose, du retrait et de l'entretien.",
      "Cette nouvelle gamme \"sur mesure\" équipée d'un filtre UV est également disponible en silicone hydrogel."
    ],
    "specs": [
      {
        "label": "Gamme",
        "value": "Ophtalmic RX Universel"
      },
      {
        "label": "Matériau",
        "value": "Hydrogel | Filcon 2"
      },
      {
        "label": "Amétropie",
        "value": "Presbytie"
      },
      {
        "label": "Filtre UV",
        "value": "Oui"
      },
      {
        "label": "Diamètre",
        "value": "13.00 à 16.00 mm par 0,50 mm"
      },
      {
        "label": "Rayons",
        "value": "7,10 à 9,80 mm par 0,30 mm"
      },
      {
        "label": "Puissances",
        "value": "-30,00 à +30,00 par 0,25 D"
      },
      {
        "label": "Addition",
        "value": "+0,50 à +4,00 par 0,50 D\nVP ou VL centrale"
      },
      {
        "label": "Teneur en eau",
        "value": "59%"
      },
      {
        "label": "Conditionnement",
        "value": "Boîte de 6 lentilles"
      },
      {
        "label": "Renouvellement",
        "value": "Mensuelle"
      },
      {
        "label": "Durée de port",
        "value": "Journalier"
      }
    ]
  },
  "rx-universel-toric-progressive-hydrogel": {
    "subtitle": "Un nouvel univers pour vos adaptations",
    "paragraphs": [
      "Les lentilles pour astigmates presbytes Ophtalmic RX Universel Toric Progressive Hydrogel font partie de l'innovante gamme RX Universel à paramètres élargis.",
      "Destinées aux astigmates presbytes, les lentilles Ophtalmic RX Universel Toric Progressive Hydrogel à paramètres élargis permettent d'adapter la majorité des porteurs presbytes et astigmates en toute simplicité. Leur matériau en hydrogel et leur renouvellement mensuel permet d'optimiser le confort de port.",
      "Leur géométrie progressive à vision de près centrale combiné à la multitude des additions disponibles, permettent de personnaliser l'adaptation au plus près de vos besoins. La teinte bleutée discrète facilite la manipulation de la lentille lors de la pose, du retrait et de l'entretien.",
      "Cette nouvelle gamme \"sur mesure\" équipée d'un filtre UV est également disponible en silicone hydrogel."
    ],
    "specs": [
      {
        "label": "Gamme",
        "value": "Ophtalmic RX Universel"
      },
      {
        "label": "Matériau",
        "value": "Hydrogel | Filcon 2"
      },
      {
        "label": "Amétropie",
        "value": "Astigmatisme et Presbytie"
      },
      {
        "label": "Filtre UV",
        "value": "Oui"
      },
      {
        "label": "Diamètre",
        "value": "13.00 à 16.00 mm par 0,50 mm"
      },
      {
        "label": "Rayons",
        "value": "7,10 à 9,80 mm par 0,30 mm"
      },
      {
        "label": "Puissances",
        "value": "-30,00 à +30,00 par 0,25 D"
      },
      {
        "label": "Cylindre",
        "value": "-0,75 à -8,00 par 0,25D"
      },
      {
        "label": "Axe",
        "value": "Tous par 1°"
      },
      {
        "label": "Addition",
        "value": "+0,50 à +4,00 par 0,50 D\nVP ou VL centrale"
      },
      {
        "label": "Teneur en eau",
        "value": "59%"
      },
      {
        "label": "Conditionnement",
        "value": "Boîte de 6 lentilles"
      },
      {
        "label": "Renouvellement",
        "value": "Mensuelle"
      },
      {
        "label": "Durée de port",
        "value": "Journalier"
      }
    ]
  },
  "rx-universel-spheric-sih": {
    "subtitle": "Un nouvel univers pour vos adaptations",
    "paragraphs": [
      "Les lentilles pour myopes et hypermétropes Ophtalmic Universel RX Spheric Silicone-Hydrogel font partie de l'innovante gamme RX Universel à paramètres élargis.",
      "Les lentilles Ophtalmic RX Universel Spheric Silicone Hydrogel à paramètres élargis permettent d'adapter la majorité des porteurs myopes ou hypermétropes en toute simplicité. Leur matériau en silicone hydrogel et leur renouvellement mensuel permet d'optimiser le confort de port. La teinte bleutée discrète facilite la manipulation de la lentille lors de la pose, du retrait et de l'entretien.",
      "Cette nouvelle gamme \"sur mesure\" équipée d'un filtre UV est également disponible en hydrogel."
    ],
    "specs": [
      {
        "label": "Gamme",
        "value": "Ophtalmic RX Universel"
      },
      {
        "label": "Matériau",
        "value": "Silicone Hydrogel | Filcon 5B"
      },
      {
        "label": "Amétropie",
        "value": "Myopie / Hypermétropie"
      },
      {
        "label": "Filtre UV",
        "value": "Oui"
      },
      {
        "label": "Diamètre",
        "value": "13.00 à 16.00 mm par 0,50 mm"
      },
      {
        "label": "Rayons",
        "value": "7,10 à 9,80 mm par 0,30 mm"
      },
      {
        "label": "Puissances",
        "value": "-30,00 à +30,00 par 0,25 D"
      },
      {
        "label": "Teneur en eau",
        "value": "75 %"
      },
      {
        "label": "Conditionnement",
        "value": "Boîte de 6 lentilles"
      },
      {
        "label": "Renouvellement",
        "value": "Mensuelle"
      },
      {
        "label": "Durée de port",
        "value": "Journalier"
      }
    ]
  },
  "rx-universel-toric-sih": {
    "subtitle": "Un nouvel univers pour vos adaptations",
    "paragraphs": [
      "Les lentilles mensuelles pour astigmates Ophtalmic RX Universel Toric Silicone-Hydrogel font partie de la gamme Ophtalmic RX Universel à paramètres élargis.",
      "Destinées aux astigmates, les lentilles Ophtalmic RX Universel Toric Silicone-Hydrogel à paramètres élargis permettent d'adapter la majorité des porteurs avec une précision de l'ordre du nanomètre. Leur matériau en silicone hydrogel et leur renouvellement mensuel permet d'optimiser le confort de port. La teinte bleutée discrète facilite la manipulation de la lentille lors de la pose, du retrait et de l'entretien.",
      "Cette nouvelle gamme \"sur mesure\" équipée d'un filtre UV est également disponible en hydrogel."
    ],
    "specs": [
      {
        "label": "Gamme",
        "value": "Ophtalmic RX Universel"
      },
      {
        "label": "Matériau",
        "value": "Silicone Hydrogel | Filcon 5B"
      },
      {
        "label": "Amétropie",
        "value": "Astigmatisme"
      },
      {
        "label": "Filtre UV",
        "value": "Oui"
      },
      {
        "label": "Diamètre",
        "value": "13.00 à 16.00 mm par 0,50 mm"
      },
      {
        "label": "Rayons",
        "value": "7,10 à 9,80 mm par 0,30 mm"
      },
      {
        "label": "Puissances",
        "value": "-30,00 à +30,00 par 0,25 D"
      },
      {
        "label": "Cylindre",
        "value": "-0,75 à -8,00 par 0,25D"
      },
      {
        "label": "Axe",
        "value": "Tous par 1°"
      },
      {
        "label": "Teneur en eau",
        "value": "75%"
      },
      {
        "label": "Conditionnement",
        "value": "Boîte de 6 lentilles"
      },
      {
        "label": "Renouvellement",
        "value": "Mensuelle"
      },
      {
        "label": "Durée de port",
        "value": "Journalier"
      }
    ]
  },
  "rx-universel-progressive-sih": {
    "subtitle": "Un nouvel univers pour vos adaptations",
    "paragraphs": [
      "Les lentilles pour presbytes Ophtalmic RX Universel Progressive Silicone-Hydrogel font partie de la gamme de lentilles \"sur-mesure\" Ophtalmic RX Universel.",
      "Destinées aux presbytes, les lentilles Ophtalmic Universel Progressive Silicone-Hydrogel à paramètres élargis permettent d'adapter la majorité des porteurs presbytes en toute simplicité. Leur matériau en silicone hydrogel et leur renouvellement mensuel procurent un confort de port optimisé.",
      "Grâce à une géométrie progressive à vision de près centrale, combinée à la multitude des additions disponibles, ces lentilles progressives personnalisent l'adaptation au plus près des besoins de chaque porteuse et porteur presbyte. La teinte bleutée discrète facilite la manipulation de la lentille lors de la pose, du retrait et de l'entretien. Ces lentilles progressives sont également disponibles en Hydrogel, dans la même gamme."
    ],
    "specs": [
      {
        "label": "Gamme",
        "value": "Ophtalmic RX Universel"
      },
      {
        "label": "Matériau",
        "value": "Silicone Hydrogel | Filcon 5B"
      },
      {
        "label": "Amétropie",
        "value": "Presbytie"
      },
      {
        "label": "Filtre UV",
        "value": "Oui"
      },
      {
        "label": "Diamètre",
        "value": "13.00 à 16.00 mm par 0,50 mm"
      },
      {
        "label": "Rayons",
        "value": "7,10 à 9,80 mm par 0,30 mm"
      },
      {
        "label": "Puissances",
        "value": "-30,00 à +30,00 par 0,25 D"
      },
      {
        "label": "Addition",
        "value": "+0,50 à +4,00 par 0,50 D\nVP ou VL centrale"
      },
      {
        "label": "Teneur en eau",
        "value": "75%"
      },
      {
        "label": "Conditionnement",
        "value": "Boîte de 6 lentilles"
      },
      {
        "label": "Renouvellement",
        "value": "Mensuelle"
      },
      {
        "label": "Durée de port",
        "value": "Journalier"
      }
    ]
  },
  "rx-universel-toric-progressive-sih": {
    "subtitle": "Un nouvel univers pour vos adaptations",
    "paragraphs": [
      "Les lentilles pour astigmates presbytes Ophtalmic RX Universel Silicone-Hydrogel Toric Progressive font partie de la gamme \"sur mesure\" Ophtalmic RX Universel",
      "Destinées aux astigmates presbytes, les lentilles Ophtalmic RX Universel Toric Progressive Silicone-Hydrogel à paramètres élargis permettent d'adapter la majorité des porteurs en toute simplicité. Leur matériau en silicone hydrogel et leur renouvellement mensuel procurent un confort de port optimisé. Grâce à une géométrie progressive à vision de près centrale, combinée à la multitude des additions disponibles, ces lentilles toriques progressives permettent de personnaliser l'adaptation au plus près des besoins de chaque porteuse et porteur.",
      "La teinte bleutée discrète facilite la manipulation de la lentille lors de la pose, du retrait et de l'entretien. Cette nouvelle gamme \"sur mesure\" équipée d'un filtre UV est également disponible en hydrogel."
    ],
    "specs": [
      {
        "label": "Gamme",
        "value": "Ophtalmic RX Universel"
      },
      {
        "label": "Matériau",
        "value": "Silicone Hydrogel | Filcon 5B"
      },
      {
        "label": "Amétropie",
        "value": "Astigmatisme et Presbytie"
      },
      {
        "label": "Filtre UV",
        "value": "Oui"
      },
      {
        "label": "Diamètre",
        "value": "13.00 à 16.00 mm par 0,50 mm"
      },
      {
        "label": "Rayons",
        "value": "7,10 à 9,80 mm par 0,30 mm"
      },
      {
        "label": "Puissances",
        "value": "-30,00 à +30,00 par 0,25 D"
      },
      {
        "label": "Cylindre",
        "value": "-0,75 à -8,00 par 0,25D"
      },
      {
        "label": "Axe",
        "value": "Tous par 1°"
      },
      {
        "label": "Addition",
        "value": "+0,50 à +4,00 par 0,50 D\nVP ou VL centrale"
      },
      {
        "label": "Teneur en eau",
        "value": "75%"
      },
      {
        "label": "Conditionnement",
        "value": "Boîte de 6 lentilles"
      },
      {
        "label": "Renouvellement",
        "value": "Mensuelle"
      },
      {
        "label": "Durée de port",
        "value": "Journalier"
      }
    ]
  },
  "rx-universel-myorelax": {
    "subtitle": "Freination de la myopie",
    "paragraphs": [
      "Les lentilles de contact Ophtalmic RX Universel Myorelax permettent de freiner la myopie dès le plus jeune âge grâce à la technologie Extended Depth of Focus (EDOF).",
      "Proposer à chaque jeune myope une solution adaptée pour freiner la myopie, qu’il s’agisse de verres ou de lentilles, est essentiel pour préserver leur santé visuelle à long terme. Les innovantes lentilles de contact mensuelles Ophtalmic RX Universel Myorelax offrent une alternative idéale pour les jeunes actifs ou sportifs souhaitant corriger et freiner la myopie en toute liberté ! Elles sont disponibles dans une large gamme de paramètres pour une adaptation personnalisée. Dotées de la technologie brevetée EDOF (Extended Depth of Focus) du Brien Holden Vision Institute, les lentilles Ophtalmic RX Universel Myorelax permettent la suppression du défocus hypermétropique."
    ],
    "specs": [
      {
        "label": "Gamme",
        "value": "Ophtalmic RX Universel Myorelax"
      },
      {
        "label": "Matériau",
        "value": "Silicone-Hydrogel Filcon 5B"
      },
      {
        "label": "Amétropie",
        "value": "Myopie"
      },
      {
        "label": "Filtre UV",
        "value": "Oui"
      },
      {
        "label": "Diamètre",
        "value": "13,50 à 15,50 mm par 0,50 mm"
      },
      {
        "label": "Rayons",
        "value": "7,10 à 9,80 mm par 0,30 mm"
      },
      {
        "label": "Puissances",
        "value": "-15,00 à -0,25 par 0,25 D"
      },
      {
        "label": "Cylindre",
        "value": "-0,75 à -8.00 par 0,25D"
      },
      {
        "label": "Axe",
        "value": "Tous par 1°"
      },
      {
        "label": "Teneur en eau",
        "value": "75%"
      },
      {
        "label": "Conditionnement",
        "value": "Boîte de 6 lentilles"
      },
      {
        "label": "Renouvellement",
        "value": "Mensuelle"
      },
      {
        "label": "Durée de port",
        "value": "Journalier"
      }
    ]
  },
  "rx-universel-myorelax-toric": {
    "subtitle": "Freination de la myopie",
    "paragraphs": [
      "Les lentilles de contact Ophtalmic RX Universel Myorelax Toric permettent de freiner la myopie dès le plus jeune âge grâce à la technologie Extended Depth of Focus (EDOF).",
      "Proposer à chaque jeune myope une solution adaptée pour freiner la myopie, qu’il s’agisse de verres ou de lentilles, est essentiel pour préserver leur santé visuelle à long terme. Les innovantes lentilles de contact mensuelles Ophtalmic RX Universel Myorelax offrent une alternative idéale pour les jeunes actifs ou sportifs souhaitant corriger et freiner la myopie en toute liberté ! Elles sont disponibles dans une large gamme de paramètres pour une adaptation personnalisée. Dotées de la technologie brevetée EDOF (Extended Depth of Focus) du Brien Holden Vision Institute, les lentilles Ophtalmic RX Universel Myorelax permettent la suppression du défocus hypermétropique."
    ],
    "specs": [
      {
        "label": "Gamme",
        "value": "Ophtalmic RX Universel Myorelax"
      },
      {
        "label": "Matériau",
        "value": "Silicone-Hydrogel Filcon 5B"
      },
      {
        "label": "Amétropie",
        "value": "Myopie"
      },
      {
        "label": "Filtre UV",
        "value": "Oui"
      },
      {
        "label": "Diamètre",
        "value": "13,50 à 15,50 mm par 0,50 mm"
      },
      {
        "label": "Rayons",
        "value": "7,10 à 9,80 mm par 0,30 mm"
      },
      {
        "label": "Puissances",
        "value": "-15,00 à -0,25 par 0,25 D"
      },
      {
        "label": "Cylindre",
        "value": "-0,75 à -8.00 par 0,25D"
      },
      {
        "label": "Axe",
        "value": "Tous par 1°"
      },
      {
        "label": "Teneur en eau",
        "value": "75%"
      },
      {
        "label": "Conditionnement",
        "value": "Boîte de 6 lentilles"
      },
      {
        "label": "Renouvellement",
        "value": "Mensuelle"
      },
      {
        "label": "Durée de port",
        "value": "Journalier"
      }
    ]
  },
  "srt-spheric": {
    "subtitle": "",
    "paragraphs": [
      "L’innovante lentille mensuelle Ophtalmic Srt Spheric avec ScreenRelax Technology® a été conçu pour répondre au mode de vie actuel des myopes et hypermétropes.",
      "La ScreenRelax Technology permet de soulager l'effort accommodatif du porteur devant les écrans tout en conservant une vision nette et confortable à toutes les distances.",
      "La lentille Ophtalmic Srt Spheric prévient et réduit les symptômes liés à la fatigue numérique.*",
      "*La technologie ScreenRelax Technology® permet une relaxe accommodative et soulage ainsi la sur-accommodation physiologique."
    ],
    "specs": [
      {
        "label": "Gamme",
        "value": "Ophtalmic SRT"
      },
      {
        "label": "Matériau",
        "value": "Silicone-Hydrogel"
      },
      {
        "label": "Amétropie",
        "value": "Myope ou hypermétrope"
      },
      {
        "label": "Diamètre",
        "value": "14.20"
      },
      {
        "label": "Rayons",
        "value": "8.60"
      },
      {
        "label": "Puissances",
        "value": "- 12.00D à + 8.00D"
      },
      {
        "label": "Teneur en eau",
        "value": "45%"
      },
      {
        "label": "Conditionnement",
        "value": "Boîte de 6 lentilles"
      },
      {
        "label": "Renouvellement",
        "value": "Mensuelle"
      },
      {
        "label": "Durée de port",
        "value": "Journalier"
      }
    ]
  },
  "hydrofeel-55-aspheric": {
    "subtitle": "",
    "paragraphs": [
      "La lentille Ophtalmic Hydrofeel 55 Aspheric est destinée à la correction de la myopie ou de l'hypermétropie. Fabriquée avec un matériau hydrogel optimisé, elle permet un port confortable préservant la santé oculaire.",
      "De géométrie asphérique, cette lentille mensuelle assure une vision nette même en faible luminosité ou faible contraste. La lentille Ophtalmic Hydrofeel 55 Aspheric intègre également un filtre UV pour protéger vos yeux.*",
      "*Les lentilles de contact ne peuvent se substituer au port de lunettes avec filtre UV car elles ne recouvrent pas la totalité des tissus oculaires."
    ],
    "specs": [
      {
        "label": "Gamme",
        "value": "Ophtalmic Hydrofeel 55"
      },
      {
        "label": "Matériau",
        "value": "Hydrogel"
      },
      {
        "label": "Amétropie",
        "value": "Myopie / Hypermétropie"
      },
      {
        "label": "Filtre UV",
        "value": "Oui"
      },
      {
        "label": "Diamètre",
        "value": "14,20"
      },
      {
        "label": "Rayons",
        "value": "8,60 ou 8,80"
      },
      {
        "label": "Puissances",
        "value": "-12.00 à +10.00 dioptries"
      },
      {
        "label": "Teneur en eau",
        "value": "55 %"
      },
      {
        "label": "Conditionnement",
        "value": "Boîte de 6 lentilles"
      },
      {
        "label": "Renouvellement",
        "value": "Mensuelle"
      },
      {
        "label": "Durée de port",
        "value": "Journalier"
      }
    ]
  },
  "hydrofeel-55-toric": {
    "subtitle": "",
    "paragraphs": [
      "La lentille Ophtalmic Hydrofeel 55 Toric est destinée à la correction de l’astigmatisme. Fabriquée avec un matériau hydrogel optimisé, elle procure un confort optimal au quotidien.",
      "La lentille Hydrofeel 55 Toric est destinée au porteurs astigmates. Sa géométrie assure une vision nette et stable tout au long de la journée. Elle intègre un filtre UV pour protéger vos yeux.*",
      "*Les lentilles de contact ne peuvent se substituer au port de lunettes avec filtre UV car elles ne recouvrent pas la totalité des tissus oculaires."
    ],
    "specs": [
      {
        "label": "Gamme",
        "value": "Ophtalmic Hydrofeel 55"
      },
      {
        "label": "Matériau",
        "value": "Hydrogel"
      },
      {
        "label": "Amétropie",
        "value": "Astigmatisme"
      },
      {
        "label": "Filtre UV",
        "value": "Oui"
      },
      {
        "label": "Diamètre",
        "value": "14.2"
      },
      {
        "label": "Rayons",
        "value": "8.6"
      },
      {
        "label": "Puissances",
        "value": "- 8.00D à + 6.00D"
      },
      {
        "label": "Cylindre",
        "value": "-0,75 à -2,25 par 0,50"
      },
      {
        "label": "Axe",
        "value": "Tous par 10°"
      },
      {
        "label": "Teneur en eau",
        "value": "55%"
      },
      {
        "label": "Conditionnement",
        "value": "Boîte de 6 lentilles"
      },
      {
        "label": "Renouvellement",
        "value": "Mensuelle"
      },
      {
        "label": "Durée de port",
        "value": "Journalier"
      }
    ]
  },
  "max2-plus": {
    "subtitle": "",
    "paragraphs": [
      "Un maximum de confort",
      "Destinées aux myopes ou hypermétropes, les lentilles Ophtalmic Max2+ possèdent une mouillabilité naturelle sans traitement de surface ni agent mouillant afin de préserver la physiologie oculaire.",
      "Equipée d'un filtre UV pour protéger vos yeux.*",
      "*Les lentilles de contact ne peuvent se substituer au port de lunettes avec filtre UV car elles ne recouvrent pas la totalité des tissus oculaires."
    ],
    "specs": [
      {
        "label": "Gamme",
        "value": "Ophtalmic Max2+"
      },
      {
        "label": "Matériau",
        "value": "Silicone-Hydrogel"
      },
      {
        "label": "Amétropie",
        "value": "Myope ou Hypermétrope"
      },
      {
        "label": "Filtre UV",
        "value": "Oui"
      },
      {
        "label": "Diamètre",
        "value": "14,20"
      },
      {
        "label": "Rayons",
        "value": "8,40"
      },
      {
        "label": "Puissances",
        "value": "-12,00 à +8,00 par pas de 0,50/0,25"
      },
      {
        "label": "Teneur en eau",
        "value": "55%"
      },
      {
        "label": "Conditionnement",
        "value": "Boite de 6 lentilles"
      },
      {
        "label": "Renouvellement",
        "value": "Bimensuelle"
      },
      {
        "label": "Durée de port",
        "value": "Journalier"
      }
    ]
  },
  "access-1-day": {
    "subtitle": "",
    "paragraphs": [
      "Ophtalmic Contactologie propose une nouvelle lentille journalière en silicone-hydrogel destinée aux myopes et hypermétropes à prix accessible : Ophtalmic Access 1 Day"
    ],
    "specs": [
      {
        "label": "Gamme",
        "value": "Ophtalmic Access"
      },
      {
        "label": "Matériau",
        "value": "Somofilcon A"
      },
      {
        "label": "Amétropie",
        "value": "Myopie/Hypermétropie"
      },
      {
        "label": "Filtre UV",
        "value": "Filtre UV"
      },
      {
        "label": "Diamètre",
        "value": "14"
      },
      {
        "label": "Rayons",
        "value": "8.6"
      },
      {
        "label": "Puissances",
        "value": "- 10.00 à + 8.00"
      },
      {
        "label": "Teneur en eau",
        "value": "56%"
      },
      {
        "label": "Conditionnement",
        "value": "Boîte de 30 ou 90 lentilles"
      },
      {
        "label": "Renouvellement",
        "value": "Journalière"
      },
      {
        "label": "Durée de port",
        "value": "Journalier"
      }
    ]
  }
};

export function getLensDetailsMap(locale: Locale): Record<string, LensDetailContent> {
  return locale === 'en' ? LENS_DETAILS_EN : LENS_DETAILS;
}

export function getLensDetail(
  id: string,
  locale: Locale = 'fr'
): LensDetailContent | undefined {
  const map = locale === 'en' ? LENS_DETAILS_EN : LENS_DETAILS;
  return map[id] ?? LENS_DETAILS[id];
}

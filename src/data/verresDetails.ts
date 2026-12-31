import type { Locale } from '../i18n/LocaleContext';
import type { VerreCategory } from './verres';
import { VERRES_DETAILS_EN } from './en/verresDetails';

export interface VerreProductDetail {
  id: string;
  name: string;
  subtitle: string;
  category: Exclude<VerreCategory, 'Tous'>;
  paragraphs: string[];
  advantages: string[];
  guarantees: string[];
  compatibilities?: {
    title?: string;
    items: string[];
  };
  image: string;
}

export const VERRES_DETAILS: Record<string, VerreProductDetail> = {
  "dynami-osm": {
    "id": "dynami-osm",
    "name": "Dynami OSM",
    "subtitle": "Votre regard, notre précision",
    "category": "Designs",
    "paragraphs": [
      "Innovation majeure dans l’univers des verres progressifs, Ophtalmic DYNAMI OSM est un verre conçu sur-mesure à partir de la dynamique oculaire du porteur.",
      "Ophtalmic DYNAMI OSM est un verre progressif sur-mesure qui respecte la manière dont chacun regarde son environnement. Une expérience immersive inédite réalisée à partir d’un casque de réalité virtuelle dans un environnement 3D contrôlé et naturel analyse simultanément les mouvements des yeux et de la tête. Cette signature révèle un profil visuel unique, véritable clé de conception du verre offrant une perception plus naturelle.",
      "En intégrant la prescription, la monture et la position de port, le design optimise la répartition des aberrations visuelles en les déplaçant vers les zones les moins sollicitées.",
      "Pour une perception plus naturelle, des champs visuels élargis et une aisance totale au quotidien."
    ],
    "advantages": [
      "Verre Haute Résolution, Technologie Freeform point par point",
      "Verre entièrement personnalisé avec champs visuels élargis et optimisés",
      "Vision harmonieuse et naturelle respectant la singularité de chaque regard",
      "Vision 3D exhaussée et perception des reliefs plus précises",
      "Expérience immersive en 3 minutes dans un environnement 3D contrôlé"
    ],
    "guarantees": [
      "Disponible en Origine France Garantie.",
      "Carte Porteur digitale (ou physique sur les verres Origine France Garantie) certifiant leur origine, indiquant les paramètres de l’équipement et coordonnées de l'opticien.",
      "Garantie d’adaptation de 6 mois, remplacement gratuit en cas d’insatisfaction."
    ],
    "image": "/images/verres/dynami-osm.webp"
  },
  "la-ptite-collection": {
    "id": "la-ptite-collection",
    "name": "La Ptite Collection",
    "subtitle": "Gamme exclusive de montures",
    "category": "Montures",
    "paragraphs": [
      "La P’tite Collection est la gamme exclusive de montures développée par Ophtalmic Compagnie alliant esthétisme, qualité et accessibilité.",
      "Conçue pour répondre aux exigences de tous les porteurs, ainsi qu’aux besoins en second équipement, cette collection  de montures offre une solution complète et performante pour tous les porteurs.",
      "Avec plus de 160 modèles aux designs variés, La P’tite Collection se distingue par des formes classiques et indémodables aux lignes les plus actuelles. Chaque monture reflète le savoir-faire d’Ophtalmic Compagnie et son engagement à proposer des produits à la fois confortables, durables et esthétiques, accessibles à tous les profils.",
      "Des montures tendance pour chaque style et chaque visage",
      "Une gamme exclusive de montures accessible à tous les profils"
    ],
    "advantages": [],
    "guarantees": [],
    "image": "/images/verres/la-ptite-collection.webp"
  },
  "transitions-gen-s": {
    "id": "transitions-gen-s",
    "name": "Transitions GEN S",
    "subtitle": "Les verres photochromiques à teintes variables ultra dynamiques",
    "category": "Filtres",
    "paragraphs": [
      "Les verres Transitions® s’adaptent automatiquement à la luminosité ambiante pour offrir une vision nette, confortable et sans effort.",
      "Grâce à des molécules photosensibles de haute technologie, les verres photochromiques Transitions® GEN S réduisent instantanément l’éblouissement et la fatigue visuelle, en intérieur comme en extérieur.",
      "Contrairement aux idées reçues, les rayons UV restent présents même par temps couvert. C’est pourquoi la protection de l’œil est essentielle, quelles que soient les conditions météo. Les verres photochromiques, également appelés verres à teinte variable, réagissent à la lumière : Ils s’assombrissent à l’extérieur pour protéger efficacement contre les UV, et redeviennent clairs rapidement à l’intérieur, pour un confort optimal au quotidien.",
      "Les verres Transitions® d’Ophtalmic Vision offrent une protection UV 100 % et s’intègrent parfaitement à tous les styles de vie. Leur technologie intelligente en fait une solution idéale pour tous les porteurs de lunettes, à la recherche d’un confort visuel permanent sans compromis sur l’esthétique. Découvrez la dernière innovation : Transitions® GEN S, la nouvelle génération de verres encore plus réactifs, plus rapides et plus performants !",
      "Protection UV 400 bloquant 100% des rayons UVA et UVB",
      "Verre de catégorie 3 adapté à la conduite, rapide à s'éclaircir",
      "Disponible dans une large gamme de produits et de matériaux",
      "Disponible en aminci pour des verres plus minces et plus légers",
      "Convient parfaitement aux montures percées",
      "Transitions® GEN S est disponible sur les verres suivants :",
      "Verres progressifs Ophtalmic MIND en organique 1.50, 1.60, polycarbonate et Trilogy",
      "Verres progressifs Ophtalmic B-FIT en organique 1.50, 1.60, polycarbonate et Trilogy",
      "Verres progressifs Ophtalmic Eyes 3 en organique 1.50, 1.60, polycarbonate et Trilogy",
      "Verres progressifs Kinetic HR+ en organique 1.50 et 1.60",
      "Verres correcteurs vision de loin en organique 1.50, 1.60, polycarbonate et Trilogy"
    ],
    "advantages": [],
    "guarantees": [],
    "image": "/images/verres/transitions-gen-s.webp"
  },
  "achrome": {
    "id": "achrome",
    "name": "Achrome",
    "subtitle": "Sublime la couleur, révèle le regard — Réflexion proche de 0 %",
    "category": "Traitements",
    "paragraphs": [
      "Achrome® est un traitement anti-reflet achromatique de nouvelle génération conçu pour préserver la neutralité du verre en éliminant toute couleur résiduelle (réflexion de 0,7 %).",
      "Grâce à ses 8 couches anti-reflet (oxyde de zirconium et de silicium) associées à un vernis haute performance flexible spécifique par indice et une couche anti-rotation, Achrome® garantit une transparence exceptionnelle sur verres blancs et sublime les teintes solaires.",
      "Disponible sur toutes nos gammes de verres de fabrication et sur tous les indices : 1.50, Trilogy, Poly, 1.60, 1.67 et 1.74 (hors Origine France Garantie)."
    ],
    "advantages": [
      "Absence de couleur résiduelle (achromatique) et réflexion ultra-faible de 0,7 %",
      "8 couches anti-reflet : super-hydrophobe (angle de contact 110°), oléophobe et antistatique",
      "Vernis durci haute performance flexible anti-craquelures, spécifique par indice",
      "Couche anti-rotation empêchant le verre de tourner au montage",
      "Sublime aussi bien les verres blancs que les verres teintés et solaires sur tous les indices"
    ],
    "guarantees": [],
    "image": "/images/verres/achrome.webp"
  },
  "maxview": {
    "id": "maxview",
    "name": "Maxview",
    "subtitle": "Verre progressif au design harmonisé",
    "category": "Designs",
    "paragraphs": [
      "Le verre progressif Ophtalmic Maxview intègre la technologie Natural Binocular Vision Technology maximisant les performances binoculaires des presbytes.",
      "Ophtalmic Maxview est un verre progressif individualisé conçu pour maximiser les performances binoculaires des porteurs presbytes. Grâce à NBV TECHNOLOGY (Natural binocular vision technology), sa fabrication prend en compte les mesures et la prescription des deux yeux pour faire retrouver aux presbytes une qualité de vision originelle.",
      "Offrir une bonne vision des reliefs est gage d’une bonne acuité visuelle: C’est sur ce point que se concentre la géométrie des verres Maxview.",
      "Maxview est disponible dans une large gamme de matériaux et d’indices et s’adapte à toutes les tailles de montures."
    ],
    "advantages": [
      "Perception de l’espace améliorée",
      "Netteté de vision en périphérie quel que soit l’angle de regard ou la différence de correction ODG",
      "Champs visuels élargis spécifiquement VI et VP",
      "Ergonomie visuelle tout au long du couloir de progression"
    ],
    "guarantees": [
      "Disponible en Origine France Garantie",
      "Carte Porteur digitale (ou physique sur les verres Origine France Garantie) certifiant leur origine, indiquant les paramètres de l’équipement et coordonnées de l'opticien",
      "Garantie d’adaptation de 3 mois, remplacement gratuit en cas d’insatisfaction"
    ],
    "image": "/images/verres/maxview.webp"
  },
  "seaclear": {
    "id": "seaclear",
    "name": "Seaclear",
    "subtitle": "Antireflet ultra transparent",
    "category": "Traitements",
    "paragraphs": [
      "Ophtalmic Seaclear est un traitement antireflet d’une transparence inédite. Véritable prouesse technologique, ce nouvel antireflet allie discrétion et performance avec un reflet résiduel bleu clair.",
      "Seaclear est un nouvel antireflet multicouches élaboré par Ophtalmic Vision offrant une transparence inédite*: Son taux de réflexion est proche de 0% avec une transmission de 99.4%, Véritable prouesse technologique, le traitement SeaClear allie discrétion et performance.",
      "*Par rapport aux verres antireflets de la gamme Ophtalmic",
      "Le traitement Seaclear intègre les atouts suivants :",
      "8 couches antireflets + couche anti-rotation",
      "Formule optimisée d’oxyde de zirconium et silicium",
      "Superhydrophobe, oléophobe, anti-abrasion et antistatique",
      "Vernis haute performance évitant les craquelures",
      "Filtre UV face arrière pour une meilleure protection",
      "Conforme aux normes les plus strictes de qualité traitement"
    ],
    "advantages": [],
    "guarantees": [
      "Seaclear est disponible sur les tous les verres Ophtalmic:",
      "Sur les indices :1.50, Trilogy, Poly, 1.60, 1.67 et 1.74",
      "Disponible sur nos verres Origine France Garantie"
    ],
    "image": "/images/verres/seaclear.webp"
  },
  "ophtalmic-myorelax": {
    "id": "ophtalmic-myorelax",
    "name": "Ophtalmic MyoRelax",
    "subtitle": "Freiner la myopie de l'enfant",
    "category": "Designs",
    "paragraphs": [
      "Destiné aux enfants avec une myopie à partir de – 0.50 D, le verre Ophtalmic MyoRelax est fondé sur la technologie innovante + PAHD Design.",
      "Ophtalmic Myorelax est un verre à freination myopique destiné aux enfants à partir de 5 ans. La technologie du Myorelax repose sur un design breveté totalement nouveau. La particularité de la géométrie des verres Ophtalmic Myorelax permet à l’image de suivre le contour de la rétine, évitant ainsi l’allongement de l’oeil. La myopie progresse donc moins vite. Basés sur une étude clinique de 5 ans, les verres Ophtalmic Myorelax corrigent, freinent et contrôlent la myopie des enfants.",
      "Résultats* de l’étude clinique après 2 ans :",
      "*Étude effectuée de 2012 a 2018 à l’Helmholtz National Médical Research Center for Eye Diseases, par Elena Tarutta, ambassadrice à l’International Myopia Institute"
    ],
    "advantages": [
      "90% des enfants se sont adaptés en moins d’un jour",
      "56% d’allongement en moins de l’oeil et donc de progression de la myopie",
      "47.4 % des enfants ont eu une stabilisation de leur myopie",
      "Les verres Myorelax sont livrés avec un carnet de suivi afin de suivre l’évolution visuelle de votre enfant."
    ],
    "guarantees": [
      "Disponible en Origine France Garantie",
      "Carte Porteur digitale (ou physique sur les verres Origine France Garantie) certifiant leur origine, indiquant les paramètres de l’équipement et coordonnées de l'opticien",
      "Garantie d’adaptation de 6 mois, remplacement gratuit en cas d’insatisfaction."
    ],
    "image": "/images/verres/ophtalmic-myorelax.webp"
  },
  "colorsee": {
    "id": "colorsee",
    "name": "Colorsee",
    "subtitle": "Améliore la vision des couleurs pour les daltoniens",
    "category": "Designs",
    "paragraphs": [
      "Les verres pour daltoniens Ophtalmic Colorsee® améliorent la vision des couleurs chez les porteurs protanomaux et deutéranomaux (les deux formes les plus fréquentes de daltonisme).",
      "En filtrant sélectivement les longueurs d’onde situées dans la zone de chevauchement entre cônes verts et rouges, Colorsee® accentue le contraste entre les teintes et permet de discerner des nuances jusque-là imperceptibles.",
      "Disponibles en verres de stock plan, en clips, ainsi qu’en verres de fabrication unifocal et progressif, en 2 versions (intérieur et extérieur) et 2 teintes."
    ],
    "advantages": [
      "Conçus pour les deux formes les plus fréquentes de daltonisme : protanomal et deutéranomal",
      "Disponibles en verres de stock plan, en clips, ainsi qu’en unifocal et progressif (2 versions intérieur/extérieur, 2 teintes)",
      "Traitement durci anti-rayures et antireflets oléophobe & hydrophobe intégrés automatiquement",
      "Protection complète contre les UV — bloque 100 % des UVA et UVB",
      "Accompagnement par test d’Ishihara (38 planches) et adaptation progressive jusqu’à 15 jours"
    ],
    "guarantees": [
      "Carte Porteur digitale certifiant leur origine, indiquant les paramètres de l’équipement et coordonnées de l’opticien.",
      "Les verres pour daltoniens Ophtalmic Colorsee-P bénéficient d’une garantie d’adaptation de 3 mois"
    ],
    "image": "/images/verres/colorsee.webp"
  },
  "basse-vision": {
    "id": "basse-vision",
    "name": "Basse Vision",
    "subtitle": "Filtres teintés pour la déficience visuelle",
    "category": "Filtres",
    "paragraphs": [
      "Ophtalmic Vision propose une gamme de 5 filtres Basse Vision spécifiques pour les personnes souffrant de déficience visuelle*.",
      "La gamme de filtres basse vision Ophtalmic propose 5 filtres teintés thérapeutiques pour les déficiences visuelles.",
      "Cette gamme a pour objectif d’améliorer la vision des personnes atteintes de troubles de la vision tels que la rétinite pigmentaire ou la dégénérescence maculaire liée à l’âge (DMLA).",
      "Les personnes atteintes de troubles visuels ont notamment besoin de filtres teintés pour les protéger de la lumière. Les filtres thérapeutiques Basse Vision permettent de diminuer l’éblouissement tout en préservant au maximum le contraste.",
      "*La déficience visuelle se traduit par une absence ou une insuffisance d’image perçue par l’oeil. Elle résulte d’une atteinte de l’oeil ou des voies visuelles jusqu’au cerveau. Elle peut résulter de plusieurs causes comme des accidents ou maladies, telles que le diabète, le glaucome ou encore la DMLA…",
      "Augmente les contrastes",
      "Diminue la sensibilité à l’éblouissement",
      "Améliore l’acuité visuelle"
    ],
    "advantages": [],
    "guarantees": [
      "Les filtres basse vision sont disponibles :",
      "Sur tous nos verres Ophtalmic de fabrications unifocaux et progressifs",
      "Sur les indices 1.50 UV 400, 1.60 et 1.67.",
      "Avec un traitement antireflet face interne Verso ou Verso UV"
    ],
    "image": "/images/verres/basse-vision.webp"
  },
  "insight": {
    "id": "insight",
    "name": "Insight",
    "subtitle": "Gamme Designs Ophtalmic Vision",
    "category": "Designs",
    "paragraphs": [
      "Ophtalmic Insight est un nouveau verre progressif conçu et optimisé pour s’adapter à un mode de vie connecté et dynamique des presbytes modernes",
      "Ophtalmic Insight est un nouveau verre progressif conçu et optimisé pour s’adapter à un mode de vie connecté et dynamique. Il intègre directement dans le calcul de sa surface les nouveaux comportements visuels des presbytes ayant une activité connectée.",
      "Grâce à un nouveau design plus adapté et à l’Intellect Insight Technologie son calcul d’optimisation spécifique offre une meilleure ergonomie visuelle répondant aux nouveaux insights des porteurs presbytes.",
      "Avec Ophtalmic Insight la façon d’optimiser les verres dépasse les limites de cette norme en se basant sur une nouvelle approche de l’optimisation.",
      "Ophtalmic Insight est disponible dans une large gamme de matériaux et d’indices."
    ],
    "advantages": [
      "Ergonomie visuelle pour les usages connectés",
      "Moins de limites de vision, vision plus fluide"
    ],
    "guarantees": [
      "Disponible en Origine France Garantie",
      "Carte Porteur digitale (ou physique sur les verres Origine France Garantie) certifiant leur origine, indiquant les paramètres de l’équipement et coordonnées de l'opticien",
      "Garantie d’adaptation de 3 mois, remplacement gratuit en cas d’insatisfaction"
    ],
    "image": "/images/verres/insight.webp"
  },
  "phasium-cc2": {
    "id": "phasium-cc2",
    "name": "Phasium CC2",
    "subtitle": "La protection pour vos verres et vos yeux",
    "category": "Traitements",
    "paragraphs": [
      "PCC2 est un traitement super-antireflet super-hydrophobe, procurant à vos verres des propriétés esthétiques et visuelles exceptionnelles.",
      "Le traitement PCC2 offre de multiples atouts:",
      "Rayures: deux fois plus résistant qu'un antireflet standard. Vos verres se rayent moins vite, leur durée de vie et le confort visuel sont prolongés",
      "Reflets: vos verres sont plus transparents et esthétiques. Votre vision est améliorée face aux lumières artificielles et aux écrans",
      "Anti-salissures : vos verres restent propres plus longtemps et se nettoient facilement",
      "Super Hydrophobe: l'eau glisse sur les verres, ils sont plus faciles à nettoyer",
      "Le traitement PHASIUM CC2 est disponible sur les verres suivants :"
    ],
    "advantages": [
      "Ophtalmic MIND",
      "Ophtalmic B-Fit",
      "Ophtalmic Maxview",
      "Ophtalmic Eyes 3",
      "Ophtalmic Insight",
      "Ophtalmic Kinetic HR+",
      "Epsy",
      "Premid",
      "OSV Definition",
      "OSV Energie",
      "Toute la gamme des unifocaux, verres correcteurs de loin",
      "Verres organiques amincis 160 et super amincis 167 et 174",
      "Verres ultra-légers et résistants TRILOGY",
      "Verres à teinte variable Transitions"
    ],
    "guarantees": [],
    "image": "/images/verres/phasium-cc2.webp"
  },
  "mind": {
    "id": "mind",
    "name": "Mind",
    "subtitle": "Le progressif Multi-Design®",
    "category": "Designs",
    "paragraphs": [
      "Ophtalmic MIND® réunit les atouts des deux grandes philosophies de verres progressifs du marché grâce à son architecture exclusive Multi-Design®. Ce design ultra-doux libère une vision dégagée de loin comme de près tout en maintenant les déformations périphériques à un niveau remarquablement bas.",
      "Clear Shape Design® : repousse les aberrations le plus loin possible à l’extérieur du verre pour maximiser la largeur des champs de vision nette (de la vision de loin à la vision de près).",
      "Thin Line Process® : modélise le design au plus près de la forme réelle de la monture, offrant finesse esthétique, stabilité en mouvement et adaptation facilitée quel que soit le design porté précédemment.",
      "Façonné au laboratoire français de Villepinte dans une large gamme de 22 matériaux, Ophtalmic MIND® s’adapte à toutes les montures, toutes les prescriptions et tous les styles de vie."
    ],
    "advantages": [
      "Verre Haute Résolution, Technologie Freeform point par point",
      "Adaptation facilitée quel que soit le type de design porté précédemment",
      "Design doux en périphérie",
      "Vision de près maximisée",
      "Déformations périphériques faibles",
      "Diminue l’effet de tangage"
    ],
    "guarantees": [
      "Disponible en Origine France Garantie.",
      "Carte Porteur digitale (ou physique sur les verres Origine France Garantie) certifiant leur origine, indiquant les paramètres de l’équipement et coordonnées de l'opticien.",
      "Garantie d’adaptation de 6 mois, remplacement gratuit en cas d’insatisfaction."
    ],
    "image": "/images/verres/mind.webp"
  },
  "b-fit": {
    "id": "b-fit",
    "name": "B-FIT",
    "subtitle": "Voyez large — Verre progressif personnalisé",
    "category": "Designs",
    "paragraphs": [
      "« Fit » signifie « s’adapter » : Ophtalmic B-FIT® est un verre progressif personnalisé conçu pour s’adapter parfaitement à un mode de vie dynamique et connecté, avec une vision optimale dans toutes les zones de regard.",
      "Basée sur une technologie de calcul inédite 5× plus précise qu’un progressif standard, sa conception offre une vision Xtra large, jusqu’à 25 % de champs plus larges en vision rapprochée, et une mise au point spécialement optimisée entre 40 et 70 cm pour les smartphones et tablettes.",
      "Disponible en 18 matériaux (dont Cozylens®, super aminci 1.74 et solaires polarisés Nupolar / Drivewear), B-FIT® s’adapte à tous les styles de montures et est disponible en fabrication française Origine France Garantie (AFNOR Cert. 83956)."
    ],
    "advantages": [
      "Technologie de calcul inédite 5× plus précise qu’un verre progressif standard",
      "Vision XXL : champs jusqu’à 25 % plus larges en vision rapprochée et mise au point optimisée 40–70 cm",
      "Personnalisé selon votre prescription, la position de vos yeux en vision de près et les spécificités de votre monture",
      "Adaptation instantanée, passage fluide entre les zones de vision et vision stable en mouvement",
      "Disponible en 18 matériaux (Cozylens®, super aminci 1.74, polarisés) et gravé à vos initiales"
    ],
    "guarantees": [
      "Disponible en Origine France Garantie (AFNOR Cert. 83956)",
      "Carte Porteur digitale (ou physique sur les verres Origine France Garantie) certifiant leur origine, indiquant les paramètres de l’équipement et coordonnées de l’opticien",
      "Garantie d’adaptation de 6 mois et garantie traitement (remplacement gratuit en cas d’insatisfaction)."
    ],
    "image": "/images/verres/b-fit.webp"
  },
  "eyes-3": {
    "id": "eyes-3",
    "name": "Eyes 3",
    "subtitle": "Le confort inédit en vision spatiale",
    "category": "Designs",
    "paragraphs": [
      "Verre progressif généraliste individualisé Ophtalmic Eyes 3 vous assure une vision 3D exceptionnelle. 100% Haute Résolution surfacé point par point, il est spécifiquement conçu pour générer le minimum de déformations sur les côtés et offrir un excellent confort visuel. Il s'adapte à tous les types de montures même les plus petites grâce à 3 longueurs de progression.",
      "Ophtalmic Eyes 3 est un verre progressif conçu pour respecter parfaitement votre vision binoculaire.",
      "Sa fabrication individualisée prend en compte la correction optique de vos deux yeux afin de créer la géométrie progressive la plus performante pour votre vision dans l'espace. Vos verres vous garantissent une vision des reliefs ainsi qu'une précision des détails optimale.",
      "3 longueurs de progression (M, S et XS) permettent de s'adapter à tous les types de montures y compris les plus petites.",
      "Eyes 3 offre ainsi à tous les presbytes un confort en vision spatiale exceptionnel.",
      "Vision binoculaire exceptionnelle optimisée",
      "Perception 3D incomparable",
      "Adaptation sans contrainte aux plus petites montures",
      "Verre Haute Résolution, Technologie Freefrom point par point au micron près",
      "Disponible en matériau super aminci 167 et 174"
    ],
    "advantages": [],
    "guarantees": [
      "Disponible en Origine France Garantie",
      "Carte Porteur digitale (ou physique sur les verres Origine France Garantie) certifiant leur origine, indiquant les paramètres de l’équipement et coordonnées de l'opticien",
      "Garantie d’adaptation de 3 mois, remplacement gratuit en cas d’insatisfaction."
    ],
    "image": "/images/verres/eyes-3.webp"
  },
  "kinetic-hr-plus": {
    "id": "kinetic-hr-plus",
    "name": "Kinetic HR+",
    "subtitle": "Verre progressif Haute Résolution Freeform",
    "category": "Designs",
    "paragraphs": [
      "Ophtalmic Kinetic HR+ est un verre progressif de haute précision conçu grâce à la technologie Freeform point par point pour offrir une transition douce et naturelle à toutes les distances.",
      "Disponible dans les principaux matériaux organiques amincis et compatible avec les traitements antireflet haute performance Ophtalmic."
    ],
    "advantages": [
      "Technologie Freeform Haute Résolution point par point",
      "Adaptation rapide et champs visuels équilibrés",
      "Compatible avec les traitements Phasium CC2, Achrome et Blufence UV"
    ],
    "guarantees": [
      "Disponible en Origine France Garantie.",
      "Garantie d’adaptation, remplacement en cas d’insatisfaction."
    ],
    "image": "/images/verres/kinetic-hr-plus.webp?v=2"
  },
  "epsy": {
    "id": "epsy",
    "name": "Epsy",
    "subtitle": "Le verre progressif digital efficace pour tous !",
    "category": "Designs",
    "paragraphs": [
      "Ophtalmic apporte une nouvelle solution performante avec son nouveau progressif accessible à tous. Epsy offre la qualité d'un verre digital avec un surfaçage point par point face arrière pour une adaptation facile et des champs de vision dégagés.",
      "Epsy est disponible en 1.50, Poly, 1.60 et 1.67, avec possibilité de le choisir en version Cozylens pour une protection optimale.",
      "Une adaptation facile et rapide pour les nouveaux porteurs de progressifs",
      "Un verre accessible à tous",
      "Un verre Haute Résolution grâce à la Technologie Freeform point par point au micron près",
      "Un large choix en solaire, polarisant et photochromique",
      "Disponible avec tous les traitements Ophtalmic"
    ],
    "advantages": [],
    "guarantees": [
      "Disponible en Origine France Garantie",
      "Carte Porteur digitale (ou physique sur les verres Origine France Garantie) certifiant leur origine, indiquant les paramètres de l’équipement et coordonnées de l'opticien",
      "Garantie d’adaptation de 3 mois, remplacement gratuit en cas d’insatisfaction."
    ],
    "image": "/images/verres/epsy.webp"
  },
  "ophtalmic-spacio": {
    "id": "ophtalmic-spacio",
    "name": "Ophtalmic Spacio",
    "subtitle": "Verre progressif d'intérieur pour presbytes",
    "category": "Designs",
    "paragraphs": [
      "Ophtalmic Spacio est un verre progressif d’intérieur Freeform individualisé, conçu pour offrir aux presbytes une vision optimale et une posture naturelle pour toutes les activités en intérieur, au travail comme à la maison.",
      "En optimisant à la fois la largeur et la profondeur de champ selon trois géométries dédiées, Ophtalmic Spacio s’adapte avec précision aux distances de travail et de loisir de chaque porteur.",
      "Design Buro : dédié au poste de travail, à la lecture et au confort prolongé devant les écrans.",
      "Design Médio : équilibre fluide entre vision rapprochée, poste informatique et échanges en réunion.",
      "Design Intério : profondeur de champ étendue pour évoluer librement dans toute la pièce, au travail comme dans les loisirs.",
      "La gamme Ophtalmic Spacio est disponible en 7 matériaux blancs et photochromiques."
    ],
    "advantages": [
      "Champs de vision nets et larges de près comme à distance intermédiaire",
      "Vision plus naturelle au bureau et face aux écrans",
      "Posture confortable de la tête et du corps sans tension cervicale",
      "Surfaçage Freeform individualisé optimisant largeur et profondeur de champ",
      "3 designs sur-mesure (Buro, Médio et Intério) adaptés à chaque activité",
      "Disponible en 7 matériaux blancs et photochromiques"
    ],
    "guarantees": [
      "Disponible en Origine France Garantie",
      "Carte Porteur digitale (ou physique sur les verres Origine France Garantie) certifiant leur origine, indiquant les paramètres de l’équipement et coordonnées de l'opticien",
      "Garantie d’adaptation de 3 mois, remplacement gratuit en cas d’insatisfaction"
    ],
    "image": "/images/verres/ophtalmic-spacio.webp"
  },
  "premid": {
    "id": "premid",
    "name": "PreMid",
    "subtitle": "Le verre mi-distance",
    "category": "Designs",
    "paragraphs": [
      "Ophtalmic Premid est un verre mi-distance conventionnel permettant de voir net de près, à distance moyenne.",
      "Le verre Ophtalmic Premid est idéal pour travailler de près confortablement et voir net votre interlocuteur. Premid est également adapté pour le travail sur écran.",
      "Vision nette à distance intermédiaire",
      "Meilleur confort visuel face à l’écran",
      "Existe maintenant en organique aminci pour des verres affinés et esthétiques",
      "Idéal pour le travail sur écran"
    ],
    "advantages": [],
    "guarantees": [
      "Carte Porteur digitale (ou physique sur les verres Origine France Garantie) certifiant leur origine, indiquant les paramètres de l’équipement et coordonnées de l'opticien",
      "Garantie d’adaptation de 3 mois, remplacement gratuit en cas d’insatisfaction."
    ],
    "image": "/images/verres/premid.webp"
  },
  "osv-definition": {
    "id": "osv-definition",
    "name": "OSV Définition",
    "subtitle": "Une vision plus vraie que nature",
    "category": "Designs",
    "paragraphs": [
      "Parce qu'il n'y a pas de raison que seuls les verres progressifs permettent de voir en Haute Résolution, Ophtalmic Vision vous propose désormais OSV DÉFINITION. Sa précision optique supérieure offre ainsi à tous les myopes, hypermétropes et astigmates une vision plus nette et instantanée sur toute la surface du verre.",
      "La précision optique supérieure des verres OSV Définition offre ainsi à tous les myopes, hypermétropes et astigmates une vision plus nette et instantanée sur toute la surface du verre.",
      "Exclusivement disponible sur la gamme OSV DÉFINITION, l'option CURV'FIT propose des verres adaptés aux montures plus galbées. Aujourd'hui, de plus en plus de montures suivent la forme naturelle du visage, par nature arrondie.",
      "Les verres disponibles sur le marché restent, quant à eux, relativement plats, provoquant ainsi des difficultés de montage, ainsi que des déformations périphériques désagréables pour le porteur.",
      "Grâce à l'option CURV'FIT, il est possible de commander des verres adaptés au galbe de la monture choisie. La vision est plus nette sur toute la surface du verre, l'esthétisme de la monture est respecté. Choisissez la monture qui vous plaît, les verres seront parfaits !",
      "Qualité d'image supérieure",
      "Vision plus nette dans toutes les directions du regard",
      "Amélioration de l'acuité visuelle et du contraste",
      "Performance inégalée pour un verre unifocal",
      "Jusqu'à 15% plus mince qu'un verre conventionnel",
      "Verre Haute Résolution, Technologie Freeform point par point au micron près"
    ],
    "advantages": [],
    "guarantees": [
      "Disponible en Origine France Garantie",
      "Carte Porteur digitale (ou physique sur les verres Origine France Garantie) certifiant leur origine, indiquant les paramètres de l’équipement et coordonnées de l'opticien",
      "Garantie d’adaptation de 3 mois, remplacement gratuit en cas d’insatisfaction."
    ],
    "image": "/images/verres/osv-definition.webp"
  },
  "osv-energie-20": {
    "id": "osv-energie-20",
    "name": "OSV Energie 2.0",
    "subtitle": "Verre unifocal proactif contre la fatigue — Une vue connectée moins fatiguée",
    "category": "Designs",
    "paragraphs": [
      "Le verre unifocal proactif Ophtalmic OSV Énergie 2.0® apporte une réponse optique et physiologique à la fatigue visuelle des 18-50 ans, pour travailler plus longtemps et plus confortablement.",
      "Conçu à partir des dernières technologies numériques, son surfaçage atorique Haute Résolution améliore la qualité des images dans toutes les directions du regard : l’acuité visuelle est affinée, les aberrations latérales sont réduites et la perception des contrastes est accentuée.",
      "Disponible en 4 supports d’accommodation (+0,50 D, +0,75 D, +1,00 D et +1,25 D) avec personnalisation des données montures (DVO, angle pantoscopique, galbe), OSV Énergie 2.0® soulage l’effort d’accommodation en vision rapprochée sans générer d’aberrations perceptibles."
    ],
    "advantages": [
      "4 supports d’accommodation au choix : +0,50 D (18-35 ans), +0,75 D (35-40 ans), +1,00 D (40-45 ans) et +1,25 D (45-50 ans)",
      "Surfaçage atorique Haute Résolution : réduction des aberrations latérales et vision nette dans toutes les directions du regard",
      "Personnalisation avancée intégrant les données montures (DVO, angle pantoscopique AP et galbe)",
      "Compatible avec le matériau Cozylens® pour une protection renforcée contre la lumière bleue (HEV) et les UV au cœur du matériau",
      "Esthétisme, finesse des verres et confort visuel prolongé sur écrans"
    ],
    "guarantees": [
      "Systématiquement traité antireflet (PCC2, Phasium, Blufence UV ou Seaclear) et garanti 2 à 3 ans",
      "Disponible en Origine France Garantie",
      "Carte Porteur digitale (ou physique sur les verres Origine France Garantie) certifiant leur origine, indiquant les paramètres de l’équipement et les coordonnées de l’opticien"
    ],
    "image": "/images/verres/osv-energie-20.webp"
  },
  "blufence-uv": {
    "id": "blufence-uv",
    "name": "Blufence UV",
    "subtitle": "Filtre intelligent contre la lumière bleue",
    "category": "Traitements",
    "paragraphs": [
      "Blufence UV est un traitement antireflet complet adapté au monde d'aujourd'hui. En plus de ses propriétés antireflets performantes, Blufence UV intègre un filtre intelligent permettant de bloquer une partie des rayons bleus indésirables émis par les nouvelles sources lumineuses tels que les écrans et éclairages artificiels.",
      "Son traitement UV appliqué en face interne permet d'absorber les UV, évitant ainsi leur réflexion dans l'œil et garantissant une protection totale. Avec Blufence UV, la vision est adoucie, instantanément plus claire et ainsi plus confortable."
    ],
    "advantages": [
      "Traitement antireflet ultra performant hydrophobe, oléophobe et anti-salissures",
      "Filtre intelligent réfléchissant la bande la plus énergétique de la lumière bleue tout en laissant passer la lumière essentielle",
      "Traitement UV face interne (UV Absorption Backside) évitant la réflexion des UV dans l’œil",
      "Confort renforcé en lumière artificielle, éblouissement réduit et vision plus contrastée et adoucie",
      "Associé au matériau Cozylens®, bloque jusqu’à 43 % des Hautes Énergies Visibles (HEV)"
    ],
    "compatibilities": {
      "title": "Disponible sur les verres suivants",
      "items": [
        "Ophtalmic Mind",
        "Ophtalmic B-FIT",
        "Ophtalmic Eyes 3",
        "Ophtalmic Kinetic HR+",
        "Ophtalmic Spacio",
        "Prog E HR",
        "OSV Définition",
        "OSV Energie",
        "Unifocaux",
        "Verres à teinte variable Transitions"
      ]
    },
    "guarantees": [
      "Livrés avec une microfibre ainsi qu’une carte porteur indiquant les paramètres de l’équipement et coordonnées de l'opticien",
      "Garantie Ophtalmic Vision de 3 ans (voir conditions en magasin)"
    ],
    "image": "/images/verres/blufence-uv.webp?v=2"
  },
  "phasium": {
    "id": "phasium",
    "name": "Phasium",
    "subtitle": "Pour des verres nets et propres plus longtemps",
    "category": "Traitements",
    "paragraphs": [
      "Phasium est un antireflet durci multicouche alliant plusieurs propriétés.",
      "Ce traitement procure les avantages suivants:",
      "Le traitement PHASIUM est disponible sur les verres suivants :"
    ],
    "advantages": [
      "Super-hydrophobe et oléophobe, vos verres se nettoient facilement",
      "Antistatique, vos verres restent propres plus longtemps",
      "Ophtalmic Eyes 3",
      "Ophtalmic Kinetic HR+",
      "Premid",
      "OSV Définition",
      "OSV Energie",
      "Verres organiques amincis 160",
      "Verres ultra-légers et résistants TRILOGY",
      "Verres à teinte variable Transitions"
    ],
    "guarantees": [],
    "image": "/images/verres/phasium.webp"
  },
  "verso-uv": {
    "id": "verso-uv",
    "name": "Verso UV",
    "subtitle": "Antireflet pour vos verres solaires",
    "category": "Traitements",
    "paragraphs": [
      "Le Verso UV est un traitement antireflet réalisé en face arrière de vos verres. Sa protection contre les UV, appliquée en face interne, permet de les absorber évitant ainsi leur réflexion dans l’oeil et garantissant une protection totale.",
      "Le traitement Verso UV est conseillé pour vos verres solaires afin d'éliminer les reflets gênants de la lumière et de réduire la réflexion des UV dans vos yeux. Ainsi l'effet miroir subit sur les côtés, en portant des lunettes de soleil, disparaît.",
      "Une couche anti-salissures et un vernis durci protégeant des rayures sont intégrés au traitement. Vos verres confrontés en extérieur à la poussière, au sable ou au sel, résistent mieux au temps et vous assurent une excellente qualité de vision et une protection optimale.",
      "Verso UV est disponible sur les produits suivants:",
      "Toute la gamme des verres avec coloration solaire",
      "Verres progressifs polarisés Ophtalmic Mind, Ophtalmic B-FIT, Ophtalmic Eyes 3 et Kinetic HR+",
      "Verres unifocaux polarisés OSV et OSV Définition 150, POLY, 160 et 167",
      "Verres Drivewear polarisés photochromiques pour la conduite"
    ],
    "advantages": [],
    "guarantees": [],
    "image": "/images/verres/verso-uv.webp"
  },
  "durci": {
    "id": "durci",
    "name": "Durci",
    "subtitle": "Protection contre les rayures",
    "category": "Traitements",
    "paragraphs": [
      "Le traitement DURCI est une couche de vernis protectrice qui améliore la résistance aux rayures de vos verres, prolongeant ainsi la durée de vie de vos verres.",
      "En option sur le matériau de base qu'est l'organique 150, le traitement DURCI est systématique sur tous les verres à teintes variable, solaires polarisés et amincis. Il est également automatiquement associé aux traitements antireflets PCC2, Phasium ou Verso.",
      "Le traitement DURCI est disponible sur les produits suivants :",
      "Ophtalmic Mind",
      "Ophtalmic B-FIT",
      "Ophtalmic Eyes 3",
      "Ophtalmic Kinetic HR+",
      "Ophtalmic Spacio",
      "Premid",
      "OSV Définition",
      "OSV Energie",
      "Verres organiques amincis 160",
      "Verres ultra-légers et résistants TRILOGY",
      "Verres à teinte variable Transitions",
      "Verres solaires polarisés PolarPlus"
    ],
    "advantages": [],
    "guarantees": [],
    "image": "/images/verres/durci.webp"
  },
  "cozylens": {
    "id": "cozylens",
    "name": "Cozylens",
    "subtitle": "La protection au cœur du matériau — UV, HEV & transparence",
    "category": "Matériaux",
    "paragraphs": [
      "Grâce à des molécules intelligentes intégrées au cœur même du verre, Cozylens® absorbe 100 % des UV (< 380 nm) et jusqu’à 28 % des Hautes Énergies Visibles (HEV), tout en laissant passer la lumière bénéfique.",
      "Contrairement aux filtres uniquement réfléchissants, son principe d’absorption préserve un verre parfaitement transparent, sans reflet bleu ni teinte résiduelle jaune. Cozylens® protège vos yeux à l’intérieur (écrans, LED) comme à l’extérieur (UV été comme hiver).",
      "Associé au traitement antireflet Blufence UV®, Cozylens® bloque jusqu’à 43 % des Hautes Énergies Visibles (HEV) pour une protection renforcée en toute circonstance."
    ],
    "advantages": [
      "Bloque 100 % des UV (< 380 nm) et jusqu’à 28 % des HEV au cœur du matériau (jusqu’à 43 % combiné à Blufence UV®)",
      "Verre parfaitement clair et esthétique : sans reflet bleu ni teinte résiduelle jaune, vision des couleurs préservée",
      "Protection complète en intérieur (écrans & lumières artificielles) comme en extérieur",
      "Compatible avec tous les traitements antireflets Ophtalmic et disponible en verre de stock OSV 1.60",
      "Disponible en fabrication française labellisée Origine France Garantie (AFNOR Cert. 83956)"
    ],
    "compatibilities": {
      "title": "Disponible sur les gammes suivantes",
      "items": [
        "Ophtalmic MIND Cozylens",
        "Ophtalmic B-FIT Cozylens",
        "Ophtalmic Eyes 3 Cozylens",
        "Kinetic HR+ Cozylens",
        "Epsy Cozylens",
        "Ophtalmic Spacio Cozylens",
        "OSV Définition Cozylens",
        "OSV Énergie 2.0 Cozylens",
        "Ophtalmic Simple Vision Cozylens"
      ]
    },
    "guarantees": [
      "Disponible en Origine France Garantie (AFNOR Cert. 83956)",
      "Livrés avec une Carte Porteur digitale (ou physique sur les verres Origine France Garantie) indiquant les paramètres de l’équipement et les coordonnées de l’opticien."
    ],
    "image": "/images/verres/cozylens.webp?v=2"
  },
  "verso": {
    "id": "verso",
    "name": "Verso",
    "subtitle": "Antireflet pour vos verres solaires",
    "category": "Traitements",
    "paragraphs": [
      "Le Verso est un traitement antireflet réalisé en face arrière de vos verres.",
      "Il est conseillé pour vos verres solaires afin d'éliminer les reflets gênant de la lumière. Ainsi l'effet miroir subi sur les côtés, en portant des lunettes de soleil, disparaît.",
      "Une couche anti-salissures et un vernis durci protégeant des rayures sont intégrés au traitement Verso.",
      "Vos verres confrontés en extérieur à la poussière, au sable ou au sel, résistent mieux au temps et vous assurent une excellente qualité de vision.",
      "Le traitement VERSO est disponible sur les verres suivants :"
    ],
    "advantages": [
      "Toute la gamme des verres avec coloration solaire",
      "Verres progressifs polarisés Ophtalmic Mind, B-FIT, Eyes 3 et Kinetic HR+",
      "Verres unifocaux polarisés OSV et OSV Définition 150, POLY, 160 et 167",
      "Verres Drivewear, polarisés photochromiques pour la conduite"
    ],
    "guarantees": [],
    "image": "/images/verres/verso.webp"
  },
  "174": {
    "id": "174",
    "name": "174",
    "subtitle": "Le plus mince de tous les verres",
    "category": "Matériaux",
    "paragraphs": [
      "Le verre organique 1.74 est le matériau le plus aminci existant en optique. Ultra mince et plat, il est idéal pour les fortes myopies.",
      "Systématiquement traité antireflet pour une qualité visuelle optimisée, le verre organique 1.74 assure aux amétropes les plus myopes le meilleur résultat esthétique et filtre les UV 400nm, soit 100% des UVA-UVB.",
      "Disponible en verres unifocaux ou progressifs blancs:",
      "Verres progressifs Ophtalmic MIND",
      "Verres progressifs Ophtalmic Eyes 3",
      "Verres progressifs Ophtalmic B-FIT",
      "Verres de vision de loin OSV Définition",
      "Verres de vision de loin OSV Energie",
      "Verres de vision de loin Ophtalmic simple vision blanc"
    ],
    "advantages": [],
    "guarantees": [],
    "image": "/images/verres/174.webp"
  },
  "167": {
    "id": "167",
    "name": "167",
    "subtitle": "Le verre esthétique pour toutes les corrections",
    "category": "Matériaux",
    "paragraphs": [
      "Le verre organique 1.67 allie minceur et bonne qualité de vision à tous les porteurs de lunettes. Disponible en verres unifocaux, mi-distance et progressifs blancs, photochromiques ou solaires polarisés, il filtre les UV 400nm soit 100% des UVA-UVB.",
      "Systématiquement traité antireflet pour un meilleur résultat esthétique et optique, le verre organique 1.67 s'adapte sans contrainte à toutes les montures (percées, nylon, métal et plastique).",
      "Verres progressifs Ophtalmic MIND",
      "Verres progressifs Ophtalmic B-FIT",
      "Verres progressifs Ophtalmic Spacio",
      "Verres progressifs Ophtalmic Eyes 3 blancs et Transitions VII",
      "Verres mi-distance Premid individual",
      "Ophtalmic Kinetic HR+",
      "Verres de vision de loin OSV Definition",
      "Verres de vision de loin OSV Energie",
      "Verres de vision de loin Ophtalmic simple vision blancs, Transitions VII, Sunlite et Nupolar"
    ],
    "advantages": [],
    "guarantees": [],
    "image": "/images/verres/167.webp"
  },
  "160": {
    "id": "160",
    "name": "160",
    "subtitle": "L'aminci simple accessible à tous",
    "category": "Matériaux",
    "paragraphs": [
      "Le verre organique 1.60 est le meilleur compromis pour un résultat mince et esthétique à prix abordable pour tous les faibles amétropes. Il s'adapte sans contrainte à toutes les montures (percées, nylon, métal et plastique) et filtre les UV 400nm soit 100 % des UVA-UVB.",
      "Le matériau organique 1.60 est disponible en verres unifocaux, mi-distance et progressifs blancs, photochromiques ou solaires polarisés.",
      "Verres progressifs",
      "Verres progressifs Ophtalmic MIND blancs, photochromiques et polarisants",
      "Verres progressifs Ophtalmic B-FIT blancs, photochromiques et polarisants",
      "Verres progressifs Eyes 3 blancs, photochromiques et polarisants",
      "Verres progressifs Ophtalmic Kinetic HR + blancs, photochromiques et polarisants",
      "Verres Ophtalmic Spacio blancs et photochromiques",
      "Verres mi-distance Premid",
      "Verres de vision de loin OSV Définition",
      "Verres de vision de loin OSV Energie",
      "Verres de vision de loin Ophtalmic simple vision blancs, photochromiques et polarisants"
    ],
    "advantages": [],
    "guarantees": [],
    "image": "/images/verres/160.webp"
  },
  "poly": {
    "id": "poly",
    "name": "POLY",
    "subtitle": "Résistants aux chocs",
    "category": "Matériaux",
    "paragraphs": [
      "Le polycarbonate est un matériau très utilisé en optique lunetterie pour sa résistance aux chocs. Il est léger et s'adapte facilement à tous les types de montures, en particulier les montures percées. Le polycarbonate filtre les UV 400nm soit 100% des UVA-UVB mais la qualité visuelle obtenue est moins performante que les autres matériaux.",
      "Liste des produits:",
      "Verres progressifs",
      "Ophtalmic MIND blancs, Transitions GEN8 et Nupolar",
      "Ophtalmic B-FIT blancs, Transitions GEN8 et Nupolar",
      "Ophtalmic Eyes 3 blancs, Transitions GEN8 et Nupolar",
      "Ophtalmic Spacio",
      "Kinetic HR+",
      "Premid",
      "Verres de vision de loin",
      "OSV Definition",
      "OSV Energie",
      "Ophtalmic simple vision blanc, Transitions VII, Nupolar et Drivewear"
    ],
    "advantages": [],
    "guarantees": [],
    "image": "/images/verres/poly.webp"
  },
  "trilogy": {
    "id": "trilogy",
    "name": "TRILOGY",
    "subtitle": "Trivex: Légèreté, qualité optique et résistance par excellence",
    "category": "Matériaux",
    "paragraphs": [
      "Le verre Ophtalmic Trilogy réunit tous les atouts essentiels pour réaliser un équipement optique de grande qualité. Matériau le plus léger du marché, sa résistance mécanique inégalée vous garantit une excellente qualité de vision. Il assure à tous les faibles amétropes performance optique et mécanique associées à un léger aminci.",
      "Trilogy est un matériau récent, conçu à l’origine sous le nom de Trivex pour la recherche militaire puis utilisé en optique-lunetterie pour ses nombreux avantages. C'est le matériau le plus léger du marché et sa résistance mécanique vous garantit une absolue sécurité contre la casse. Mince, léger et résistant, Trilogy est bien sûr idéal pour les lunettes des enfants. En outre, il filtre les UV 400nm soit 100% des UVA-UVB.",
      "Disponible en verres unifocaux et progressifs blancs ou photochromiques :",
      "Verres progressifs Ophtalmic MIND blancs et Transitions GEN8",
      "Verres progressifs Ophtalmic B-FIT blancs et Transitions GEN8",
      "Verres progressifs Ophtalmic Eyes 3 blancs et Transitions GEN8",
      "Verres de vision de loin OSV Définition blanc et Transitions GEN8",
      "Verres de vision de loin Ophtalmic simple vision blanc et Transitions GEN8"
    ],
    "advantages": [],
    "guarantees": [],
    "image": "/images/verres/trilogy.webp"
  },
  "150": {
    "id": "150",
    "name": "150",
    "subtitle": "Le matériau accessible à tous",
    "category": "Matériaux",
    "paragraphs": [
      "C'est le matériau organique le plus simple utilisé en optique lunetterie. Il est aussi appelé CR39. Son principal atout : son prix très accessible.",
      "Le matériau 1.50 est disponible dans les modèles suivants:",
      "Verres progressifs Ophtalmic MIND blancs, photochromiques et polarisants",
      "Verres progressifs Ophtalmic B-FIT blancs, photochromiques et polarisants",
      "Verres progressifs Ophtalmic Eyes 3 blancs, photochromiques et polarisants",
      "Verres progressifs Ophtalmic Kinetic HR+ blancs, photochromiques et polarisants",
      "Verres Ophtalmic Spacio blancs et photochromiques",
      "Verres mi-distance Premid",
      "Verres de vision de loin OSV Définition blancs, photochromiques et polarisants",
      "Verres de vision de loin OSV Energie blancs et photochromiques",
      "Verres Ophtalmic simple vision blanc, photochromiques et polarisants.",
      "Disponible sur tous nos verres unifocaux, progressifs et mi-distance."
    ],
    "advantages": [],
    "guarantees": [],
    "image": "/images/verres/150.webp"
  },
  "drivewear": {
    "id": "drivewear",
    "name": "Drivewear",
    "subtitle": "Le verre polarisant photochromique conçu pour la route",
    "category": "Filtres",
    "paragraphs": [
      "Drivewear est un verre polarisant à teintes variables dont le concept s'appuie sur deux des technologies des plus avancés de l'industrie optique : la technologie photochromique Transitions et les filtres polarisés NuPolar.",
      "Notre vie quotidienne est fortement influencée par l'automobile. Celle-ci a radicalement modifié notre approche du monde extérieur, car elle nous affranchit des distances et des conditions climatiques. L'automobile définit notre mode de vie mais aussi de nouvelles exigences visuelles, liées à la vitesse, à la variété des stimuli visuels et à la recherche légitime de sécurité.",
      "Intégrant les technologies optiques les plus avancées, les verres solaires Drivewear se teintent en fonction de la luminosité y compris à l'intérieur de la voiture! Ils sont traités automatiquement antireflet face arrière pour une meilleure qualité de vision. Leur filtre polarisé vous protège efficacement de l'éblouissement gênant dû à la réverbération du soleil. Les verres Drivewear assurent ainsi une protection solaire optimale pour la conduite, par tous les temps.",
      "Drivewear est disponible sur les verres suivants:"
    ],
    "advantages": [
      "Amélioration du contraste et des couleurs",
      "Confort visuel et d'acuité",
      "Gage de sécurité important sur la route",
      "Protection UV 100% pour tous les yeux",
      "Convient à tous types de conducteur",
      "Traitement antireflet face interne Verso",
      "Verres progressifs Ophtalmic Mind Poly Drivewear",
      "Verres progressifs Ophtalmic Mind 150 Drivewear",
      "Verres progressifs Ophtalmic B-FIT Poly Drivewear",
      "Verres progressifs Ophtalmic B-FIT 150 Drivewear",
      "Verres progressifs Ophtalmic Eyes 3 150 Drivewear",
      "Verres correcteur vision de loin Poly Drivewear",
      "Verres correcteur vision de loin 150 Drivewear"
    ],
    "guarantees": [],
    "image": "/images/verres/drivewear.webp"
  },
  "polarplus": {
    "id": "polarplus",
    "name": "PolarPlus",
    "subtitle": "La solution anti-éblouissement",
    "category": "Filtres",
    "paragraphs": [
      "Pour protéger les yeux de l'intensité lumineuse, de l'éblouissement et des UV, Ophtalmic Vision recommande le filtre PolarPlus.",
      "L'éblouissement est un phénomène naturel qui survient quand la lumière est réfléchie sur une surface plane comme l'eau, la neige, la route, le pare-brise... La seule manière d'éliminer cet éblouissement est de placer un filtre polarisant sur le trajet de la lumière, technologie que les verres Ophtalmic PolarPlus possèdent.",
      "Vos yeux sont parfaitement protégés des UV, de l'intensité lumineuse et de l'éblouissement. Votre vision est plus claire, plus nette et plus sûre.",
      "PolarPlus est disponible sur :"
    ],
    "advantages": [
      "Amélioration du contraste et des couleurs",
      "Confort visuel et d'acuité",
      "Gage de sécurité important sur la route",
      "Protection UV 100% pour tous les yeux",
      "Traitement antireflet face interne Verso conseillé",
      "Esthétique avec le choix des colorations brun et gris",
      "Large choix de matériaux avec un record de minceur pour le PolarPlus en matériau 1.60",
      "Verres progressifs Ophtalmic Eyes 3 en organique 1.50 et 1.60.",
      "Verres progressifs Kinetic HR+ en organique 1.50 et 1.60",
      "Verres correcteur vision de loin en organique 1.50, 1.60, 1.67 et en polycarbonate",
      "Verres Prog E HR en organique 1.50 et 1.60."
    ],
    "guarantees": [],
    "image": "/images/verres/polarplus.webp"
  },
  "colorations": {
    "id": "colorations",
    "name": "Colorations",
    "subtitle": "Un éventail de colorations pour toutes vos envies",
    "category": "Filtres",
    "paragraphs": [
      "Ophtalmic Compagnie vous propose pas moins de 180 teintes et couleurs dans le cadre de la Gamme Solaire & Colorations 2025",
      "Le choix d'un verre légèrement teinté (catégorie de 0 et 1) attenue l'éclairage artificiel alors qu'une teinte plus foncée (catégorie de 3 et 4) protège efficacement contre l'intensité lumineuse. Les verres teintés de catégorie 3 sont les plus courants, ce sont ceux présents majoritairement sur l'ensemble des lunettes de soleil. Pour une exposition plus intense à la mer ou à la montagne par exemple, choisissez des verres de catégorie 4, mais attention: Ils sont interdits pour la conduite.",
      "Les teintes unies",
      "Les Dégradés",
      "L'ensemble de nos teintes Cocktails et Nuances existent en dégradées mais aussi nos teintes plus classiques telles que le gris, le brun, le gris-vert et le graphite.",
      "Ligne Cocktail",
      "Kir, Curacao light, Corail et Litchi… doux noms évocateurs de fruits et cocktails pour des couleurs acidulées qui personnaliseront votre look solaire !",
      "Nuances Bicolores Envie de changement, de légèreté, de douceur, tout en couleurs, Ophtalmic Vision propose 4 nuances bicolores : Gris Pêche, Violine Caramel, Praline Rosée et Cassis Prune.",
      "Bi-dégradés",
      "Les styles",
      "Ligne Techno",
      "La lumière intense est un souci pour vous ? Votre travail sur écran est pénible ? Essayez Orange Cool ; il réduira la sensation d'agression de la lumière. Tout comme notre verre Jaune nuit saura vous réconcilier avec la conduite nocturne.",
      "Ligne Flash Miroir:",
      "12 couleurs au choix pour un effet miroité tendance avec le traitement Flash Ophtalmic, intégrant un haut niveau de protection !"
    ],
    "advantages": [],
    "guarantees": [],
    "image": "/images/verres/colorations.webp"
  },
  "filtre-uv": {
    "id": "filtre-uv",
    "name": "Filtre UV",
    "subtitle": "La protection des UV à 100%",
    "category": "Filtres",
    "paragraphs": [
      "Toute notre gamme solaire bénéficie du traitement UV Care, vos verres vous protégent ainsi à 100% des UVA et UVB.",
      "Les verres teintés Ophtalmic respectent la classification définie par la norme européenne NF EN ISO 8980-3.",
      "Il existe 4 classes allant de 0 à 4 en fonction de la transmission de la lumière à travers le verre. La catégorie 4 est la plus foncée et la plus protectrice avec une transmission de la lumière inférieure à 8%.",
      "Attention, seuls les verres de la catégorie 0 sont strictement compatibles avec la conduite de nuit. Pour la conduite de jour exigeant une transmission supérieure à 8%, les verres de la catégorie 4 sont exclus."
    ],
    "advantages": [],
    "guarantees": [],
    "image": "/images/verres/filtre-uv.webp"
  },
  "collection-binome": {
    "id": "collection-binome",
    "name": "Collection Binôme",
    "subtitle": "Collection de 30 montures tendance hommes et femmes",
    "category": "Montures",
    "paragraphs": [
      "Ophtalmic Vision vous propose la collection de montures Binôme, une solution qualitative clé en main prête à livrer.",
      "Vous avez le choix parmi une collection de 30 montures, renouvelée régulièrement afin de rester toujours à la pointe de la tendance. La Collection Binôme vous offre un large choix de modèles, aux styles et aux couleurs variés: il y en a pour tous les goûts !"
    ],
    "advantages": [
      "Un large choix de montures hommes, femmes et mixtes",
      "Une collection à la pointe de la tendance, renouvelée plusieurs fois par an",
      "La solution idéale pour votre offre 2ème paire qualitative"
    ],
    "guarantees": [],
    "image": "/images/verres/collection-binome.webp?v=2"
  }
};

export function getVerresDetails(locale: Locale = 'fr'): Record<string, VerreProductDetail> {
  return locale === 'en' ? VERRES_DETAILS_EN : VERRES_DETAILS;
}

export function getVerreDetail(
  id: string,
  locale: Locale = 'fr'
): VerreProductDetail | undefined {
  const map = locale === 'en' ? VERRES_DETAILS_EN : VERRES_DETAILS;
  return map[id];
}

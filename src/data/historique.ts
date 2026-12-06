import type { Locale } from '../i18n/LocaleContext';
import { HISTORIQUE_ERAS_EN, HISTORIQUE_FIGURES_EN } from './en/historique';

export interface HistoriqueMilestone {
  year: string;
  title: string;
  paragraphs: string[];
  highlight?: boolean;
}

export interface HistoriqueEra {
  id: string;
  index: string;
  period: string;
  title: string;
  subtitle: string;
  theme: 'dark' | 'ivory' | 'white';
  image: string;
  milestones: HistoriqueMilestone[];
}

export interface HistoriqueFigure {
  value: string;
  label: string;
}

export const HISTORIQUE_FIGURES: HistoriqueFigure[] = [
  {
    "value": "74 M€",
    "label": "Chiffre d’affaires annuel en 2025"
  },
  {
    "value": "1 / 5",
    "label": "Lentille distribuée en France par Ophtalmic"
  },
  {
    "value": "10 000+",
    "label": "Opticiens clients accompagnés"
  },
  {
    "value": "1,8 %",
    "label": "Du CA investi en Recherche & Développement"
  },
  {
    "value": "160",
    "label": "Salariés sur 6 300 m² de locaux"
  },
  {
    "value": "10 000+",
    "label": "Commandes traitées chaque jour"
  },
  {
    "value": "40",
    "label": "Délégués Contactologie & Vision"
  }
];

export const HISTORIQUE_ERAS: HistoriqueEra[] = [
  {
    "id": "fondations",
    "index": "01",
    "period": "1986 — 1998",
    "title": "Les Fondations",
    "subtitle": "De la distribution multimarques pionnière au premier Pont d’Or.",
    "theme": "dark",
    "image": "/images/master/visual-07-contactology.webp",
    "milestones": [
      {
        "year": "1986",
        "title": "Fondation du Laboratoire Ophtalmic",
        "paragraphs": [
          "Société anonyme fondée en 1986, le Laboratoire Ophtalmic est alors le précurseur de la distribution multimarques de lentilles de contact et de produits d'entretien pour lentilles. Le Laboratoire propose un concept encore inconnu des opticiens : centraliser leurs achats de lentilles de contact et solutions d’entretien auprès d'un seul interlocuteur pour bénéficier de prix compétitifs.",
          "En assurant un rôle d'interface et de répartiteur entre les grands fabricants de lentilles de contact et les opticiens, le Laboratoire Ophtalmic apporte au marché plus de fluidité et plus de concurrence au bénéfice des professionnels de la vue et par conséquent des patients."
        ],
        "highlight": true
      },
      {
        "year": "1994",
        "title": "Lancement de Jazz Aquasilk®",
        "paragraphs": [
          "Le Laboratoire Ophtalmic lance la solution d'entretien Jazz Aquasilk®, solution Multifonctions pour lentilles souples."
        ],
        "highlight": false
      },
      {
        "year": "1996",
        "title": "Naissance de la marque Ophtalmic 55®",
        "paragraphs": [
          "Le Laboratoire Ophtalmic inaugure sa propre marque de lentilles de contact avec la lentille mensuelle Ophtalmic 55®. Il devient le spécialiste des lentilles à renouvellement fréquent destinées aux yeux sensibles, grâce au confort obtenu par la géométrie des lentilles et la finition de leurs bords."
        ],
        "highlight": false
      },
      {
        "year": "1998",
        "title": "Pont d’Or pour la lentille Ophtalmic 55®",
        "paragraphs": [
          "Le magazine Inform'Optique décerne son « Pont d'Or » de la meilleure lentille de contact souple sphérique à la lentille Ophtalmic 55®."
        ],
        "highlight": true
      }
    ]
  },
  {
    "id": "essor",
    "index": "02",
    "period": "2000 — 2009",
    "title": "L’Essor & Ophtalmic Vision",
    "subtitle": "Conquête de la contactologie et ouverture du département Verres ophtalmiques.",
    "theme": "ivory",
    "image": "/images/master/visual-04-manufacturing.webp",
    "milestones": [
      {
        "year": "2000",
        "title": "Ophtalmic 55 Toric® pour astigmates",
        "paragraphs": [
          "Le Laboratoire Ophtalmic propose l'Ophtalmic 55 Toric®, lentille torique souple mensuelle pour astigmates."
        ],
        "highlight": false
      },
      {
        "year": "2001",
        "title": "Ophtalmic 55 Colors® & Aspheric®",
        "paragraphs": [
          "Deux innovations importantes - la lentille cosmétique mensuelle Ophtalmic 55 Colors® (avec ou sans correction) ainsi que la lentille Ophtalmic Aspheric®."
        ],
        "highlight": false
      },
      {
        "year": "2002",
        "title": "Lancement d’Ophtalmic 55 Progressive",
        "paragraphs": [
          "La lentille Ophtalmic 55 Progressive pour presbytes est lancée."
        ],
        "highlight": false
      },
      {
        "year": "2003",
        "title": "4ᵉ marque française & Ophtalmic Today®",
        "paragraphs": [
          "Ophtalmic devient en 2003 la quatrième marque du marché français de la contactologie en chiffre d'affaires, alors qu'est lancée la lentille journalière pour myopes et hypermétropes Ophtalmic Today®."
        ],
        "highlight": false
      },
      {
        "year": "2004",
        "title": "Ouverture du département Verres – Ophtalmic Vision",
        "paragraphs": [
          "Fort d'une expérience de 18 ans en optique de contact, le Laboratoire Ophtalmic étend son offre en ouvrant un Département Verre Ophtalmiques."
        ],
        "highlight": true
      },
      {
        "year": "2005",
        "title": "HydroFeel® & RX Toric® sur-mesure",
        "paragraphs": [
          "Le Laboratoire Ophtalmic poursuit sa dynamique d’innovation avec deux nouvelles lentilles : Ophtalmic HydroFeel®, une lentille mensuelle nouvelle génération pratiquement insensible à la déshydratation et Ophtalmic RX Toric®, la lentille sur-mesure qui compense les forts astigmatismes."
        ],
        "highlight": false
      },
      {
        "year": "2006",
        "title": "Hydrofeel 1 Day® & verres polarisés",
        "paragraphs": [
          "La lentille Ophtalmic Hydrofeel se décline en 2006 par sa version journalière Ophtalmic Hydrofeel 1 day®. La Division Verres n'est pas en reste et propose une offre très large de verres polarisés contre l'éblouissement avec les gammes NuPolar®, PolarPlus®, et Drivewear®.",
          "Le développement de la gamme des verres progressifs est aussi placé sous le signe de l'innovation avec Opthalmic Ovo® conçu pour les petites montures."
        ],
        "highlight": false
      },
      {
        "year": "2007",
        "title": "Innovations en solutions pour lentilles",
        "paragraphs": [
          "Le Laboratoire Ophtalmic élargit en début d’année sa gamme de produits en contactologie avec une solution d'entretien oxydante très rapide, Jazz PerOxyde 2h®. Le département Verres lance également un nouveau verre progressif, Ophtalmic Response®, conçu pour les montures percées. A l'automne, Ophtalmic enrichit sa gamme de solution d’entretien en contactologie avec Jazz Silicone®, solution d'entretien sans conservateur à la pose pour les lentilles de contact en hydrogel et silicone-hydrogel. En octobre, la gamme lentille Ophtalmic Hydrofeel s’élargit avec Hydrofeel Toric® qui procure une stabilisation ultra-rapide de l’axe d’astigmatisme et innove avec un filtre anti-UV."
        ],
        "highlight": false
      },
      {
        "year": "2009",
        "title": "Silicone-Hydrogel Max2® & verre Eyes 3®",
        "paragraphs": [
          "C’est une année chargée pour le Laboratoire avec le lancement de trois innovantes lentilles de contact ainsi qu’un nouveau verre pour les presbytes. Lors de la SFO et après deux années de recherche, le Laboratoire présente Ophtalmic Max2®, sa première lentille en Silicone-Hydrogel de 3ème génération. Cette sortie est accompagnée de la lentille rigide Ophtalmic RGP®, et de sa solution d'entretien Jazz RGPlus®.",
          "Enfin, pour compléter son offre, le Laboratoire lance la lentille journalière pour astigmate : Ophtalmic One Day Toric®. Le département Verre innove également avec Eyes 3®, un verre Freeform personnalisé de haute précision."
        ],
        "highlight": false
      }
    ]
  },
  {
    "id": "excellence",
    "index": "03",
    "period": "2011 — 2019",
    "title": "L’Excellence Française & le Numérique",
    "subtitle": "Ophtalmic Compagnie, Origine France Garantie, E-SPACE, Ophtalbox et agrandissement.",
    "theme": "dark",
    "image": "/images/master/visual-08-research.webp",
    "milestones": [
      {
        "year": "2011",
        "title": "Le Laboratoire Ophtalmic devient Ophtalmic Compagnie",
        "paragraphs": [
          "Cette année marque un tournant majeur dans le développement du laboratoire, désormais renommé Ophtalmic Compagnie et composé de plusieurs pôles d’activités :",
          "Ophtalmic Contactologie, développe les gammes de lentilles Ophtalmic et solutions JAZZ",
          "Ophtalmic Vision, en charge des verres Ophtalmic et du Webstore Vision",
          "Ophtalmic Santé, développe des compléments alimentaires préservant la santé oculaire",
          "Ophtalmic Services, division chargée de la distribution multimarques",
          "Cette année marque également le lancement d’innovantes lentilles mensuelles pour presbytes, Ophtalmic HR Progressive®, première lentille de la nouvelle gamme Haute Résolution en silicone-hydrogel, ainsi que de la solution multifonctions Jazz AquaSenSitive® spécialement conçue pour les yeux sensibles.",
          "Ophtalmic Santé présente de son côté un nouveau complément alimentaire préventif contre la DMLA : Kelior D3®."
        ],
        "highlight": true
      },
      {
        "year": "2012",
        "title": "Pont d’Or décerné aux lentilles Ophtalmic HR 1 Day",
        "paragraphs": [
          "Lancement de la lentille Ophtalmic HR 1 Day progressive, la première lentille journalière pour presbyte en silicone-hydrogel disponible en France, suivie des lentilles Ophtalmic HR 1 Day pour myopes/hypermétropes et Ophtalmic HR 1 Day Toric pour astigmates.",
          "L’innovante gamme de lentilles journalières Ophtalmic HR 1 Day est élue Pont d’Or 2012 en Contactologie. Ophtalmic HR devient ainsi la plus large gamme en France de lentilles de contact Haute Résolution en silicone-hydrogel, disponibles aussi bien en renouvellement mensuel que journalier.",
          "Le produit d’entretien pour lentilles souples en hydrogel et silicone-hydrogel JAZZ Silicone devient JAZZ essentiel, une solution multifonctions efficace sans agent conservateur à la pose."
        ],
        "highlight": false
      },
      {
        "year": "2013",
        "title": "Nouvelles séries d’innovations verres et lentilles !",
        "paragraphs": [
          "Toujours à la pointe de la recherche, Ophtalmic Contactologie lance la nouvelle gamme Ophtalmic RXm, d’innovantes lentilles sur-mesure mensuelles permettant de compenser les amétropies fortes et complexes. Disponibles en version Spheric, Toric, Spheric Progressive ou Toric Progressive, les lentilles Ophtalmic RXm s’adaptent à chaque profil de porteur, y compris les cas de kératométrie hors norme, grâce à plus de 30 millions de paramètres !",
          "Autre lancement important : Ophtalmic HR RX Toric, d’innovantes lentilles mensuelles pour astigmates aux paramètres élargis. Conçues avec un procédé hybride novateur, ces lentilles toriques Haute Résolution en silicone-hydrogel répondent aux besoins de tous les astigmatismes réguliers.",
          "Le département Ophtalmic Vision poursuit son développement avec le lancement en septembre d’Ophtalmic B-FIT, un nouveau verre progressif personnalisé spécialement conçu pour les presbytes modernes : mince et esthétique, le verre Ophtalmic B-FIT procure un meilleur confort en vision rapprochée, des champs de vision XXL et une adaptation instantanée. Ophtalmic Vision présente également une innovante application iPad « Vision Fit » avec un module en réalité augmentée offrant des simulations ludiques pour faciliter le choix de verres, traitements et montures."
        ],
        "highlight": false
      },
      {
        "year": "2014",
        "title": "Révolution numérique : Ophtalmic E-Space et Ophtalbox",
        "paragraphs": [
          "Cette année marque une véritable révolution numérique des services et outils d’Ophtalmic Compagnie pour les professionnels de la vue :",
          "Le nouveau portail Ophtalmic E-Space offre à chaque opticienne et opticien un accès internet simplifié et sécurisé pour centraliser et gérer en un clin d’œil toutes leurs activités avec Ophtalmic Compagnie : commandes en ligne de verres et lentilles de contact en 2 clics, consultation des catalogues, suivi des achats et promotions en cours, historique, avantages… Le site atteint rapidement le cap de 7500 opticiens connectés !",
          "Le premier meuble intelligent de lentilles d’essai, Ophtalbox, développé par l’équipe R&D d’Ophtalmic Compagnie, est installé avec succès au sein de plusieurs dizaines de cabinets ophtalmologiques. Le meuble connecté OphtalBox permet à l’ophtalmologiste de gérer et stocker jusqu’à 1000 lentilles d’essai Ophtalmic, avec un système de commande directe et réassort automatique ainsi que de multiples fonctionnalités révolutionnaires !",
          "Dans le même contexte numérique, Ophtalmic Vision innove une fois de plus avec le lancement de Blufence : ce nouvel antireflet intègre un puissant filtre préservant les yeux des rayons indésirables de la lumière bleue émise par les écrans ou éclairages artificiels.",
          "Hélène Ségara, ambassadrice officielle d’Ophtalmic Compagnie",
          "Après avoir été confrontée à une maladie perturbant sa vue de près comme de loin, Hélène Ségara recommande les verres progressifs Ophtalmic B-FIT ainsi que les lentilles journalières Ophtalmic HR 1 Day Progressive. La célèbre chanteuse devient en septembre 2014 l’ambassadrice officielle d’Ophtalmic Compagnie dans le cadre de plusieurs campagnes télévisées comprenant la diffusion de spots TV sur les chaînes TNT. Le second spot TV Ophtalmic B-FIT réalisé fin 2014 avec Hélène Ségara atteint plus de 460 000 vues sur YouTube ! « Les verres et lentilles Ophtalmic m’ont permis d’adapter ma vue avec facilité dans toutes les situations », souligne Hélène Ségara dans une interview exclusive réalisée lors du lancement de la campagne."
        ],
        "highlight": true
      },
      {
        "year": "2015",
        "title": "Toujours plus d’innovations",
        "paragraphs": [
          "L’année 2015 est marquée par le lancement d’Ophtalmic Overnight, les premières lentilles d’orthokératologie élaborées par Ophtalmic Contactologie ! Présentées lors du 121ème congrès SFO à Paris, les nouvelles lentilles de nuit Ophtalmic Overnight remodèlent la courbure de la cornée durant le sommeil pour offrir une vision nette en toute liberté tout au long de la journée, sans lunettes ni lentilles.",
          "Le déploiement national d’OphtalBox progresse rapidement : plébiscité par les ophtalmologistes, le meuble intelligent de lentilles d’essai Ophtalmic est déjà présent en milieu d’année dans près de 200 cabinets médicaux !",
          "Toujours en pleine démarche d’innovation, Ophtalmic Vision propose de son côté un nouveau modèle de verre unifocal : OSV Définition. Doté de la technologie de surfaçage Freeform, le verre unifocal OSV Définition allie qualité de vision et confort exceptionnels grâce à sa précision optique supérieure.",
          "Pré-lancement de la lentille Ophtalmic HR RX Toric Progressive, innovante lentille sur-mesure mensuelle en silicone-hydrogel de dernière génération. Alliant sécurité de port optimale et confort visuel, Ophtalmic HR RX Toric Progressive permet de corriger les astigmates presbytes grâce à de larges paramètres de puissances aussi bien en sphères (-10 à +10), en cylindres (jusqu'à -5,75 axés par 5°) qu'en additions (Low et High)."
        ],
        "highlight": false
      },
      {
        "year": "2016",
        "title": "Ophtalmic fête 30 ans de savoir-faire en optique et contactologie",
        "paragraphs": [
          "Marquant 30 ans de savoir-faire d’Ophtalmic Compagnie au service des professionnels français de la vision, cette année s’ouvre par une vaste campagne télévisée et digitale dévoilant les avantages de lentilles de contact progressives Ophtalmic, la plus large et innovante gamme de lentilles pour presbytes disponible en France. Cette campagne TV présentée par Hélène Ségara, réitérant sa confiance dans les équipements optiques élaborés par Ophtalmic Compagnie, souligne en particulier les atouts du port alterné de verres progressifs et de lentilles progressives.",
          "Dans le même contexte, la nouvelle lentille pour presbytes astigmates Ophtalmic HR RX Toric Progressive devient Ophtalmic PerfeXion. Fortement attendue par les ophtalmologistes spécialisés, la lentille torique progressive Ophtalmic PerfeXion fait ses preuves en offrant une alternative ultraperformante pour équiper les patients presbytes astigmates !",
          "Le département R&D développe le calculateur intelligent Ophtalmic DataBox, permettant aux professionnels de la vue de convertir la réfraction lunettes en paramètres de lentilles de contact, puis de commander directement en ligne les lentilles d’essai conformes !",
          "Ophtalmic Vision présente en juin 2016 son premier verre progressif d’intérieur, Ophtalmic Spacio. Cet innovant verre Freefrom individualisé optimise largeur et profondeur de champs, afin d’offrir à chaque presbyte un confort visuel et postural inédit dans un environnement intérieur.",
          "Ophtalmic Vision met également à la disposition des opticiens un nouveau catalogue 100 % en ligne, proposant une gamme toujours plus large de verres optiques, verres solaires et traitements hautement technologiques tels que Blufence UV, un filtre intelligent bloquant les rayons indésirables de la lumière bleue émise par les écrans et éclairages artificiels.",
          "L'année 2016 est également marqué par le lancement d'un ambitieux projet du département R&D d’Ophtalmic Compagnie en partenariat avec l’Université de Haute Alsace (UHA) : l’objectif est d’élaborer de nouveaux matériaux optiques. Les travaux de recherche sont menés au sein du Laboratoire de Photochimie et d'Ingénierie Macromoléculaire (LPIM), affilié à l’Ecole Nationale Supérieure de Chimie de Mulhouse de l’UHA."
        ],
        "highlight": true
      },
      {
        "year": "2017",
        "title": "Ophtalmic Compagnie de retour sur les écrans TV",
        "paragraphs": [
          "Dès le début du mois de janvier 2017, Ophtalmic Compagnie fait un grand retour sur les écrans avec une nouvelle campagne TV et digitale intitulée « Le Secret Bien-être d’Aurianne ». Deux Spots TV présentés par Aurianne Sinacola dévoilent la haute qualité des verres Ophtalmic ainsi que les avantages du port alterné lunettes/lentilles via l’Offre TWICE, proposant 1 mois offert de lentilles mensuelles Ophtalmic pour l’achat de verres Ophtalmic chez l’opticien.",
          "Ophtalmic Vision innove en février avec le lancement de Cozylens, matériau novateur bloquant dans la matière les UV et la lumière bleue HEV émises par les écrans ou éclairages artificiels ! Alliant esthétisme et sécurité visuelle, Cozylens répond aux besoins des porteurs modernes en offrant une protection efficace au cœur de matériau.",
          "La gamme Ophtalmic Contactologie évolue et se simplifie avec le remplacement des lentilles mensuelles Ophtalmic Aspheric, Ophtalmic 55, Ophtalmic 55 Toric, Hydrofeel et Hydrofeel Toric par deux nouvelles lentilles conçues avec un matériau similaire : Ophtalmic HydroFeel 55 Aspheric et Ophtalmic HydroFeel 55 Toric. Amincies pour un confort optimisé, ces lentilles couvrent une plus large gamme de paramètres.",
          "Lors du festival de Cannes 2017, Ophtalmic change la vue de nombreuses personnalités accueillies dans le cadre exceptionnel d'un yacht amarré au Quai d'Honneur. Interviewés sur ce « studio flottant » Ophtalmic, actrices, acteurs et réalisateurs témoignent de leur satisfaction après avoir été équipés d'innovants verres ou lentilles Ophtalmic.",
          "Au cours de la cérémonie des Trophées CDO de la Qualité Verriers 2017, organisée le 4 octobre, Ophtalmic Compagnie est doublement récompensée pour sa politique et son dynamisme promotionnel ainsi que pour son efficacité opérationnelle.",
          "A l'issue d'un vaste audit de qualité effectué par l'organisme indépendant LRQA (Lloyd's Register), expert mondial de la certification des systèmes de management à valeur ajoutée, Ophtalmic Compagnie obtient la nouvelle certification CE. Une réitération de la confiance en la qualité des produits et services proposés par Ophtalmic Compagnie. L'année 2017 est également marquée par l'entrée d'Ophtalmic Compagnie sur le marché belge."
        ],
        "highlight": false
      },
      {
        "year": "2018",
        "title": "Toujours plus de nouveautés Ophtalmic",
        "paragraphs": [
          "L'année 2018 commence fort pour Ophtalmic Compagnie avec le lancement en janvier de Gretalys, nouveau traitement antireflet haut de gamme. Conçu par un procédé de fabrication inédit, l'antireflet Gretalys offre un esthétisme incomparable et une plus grande durabilité. Ophtalmic repart également en campagne TV dans le cadre d'un partenariat avec deux émissions sur BFMTV, Culture Geek et Grand Angle, comprenant la diffusion de nombreux spots TV.",
          "La Collection Verres Flash Ophtalmic s'enrichit en avril de deux nouvelles teintes tendances, Pink et Yellow. Pour un effet miroir encore plus éblouissant, Ophtalmic Vision propose également la teinte Transitions Xtractive Brun. Côté montures, la collection Binôme d'Ophtalmic Vision se renouvelle avec de nouveaux modèles au design actuel.",
          "Au cours de l'année 2018, l’Institut Supérieur d’Optique et Ophtalmic unissent leurs compétences pour valoriser les opticiens experts en lentilles de contact via un nouveau concept : Opticien Référent Contacto. Ce partenariat vient renforcer la coopération entre opticiens et ophtalmologistes et établir une Charte Qualité définissant les conditions pour la bonne prise en charge des porteurs de lentilles. Elaborée par l’ISO et Ophtalmic, une nouvelle formation ISOForm est proposée aux opticiens : « Pratiquer une contactologie de qualité ».",
          "Dans la même optique, Ophtalmic Compagnie lance en mars un innovant portail de formation en ligne Ophtalmic-Academy.fr. Ce site propose aux professionnels des formations ludiques et de courtes durées réparties sur plusieurs niveaux jusqu'à l'adaptation de lentilles de contact techniques, en passant par les lentilles sphériques, toriques et progressives.",
          "Ophtalmic Vision innove une fois de plus en novembre avec Epsy, nouveau verre progressif digital Freeform conçu avec surfaçage point par point ! Epsy est disponible en 15 matériaux dont Cozylens, pour une protection optimale contre la lumière bleue indésirable des écrans et éclairages artificiels.",
          "Ophtalmic Contactologie présente JAZZ Comfort, une innovante solution multifonctions pour l'entretien des lentilles de contact. Basée sur une formule unique en France associant l’acide hyaluronique et l’allantoïne, Ophtalmic JAZZ Comfort est appropriée pour les porteurs de lentilles sujets à des sensations d’œil sec."
        ],
        "highlight": false
      },
      {
        "year": "2019",
        "title": "Ophtalmic Compagnie s'agrandit",
        "paragraphs": [
          "Pour gagner en productivité et offrir des services encore plus performants, Ophtalmic Compagnie déménage dans des locaux plus spacieux et modernes au cœur du parc d’affaires Paris-Nord 2. Le nouveau siège de l’entreprise intègre une solution robotisée de préparation des commandes X-PTS, révolutionnant la gestion globale de la validation en ligne jusqu'à l'expédition des verres, lentilles et solutions.",
          "Ophtalmic Compagnie inaugure également dans ses nouveaux locaux à Villepinte un innovant laboratoire de surfaçage de verres Ophtalmic RX bénéficiant du label Origine France Garantie.",
          "Ophtalmic Contactologie présente une lentille de contact révolutionnaire soulageant l'accommodation : Ophtalmic SRT avec ScreenRelax Technology ! Fruit de 3 ans de recherche et développement, en collaboration avec des ophtalmologistes contactologues et strabologues, la lentille mensuelle sphérique Ophtalmic SRT a été conçue pour répondre au mode de vie connecté des myopes et hypermétropes.",
          "Côté verres, Ophtalmic Vision lance OSV Energie 2.0, la nouvelle version du verre proactif contre la fatigue visuelle enrichi d’un support d’accommodation supplémentaire pour une meilleure restitution de la puissance visuelle au porteur."
        ],
        "highlight": true
      }
    ]
  },
  {
    "id": "avenir",
    "index": "04",
    "period": "2020 — 2026",
    "title": "40 ans d’Audace & Santé Visuelle",
    "subtitle": "R&D Bordeaux, freination myopique globale, Ophtalmic Santé, OIS et SILMO d’Or 2026.",
    "theme": "white",
    "image": "/images/master/historique-40ans-hq.webp",
    "milestones": [
      {
        "year": "2020",
        "title": "Crise COVID-19 : Ophtalmic Compagnie maintient l'activité",
        "paragraphs": [
          "Face à la pandémie de COVID-19 et au confinement total imposé mi-mars en France, la majeure partie de l’activité des professionnels de la vue est stoppée mais rien n'arrête Ophtalmic Compagnie : une équipe restreinte et dévouée maintient l'activité (conformément aux directives gouvernementales) afin de délivrer aux ophtalmologistes et aux opticiens des équipements optiques essentiels pour leurs patients. Dès le premier déconfinement mi-mai, Ophtalmic Compagnie redouble d’efforts pour accompagner la reprise d’activité des professionnels de la vue en adaptant ses services à la situation sanitaire.",
          "L’innovation se poursuit chez Ophtalmic avec le lancement en juin de la lentille Ophtalmic Sweet Progressive, première lentille de la nouvelle gamme bimensuelle Ophtalmic Sweet. Permettant une adaptation douce et facile, Ophtalmic Sweet Progressive permet d’adapter les porteurs presbytes en lentilles progressives aussi simplement qu’en verres progressifs grâce à sa géométrie progressive à vision de près centrale et ses 4 additions.",
          "Côté verres, Ophtalmic Vision lance également en juin le nouveau matériau 150 UV 400. Filtrant au cœur du verre les rayons ultraviolets jusqu'à 400 nm, ce matériau préserve les yeux tout en laissant passer la lumière bénéfique. Les UV sont bloqués dans la matière sans aucune teinte ni couleur résiduelle.",
          "En octobre, Ophtalmic Vision dévoile son nouveau progressif haut de gamme Ophtalmic MIND® intégrant un concept novateur : le Multi-Design combinant les nouvelles technologies Clear Shape Design® et Thin Line Process®. Le verre Ophtalmic MIND® offre des visions dégagées de la VL à la VP tout en conservant des niveaux de déformations périphériques faibles. Ce design ultra doux facilite l’adaptation des porteurs, quel que soit le type du verre précédent."
        ],
        "highlight": false
      },
      {
        "year": "2021",
        "title": "L'innovation en toute situation",
        "paragraphs": [
          "Malgré la poursuite de la pandémie, Ophtalmic Compagnie continue à innover. Après le succès de la lentille bimensuelle Ophtalmic Sweet Progressive auprès des presbytes, l’adaptation devient aussi simple pour les myopes, hypermétropes ou astigmates avec Ophtalmic Sweet Spheric et Ophtalmic Sweet Toric ! Complétant la gamme Ophtalmic Sweet, ces deux nouvelles lentilles bimensuelles en silicone-hydrogel permettent une stabilité de vision et un confort optimisé au quotidien. La présence de hyaluronate de sodium permet un confort immédiat et tout au long de la journée grâce à ses vertus apaisantes et antioxydantes.",
          "Toujours à la pointe des nouvelles technologies, Ophtalmic Vision propose dès juin 2021 les verres Transitions® Xtractive® Polarized. Cette technologie associe les avantages des verres Transitions® Xtractive® (verres photochromiques très foncés), et de la polarisation dynamique pour une efficacité équivalente à celle des verres polarisés.",
          "A l’approche de l’été, Ophtalmic Vision dévoile une large palette de verres dégradés classiques, techno ou cocktail ! Cette option tendance est disponible sur tous les verres de fabrication Ophtalmic ainsi que tous les indices.",
          "Origine France Garantie : la production est doublée !",
          "Compte tenu de la forte demande pour les verres Ophtalmic Origine France Garantie, le laboratoire de prescription à Villepinte s’agrandit ! Des travaux sont effectués afin de doubler la surface de production du laboratoire équipé de machines supplémentaires de dernière génération tant pour le surfaçage, le traitement et le contrôle qualité. Ces évolutions permettent de doubler la production afin de proposer un choix toujours plus large de verres Ophtalmic de fabrication française."
        ],
        "highlight": false
      },
      {
        "year": "2022",
        "title": "Proximité et Excellence de Services",
        "paragraphs": [
          "Optimisation des services digitaux : Ophtalmic Compagnie a investi massivement dans l'amélioration de ses outils en ligne, notamment la plateforme Ophtalweb. L'objectif étant de simplifier le quotidien des ophtalmologistes avec des calculateurs de paramètres (Ophtalmic DataBox) plus précis et un suivi fluidifié des essais de lentilles de contact.",
          "Focus sur la logistique : Suite aux défis post-pandémie, la société a optimisé sa chaîne d'approvisionnement pour garantir des délais de livraison ultra-rapides, l'un des piliers historiques de sa relation client."
        ],
        "highlight": false
      },
      {
        "year": "2023",
        "title": "L'innovation au service du confort visuel",
        "paragraphs": [
          "L’entreprise accélère le développement de sa gamme de contactologie avec le succès des lentilles Ophtalmic Sweet 1 Day Progressive avec 4 additions, offrant une solution performante pour les presbytes avec un taux de satisfaction élevé dès la première adaptation. En parallèle, la division Ophtalmic Vision continue d'innover dans le domaine des verres avec de nouveaux designs optimisés pour la vie numérique."
        ],
        "highlight": false
      },
      {
        "year": "2024",
        "title": "Diversification et engagement écoresponsable",
        "paragraphs": [
          "Ophtalmic Compagnie franchit une nouvelle étape en créant la division Ophtalmic Intelligence System, dédiée aux instruments de haute précision pour les opticiens et ophtalmologistes. Côté produits, l'entreprise lance :",
          "Ophtalmic Colorsee : un verre innovant conçu spécifiquement pour améliorer la perception des contrastes chez les patients daltoniens (protanomes et deutéranomes).",
          "La Ptite Collection : une nouvelle gamme de montures alliant technique et esthétique. L'année est également marquée par un tournant écologique majeur avec le remplacement de 100 % des pochettes de verres par des emballages en Kraft non blanchi, réduisant ainsi l'empreinte environnementale de la production."
        ],
        "highlight": false
      },
      {
        "year": "2025",
        "title": "Innovation technologique et reconnaissance professionnelle",
        "paragraphs": [
          "L’année 2025 marque une accélération stratégique du développement d’Ophtalmic Compagnie autour de l’innovation technologique, de la personnalisation visuelle et des instruments intelligents dédiés aux professionnels de la vue.",
          "À l’occasion du SILMO 2025, Ophtalmic Compagnie présente plusieurs innovations majeures, dont le système RK-DataLens®, nommé aux SILMO d’Or dans la catégorie Équipement. Associant autoréfractométrie, kératométrie et intelligence de données, cette nouvelle solution simplifie et optimise l’adaptation des lentilles de contact.",
          "Le département Vision poursuit également sa dynamique d’innovation avec le lancement d’Ophtalmic DYNAMI OSM®, un verre progressif de nouvelle génération entièrement personnalisé grâce à l’analyse de la dynamique oculaire du porteur via la réalité virtuelle.",
          "L’année est également marquée par l’élargissement des gammes de lentilles sur-mesure RX Ophtalmic Universel et par le développement de nouveaux outils numériques destinés aux opticiens et ophtalmologistes. Cette capacité d’innovation et la qualité des services proposés aux professionnels sont récompensées par l’obtention du Trophée CDO Verrier 2025, décerné par la Centrale des Opticiens."
        ],
        "highlight": true
      },
      {
        "year": "2026",
        "title": "Quarante ans d’engagement et d’ambition pour la santé visuelle",
        "paragraphs": [
          "En 2026, Ophtalmic Compagnie célèbre 40 années d’expertise, d’innovation et de proximité au service des professionnels de la vue et des porteurs. Cette année anniversaire marque une nouvelle étape dans le développement de l’entreprise, qui poursuit la diversification de ses activités autour d’une ambition commune : contribuer à une prise en charge toujours plus complète de la santé visuelle.",
          "L’innovation demeure au cœur de la stratégie d’Ophtalmic Compagnie : le pôle Ophtalmic R&D renforce ses capacités avec l’installation de nouveaux laboratoires au Technopôle Bordeaux Montesquieu et l’arrivée de nouvelles compétences scientifiques. Les équipes travaillent notamment sur le développement de nouvelles lentilles de contact, de solutions dédiées au recyclage des verres et de nouvelles solutions en santé oculaire, avec une volonté affirmée de conjuguer performance, innovation et éco-responsabilité.",
          "La division Ophtalmic Contactologie poursuit également l’enrichissement de ses gammes avec notamment le lancement de la nouvelle lentille mensuelle Ophtalmic HR PerfeXion RX Toric Progressive, destinée aux presbytes astigmates et offrant des paramètres élargis pour faciliter les adaptations complexes.",
          "Face à l’augmentation de la prévalence de la myopie chez l’enfant, Ophtalmic Compagnie franchit une nouvelle étape dans la prise en charge de la myopie progressive. L’entreprise propose désormais une approche complète de freination myopique associant les verres Ophtalmic Myorelax et les lentilles de contact Ophtalmic RX Universel Myorelax, faisant d’Ophtalmic Compagnie le premier laboratoire français à proposer un dispositif de freination myopique disponible à la fois en verres et en lentilles de contact.",
          "Avec Ophtalmic Santé, l’entreprise élargit également son expertise au-delà de la correction visuelle. Une nouvelle gamme dédiée à la santé oculaire vient compléter son offre avec Ophtalmic Hydrofeel : gouttes pour les yeux secs ou allergiques, lingettes pour l’hygiène des paupières et compléments alimentaires. Cette nouvelle division s’inscrit dans une approche globale de prévention et d’accompagnement de la santé oculaire, notamment autour de la sécheresse oculaire et de la prévention de la DMLA.",
          "La division Ophtalmic Intelligence System poursuit parallèlement son développement dans le domaine des instruments et équipements professionnels. Le nouveau catalogue OIS 2026 propose une gamme complète d’instruments, d’unités d’examen et de solutions destinées aux opticiens et aux ophtalmologistes. Présentées notamment lors du Congrès SFO 2026, ces solutions illustrent la volonté d’Ophtalmic Compagnie d’accompagner les professionnels au-delà des produits de correction, avec des outils conçus pour faciliter leur pratique et optimiser la prise en charge des patients.",
          "L’année 2026 confirme également la dynamique d’innovation d’Ophtalmic Vision. Le verre progressif Ophtalmic DYNAMI OSM, conçu à partir de l’analyse de la dynamique oculaire propre à chaque porteur, est nominé aux SILMO d’Or 2026 dans la catégorie Vision, venant saluer l’innovation technologique et la personnalisation apportées par cette nouvelle génération de verres.",
          "Enfin, cet anniversaire est aussi l’occasion pour Ophtalmic Compagnie de renforcer ses engagements humains et sociétaux. En 2026, l’entreprise adhère notamment à la Charte Cancer@Work afin de favoriser l’inclusion, le maintien dans l’emploi et l’accompagnement des collaborateurs confrontés au cancer ou à une maladie chronique.",
          "Quarante ans après sa création, Ophtalmic Compagnie confirme ainsi son positionnement d’acteur français indépendant de la santé visuelle, en associant innovation, recherche et développement, expertise scientifique et proximité avec les professionnels. De la contactologie aux verres ophtalmiques, de la santé oculaire aux instruments de précision, l’entreprise poursuit son développement avec une ambition : accompagner durablement les professionnels de l’optique et de la santé visuelle, tout en poursuivant la dynamique d’innovation visant à améliorer la qualité de vue des patients !"
        ],
        "highlight": true
      }
    ]
  }
];

export function getHistoriqueData(locale: Locale): {
  figures: HistoriqueFigure[];
  eras: HistoriqueEra[];
} {
  return locale === 'en'
    ? { figures: HISTORIQUE_FIGURES_EN, eras: HISTORIQUE_ERAS_EN }
    : { figures: HISTORIQUE_FIGURES, eras: HISTORIQUE_ERAS };
}

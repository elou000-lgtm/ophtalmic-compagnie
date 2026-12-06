import type { Locale } from '../i18n/LocaleContext';
import { NEWS_ARTICLES_EN } from './en/actualites';

export type NewsCategory =
  | 'Innovation & Produits'
  | 'Congrès & Salons'
  | 'Engagements'
  | 'Innovation & Products'
  | 'Congresses & Trade Shows'
  | 'Commitments';

export interface NewsArticle {
  id: string;
  slug: string;
  index: string;
  date: string;
  isoDate: string;
  readTime: string;
  category: NewsCategory;
  tag: string;
  title: string;
  excerpt: string;
  paragraphs: string[];
  image: string;
  imagePosition?: string;
  video?: string;
  poster?: string;
  imageAlt: string;
  featured?: 'hero' | 'spotlight';
}

export const NEWS_ARTICLES: NewsArticle[] = [
  {
    "id": "761",
    "slug": "ophtalmic-eyewear-toutes-les-montures-un-seul-espace",
    "index": "01",
    "date": "12 novembre 2026",
    "isoDate": "2026-11-12",
    "readTime": "1 min de lecture",
    "category": "Innovation & Produits",
    "tag": "Montures & Portail Pro",
    "title": "Ophtalmic Eyewear: Toutes les montures, un seul Espace",
    "excerpt": "Ophtalmic Compagnie inaugure un nouveau portail professionnel entièrement dédié aux montures !",
    "paragraphs": [
      "Ophtalmic Compagnie inaugure un nouveau portail professionnel entièrement dédié aux montures !",
      "Pensé pour vous offrir davantage de choix et simplifier les commandes, Ophtalmic Eyewear réunit les différentes collections et marques proposées par Ophtalmic Compagnie. Accessible directement depuis notre E-Space Pro réservé aux opticiens, Ophtalmic Eyewear vous permet de découvrir les collections et de passer vos commandes en quelques clics, à tout moment !",
      "Lunettes de vue, solaires, lecture, sport, enfants, clips et clip-on: Retrouvez toutes nos gammes au même endroit.",
      "Et ce n’est qu’un début !",
      "Notre plateforme Ophtalmic Eyewear a vocation à s’enrichir régulièrement de nouvelles collections, de grandes marques et d’offres exclusives tout au long de l’année.",
      "Un seul espace, encore plus de choix et de nouvelles opportunités pour développer votre activité.",
      "Pour toute information complémentaire, contactez nos responsables de secteur ou chargé/es de clientèle."
    ],
    "image": "/images/sunglasses-seq/frame-070.webp?v=4k",
    "imagePosition": "50% 28%",
    "imageAlt": "Univers montures Ophtalmic Eyewear",
    "featured": "hero"
  },
  {
    "id": "760",
    "slug": "le-verre-ophtalmic-dynami-nomine-aux-silmo-dor-2026",
    "index": "02",
    "date": "22 septembre 2026",
    "isoDate": "2026-09-22",
    "readTime": "2 min de lecture",
    "category": "Innovation & Produits",
    "tag": "SILMO d’Or 2026 · Vision",
    "title": "Le verre Ophtalmic Dynami nominé aux SILMO d'Or 2026",
    "excerpt": "Notre innovation Ophtalmic DYNAMI OSM est nominée aux SILMO D’OR 2026 dans la catégorie Vision, une très belle reconnaissance pour cette nouvelle génération de verres progressifs personnalisés ! Le verre Ophtalmic DYNAMI OSM…",
    "paragraphs": [
      "Notre innovation Ophtalmic DYNAMI OSM est nominée aux SILMO D’OR 2026 dans la catégorie Vision, une très belle reconnaissance pour cette nouvelle génération de verres progressifs personnalisés ! Le verre Ophtalmic DYNAMI OSM est conçu à partir de la dynamique oculaire unique de chaque porteur. Grâce à une expérience immersive en réalité virtuelle, les mouvements des yeux et de la tête sont analysés simultanément dans un environnement 3D contrôlé et naturel.",
      "Disponible également en Origine France Garantie, le verre Ophtalmic DYNAMI OSM intègre simultanément la prescription, la monture et la position de port. Cette approche innovante optimise la précision de chaque verre progressif en maîtrisant la répartition des aberrations, déplacées vers les zones de regard les moins sollicitées pour préserver une vision fluide et naturelle. La vision binoculaire et la perception des reliefs sont également renforcées. Avec cette technologie, Ophtalmic Compagnie ouvre la voie à des verres sur-mesure respectant la coordination naturelle entre les yeux et la tête !",
      "Ophtalmic Compagnie invite les professionnels de la vue à découvrir et tester cette innovation lors du SILMO Paris qui aura lieu du 25 au 28 septembre 2026: Nous aurons le plaisir de vous accueillir sur le Stand Ophtalmic G143 - Hall 6.",
      "Les verres Ophtalmic Dynami OSM sont des dispositifs médicaux de classe I qui portent le marquage CE et qui sont destinés à corriger certaines amétropies et la presbytie. Dispositifs remboursables partiellement par les organismes d’assurance maladie lorsqu’ils sont délivrés suite à une prescription médicale valide. Consultez les instructions disponibles dans notre catalogue électronique. Fabricant Ophtalmic Compagnie. Ophtalmic Compagnie, Bâtiment Eddington Za - Paris Nord 2 - 33 Rue des Vanesses - CS 55306 Villepinte - 95940 Roissy CDG Cedex. France - RCS Bobigny B 352.490.544.0004"
    ],
    "image": "/videos/dynami-casque-poster.webp?v=2",
    "video": "/videos/dynami-casque.mp4",
    "poster": "/videos/dynami-casque-poster.webp?v=2",
    "imageAlt": "Casque de mesure oculaire dynamique Ophtalmic Vision Dynami OSM",
    "featured": "spotlight"
  },
  {
    "id": "759",
    "slug": "performance-et-liberte-les-athletes-plebiscitent-ophtalmic-sweet-1-day",
    "index": "03",
    "date": "01 septembre 2026",
    "isoDate": "2026-09-01",
    "readTime": "1 min de lecture",
    "category": "Innovation & Produits",
    "tag": "Contactologie",
    "title": "Performance et liberté: Les athlètes plébiscitent Ophtalmic Sweet 1 Day",
    "excerpt": "Parce que la performance ne laisse aucune place au compromis, les athlètes recherchent une correction visuelle qui les accompagne dans chacun de leurs mouvements en toute liberté. Dans leur quotidien sportif, plusieurs…",
    "paragraphs": [
      "Parce que la performance ne laisse aucune place au compromis, les athlètes recherchent une correction visuelle qui les accompagne dans chacun de leurs mouvements en toute liberté. Dans leur quotidien sportif, plusieurs athlètes ont choisi de porter les lentilles journalières Ophtalmic Sweet 1 Day , conçues pour leur offrir une expérience visuelle confortable et adaptée à un mode de vie actif.",
      "C'est notamment le cas de Valentin Belaud , double champion du monde en pentathlon, et de Marius Domon , rugbyman au RC Toulon: Course, entraînement, compétition: Ophtalmic Sweet 1 Day s’intègre naturellement dans leur pratique sportive, avec le confort et la simplicité d’une lentille de contact journalière !",
      "Pour en savoir plus, consultez la brochure complète et demandez les boites d'essai Ophtalmic Sweet 1 Day sphériques ou progressives via nos portails de commande réservés aux professionnels de la vue.",
      "Les lentilles de la gamme Ophtalmic Sweet 1 day sont des dispositifs médicaux de Classe IIa – Fabricant : Interojo. Ces dispositifs médicaux sont des produits de santé réglementés, qui portent le marquage CE 1639. Ces lentilles compensent certaines amétropies. Lire attentivement les mentions figurant sur l’étiquetage pour recommander à vos porteurs une utilisation correcte et leur confirmer la durée de port et de renouvellement. Ces dispositifs médicaux ne sont pas pris en charge par l’Assurance Maladie, excepté dans les indications suivantes : kératocône, astigmatisme irrégulier, myopie égale ou supérieure à 8 dioptries, strabisme accommodatif, aphakie, anisométropie égale ou supérieure à 3 dioptries non corrigeable par des lunettes"
    ],
    "image": "/images/actualites/sweet-athletes.webp?v=2",
    "imagePosition": "50% 50%",
    "imageAlt": "Marius Domon et Valentin Belaud — Lentilles Ophtalmic Sweet 1 Day & Sport"
  },
  {
    "id": "758",
    "slug": "ophtalmic-compagnie-vous-donne-rendez-vous-au-silmo-paris-2026",
    "index": "04",
    "date": "14 août 2026",
    "isoDate": "2026-08-14",
    "readTime": "4 min de lecture",
    "category": "Congrès & Salons",
    "tag": "SILMO Paris 2026",
    "title": "Ophtalmic Compagnie vous donne rendez-vous au SILMO Paris 2026",
    "excerpt": "A l’occasion du Salon Mondial de l'Optique qui se tiendra du 25 au 28 septembre au Parc des Expositions Paris Nord Villepinte, Ophtalmic Compagnie vous accueillera sur le Stand G143 Hall 6 pour vous faire découvrir…",
    "paragraphs": [
      "A l’occasion du Salon Mondial de l'Optique qui se tiendra du 25 au 28 septembre au Parc des Expositions Paris Nord Villepinte, Ophtalmic Compagnie vous accueillera sur le Stand G143 Hall 6 pour vous faire découvrir l’ensemble de ses expertises et de ses solutions dédiées aux professionnels de l’optique ! Cette nouvelle édition du SILMO Paris sera l’opportunité d’échanger avec nos équipes autour de vos projets, de mieux comprendre vos enjeux et de vous accompagner dans le développement de votre activité grâce à des conseils personnalisés et des solutions adaptées.",
      "Pour bénéficier d’un échange privilégié avec nos équipes au SILMO, prenez dès maintenant rendez-vous :",
      "La division Ophtalmic Intelligence System , spécialisée dans l’équipement des magasins d’optique vous présentera sa gamme complète de solutions conçues pour aménager, moderniser et optimiser votre point de vente: Instruments optiques, outils professionnels, produits d’entretien, accessoires et équipements de dernière génération. Elle présentera également au SILMO 2026 le nouvel univers Ophtalmic Eyewear à travers ses collections de montures tendances. Des gammes complètes, alliant qualité, design et performance, pensées pour répondre aux attentes de tous vos clients et accompagner le développement de votre offre.",
      "La division Ophtalmic Vision présentera au SILMO 2026 ses dernières innovations technologiques pour répondre aux besoins de tous : Les verres progressifs, anti-reflets, colorations, mais aussi les nouveaux modèles 2026/2027 de La P’tite Collection, montures 100% Santé exclusive à Ophtalmic Compagnie. C’est précisément sur le domaine des verres, qu’Ophtalmic DYNAMI OSM bouscule le marché du verre progressif sur mesure. Grâce à une expérience immersive en réalité virtuelle couplée à l’intelligence artificielle, DYNAMI OSM analyse les mouvements des yeux et de la tête pour révéler le profil visuel unique de chacun, véritable clé de conception du verre.",
      "La division Ophtalmic Contactologie propose un choix de lentilles de contact toujours plus large. Nos gammes s’adaptent à toutes les amétropies, qu’elles soient sphériques, toriques ou progressives et répondent aux différents besoins des porteurs, notamment en matière de renouvellement. Venez découvrir sur notre Stand au SILMO 2026 la gamme Ophtalmic Sweet 1 Day et toutes ses caractéristiques qui en font l’alliée des sportifs, ainsi que les gammes de lentilles RX sur mesure, conçues pour répondre aux besoins des porteurs les plus exigeants.",
      "Parce que la santé visuelle ne se limite pas à la simple correction optique, Ophtalmic Compagnie a élargi son horizon en créant Ophtalmic Santé . Cette division a pour mission une approche globale du bien-être visuel et propose notamment des gouttes oculaires, des lingettes pour l'hygiène des paupières ainsi que des compléments de micronutrition pour les yeux. Ophtalmic Santé présentera au SILMO ses solutions pour faire face aux enjeux de la sécheresse oculaire et du vieillissement visuel.",
      "Les montures de la P’tite Collection sont des dispositifs médicaux de classe I qui portent le marquage CE. Elles sont destinées à être utilisées avec des verres correcteurs afin de corriger certaines amétropies et la presbytie. Dispositifs remboursables partiellement par les organismes d’assurance maladie lorsqu’ils sont délivrés suite à une prescription médicale valide. Consultez les instructions disponibles dans notre catalogue électronique.",
      "Les verres Ophtalmic Dynami OSM sont des dispositifs médicaux de classe I qui portent le marquage CE et qui sont destinés à corriger certaines amétropies et la presbytie. Dispositifs remboursables partiellement par les organismes d’assurance maladie lorsqu’ils sont délivrés suite à une prescription médicale valide. Consultez les instructions disponibles dans notre catalogue électronique.",
      "Les lentilles de contact de la gamme OPHTALMIC SWEET 1 DAY sont des dispositifs médicaux de Classe IIa – Fabricant : Interojo. Ces dispositifs médicaux sont des produits de santé réglementés, qui portent le marquage CE 1639. Ces lentilles compensent certaines amétropies et la presbytie. Lire attentivement les mentions figurant sur l’étiquetage pour recommander à vos porteurs une utilisation correcte et leur confirmer la durée de port et de renouvellement. Ces dispositifs médicaux ne sont pas pris en charge par l’Assurance Maladie, excepté dans les indications suivantes : kératocône, astigmatisme irrégulier, myopie égale ou supérieure à 8 dioptries, strabisme accommodatif, aphakie, anisométropie égale ou supérieure à 3 dioptries non corrigeable par des lunettes.",
      "Ophtalmic Compagnie, Bâtiment Eddington Za de Paris Nord 2 - 33 Rue des Vanesses - CS 55306 Villepinte - 95940 Roissy CDG Cedex - France. RCS Bobigny B 352.490.544.00041."
    ],
    "image": "/images/actualites/article-758.webp",
    "imagePosition": "50% 50%",
    "imageAlt": "Ophtalmic Compagnie au SILMO Paris 2026"
  },
  {
    "id": "757",
    "slug": "ophtalmic-compagnie-adhere-a-la-charte-cancer-at-work",
    "index": "05",
    "date": "06 juillet 2026",
    "isoDate": "2026-07-06",
    "readTime": "1 min de lecture",
    "category": "Engagements",
    "tag": "Responsabilité & Humain",
    "title": "Ophtalmic Compagnie adhère à la Charte Cancer@Work",
    "excerpt": "Depuis plusieurs années, Ophtalmic Compagnie accompagne ses collaborateurs confrontés, directement ou indirectement, à des pathologies lourdes. Cet engagement se concrétise aujourd’hui par son adhésion à Cancer@Work , un…",
    "paragraphs": [
      "Depuis plusieurs années, Ophtalmic Compagnie accompagne ses collaborateurs confrontés, directement ou indirectement, à des pathologies lourdes. Cet engagement se concrétise aujourd’hui par son adhésion à Cancer@Work , un réseau d’entreprises mobilisées pour favoriser le maintien dans l’emploi des personnes touchées par un cancer ou une maladie chronique. Cette adhésion a été officialisée par la signature de la Charte par Arlette Zennou, Directrice des Ressources Humaines d’Ophtalmic Compagnie, et Nathalie Presson, Directrice générale de Cancer@Work.",
      "À travers cette signature, Ophtalmic Compagnie s’engage à faire évoluer les représentations liées au cancer et aux maladies chroniques, à mieux sensibiliser et informer ses équipes, mais également à créer un environnement professionnel favorable, notamment en adaptant les conditions de travail lorsque cela est nécessaire. Aux côtés de Cancer@Work, Ophtalmic Compagnie va désormais mettre en place un plan d’action concret pour mieux prendre en compte l’impact des cancers et des maladies chroniques dans le parcours professionnel et contribuer à lutter contre l’isolement et les ruptures professionnelles qui peuvent en découler.",
      "Une nouvelle étape dans l’engagement d’Ophtalmic Compagnie pour un environnement de travail plus inclusif, solidaire et bienveillant."
    ],
    "image": "/images/actualites/article-757.webp",
    "imagePosition": "50% 50%",
    "imageAlt": "Engagement humain Ophtalmic Compagnie — Charte Cancer@Work"
  },
  {
    "id": "754",
    "slug": "congres-sfo-2026-zoom-sur-les-innovations-ophtalmic-compagnie",
    "index": "06",
    "date": "02 juin 2026",
    "isoDate": "2026-06-02",
    "readTime": "2 min de lecture",
    "category": "Congrès & Salons",
    "tag": "132ᵉ Congrès SFO",
    "title": "Congrès SFO 2026: Zoom sur les innovations Ophtalmic Compagnie",
    "excerpt": "Ophtalmic Compagnie a participé au 132ème Congrès international de la Société Française d’Ophtalmologie (SFO), organisé au Palais des Congrès de Paris du 9 au 11 mai 2026. Installée sur le Stand F01, l’équipe d’Ophtalmic…",
    "paragraphs": [
      "Ophtalmic Compagnie a participé au 132ème Congrès international de la Société Française d’Ophtalmologie (SFO), organisé au Palais des Congrès de Paris du 9 au 11 mai 2026. Installée sur le Stand F01, l’équipe d’Ophtalmic Compagnie a eu le plaisir d’accueillir durant ces trois jours intenses de nombreux ophtalmologistes, orthoptistes et professionnels de la santé visuelle. Ce rendez-vous incontournable de l’ophtalmologie française a réuni plusieurs milliers de professionnels de la vision venus découvrir les dernières avancées scientifiques, technologiques et thérapeutiques du secteur.",
      "Cette édition 2026 du Congrès SFO a une nouvelle fois confirmé l’importance de la proximité et du dialogue avec les praticiens afin de répondre au mieux aux enjeux de leur exercice quotidien.",
      "L’innovation au cœur des échanges",
      "À l’occasion de ce congrès, Ophtalmic Compagnie a mis en lumière plusieurs de ses expertises stratégiques. Les visiteurs ont notamment pu découvrir et tester les instruments de la gamme Ophtalmic Intelligence System, développés pour accompagner les professionnels dans leur pratique clinique et renforcer la qualité de la prise en charge des patients. Les démonstrations réalisées sur le stand ont suscité un vif intérêt et donné lieu à de nombreux échanges techniques avec les équipes spécialisées.",
      "La division Ophtalmic Santé a également occupé une place centrale avec la présentation de sa nouvelle gamme dédiée à la sécheresse oculaire. Face à une prévalence croissante de cette pathologie et à son impact significatif sur la qualité de vie des patients, Ophtalmic Compagnie poursuit son engagement en proposant des solutions innovantes de prévention et d’accompagnement thérapeutique. Les gammes de lentilles de contact et de solutions d’entretien développés par Ophtalmic Contactologie, piliers historiques du savoir-faire de l’entreprise, ont été largement mises à l’honneur auprès des professionnels présents.",
      "Merci à tous nos partenaires",
      "Ophtalmic Compagnie remercie chaleureusement l’ensemble des visiteurs venus à sa rencontre durant ces trois journées au Congrès SFO 2026, ainsi que les organisateurs - Europa Groupe et la SFO - pour la qualité de cet événement. L’entreprise adresse également ses remerciements à l’ensemble de ses collaborateurs mobilisés sur place, dont l’implication a largement contribué au succès de cette édition 2026 !"
    ],
    "image": "/images/actualites/article-754.webp",
    "imagePosition": "50% 50%",
    "imageAlt": "Congrès SFO 2026 Ophtalmic Compagnie"
  },
  {
    "id": "753",
    "slug": "nouveau-catalogue-ophtalmic-intelligence-system-2026",
    "index": "07",
    "date": "12 mai 2026",
    "isoDate": "2026-05-12",
    "readTime": "1 min de lecture",
    "category": "Innovation & Produits",
    "tag": "Instrumentation OIS",
    "title": "Nouveau Catalogue Ophtalmic Intelligence System 2026",
    "excerpt": "Équipez intelligemment votre cabinet ophtalmologique avec la nouvelle gamme complète d'instruments et outils professionnels élaborée par Ophtalmic Intelligence System (OIS): Réfracteurs, frontocomètres, unités et meubles…",
    "paragraphs": [
      "Équipez intelligemment votre cabinet ophtalmologique avec la nouvelle gamme complète d'instruments et outils professionnels élaborée par Ophtalmic Intelligence System (OIS): Réfracteurs, frontocomètres, unités et meubles d’examen, lampes à fentes et accessoires, topographes, rétinographes, projecteurs, écrans de tests et appareils novateurs pour le dépistage ou le traitement de la sécheresse oculaire.",
      "Consultez en ligne le nouveau catalogue OIS 2026 enrichi de nouveaux instruments de haute qualité, présentés notamment lors du Congrès international de la Société Française d’Ophtalmologie à Paris du 9 au 11 mai 2026.",
      "Ophtalmic Intelligence System propose également une gamme complète d’instruments et outils pour les professionnels de l’optique, disponible via l’ Espace Pro réservé aux opticiens. Pour toute information, l’équipe OIS se tient à votre disposition au 01 49 90 74 83 ou par email: OIS@ophtalmic.fr ."
    ],
    "image": "/images/actualites/article-753.webp",
    "imagePosition": "50% 50%",
    "imageAlt": "Ophtalmic Intelligence System OIS 2026"
  },
  {
    "id": "751",
    "slug": "nouvelle-gamme-ophtalmic-sante-prenez-soin-de-vos-yeux",
    "index": "08",
    "date": "23 avril 2026",
    "isoDate": "2026-04-23",
    "readTime": "3 min de lecture",
    "category": "Innovation & Produits",
    "tag": "Ophtalmic Santé",
    "title": "Nouvelle gamme Ophtalmic Santé: Prenez soin de vos yeux",
    "excerpt": "Fidèle à son approche globale de la santé oculaire depuis 40 ans, Ophtalmic Compagnie a le plaisir de présenter sa nouvelle division Ophtalmic Santé . Des lentilles de contact aux verres correcteurs, en passant par les…",
    "paragraphs": [
      "Fidèle à son approche globale de la santé oculaire depuis 40 ans, Ophtalmic Compagnie a le plaisir de présenter sa nouvelle division Ophtalmic Santé . Des lentilles de contact aux verres correcteurs, en passant par les solutions d’entretien et les équipements d’optique, la division Ophtalmic Santé montre notre volonté de répondre plus largement aux enjeux de la santé visuelle tels que la prévention de la DMLA avec le complément alimentaire Ophtalmic Kelior DHA ou bien encore la lutte contre la sécheresse oculaire avec la nouvelle gamme complète Ophtalmic Hydrofeel :",
      "Gouttes oculaires pour yeux secs et allergiques, lingettes pour l'hygiène des paupières et compléments Hydrofeel Larmes pour le maintien d'une vision normale.",
      "Nos formules s’appuient sur des études scientifiques de référence en santé oculaire* et ont été conçues pour proposer aux patients les dosages adaptés et le confort visuel à prix accessible.",
      "Découvrez la gamme Ophtalmic Santé via notre site dédié www.ophtalmic-sante.fr ainsi qu'en pharmacie, parapharmacie et magasin d'optique.",
      "*Sheppard, J. D & al, Long-Term Supplementation With n-6 and n-3 PUFAs Improves Moderate-to-Severe Keratoconjunctivitis Sicca: A Randomized Double BlindClinical Trial. Cornea2013, 32 (10), 1297–1304 - AREDS : Controlled Clinical Trials. 1999;20(6):573-600 - AREDS2 : Ophthalmology. 2012;119(11):2282-2289 - NAT2 : PLoS ONE. 2015;10(7):e0130816 - ALIENOR : Investigative Ophthalmology & Visual Science. 2013 [1] Papas EB. The global prevalence of dry eyedisease: A Bayesianview. Ophthalmic & PhysiologicalOptics. 2021;41(6):1254-1266. [2] Ophthalmologie, 2019;36(3):1-18",
      "Les gouttes oculaires Ophtalmic Hydrofeel yeux secs et allergiques est une solution contre la sécheresse oculaire. Ce dispositif médical est un produit de santé réglementé de Classe IIb qui porte au titre de cette réglementation le marquage CE 0051 – Fabricant : C.O.C Farmaceutici srl. Cette solution permet de soulager la sécheresse oculaire légère à modérée. Lire attentivement les mentions figurant sur l’étiquetage pour une utilisation correcte. Ce dispositif médical n'est pas pris en charge par l’Assurance Maladie.",
      "Les lingettes Ophtalmic Hydrofeel Hygiène des paupières sont des lingettes périoculaires non stériles. Ce dispositif médical est un produit de santé réglementé de classe I, qui porte au titre de cette réglementation le marquage CE - Fabricant : Promeia Italia Srl. Ce dispositif est destiné au traitement du pourtour des yeux chez l’enfant et l’adulte. Lire attentivement les mentions figurant sur l’étiquetage pour une utilisation correcte. Ce dispositif médical n’est pas pris en charge par l’Assurance Maladie.",
      "Les compléments alimentaires Ophtalmic Hydrofeel Larmes doivent être utilisés dans le cadre d’un mode de vie sain et ne pas être utilisés comme substituts d’un régime alimentaire varié et équilibré. Ne pas dépasser la dose journalière recommandée.",
      "Les compléments alimentaires Ophtalmic KELIOR DHA doivent être utilisés dans le cadre d’un mode de vie sain et ne pas être utilisés comme substituts d’un régime alimentaire varié et équilibré. Ne pas dépasser la dose journalière recommandée."
    ],
    "image": "/images/actualites/article-751.webp",
    "imagePosition": "50% 50%",
    "imageAlt": "Nouvelle gamme Ophtalmic Santé"
  },
  {
    "id": "750",
    "slug": "ophtalmic-compagnie-a-la-rencontre-des-professionnels-de-la-vue",
    "index": "09",
    "date": "02 avril 2026",
    "isoDate": "2026-04-02",
    "readTime": "1 min de lecture",
    "category": "Congrès & Salons",
    "tag": "Rencontres Pro",
    "title": "Ophtalmic Compagnie à la rencontre des professionnels de la vue",
    "excerpt": "Le mois de mars a été rythmé par différents congrès et rendez-vous au cours desquels nos équipes ont eu le plaisir de rencontrer les professionnels de la vue et d’échanger autour des innovations proposées par l’ensemble des…",
    "paragraphs": [
      "Le mois de mars a été rythmé par différents congrès et rendez-vous au cours desquels nos équipes ont eu le plaisir de rencontrer les professionnels de la vue et d’échanger autour des innovations proposées par l’ensemble des divisions Ophtalmic Compagnie: Contactologie, Vision, Santé et Instruments Optiques.",
      "3 mars et 23 mars – Lunettes Party Lille & Bordeaux",
      "Notre équipe a participé à ces deux évènements pour présenter les instruments optiques de la gamme Ophtalmic Intelligence System, ainsi que notre dernière collection de montures.",
      "13/14 mars – JRO: Journées de Réflexions Ophtalmologiques",
      "Nos Responsables de Secteur sont venus sur ce Salon ont eu le plaisir de venir à la rencontre des ophtalmologistes pour échanger autour des enjeux actuels et présenter tous nos produits en Contactologie et en Santé.",
      "21 mars – SON : Société d’Ophtalmologie du Nord de la France",
      "À l’occasion de ce congrès, notre équipe a mis en avant nos lentilles de contact, nos solutions d’entretien, ainsi que la nouvelle gamme de notre division Santé traitant de la sécheresse oculaire.",
      "23 mars – JOOS : Journée de l’Optique Ophtalmique et Scientifique",
      "Notre équipe a pu présenter la société et exposer l’instrument phare de notre division Instruments Optiques : notre auto-réfractomètre RK DataLens.",
      "Ophtalmic Compagnie sera également présente au Congrès international de la Société Française d’Ophtalmologie (SFO 2026) du 9 au 11 mai 2026. Nous y présenterons plusieurs innovations en avant-première. Au plaisir de vous revoir prochainement !"
    ],
    "image": "/images/actualites/article-750.webp",
    "imagePosition": "50% 50%",
    "imageAlt": "Rencontres professionnels de la vue Ophtalmic"
  }
];

export function getArticles(locale: Locale): NewsArticle[] {
  return locale === 'en' ? NEWS_ARTICLES_EN : NEWS_ARTICLES;
}

export function getArticleBySlug(slug: string, locale: Locale = 'fr'): NewsArticle | undefined {
  return getArticles(locale).find((a) => a.slug === slug);
}

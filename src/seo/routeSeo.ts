import type { Locale } from '../i18n/LocaleContext';
import { getArticleBySlug } from '../data/actualites';
import { getLensById } from '../data/lentilles';
import { getVerreById } from '../data/verres';

export const SITE_ORIGIN = 'https://www.ophtalmic-compagnie.fr';
const DEFAULT_OG_IMAGE = `${SITE_ORIGIN}/images/hero-act1-rest.webp`;

export interface SeoRouteInput {
  page: string;
  id?: string;
  slug?: string;
}

interface ResolvedSeo {
  title: string;
  description: string;
  canonicalPath: string;
  ogType: 'website' | 'article';
  ogImage: string;
  breadcrumbs: Array<{ name: string; path: string }>;
  extraJsonLd?: Record<string, unknown>;
}

function toAbsUrl(pathOrUrl: string): string {
  if (!pathOrUrl) return DEFAULT_OG_IMAGE;
  if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl;
  const clean = pathOrUrl.split('?')[0];
  return `${SITE_ORIGIN}${clean.startsWith('/') ? clean : `/${clean}`}`;
}

function resolveRouteSeo(route: SeoRouteInput, locale: Locale): ResolvedSeo {
  const isEn = locale === 'en';
  const homeCrumb = { name: isEn ? 'Home' : 'Accueil', path: '/' };

  switch (route.page) {
    case 'home':
      return {
        title: isEn
          ? 'Ophtalmic Compagnie — French Optical Craftsmanship, Lenses & Contactology'
          : 'Ophtalmic Compagnie — Haute Optique, Verres & Contactologie Française',
        description: isEn
          ? 'Since 1986, Ophtalmic Compagnie partners with eye care professionals: Origine France Garantie ophthalmic lenses, contact lenses, frames, eye health & OIS instrumentation.'
          : 'Depuis 1986, Ophtalmic Compagnie accompagne les professionnels de la vue : verres Origine France Garantie, lentilles de contact, montures, santé oculaire et instrumentation OIS.',
        canonicalPath: '/',
        ogType: 'website',
        ogImage: DEFAULT_OG_IMAGE,
        breadcrumbs: [homeCrumb],
      };

    case 'lentilles':
      return {
        title: isEn
          ? 'Contact Lenses — Daily, Monthly & Custom RX | Ophtalmic Compagnie'
          : 'Lentilles de contact — Journalières, Mensuelles & RX Sur-mesure | Ophtalmic Compagnie',
        description: isEn
          ? 'Explore Ophtalmic contact lenses: HR PerfeXion, HR 1 Day, Sweet 1 Day, RX Universel, MyoRelax myopia control, SRT & Hydrofeel 55.'
          : 'Découvrez toutes les gammes de lentilles de contact Ophtalmic : HR PerfeXion, HR 1 Day, Sweet 1 Day, RX Universel, MyoRelax freination myopie, SRT et Hydrofeel 55.',
        canonicalPath: '/lentilles-de-contact',
        ogType: 'website',
        ogImage: `${SITE_ORIGIN}/images/mega/mega-lentilles.webp`,
        breadcrumbs: [homeCrumb, { name: isEn ? 'Contact Lenses' : 'Lentilles de contact', path: '/lentilles-de-contact' }],
      };

    case 'lens': {
      const match = route.id ? getLensById(route.id, locale) : undefined;
      const lens = match?.product;
      const name = lens?.name ?? 'Lentille de contact Ophtalmic';
      const path = `/lentilles-de-contact/${route.id ?? ''}`;
      return {
        title: `${name} — ${isEn ? 'Contact Lens' : 'Lentille de contact'} | Ophtalmic Compagnie`,
        description:
          match?.family.description ??
          (isEn
            ? `Technical specifications, fitting parameters and comfort features of ${name} by Ophtalmic Compagnie.`
            : `Caractéristiques techniques, géométries et paramètres d’adaptation de la lentille ${name} par Ophtalmic Compagnie.`),
        canonicalPath: path,
        ogType: 'website',
        ogImage: toAbsUrl(match?.family.image ?? '/images/mega/mega-lentilles.webp'),
        breadcrumbs: [
          homeCrumb,
          { name: isEn ? 'Contact Lenses' : 'Lentilles de contact', path: '/lentilles-de-contact' },
          { name, path },
        ],
        extraJsonLd: {
          '@type': 'Product',
          name,
          description: match?.family.description,
          image: toAbsUrl(match?.family.image ?? '/images/mega/mega-lentilles.webp'),
          brand: { '@type': 'Brand', name: 'Ophtalmic Compagnie' },
          category: isEn ? 'Contact Lenses' : 'Lentilles de contact',
          url: `${SITE_ORIGIN}${path}`,
        },
      };
    }

    case 'verres':
      return {
        title: isEn
          ? 'Ophthalmic Lenses — Origine France Garantie | Ophtalmic Compagnie'
          : 'Verres ophtalmiques — Origine France Garantie | Ophtalmic Compagnie',
        description: isEn
          ? 'French-surfaced progressive, single-vision, myopia control (MyoRelax), photochromic (Transitions GEN S) and anti-reflective ophthalmic lenses by Ophtalmic Vision.'
          : 'Verres ophtalmiques surfacés en France : progressifs Mind & Dynami OSM, freination MyoRelax, traitements Achrome & Seaclear, matériaux et filtres Transitions GEN S.',
        canonicalPath: '/verres-et-montures',
        ogType: 'website',
        ogImage: `${SITE_ORIGIN}/images/mega/mega-verres.webp`,
        breadcrumbs: [homeCrumb, { name: isEn ? 'Ophthalmic Lenses' : 'Verres ophtalmiques', path: '/verres-et-montures' }],
      };

    case 'verre': {
      const match = route.id ? getVerreById(route.id, locale) : undefined;
      const verre = match?.product;
      const name = verre?.name ?? 'Verre ophtalmique Ophtalmic';
      const path = `/verres-et-montures/${route.id ?? ''}`;
      return {
        title: `${name} — ${isEn ? 'Ophthalmic Lens' : 'Verre ophtalmique'} | Ophtalmic Compagnie`,
        description:
          verre?.subtitle
            ? `${name} : ${verre.subtitle}. ${isEn ? 'Crafted by Ophtalmic Vision.' : 'Conçu par Ophtalmic Vision, labellisé Origine France Garantie.'}`
            : isEn
              ? `Discover ${name} ophthalmic lens technology by Ophtalmic Vision.`
              : `Découvrez le verre ophtalmique ${name} par Ophtalmic Vision.`,
        canonicalPath: path,
        ogType: 'website',
        ogImage: toAbsUrl(verre?.image ?? '/images/mega/mega-verres.webp'),
        breadcrumbs: [
          homeCrumb,
          { name: isEn ? 'Ophthalmic Lenses' : 'Verres ophtalmiques', path: '/verres-et-montures' },
          { name, path },
        ],
        extraJsonLd: {
          '@type': 'Product',
          name,
          description: verre?.subtitle,
          image: toAbsUrl(verre?.image ?? '/images/mega/mega-verres.webp'),
          brand: { '@type': 'Brand', name: 'Ophtalmic Compagnie' },
          category: isEn ? 'Ophthalmic Lenses' : 'Verres ophtalmiques',
          url: `${SITE_ORIGIN}${path}`,
        },
      };
    }

    case 'montures':
      return {
        title: isEn
          ? 'Ophtalmic Eyewear — Optical & Sun Frames | Ophtalmic Compagnie'
          : 'Montures optiques & solaires — Ophtalmic Eyewear | Ophtalmic Compagnie',
        description: isEn
          ? 'Explore Ophtalmic Eyewear collections: Binôme, La Ptite Collection and exclusive French distribution of MOVITRA Milano folding frames.'
          : 'Découvrez les collections Ophtalmic Eyewear : Binôme, La Ptite Collection et la distribution exclusive France des montures pliables MOVITRA Milano.',
        canonicalPath: '/montures',
        ogType: 'website',
        ogImage: `${SITE_ORIGIN}/images/mega/mega-montures.webp`,
        breadcrumbs: [homeCrumb, { name: isEn ? 'Eyewear Frames' : 'Montures', path: '/montures' }],
      };

    case 'movitra':
      return {
        title: isEn
          ? 'MOVITRA Milano — Exclusive French Distributor | Ophtalmic Compagnie'
          : 'MOVITRA Milano — Distributeur exclusif France | Ophtalmic Compagnie',
        description: isEn
          ? 'Discover MOVITRA Milano, iconic patented folding eyewear crafted in Italy and exclusively distributed in France by Ophtalmic Compagnie.'
          : 'Découvrez MOVITRA Milano, les montures pliables brevetées fabriquées en Italie et distribuées en exclusivité en France par Ophtalmic Compagnie.',
        canonicalPath: '/montures/movitra',
        ogType: 'website',
        ogImage: `${SITE_ORIGIN}/images/movitra/boutique-corner-cta.webp`,
        breadcrumbs: [
          homeCrumb,
          { name: isEn ? 'Eyewear Frames' : 'Montures', path: '/montures' },
          { name: 'MOVITRA Milano', path: '/montures/movitra' },
        ],
      };

    case 'solutions':
      return {
        title: isEn
          ? 'Contact Lens Care Solutions — Ophtalmic Jazz | Ophtalmic Compagnie'
          : 'Solutions d’entretien lentilles — Gamme Ophtalmic Jazz | Ophtalmic Compagnie',
        description: isEn
          ? 'Complete Ophtalmic Jazz lens care range: Jazz AquaSensitive, Jazz Comfort, Jazz Essentiel and Jazz Peroxyde 2H for optimal contact lens hygiene.'
          : 'Gamme complète de solutions d’entretien Ophtalmic Jazz : AquaSensitive, Comfort, Essentiel et Peroxyde 2H pour le nettoyage et le confort des lentilles de contact.',
        canonicalPath: '/solutions-dentretien',
        ogType: 'website',
        ogImage: `${SITE_ORIGIN}/images/mega/mega-solutions.webp`,
        breadcrumbs: [homeCrumb, { name: isEn ? 'Care Solutions' : 'Solutions d’entretien', path: '/solutions-dentretien' }],
      };

    case 'sante':
      return {
        title: isEn
          ? 'Eye Health & Dry Eye Care — Hydrofeel & Kelior DHA | Ophtalmic Compagnie'
          : 'Santé oculaire — Gammes Hydrofeel & Kelior DHA | Ophtalmic Compagnie',
        description: isEn
          ? 'Ophtalmic Santé eye care solutions for dry eyes, ocular allergies and macular support: Hydrofeel Larmes, Hydrofeel Gouttes, Hydrofeel Lingettes and Kelior DHA.'
          : 'Solutions de santé oculaire Ophtalmic Santé : Hydrofeel Larmes, Hydrofeel Gouttes sans conservateur, Hydrofeel Lingettes et Kelior DHA pour le confort et la protection des yeux.',
        canonicalPath: '/sante',
        ogType: 'website',
        ogImage: `${SITE_ORIGIN}/images/mega/mega-sante.webp`,
        breadcrumbs: [homeCrumb, { name: isEn ? 'Eye Health' : 'Santé oculaire', path: '/sante' }],
      };

    case 'ois':
      return {
        title: isEn
          ? 'Ophthalmic Instruments & Equipment — OIS | Ophtalmic Compagnie'
          : 'Instruments et matériel d’ophtalmologie — Pôle OIS | Ophtalmic Compagnie',
        description: isEn
          ? 'Ophtalmic Intelligence System (OIS): high-precision refraction units, corneal topographers, dry-eye therapy (Rexon-Eye) and diagnostic equipment for eye care professionals.'
          : 'Ophtalmic Intelligence System (OIS) : unités de réfraction, topographes cornéens, imagerie oculaire, Rexon-Eye et équipements médicaux pour cabinets d’ophtalmologie et opticiens.',
        canonicalPath: '/instruments',
        ogType: 'website',
        ogImage: `${SITE_ORIGIN}/images/mega/mega-ois.jpg`,
        breadcrumbs: [homeCrumb, { name: isEn ? 'Instruments & Equipment' : 'Instruments & Matériel', path: '/instruments' }],
      };

    case 'rexon-eye':
      return {
        title: isEn
          ? 'Rexon-Eye® — QMR Dry Eye Therapy | Ophtalmic Compagnie (OIS)'
          : 'Rexon-Eye® — Traitement QMR de la sécheresse oculaire | Ophtalmic Compagnie',
        description: isEn
          ? 'Rexon-Eye® utilizes Quantum Molecular Resonance (QMR) to treat all forms of dry eye disease at the cellular level. Distributed by Ophtalmic OIS.'
          : 'Rexon-Eye® traite la sécheresse oculaire par résonance moléculaire quantique (QMR), de manière non invasive et durable. Distribué par Ophtalmic Compagnie (OIS).',
        canonicalPath: '/instruments/rexon-eye',
        ogType: 'website',
        ogImage: `${SITE_ORIGIN}/images/mega/mega-ois.jpg`,
        breadcrumbs: [
          homeCrumb,
          { name: isEn ? 'Instruments & Equipment' : 'Instruments & Matériel', path: '/instruments' },
          { name: 'Rexon-Eye®', path: '/instruments/rexon-eye' },
        ],
      };

    case 'clearplus':
      return {
        title: isEn
          ? 'Ophtalmic ClearPlus® — Cleaners & Optical Accessories | Ophtalmic Compagnie'
          : 'Ophtalmic ClearPlus® — Nettoyants & accessoires optiques | Ophtalmic Compagnie',
        description: isEn
          ? 'Ophtalmic ClearPlus®: optical shopping bags, eyewear cases, lens cleaning sprays, microfiber cloths, eyewear chains, storage & display stands — classic or custom-branded.'
          : 'Ophtalmic ClearPlus® : sacs opticiens, étuis à lunettes, sprays nettoyants, chiffonnettes microfibres, chaînes à lunettes, rangement et standers — classiques ou personnalisés.',
        canonicalPath: '/clearplus',
        ogType: 'website',
        ogImage: `${SITE_ORIGIN}/images/mega/mega-clearplus.webp`,
        breadcrumbs: [homeCrumb, { name: 'Ophtalmic ClearPlus®', path: '/clearplus' }],
      };

    case 'services':
      return {
        title: isEn
          ? 'Professional Services & Digital Portals — E-SPACE, DATABOX | Ophtalmic Compagnie'
          : 'Services professionnels & portails digitaux — E-SPACE, DATABOX | Ophtalmic Compagnie',
        description: isEn
          ? 'Digital ordering and fitting ecosystem for eye care professionals: E-SPACE, DATABOX fitting calculator, Ophtalweb, E-Pharma and Ophtalmic Academy.'
          : 'Écosystème digital dédié aux opticiens et ophtalmologistes : portail E-SPACE, calculateur DATABOX, Ophtalweb, E-Pharma et accompagnement Ophtalmic Academy.',
        canonicalPath: '/services',
        ogType: 'website',
        ogImage: DEFAULT_OG_IMAGE,
        breadcrumbs: [homeCrumb, { name: isEn ? 'Services' : 'Services', path: '/services' }],
      };

    case 'innovation':
      return {
        title: isEn
          ? 'Optical Innovation & R&D — Origine France Garantie | Ophtalmic Compagnie'
          : 'Innovation optique & R&D — Origine France Garantie | Ophtalmic Compagnie',
        description: isEn
          ? 'Discover Ophtalmic Compagnie’s optical R&D: French lens surfacing, MyoRelax myopia management, Mind AI-assisted progressives and QMR dry-eye technology.'
          : 'Découvrez la R&D d’Ophtalmic Compagnie : surfaçage Origine France Garantie, freination de la myopie MyoRelax, progressifs Mind et technologies de santé visuelle.',
        canonicalPath: '/innovation',
        ogType: 'website',
        ogImage: DEFAULT_OG_IMAGE,
        breadcrumbs: [homeCrumb, { name: 'Innovation', path: '/innovation' }],
      };

    case 'actualites':
      return {
        title: isEn
          ? 'News, Trade Shows & Press | Ophtalmic Compagnie'
          : 'Actualités, salons & communiqués | Ophtalmic Compagnie',
        description: isEn
          ? 'Latest news from Ophtalmic Compagnie: product launches, SILMO Paris, SFO Congress, innovations and corporate commitments.'
          : 'Toutes les actualités d’Ophtalmic Compagnie : lancements produits, SILMO Paris, Congrès SFO, nominations et engagements RSE.',
        canonicalPath: '/actualites',
        ogType: 'website',
        ogImage: DEFAULT_OG_IMAGE,
        breadcrumbs: [homeCrumb, { name: isEn ? 'News' : 'Actualités', path: '/actualites' }],
      };

    case 'article': {
      const article = route.slug ? getArticleBySlug(route.slug, locale) : undefined;
      const title = article?.title ?? (isEn ? 'News Article' : 'Actualité');
      const path = `/actualites/${route.slug ?? ''}`;
      return {
        title: `${title} | Ophtalmic Compagnie`,
        description:
          article?.excerpt ??
          (isEn ? 'Read the latest news from Ophtalmic Compagnie.' : 'Découvrez cette actualité d’Ophtalmic Compagnie.'),
        canonicalPath: path,
        ogType: 'article',
        ogImage: toAbsUrl(article?.image ?? DEFAULT_OG_IMAGE),
        breadcrumbs: [
          homeCrumb,
          { name: isEn ? 'News' : 'Actualités', path: '/actualites' },
          { name: title, path },
        ],
        extraJsonLd: article
          ? {
              '@type': 'NewsArticle',
              headline: article.title,
              description: article.excerpt,
              datePublished: article.isoDate,
              image: [toAbsUrl(article.image)],
              author: { '@type': 'Organization', name: 'Ophtalmic Compagnie' },
              publisher: {
                '@type': 'Organization',
                name: 'Ophtalmic Compagnie',
                logo: { '@type': 'ImageObject', url: `${SITE_ORIGIN}/favicon-32x32.png` },
              },
              mainEntityOfPage: `${SITE_ORIGIN}${path}`,
            }
          : undefined,
      };
    }

    case 'historique':
      return {
        title: isEn
          ? 'Our History Since 1986 | Ophtalmic Compagnie'
          : 'Notre histoire depuis 1986 | Ophtalmic Compagnie',
        description: isEn
          ? 'Four decades of French optical independence, contactology leadership and industrial innovation since 1986.'
          : 'Près de 40 ans d’indépendance française, d’innovation en contactologie et d’excellence industrielle dans l’optique depuis 1986.',
        canonicalPath: '/historique',
        ogType: 'website',
        ogImage: DEFAULT_OG_IMAGE,
        breadcrumbs: [homeCrumb, { name: isEn ? 'History' : 'Historique', path: '/historique' }],
      };

    case 'president':
      return {
        title: isEn
          ? 'A Word from the President — Charli Tamsot | Ophtalmic Compagnie'
          : 'Le mot du Président — Charli Tamsot | Ophtalmic Compagnie',
        description: isEn
          ? 'Vision, independence and long-term commitment to eye care professionals by Charli Tamsot, President of Ophtalmic Compagnie.'
          : 'Vision, indépendance et engagement auprès des professionnels de la vue : le message de Charli Tamsot, Président d’Ophtalmic Compagnie.',
        canonicalPath: '/le-mot-du-president',
        ogType: 'website',
        ogImage: DEFAULT_OG_IMAGE,
        breadcrumbs: [homeCrumb, { name: isEn ? 'Word from the President' : 'Le mot du Président', path: '/le-mot-du-president' }],
      };

    case 'medias':
      return {
        title: isEn
          ? 'Media & Videos | Ophtalmic Compagnie'
          : 'Médias & Vidéos | Ophtalmic Compagnie',
        description: isEn
          ? 'Watch product films, clinical demonstrations and behind-the-scenes videos from Ophtalmic Compagnie.'
          : 'Films produits, démonstrations cliniques et reportages d’Ophtalmic Compagnie.',
        canonicalPath: '/medias-et-videos',
        ogType: 'website',
        ogImage: DEFAULT_OG_IMAGE,
        breadcrumbs: [homeCrumb, { name: isEn ? 'Media & Videos' : 'Médias & Vidéos', path: '/medias-et-videos' }],
      };

    case 'partenaires':
      return {
        title: isEn
          ? 'Partner Opticians — Find an Optician | Ophtalmic Compagnie'
          : 'Opticiens partenaires — Trouver un opticien | Ophtalmic Compagnie',
        description: isEn
          ? 'Locate partner opticians offering Ophtalmic contact lenses, Origine France Garantie ophthalmic lenses and eyewear collections.'
          : 'Trouvez un opticien partenaire Ophtalmic Compagnie près de chez vous pour vos lentilles, verres Origine France Garantie et montures.',
        canonicalPath: '/opticiens-partenaires',
        ogType: 'website',
        ogImage: DEFAULT_OG_IMAGE,
        breadcrumbs: [homeCrumb, { name: isEn ? 'Partner Opticians' : 'Opticiens partenaires', path: '/opticiens-partenaires' }],
      };

    case 'annuaire':
      return {
        title: isEn
          ? 'Ophthalmologist Directory | Ophtalmic Compagnie'
          : 'Annuaire des ophtalmologistes | Ophtalmic Compagnie',
        description: isEn
          ? 'Find an ophthalmologist and learn how to prepare your contact lens or optical prescription appointment.'
          : 'Consultez l’annuaire des ophtalmologistes et préparez votre rendez-vous pour la prescription de verres ou l’adaptation de lentilles.',
        canonicalPath: '/annuaire-ophtalmologistes',
        ogType: 'website',
        ogImage: DEFAULT_OG_IMAGE,
        breadcrumbs: [homeCrumb, { name: isEn ? 'Ophthalmologist Directory' : 'Annuaire ophtalmologistes', path: '/annuaire-ophtalmologistes' }],
      };

    case 'advisor':
      return {
        title: isEn
          ? 'Find Your Visual Solution — Interactive Advisor | Ophtalmic Compagnie'
          : 'Trouver ma solution visuelle — Conseiller interactif | Ophtalmic Compagnie',
        description: isEn
          ? 'Answer a few questions to identify the Ophtalmic lenses, contact lenses or eye health solutions suited to your visual needs.'
          : 'Identifiez en quelques questions les verres, lentilles de contact ou soins oculaires Ophtalmic adaptés à vos besoins visuels.',
        canonicalPath: '/trouver-ma-solution',
        ogType: 'website',
        ogImage: DEFAULT_OG_IMAGE,
        breadcrumbs: [homeCrumb, { name: isEn ? 'Visual Solution Advisor' : 'Trouver ma solution', path: '/trouver-ma-solution' }],
      };

    case 'recrutement':
      return {
        title: isEn ? 'Careers & Recruitment | Ophtalmic Compagnie' : 'Recrutement & Carrières | Ophtalmic Compagnie',
        description: isEn
          ? 'Join Ophtalmic Compagnie: explore our careers in Villepinte and across France in optics, contactology, R&D and commercial teams.'
          : 'Rejoignez Ophtalmic Compagnie : découvrez nos métiers et opportunités en optique, contactologie, industrie et développement commercial.',
        canonicalPath: '/recrutement',
        ogType: 'website',
        ogImage: DEFAULT_OG_IMAGE,
        breadcrumbs: [homeCrumb, { name: isEn ? 'Careers' : 'Recrutement', path: '/recrutement' }],
      };

    case 'faq':
      return {
        title: isEn ? 'Frequently Asked Questions | Ophtalmic Compagnie' : 'Questions fréquentes (FAQ) | Ophtalmic Compagnie',
        description: isEn
          ? 'Answers to common questions about Ophtalmic contact lenses, Origine France Garantie lenses, care solutions and professional portals.'
          : 'Réponses aux questions fréquentes sur les lentilles de contact, les verres Ophtalmic, les solutions d’entretien et les services professionnels.',
        canonicalPath: '/questions-frequentes',
        ogType: 'website',
        ogImage: DEFAULT_OG_IMAGE,
        breadcrumbs: [homeCrumb, { name: isEn ? 'FAQ' : 'Questions fréquentes', path: '/questions-frequentes' }],
      };

    case 'contact':
      return {
        title: isEn ? 'Contact Us | Ophtalmic Compagnie' : 'Contactez-nous | Ophtalmic Compagnie',
        description: isEn
          ? 'Get in touch with Ophtalmic Compagnie in Villepinte: customer service, technical contactology support, lens lab and commercial inquiries.'
          : 'Contactez Ophtalmic Compagnie à Villepinte : service clients opticiens, assistance technique contactologie, verres, santé et instrumentation.',
        canonicalPath: '/contact',
        ogType: 'website',
        ogImage: DEFAULT_OG_IMAGE,
        breadcrumbs: [homeCrumb, { name: 'Contact', path: '/contact' }],
      };

    case 'mentions':
      return {
        title: isEn ? 'Legal Notice & Privacy Policy | Ophtalmic Compagnie' : 'Mentions légales & Confidentialité | Ophtalmic Compagnie',
        description: isEn
          ? 'Legal information, data protection (GDPR) and cookie policy of Ophtalmic Compagnie.'
          : 'Mentions légales, politique de protection des données personnelles (RGPD) et gestion des cookies d’Ophtalmic Compagnie.',
        canonicalPath: '/mentions-legales',
        ogType: 'website',
        ogImage: DEFAULT_OG_IMAGE,
        breadcrumbs: [homeCrumb, { name: isEn ? 'Legal Notice' : 'Mentions légales', path: '/mentions-legales' }],
      };

    case 'sunshine':
      return {
        title: isEn ? 'Sunshine Act — Transparency | Ophtalmic Compagnie' : 'Sunshine Act — Transparence des liens | Ophtalmic Compagnie',
        description: isEn
          ? 'Regulatory transparency and Sunshine Act compliance information from Ophtalmic Compagnie.'
          : 'Informations réglementaires et transparence des liens d’intérêts (Sunshine Act) d’Ophtalmic Compagnie.',
        canonicalPath: '/sunshine-act',
        ogType: 'website',
        ogImage: DEFAULT_OG_IMAGE,
        breadcrumbs: [homeCrumb, { name: 'Sunshine Act', path: '/sunshine-act' }],
      };

    case 'egalite':
      return {
        title: isEn ? 'Workplace Gender Equality Index | Ophtalmic Compagnie' : 'Index d’égalité professionnelle | Ophtalmic Compagnie',
        description: isEn
          ? 'Annual workplace gender equality index published by Ophtalmic Compagnie.'
          : 'Publication annuelle de l’index d’égalité professionnelle femmes-hommes d’Ophtalmic Compagnie.',
        canonicalPath: '/egalite-professionnelle',
        ogType: 'website',
        ogImage: DEFAULT_OG_IMAGE,
        breadcrumbs: [homeCrumb, { name: isEn ? 'Gender Equality' : 'Égalité professionnelle', path: '/egalite-professionnelle' }],
      };

    default:
      return {
        title: 'Ophtalmic Compagnie — Haute Optique & Contactologie Française',
        description:
          'Depuis 1986, Ophtalmic Compagnie accompagne les professionnels de la vue : verres Origine France Garantie, lentilles de contact, montures, santé oculaire et instrumentation OIS.',
        canonicalPath: '/',
        ogType: 'website',
        ogImage: DEFAULT_OG_IMAGE,
        breadcrumbs: [homeCrumb],
      };
  }
}

function upsertMeta(selector: string, attrs: Record<string, string>) {
  let el = document.head.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement('meta');
    document.head.appendChild(el);
  }
  for (const [k, v] of Object.entries(attrs)) {
    el.setAttribute(k, v);
  }
}

function upsertLink(rel: string, href: string) {
  let el = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

export function applyRouteSeo(route: SeoRouteInput, locale: Locale): void {
  const seo = resolveRouteSeo(route, locale);
  const canonicalUrl = `${SITE_ORIGIN}${seo.canonicalPath === '/' ? '/' : seo.canonicalPath}`;

  document.documentElement.lang = locale === 'en' ? 'en' : 'fr';
  document.title = seo.title;

  upsertMeta('meta[name="description"]', { name: 'description', content: seo.description });
  upsertLink('canonical', canonicalUrl);

  upsertMeta('meta[property="og:site_name"]', { property: 'og:site_name', content: 'Ophtalmic Compagnie' });
  upsertMeta('meta[property="og:type"]', { property: 'og:type', content: seo.ogType });
  upsertMeta('meta[property="og:locale"]', { property: 'og:locale', content: locale === 'en' ? 'en_US' : 'fr_FR' });
  upsertMeta('meta[property="og:title"]', { property: 'og:title', content: seo.title });
  upsertMeta('meta[property="og:description"]', { property: 'og:description', content: seo.description });
  upsertMeta('meta[property="og:url"]', { property: 'og:url', content: canonicalUrl });
  upsertMeta('meta[property="og:image"]', { property: 'og:image', content: seo.ogImage });

  upsertMeta('meta[name="twitter:card"]', { name: 'twitter:card', content: 'summary_large_image' });
  upsertMeta('meta[name="twitter:title"]', { name: 'twitter:title', content: seo.title });
  upsertMeta('meta[name="twitter:description"]', { name: 'twitter:description', content: seo.description });
  upsertMeta('meta[name="twitter:image"]', { name: 'twitter:image', content: seo.ogImage });

  const graph: Record<string, unknown>[] = [];
  if (seo.breadcrumbs.length > 1) {
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: seo.breadcrumbs.map((b, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: b.name,
        item: `${SITE_ORIGIN}${b.path === '/' ? '/' : b.path}`,
      })),
    });
  }
  if (seo.extraJsonLd) {
    graph.push(seo.extraJsonLd);
  }

  const scriptId = 'route-jsonld';
  let script = document.getElementById(scriptId) as HTMLScriptElement | null;
  if (graph.length > 0) {
    if (!script) {
      script = document.createElement('script');
      script.id = scriptId;
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph });
  } else if (script) {
    script.remove();
  }
}

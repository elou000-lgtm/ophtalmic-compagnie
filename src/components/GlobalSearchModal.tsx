import { useEffect, useMemo, useRef, useState } from 'react';
import { getVerresData } from '../data/verres';
import { getLentillesData } from '../data/lentilles';
import { getArticles } from '../data/actualites';
import { useLocale } from '../i18n/LocaleContext';

interface GlobalSearchModalProps {
  open: boolean;
  onClose: () => void;
  onNavigateTo: (selector: string) => void;
}

interface SearchItem {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  href: string;
  keywords: string;
  image?: string;
}

function normalize(str: string): string {
  return str
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

export function GlobalSearchModal({ open, onClose, onNavigateTo }: GlobalSearchModalProps) {
  const { locale, t } = useLocale();
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth <= 640 : false
  );
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 640px)');
    const sync = () => setIsMobile(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  const indexItems = useMemo<SearchItem[]>(() => {
    const verres = getVerresData(locale).allProducts.map((v) => ({
      id: `verre-${v.id}`,
      title: v.name,
      subtitle: v.subtitle || v.familyName,
      category: t('Verres & Traitements', 'Lenses & Coatings'),
      href: `/verres-et-montures/${v.id}`,
      keywords: `${v.name} ${v.subtitle} ${v.familyName} ${v.category} verre lunettes`,
      image: v.image,
    }));

    const lentillesData = getLentillesData(locale);
    const familyImages = new Map(lentillesData.families.map((f) => [f.id, f.image]));
    const lentilles = lentillesData.allProducts.map((l) => ({
      id: `lens-${l.id}`,
      title: l.name,
      subtitle: l.tagline || l.familyName,
      category: t('Lentilles de contact', 'Contact Lenses'),
      href: `/lentilles-de-contact/${l.id}`,
      keywords: `${l.name} ${l.tagline} ${l.familyName} lentille contactologie`,
      image: familyImages.get(l.familyId) ?? '/images/mega/mega-contactologie.webp',
    }));

    const articles = getArticles(locale).map((a) => ({
      id: `article-${a.slug}`,
      title: a.title,
      subtitle: `${a.category} · ${a.date}`,
      category: t('Actualités', 'News'),
      href: `/actualites/${a.slug}`,
      keywords: `${a.title} ${a.category} actualite article`,
      image: a.image,
    }));

    const pages: SearchItem[] = [
      {
        id: 'page-advisor',
        title: t('Trouver ma solution visuelle (Guide 3 questions)', 'Find my visual solution (3-step guide)'),
        subtitle: t('Presbytie, écrans, myopie enfant, sécheresse oculaire, lentilles', 'Presbyopia, screens, child myopia, dry eye, contact lenses'),
        category: t('Guide interactif', 'Interactive Guide'),
        href: '/trouver-ma-solution',
        keywords: 'guide trouver solution conseil presbytie myopie ecran secheresse oculaire lentilles verre quiz',
      },
      {
        id: 'page-rexon',
        title: 'Rexon-Eye® — Technologie QMR®',
        subtitle: t('Traitement régénératif non invasif de la sécheresse oculaire · TFOS DEWS III · OIS', 'Non-invasive regenerative dry eye treatment · TFOS DEWS III · OIS'),
        category: t('Instruments & Matériels', 'Instruments & Equipment'),
        href: '/instruments/rexon-eye',
        keywords: 'rexoneye rexon-eye rexon eye qmr tfos dews secheresse oculaire regeneration telea ois instrument materiel',
        image: '/images/ois/rexon-eye-poster.webp',
      },
      {
        id: 'page-partenaires',
        title: t('Opticiens partenaires', 'Partner Opticians'),
        subtitle: t('Carte interactive des 12 000 opticiens partenaires en France', 'Interactive map of 12,000 partner opticians in France'),
        category: t('Réseau', 'Network'),
        href: '/opticiens-partenaires',
        keywords: 'opticien partenaire magasin carte trouver proche france',
      },
      {
        id: 'page-sante',
        title: t('Ophtalmic Santé & Hydrofeel®', 'Ophtalmic Santé & Hydrofeel®'),
        subtitle: t('Gouttes hydratantes sans conservateur, lingettes & micronutrition Kelior DHA', 'Preservative-free lubricating drops, wipes & Kelior DHA'),
        category: t('Santé oculaire', 'Ocular Health'),
        href: '/sante#hydrofeel',
        keywords: 'sante hydrofeel kelior dha larmes secheresse yeux secs pharmacie',
      },
      {
        id: 'page-solutions',
        title: t('Solutions d’entretien Jazz', 'Jazz Lens Care Solutions'),
        subtitle: t('Jazz Essentiel, Jazz Peroxyde & entretien complet des lentilles', 'Jazz Essentiel, Jazz Peroxide & complete lens care'),
        category: t('Contactologie', 'Contactology'),
        href: '/solutions-dentretien#jazz-essentiel',
        keywords: 'jazz essentiel peroxyde solution entretien lentille',
      },
      {
        id: 'page-montures',
        title: t('Montures Ophtalmic EyeWear', 'Ophtalmic EyeWear Frames'),
        subtitle: t('Collections optiques & solaires dessinées en France', 'Optical & sun collections designed in France'),
        category: t('Verres & Montures', 'Lenses & Frames'),
        href: '/montures',
        keywords: 'montures eyewear lunettes collections',
      },
      {
        id: 'page-movitra',
        title: t('Movitra — Montures italiennes brevetées', 'Movitra — Patented Italian Eyewear'),
        subtitle: t(
          'Mécanisme rotatif Motus breveté · Acétate, Titane & The Nomad · Distributeur exclusif',
          'Patented Motus rotating mechanism · Acetate, Titanium & The Nomad · Exclusive distributor'
        ),
        category: t('Montures', 'Frames'),
        href: '/movitra',
        keywords:
          'movitra italie milan motus nomad acetate titane ultralight montures lunettes solaires optiques pliables brevet distributeur exclusif',
        image: '/images/movitra/boutique-corner-cta.webp?v=4',
      },
      {
        id: 'page-clearplus',
        title: t('Ophtalmic ClearPlus® — Accessoires optiques', 'Ophtalmic ClearPlus® — Optical Accessories'),
        subtitle: t(
          'Sacs opticiens, étuis, sprays nettoyants & microfibres · Classiques ou personnalisables',
          'Optical bags, cases, cleaning sprays & microfiber cloths · Classic or customizable'
        ),
        category: t('Accessoires', 'Accessories'),
        href: '/clearplus',
        keywords:
          'clearplus clear+ clear plus accessoires sacs etuis sprays nettoyants microfibres lingettes personnalisables classiques magasin opticien',
        image: '/images/mega/mega-clearplus.webp',
      },
      {
        id: 'page-ois',
        title: t('Ophtalmic Intelligence System (OIS)', 'Ophtalmic Intelligence System (OIS)'),
        subtitle: t('Instruments de précision et unités d’examen ophtalmologique', 'Precision instruments and ophthalmic examination units'),
        category: t('Instruments & Matériels', 'Instruments & Equipment'),
        href: '/instruments',
        keywords: 'ois instruments materiels cabinet ophtalmologie',
      },
      {
        id: 'page-services',
        title: t('Ophtalmic Services', 'Ophtalmic Services'),
        subtitle: t('Logistique, service client dédié et accompagnement des opticiens', 'Logistics, dedicated client service & optician support'),
        category: t('Ophtalmic Compagnie', 'Ophtalmic Compagnie'),
        href: '/services',
        keywords: 'services logistique livraison e-space accompagnement',
      },
      {
        id: 'page-innovation',
        title: t('Innovation & Recherche', 'Innovation & Research'),
        subtitle: t('Laboratoire de Villepinte, Origine France Garantie & R&D', 'Villepinte Laboratory, Origine France Garantie & R&D'),
        category: t('Ophtalmic Compagnie', 'Ophtalmic Compagnie'),
        href: '/innovation',
        keywords: 'innovation recherche r&d laboratoire villepinte origine france garantie',
      },
      {
        id: 'page-president',
        title: t('Le Mot du Président', 'Chairman’s Message'),
        subtitle: t('Vision 2027 · 40 ans d’indépendance française', '2027 Vision · 40 years of French independence'),
        category: t('Ophtalmic Compagnie', 'Ophtalmic Compagnie'),
        href: '/le-mot-du-president',
        keywords: 'mot president 2027 vision maison direction',
      },
      {
        id: 'page-historique',
        title: t('Historique — Depuis 1986', 'Heritage — Since 1986'),
        subtitle: t('Quatre décennies d’innovations en contactologie et haute optique', 'Four decades of innovation in contactology and optics'),
        category: t('Ophtalmic Compagnie', 'Ophtalmic Compagnie'),
        href: '/historique',
        keywords: 'historique histoire 1986 dates heritage',
      },
      {
        id: 'page-medias',
        title: t('Médias & Vidéos', 'Media & Videos'),
        subtitle: t('Films produits, tutoriels et actualités en images', 'Product films, tutorials and video highlights'),
        category: t('Ophtalmic Compagnie', 'Ophtalmic Compagnie'),
        href: '/medias-et-videos',
        keywords: 'medias videos films youtube',
      },
      {
        id: 'page-contact',
        title: t('Contact & Coordonnées', 'Contact & Offices'),
        subtitle: t('Siège social Villepinte · Paris Nord 2', 'Headquarters Villepinte · Paris Nord 2'),
        category: t('Contact', 'Contact'),
        href: '/contact',
        keywords: 'contact telephone adresse email villepinte',
      },
    ];

    return [...pages, ...verres, ...lentilles, ...articles];
  }, [locale, t]);

  const hasQuery = query.trim().length > 0;

  const results = useMemo(() => {
    const q = normalize(query);
    if (!q) return [];
    const terms = q.split(/\s+/).filter(Boolean);
    return indexItems
      .filter((item) => {
        const hay = normalize(`${item.title} ${item.subtitle} ${item.category} ${item.keywords}`);
        return terms.every((term) => hay.includes(term));
      })
      .slice(0, 10);
  }, [indexItems, query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query, open]);

  useEffect(() => {
    if (!open) {
      setQuery('');
      return;
    }
    const timer = window.setTimeout(() => inputRef.current?.focus(), 40);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((prev) => (results.length ? (prev + 1) % results.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((prev) => (results.length ? (prev - 1 + results.length) % results.length : 0));
      } else if (e.key === 'Enter' && results[activeIndex]) {
        e.preventDefault();
        const target = results[activeIndex];
        onClose();
        onNavigateTo(target.href);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose, onNavigateTo, results, activeIndex]);

  if (!open) return null;

  const handleSelect = (href: string) => {
    onClose();
    onNavigateTo(href);
  };

  return (
    <div
      className="gsearch-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={t('Recherche globale Ophtalmic', 'Ophtalmic global search')}
      data-lenis-prevent
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="gsearch-panel">
        <div className={`gsearch-input-row ${!hasQuery ? 'gsearch-input-row--solo' : ''}`}>
          <svg
            className="gsearch-input-icon"
            viewBox="0 0 24 24"
            width="18"
            height="18"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.8-3.8" />
          </svg>

          <input
            ref={inputRef}
            type="search"
            className="gsearch-input"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              isMobile
                ? t('Rechercher', 'Search')
                : t(
                    'Rechercher un verre, une lentille, RexonEye®…',
                    'Search a lens, contact lens, RexonEye®…'
                  )
            }
            autoComplete="off"
            spellCheck={false}
          />

          {query && (
            <button
              type="button"
              className="gsearch-clear-btn"
              onClick={() => {
                setQuery('');
                inputRef.current?.focus();
              }}
              aria-label={t('Effacer la recherche', 'Clear search')}
            >
              ×
            </button>
          )}

          <button
            type="button"
            className="gsearch-esc-btn"
            onClick={onClose}
            aria-label={t('Fermer la recherche', 'Close search')}
          >
            ESC
          </button>
        </div>

        {hasQuery && (
          <>
            <div className="gsearch-results" data-lenis-prevent>
              <div className="gsearch-section-label">
                {t(
                  `${results.length} résultat${results.length > 1 ? 's' : ''}`,
                  `${results.length} result${results.length > 1 ? 's' : ''}`
                )}
              </div>

              {results.length === 0 ? (
                <div className="gsearch-empty">
                  <p>
                    {t(
                      `Aucun résultat pour « ${query} ». Essayez un nom de gamme (MIND, MyoRelax, Sweet 1 Day, Hydrofeel, Movitra, RexonEye).`,
                      `No results for “${query}”. Try a range name (MIND, MyoRelax, Sweet 1 Day, Hydrofeel, Movitra, RexonEye).`
                    )}
                  </p>
                </div>
              ) : (
                <ul className="gsearch-list" role="listbox">
                  {results.map((item, idx) => (
                    <li key={item.id} role="option" aria-selected={idx === activeIndex}>
                      <button
                        type="button"
                        className={`gsearch-row ${idx === activeIndex ? 'is-active' : ''}`}
                        onMouseEnter={() => setActiveIndex(idx)}
                        onClick={() => handleSelect(item.href)}
                      >
                        {item.image ? (
                          <span className="gsearch-thumb">
                            <img src={item.image} alt="" loading="lazy" />
                          </span>
                        ) : (
                          <span className="gsearch-thumb gsearch-thumb--mono" aria-hidden="true">
                            O
                          </span>
                        )}
                        <span className="gsearch-meta">
                          <span className="gsearch-cat">{item.category}</span>
                          <strong className="gsearch-title">{item.title}</strong>
                          <span className="gsearch-sub">{item.subtitle}</span>
                        </span>
                        <span className="gsearch-arrow" aria-hidden="true">→</span>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="gsearch-footer">
              <span>
                {t('Navigation ↑↓ · Entrée pour ouvrir · Échap pour fermer', '↑↓ to navigate · Enter to open · Esc to close')}
              </span>
              <span className="gsearch-kbd-hint">⌘K</span>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

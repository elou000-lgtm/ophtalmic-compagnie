import { useEffect, useRef, useState } from 'react';
import { MonturesScrollHero } from '../components/MonturesScrollHero';
import { VERRES_DETAILS } from '../data/verresDetails';

interface MonturesPageProps {
  onOpenOphtalbox: () => void;
  onNavigateTo: (selector: string) => void;
}

const EYEWEAR_SEGMENTS = [
  {
    num: '01',
    label: 'Lunettes de vue',
    detail: 'Collections optiques hommes, femmes et mixtes',
    image: '/images/montures/seg-01-vue.webp',
  },
  {
    num: '02',
    label: 'Solaires',
    detail: 'Styles tendance et protection solaire haute précision',
    image: '/images/montures/seg-02-solaires.webp',
  },
  {
    num: '03',
    label: 'Lecture',
    detail: 'Montures légères dédiées au confort de près',
    image: '/images/montures/seg-03-lecture.webp',
  },
  {
    num: '04',
    label: 'Sport',
    detail: 'Maintien, technicité et résistance aux chocs',
    image: '/images/montures/seg-04-sport.webp',
  },
  {
    num: '05',
    label: 'Enfants',
    detail: 'Ergonomie et fraîcheur avec La Ptite Collection',
    image: '/images/montures/seg-05-enfants.webp',
  },
  {
    num: '06',
    label: 'Clips & Clip-on',
    detail: 'Modularité solaire instantanée sur-mesure',
    image: '/images/montures/seg-06-clips.webp',
  },
];

export function MonturesPage({ onOpenOphtalbox, onNavigateTo }: MonturesPageProps) {
  const binome = VERRES_DETAILS['collection-binome'];
  const ptite = VERRES_DETAILS['la-ptite-collection'];

  const [hoveredSeg, setHoveredSeg] = useState<(typeof EYEWEAR_SEGMENTS)[number] | null>(null);
  const floatRef = useRef<HTMLDivElement>(null);
  const posRef = useRef({ tx: 0, ty: 0, cx: 0, cy: 0, active: false });

  useEffect(() => {
    let raf: number | null = null;
    const tick = () => {
      const el = floatRef.current;
      const st = posRef.current;
      if (el && st.active) {
        const dx = st.tx - st.cx;
        const dy = st.ty - st.cy;
        st.cx += dx * 0.14;
        st.cy += dy * 0.14;
        const tilt = Math.max(-7, Math.min(7, dx * 0.16));
        el.style.transform = `translate3d(${st.cx}px, ${st.cy}px, 0) rotate(${tilt.toFixed(2)}deg)`;
      }
      raf = window.requestAnimationFrame(tick);
    };
    raf = window.requestAnimationFrame(tick);
    return () => {
      if (raf !== null) window.cancelAnimationFrame(raf);
    };
  }, []);

  const handleSegEnter = (e: React.MouseEvent, seg: (typeof EYEWEAR_SEGMENTS)[number]) => {
    if (window.innerWidth <= 768) return;
    const maxX = window.innerWidth - 310;
    const x = Math.min(maxX, e.clientX + 26);
    const y = Math.max(24, Math.min(window.innerHeight - 240, e.clientY - 120));
    const st = posRef.current;
    if (!st.active) {
      st.cx = x;
      st.cy = y;
    }
    st.tx = x;
    st.ty = y;
    st.active = true;
    setHoveredSeg(seg);
  };

  const handleSegMove = (e: React.MouseEvent) => {
    const st = posRef.current;
    const maxX = window.innerWidth - 310;
    st.tx = Math.min(maxX, e.clientX + 26);
    st.ty = Math.max(24, Math.min(window.innerHeight - 240, e.clientY - 120));
  };

  const handleSegLeave = () => {
    posRef.current.active = false;
    setHoveredSeg(null);
  };

  return (
    <div className="mnt-page">
      {/* ── SPECTACULAR 4-ACT SCROLL-DRIVEN WEBGL2 EYEWEAR HERO ──────────── */}
      <MonturesScrollHero />

      {/* ── CHAPTER 01: OPHTALMIC EYEWEAR FLAGSHIP PORTAL (DARK) ──────────── */}
      <section
        id="mnt-eyewear"
        data-header-theme="dark"
        className="section-dark mnt-eyewear-section"
        aria-labelledby="mnt-eyewear-heading"
      >
        <div className="shell">
          <div className="mnt-eyewear-header">
            <div className="mnt-eyewear-brand">
              <span className="eyebrow">
                <span className="eyebrow-rule" />
                01 · Nouveau portail professionnel dédié aux montures
              </span>
              <img
                src="/images/master/ophtalmic-eyewear-logo.png"
                alt="Ophtalmic Eyewear"
                className="mnt-eyewear-logo"
              />
              <h2 id="mnt-eyewear-heading" className="mnt-eyewear-title">
                Votre nouveau portail pro <em>dédié aux montures.</em>
              </h2>
            </div>

            <div className="mnt-eyewear-copy">
              <p className="mnt-eyewear-lead">
                Pensé pour vous offrir davantage de choix et simplifier les commandes, Ophtalmic
                Eyewear réunit les différentes collections et marques proposées par Ophtalmic
                Compagnie.
              </p>
              <p>
                Accessible directement depuis notre E-Space Pro réservé aux opticiens, Ophtalmic
                Eyewear vous permet de découvrir les collections et de passer vos commandes en
                quelques clics, à tout moment.
              </p>
              <p>
                Notre plateforme a vocation à s’enrichir régulièrement de nouvelles collections, de
                grandes marques et d’offres exclusives tout au long de l’année.
              </p>

              <div className="lens-detail-actions" style={{ marginTop: '0.5rem' }}>
                <a
                  href="https://www.ophtalmic-espace.fr/EspaceClient/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cta-luxury"
                >
                  <span>Accéder à Ophtalmic Eyewear</span>
                  <span className="cta-arrow" aria-hidden="true">↗</span>
                </a>
                <button
                  type="button"
                  className="news-action-ghost"
                  onClick={() =>
                    onNavigateTo('/actualites/ophtalmic-eyewear-toutes-les-montures-un-seul-espace')
                  }
                >
                  <span>Lire l’annonce officielle</span>
                  <span aria-hidden="true">→</span>
                </button>
              </div>
            </div>
          </div>

          {/* 6 Eyewear Segments Bento with Cursor-Following Hover Preview */}
          <div className="mnt-segments-grid">
            {EYEWEAR_SEGMENTS.map((seg) => (
              <div
                key={seg.num}
                className="mnt-segment-card"
                onMouseEnter={(e) => handleSegEnter(e, seg)}
                onMouseMove={handleSegMove}
                onMouseLeave={handleSegLeave}
              >
                <span className="mnt-segment-num">{seg.num}</span>
                <h3 className="mnt-segment-title">{seg.label}</h3>
                <p className="mnt-segment-desc">{seg.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CHAPTER 02: COLLECTION BINÔME (IVORY) ─────────────────────────── */}
      <section
        id="mnt-binome"
        data-header-theme="light"
        className="section-ivory lens-family-section lens-family--light"
        aria-labelledby="mnt-binome-heading"
      >
        <div className="shell lens-family-grid">
          <div className="lens-family-sticky">
            <div className="lens-family-meta">
              <span className="lens-family-index">02</span>
              <span className="lens-family-badge">30 montures tendance · Hommes, Femmes &amp; Mixtes</span>
            </div>

            <h2 id="mnt-binome-heading" className="lens-family-title">
              Collection Binôme
            </h2>
            <p className="lens-family-subtitle">
              {binome?.subtitle || 'Collection de 30 montures tendance hommes et femmes'}
            </p>
            <p className="lens-family-desc">
              {binome?.paragraphs[0]}
            </p>

            <div className="lens-family-visual">
              <img
                src="/images/master/hero-v2-portrait.webp"
                alt="Collection Binôme Ophtalmic"
                style={{ objectPosition: '50% 24%' }}
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>

          <div className="lens-products-column">
            <div className="lens-products-head">
              <span className="lens-products-kicker">Collection clé en main · Prête à livrer</span>
            </div>

            <div className="mnt-collection-card">
              <div className="mnt-collection-vitrine">
                <img
                  src="/images/verres/collection-binome.webp?v=2"
                  alt="Collection Binôme"
                  loading="lazy"
                  decoding="async"
                />
              </div>

              <div className="mnt-collection-body">
                {(binome?.paragraphs ?? []).map((p, i) => (
                  <p key={i}>{p}</p>
                ))}

                {binome && binome.advantages.length > 0 && (
                  <ul className="mnt-collection-points">
                    {binome.advantages.map((adv, idx) => (
                      <li key={idx}>
                        <span>{String(idx + 1).padStart(2, '0')}</span>
                        <span>{adv}</span>
                      </li>
                    ))}
                  </ul>
                )}

                <div className="lens-tile-actions" style={{ marginTop: '1.25rem' }}>
                  <a
                    href="/verres-et-montures/collection-binome"
                    className="lens-tile-link"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigateTo('/verres-et-montures/collection-binome');
                    }}
                  >
                    <span>Voir la fiche complète</span>
                    <span aria-hidden="true">→</span>
                  </a>
                  <a
                    href="https://www.ophtalmic-espace.fr/EspaceClient/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="lens-tile-link lens-tile-link--subtle"
                  >
                    <span>Commander sur E-SPACE</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CHAPTER 03: LA PTITE COLLECTION (STUDIO WHITE) ────────────────── */}
      <section
        id="mnt-ptite"
        data-header-theme="light"
        className="section-white lens-family-section lens-family--light"
        aria-labelledby="mnt-ptite-heading"
      >
        <div className="shell lens-family-grid">
          <div className="lens-family-sticky">
            <div className="lens-family-meta">
              <span className="lens-family-index">03</span>
              <span className="lens-family-badge">Gamme exclusive de montures</span>
            </div>

            <h2 id="mnt-ptite-heading" className="lens-family-title">
              La Ptite Collection
            </h2>
            <p className="lens-family-subtitle">
              {ptite?.subtitle || 'Gamme exclusive de montures'}
            </p>
            <p className="lens-family-desc">
              {ptite?.paragraphs[0]}
            </p>

            <div className="lens-family-visual">
              <img
                src="/images/master/la-ptite-collection-editorial.webp?v=2"
                alt="La Ptite Collection Ophtalmic"
                style={{ objectPosition: '50% 28%' }}
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>

          <div className="lens-products-column">
            <div className="lens-products-head">
              <span className="lens-products-kicker">Gamme exclusive Ophtalmic Vision</span>
            </div>

            <div className="mnt-collection-card mnt-collection-card--ivory">
              <div className="mnt-collection-vitrine">
                <img
                  src="/images/verres/la-ptite-collection.webp"
                  alt="La Ptite Collection"
                  loading="lazy"
                  decoding="async"
                />
              </div>

              <div className="mnt-collection-body">
                {(ptite?.paragraphs ?? []).map((p, i) => (
                  <p key={i}>{p}</p>
                ))}

                {ptite && ptite.advantages.length > 0 && (
                  <ul className="mnt-collection-points">
                    {ptite.advantages.map((adv, idx) => (
                      <li key={idx}>
                        <span>{String(idx + 1).padStart(2, '0')}</span>
                        <span>{adv}</span>
                      </li>
                    ))}
                  </ul>
                )}

                <div className="lens-tile-actions" style={{ marginTop: '1.25rem' }}>
                  <a
                    href="/verres-et-montures/la-ptite-collection"
                    className="lens-tile-link"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigateTo('/verres-et-montures/la-ptite-collection');
                    }}
                  >
                    <span>Voir la fiche complète</span>
                    <span aria-hidden="true">→</span>
                  </a>
                  <a
                    href="https://www.ophtalmic-espace.fr/EspaceClient/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="lens-tile-link lens-tile-link--subtle"
                  >
                    <span>Commander sur E-SPACE</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── PROFESSIONAL ECOSYSTEM BAND ───────────────────────────────────── */}
      <section
        data-header-theme="light"
        className="section-ivory lens-pro-band"
        aria-label="Portails montures et verres"
      >
        <div className="shell lens-pro-grid">
          <a
            href="https://www.ophtalmic-espace.fr/EspaceClient/"
            target="_blank"
            rel="noopener noreferrer"
            className="lens-pro-card"
          >
            <span className="eyebrow eyebrow--light">01 · Portail Pro</span>
            <h3 className="lens-pro-title">Ophtalmic Eyewear</h3>
            <p className="lens-pro-desc">
              Découvrez toutes les collections de montures et passez vos commandes 24h/24 depuis
              votre E-SPACE Client.
            </p>
            <span className="lens-pro-cta">Accéder au portail ↗</span>
          </a>

          <button
            type="button"
            className="lens-pro-card"
            onClick={() => onNavigateTo('/verres-et-montures')}
          >
            <span className="eyebrow eyebrow--light">02 · Haute Optique</span>
            <h3 className="lens-pro-title">Verres Ophtalmiques</h3>
            <p className="lens-pro-desc">
              Associez vos montures aux 37 solutions verres Origine France Garantie, traitements et
              filtres Ophtalmic Vision.
            </p>
            <span className="lens-pro-cta">Explorer les verres →</span>
          </button>

          <button
            type="button"
            className="lens-pro-card lens-pro-card--dark"
            onClick={onOpenOphtalbox}
          >
            <span className="eyebrow">03 · Écosystème connecté</span>
            <h3 className="lens-pro-title">Ophtalbox</h3>
            <p className="lens-pro-desc">
              Découvrez l’ensemble des outils connectés Ophtalmic au service de votre magasin.
            </p>
            <span className="lens-pro-cta">Voir la démonstration →</span>
          </button>
        </div>
      </section>

      {/* Cursor-Following Floating Eyewear Segment Preview */}
      <div
        ref={floatRef}
        className={`mnt-hover-preview ${hoveredSeg ? 'is-visible' : ''}`}
        aria-hidden="true"
      >
        {hoveredSeg && (
          <>
            <div className="mnt-hover-img-wrap">
              <img src={hoveredSeg.image} alt="" decoding="async" />
            </div>
            <div className="mnt-hover-cap">
              <span>{hoveredSeg.num}</span>
              <span>{hoveredSeg.label}</span>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

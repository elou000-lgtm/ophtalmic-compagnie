import { useEffect, useRef, useState } from 'react';
import { MonturesScrollHero } from '../components/MonturesScrollHero';
import { getVerresDetails } from '../data/verresDetails';
import { useLocale } from '../i18n/LocaleContext';

// Lightweight inline scroll-driven preview of the Movitra FW26-27 Acetate sequence
const PREVIEW_FRAMES = Array.from({ length: 54 }, (_, i) =>
  `/images/movitra/acetate-hero/frame-${String(14 + i * 4).padStart(3, '0')}.jpg`
);

function MovitraInlineScrollVisual() {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const imgsRef = useRef<Array<HTMLImageElement | null>>(new Array(PREVIEW_FRAMES.length).fill(null));
  const stateRef = useRef({ current: 18, target: 18, lastDrawn: -1 });

  useEffect(() => {
    let cancelled = false;

    const draw = (idx: number) => {
      const canvas = canvasRef.current;
      const img = imgsRef.current[idx];
      if (!canvas || !img || !img.complete || img.naturalWidth === 0) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const cw = Math.round(canvas.clientWidth * dpr);
      const ch = Math.round(canvas.clientHeight * dpr);
      if (!cw || !ch) return;
      if (canvas.width !== cw || canvas.height !== ch) {
        canvas.width = cw;
        canvas.height = ch;
      }
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      ctx.fillStyle = '#000000';
      ctx.fillRect(0, 0, cw, ch);
      const ir = img.naturalWidth / img.naturalHeight;
      const cr = cw / ch;
      const dw = cr > ir ? cw : ch * ir;
      const dh = cr > ir ? cw / ir : ch;
      ctx.drawImage(img, (cw - dw) * 0.5, (ch - dh) * 0.5, dw, dh);
      stateRef.current.lastDrawn = idx;
    };

    PREVIEW_FRAMES.forEach((src, i) => {
      const img = new Image();
      img.decoding = 'async';
      img.src = src;
      img.onload = () => {
        if (cancelled) return;
        imgsRef.current[i] = img;
        if (i === 18 && stateRef.current.lastDrawn === -1) draw(18);
      };
    });

    let rafId = 0;
    const onResize = () => {
      stateRef.current.lastDrawn = -1;
    };
    window.addEventListener('resize', onResize);

    const tick = () => {
      rafId = window.requestAnimationFrame(tick);
      const el = wrapRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const progress = Math.max(0, Math.min(1, (vh - rect.top) / (vh + rect.height)));
      const st = stateRef.current;
      st.target = progress * (PREVIEW_FRAMES.length - 1);
      st.current += (st.target - st.current) * 0.14;
      const idx = Math.max(0, Math.min(PREVIEW_FRAMES.length - 1, Math.round(st.current)));
      if (idx !== st.lastDrawn && imgsRef.current[idx]) {
        draw(idx);
      }
    };
    rafId = window.requestAnimationFrame(tick);

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <div ref={wrapRef} style={{ width: '100%', height: '100%', background: '#000' }}>
      <canvas ref={canvasRef} style={{ width: '100%', height: '100%', display: 'block' }} />
    </div>
  );
}

interface MonturesPageProps {
  onOpenOphtalbox: () => void;
  onNavigateTo: (selector: string) => void;
}

export function MonturesPage({ onOpenOphtalbox, onNavigateTo }: MonturesPageProps) {
  const { locale, t } = useLocale();
  const verresDetails = getVerresDetails(locale);
  const binome = verresDetails['collection-binome'];
  const ptite = verresDetails['la-ptite-collection'];

  const eyewearSegments = [
    {
      num: '01',
      label: t('Lunettes de vue', 'Optical Frames'),
      detail: t(
        'Collections optiques hommes, femmes et mixtes',
        'Optical collections for men, women, and unisex styles'
      ),
      image: '/images/montures/seg-01-vue.webp',
    },
    {
      num: '02',
      label: t('Solaires', 'Sunglasses'),
      detail: t(
        'Styles tendance et protection solaire haute précision',
        'Contemporary silhouettes and high-precision sun protection'
      ),
      image: '/images/montures/seg-02-solaires.webp',
    },
    {
      num: '03',
      label: t('Lecture', 'Reading'),
      detail: t(
        'Montures légères dédiées au confort de près',
        'Lightweight frames crafted for near-vision comfort'
      ),
      image: '/images/montures/seg-03-lecture.webp',
    },
    {
      num: '04',
      label: t('Sport', 'Sport'),
      detail: t(
        'Maintien, technicité et résistance aux chocs',
        'Secure fit, technical design, and impact resistance'
      ),
      image: '/images/montures/seg-04-sport.webp',
    },
    {
      num: '05',
      label: t('Enfants', 'Children'),
      detail: t(
        'Ergonomie et fraîcheur avec La Ptite Collection',
        'Ergonomic fit and fresh design with La Ptite Collection'
      ),
      image: '/images/montures/seg-05-enfants.webp',
    },
    {
      num: '06',
      label: t('Clips & Clip-on', 'Clips & Clip-ons'),
      detail: t(
        'Modularité solaire instantanée sur-mesure',
        'Instant custom sun-clip versatility'
      ),
      image: '/images/montures/seg-06-clips.webp',
    },
  ];

  const [hoveredSegNum, setHoveredSegNum] = useState<string | null>(null);
  const hoveredSeg = hoveredSegNum
    ? eyewearSegments.find((s) => s.num === hoveredSegNum) ?? null
    : null;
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

  const handleSegEnter = (e: React.MouseEvent, segNum: string) => {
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
    setHoveredSegNum(segNum);
  };

  const handleSegMove = (e: React.MouseEvent) => {
    const st = posRef.current;
    const maxX = window.innerWidth - 310;
    st.tx = Math.min(maxX, e.clientX + 26);
    st.ty = Math.max(24, Math.min(window.innerHeight - 240, e.clientY - 120));
  };

  const handleSegLeave = () => {
    posRef.current.active = false;
    setHoveredSegNum(null);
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
        <div className="mnt-eyewear-bg" aria-hidden="true">
          <img src="/images/montures/eyewear-mosaic-bg.webp" alt="" loading="lazy" />
          <div className="mnt-eyewear-scrim" />
        </div>

        <div className="shell">
          <div className="mnt-eyewear-header">
            <div className="mnt-eyewear-brand">
              <img
                src="/images/master/ophtalmic-eyewear-logo.png"
                alt="Ophtalmic Eyewear"
                className="mnt-eyewear-logo"
              />
              <h2 id="mnt-eyewear-heading" className="mnt-eyewear-title">
                {t('Votre nouveau portail pro ', 'Your new professional portal ')}<em>{t('dédié aux montures.', 'dedicated to frames.')}</em>
              </h2>
            </div>

            <div className="mnt-eyewear-copy">
              <p className="mnt-eyewear-lead">
                {t(
                  'Pensé pour vous offrir davantage de choix et simplifier les commandes, Ophtalmic Eyewear réunit les différentes collections et marques proposées par Ophtalmic Compagnie.',
                  'Designed to offer greater choice and streamline ordering, Ophtalmic Eyewear brings together all the collections and brands curated by Ophtalmic Compagnie.'
                )}
              </p>
              <p>
                {t(
                  'Accessible directement depuis notre E-Space Pro réservé aux opticiens, Ophtalmic Eyewear vous permet de découvrir les collections et de passer vos commandes en quelques clics, à tout moment.',
                  'Accessible directly from our E-Space Pro portal reserved for opticians, Ophtalmic Eyewear lets you explore every collection and place orders in just a few clicks, anytime.'
                )}
              </p>
              <p>
                {t(
                  'Aux côtés de nos collections exclusives, notre plateforme réunit également une sélection de montures de grandes marques internationales — Marc Jacobs, Police, Tommy Hilfiger, Guess, Ferragamo, Karl Lagerfeld et bien d’autres — enrichie tout au long de l’année.',
                  'Alongside our exclusive collections, our platform also brings together a curated selection of international designer frames — Marc Jacobs, Police, Tommy Hilfiger, Guess, Ferragamo, Karl Lagerfeld, and more — enriched throughout the year.'
                )}
              </p>

              <div className="lens-detail-actions" style={{ marginTop: '0.5rem' }}>
                <a
                  href="https://www.ophtalmic-espace.fr/EspaceClient/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cta-luxury"
                >
                  <span>{t('Accéder à Ophtalmic Eyewear', 'Access Ophtalmic Eyewear')}</span>
                  <span className="cta-arrow" aria-hidden="true">↗</span>
                </a>
                <button
                  type="button"
                  className="news-action-ghost"
                  onClick={() =>
                    onNavigateTo('/actualites/ophtalmic-eyewear-toutes-les-montures-un-seul-espace')
                  }
                >
                  <span>{t('Lire l’annonce officielle', 'Read the official announcement')}</span>
                  <span aria-hidden="true">→</span>
                </button>
              </div>
            </div>
          </div>

          {/* 6 Eyewear Segments Bento with Cursor-Following Hover Preview */}
          <div className="mnt-segments-grid">
            {eyewearSegments.map((seg) => (
              <div
                key={seg.num}
                className="mnt-segment-card"
                onMouseEnter={(e) => handleSegEnter(e, seg.num)}
                onMouseMove={handleSegMove}
                onMouseLeave={handleSegLeave}
              >
                <h3 className="mnt-segment-title">{seg.label}</h3>
                <p className="mnt-segment-desc">{seg.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CHAPTER 02: GRANDES MARQUES INTERNATIONALES (STUDIO WHITE) ────── */}
      <section
        id="mnt-marques"
        data-header-theme="light"
        className="section-white mnt-brands-section"
        aria-labelledby="mnt-brands-heading"
      >
        <div className="shell">
          <div className="mnt-brands-header">
            <div className="lens-family-meta">
              <span className="lens-family-index">02</span>
              <span className="lens-family-badge">
                {t('Montures de grandes marques · Optique & Solaire', 'Designer Frame Brands · Optical & Sun')}
              </span>
            </div>

            <h2 id="mnt-brands-heading" className="cartier-serif-editorial mnt-brands-title">
              {t(
                <>
                  Des marques emblématiques, <em>réunies pour vous.</em>
                </>,
                <>
                  Iconic designer brands, <em>curated for your boutique.</em>
                </>
              )}
            </h2>

            <p className="mnt-brands-lead">
              {t(
                'En complément de ses collections exclusives, Ophtalmic Compagnie propose aux opticiens un catalogue de montures optiques et solaires issues des plus grandes maisons de mode internationales, renouvelé au fil des saisons.',
                'Alongside its exclusive lines, Ophtalmic Compagnie offers opticians a curated catalog of optical and sun frames from leading international fashion houses, refreshed every season.'
              )}
            </p>
          </div>

          <div
            className="mnt-brands-marquee"
            aria-label={t('Grandes marques internationales', 'International designer brands')}
          >
            <div className="mnt-brands-track">
              {[0, 1].map((dup) => (
                <div key={dup} className="mnt-brands-group" aria-hidden={dup === 1}>
                  {[
                    { name: 'MARC JACOBS', style: 'mnt-brand-wordmark--mj' },
                    { name: 'POLICE', style: 'mnt-brand-wordmark--police' },
                    { name: 'TOMMY HILFIGER', style: 'mnt-brand-wordmark--th' },
                    { name: 'GUESS', style: 'mnt-brand-wordmark--guess' },
                    { name: 'FERRAGAMO', style: 'mnt-brand-wordmark--ferragamo' },
                    { name: 'KARL LAGERFELD', style: 'mnt-brand-wordmark--kl' },
                    { name: 'LONGCHAMP', style: 'mnt-brand-wordmark--longchamp' },
                    { name: 'SWAROVSKI', style: 'mnt-brand-wordmark--swarovski' },
                    { name: 'JUST CAVALLI', style: 'mnt-brand-wordmark--cavalli' },
                    { name: 'BOSS', style: 'mnt-brand-wordmark--boss' },
                  ].map((brand) => (
                    <span
                      key={`${dup}-${brand.name}`}
                      className={`mnt-brand-wordmark ${brand.style}`}
                    >
                      {brand.name}
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>

          <div className="mnt-brands-footer">
            <p>
              {t(
                'Et de nombreuses autres marques internationales disponibles tout au long de l’année sur votre portail Ophtalmic Eyewear.',
                'And many more international designer brands available throughout the year on your Ophtalmic Eyewear portal.'
              )}
            </p>
            <a
              href="https://www.ophtalmic-espace.fr/EspaceClient/"
              target="_blank"
              rel="noopener noreferrer"
              className="lens-tile-link"
            >
              <span>{t('Découvrir toutes les marques sur Ophtalmic Eyewear', 'Discover all brands on Ophtalmic Eyewear')}</span>
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </section>

      {/* ── CHAPTER 03: MOVITRA — DISTRIBUTEUR EXCLUSIF FRANCE (DARK) ─────── */}
      <section
        id="mnt-movitra"
        data-header-theme="dark"
        className="section-dark mnt-movitra-section"
        aria-labelledby="mnt-movitra-heading"
      >
        <div className="shell mnt-movitra-grid">
          <div className="mnt-movitra-copy">
            <p className="eyebrow">
              <span className="eyebrow-rule" />
              {t(
                '03 · Distributeur exclusif France',
                '03 · Exclusive Distributor in France'
              )}
            </p>

            <h2 id="mnt-movitra-heading" className="mnt-movitra-wordmark">
              MOVITRA
            </h2>
            <p className="mnt-movitra-sub">
              {t(
                'MILANO · SYSTÈME ROTATIF BREVETÉ MOTUS® · MADE IN ITALY',
                'MILANO · PATENTED MOTUS® ROTATION SYSTEM · MADE IN ITALY'
              )}
            </p>

            <p className="mnt-movitra-lead">
              {t(
                'Ophtalmic Compagnie est le distributeur exclusif France des montures Movitra. Fondée à Milan, la maison italienne révolutionne la lunetterie avec son mécanisme rotatif breveté MOTUS® qui permet à la monture de pivoter sur elle-même pour protéger intégralement les verres.',
                'Ophtalmic Compagnie is the exclusive French distributor of Movitra eyewear. Founded in Milan, the Italian house revolutionizes eyewear with its patented MOTUS® rotating mechanism, allowing the frame to twist smoothly and protect both sides of the lenses.'
              )}
            </p>
            <p>
              {t(
                'Acétate italien Mazzucchelli, titane usiné avec une précision horlogère, verres solaires ZEISS et capsule collector The Nomad façonnée au Japon.',
                'Italian Mazzucchelli acetate, precision-machined titanium, ZEISS sun lenses, and The Nomad collector capsule handcrafted in Japan.'
              )}
            </p>

            <div className="mvt-hero-actions">
              <button
                type="button"
                className="cta-luxury"
                onClick={() => onNavigateTo('/montures/movitra')}
              >
                <span>{t('Découvrir l’univers Movitra', 'Discover the Movitra universe')}</span>
                <span className="cta-arrow" aria-hidden="true">→</span>
              </button>
            </div>
          </div>

          <div
            className="mnt-movitra-media"
            role="button"
            tabIndex={0}
            aria-label={t('Ouvrir la page Movitra', 'Open Movitra page')}
            onClick={() => onNavigateTo('/montures/movitra')}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onNavigateTo('/montures/movitra');
              }
            }}
            style={{ cursor: 'pointer' }}
          >
            <MovitraInlineScrollVisual />
          </div>
        </div>
      </section>

      {/* ── CHAPTER 04: COLLECTION BINÔME (IVORY) ─────────────────────────── */}
      <section
        id="mnt-binome"
        data-header-theme="light"
        className="section-ivory lens-family-section lens-family--light"
        aria-labelledby="mnt-binome-heading"
      >
        <div className="shell lens-family-grid">
          <div className="lens-family-sticky">
            <div className="lens-family-meta">
              <span className="lens-family-index">04</span>
              <span className="lens-family-badge">
                {t(
                  '30 montures tendance · Hommes, Femmes & Mixtes',
                  '30 contemporary frames · Men, Women & Unisex'
                )}
              </span>
            </div>

            <h2 id="mnt-binome-heading" className="lens-family-title">
              Collection Binôme
            </h2>
            <p className="lens-family-subtitle">
              {binome?.subtitle ||
                t(
                  'Collection de 30 montures tendance hommes et femmes',
                  'Collection of 30 contemporary frames for men and women'
                )}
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
              <span className="lens-products-kicker">
                {t('Collection clé en main · Prête à livrer', 'Turnkey collection · Ready to ship')}
              </span>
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
                    href="https://www.ophtalmic-espace.fr/EspaceClient/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="lens-tile-link"
                  >
                    <span>{t('Commander sur E-SPACE', 'Order on E-SPACE')}</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CHAPTER 05: LA PTITE COLLECTION (STUDIO WHITE) ────────────────── */}
      <section
        id="mnt-ptite"
        data-header-theme="light"
        className="section-white lens-family-section lens-family--light"
        aria-labelledby="mnt-ptite-heading"
      >
        <div className="shell lens-family-grid">
          <div className="lens-family-sticky">
            <div className="lens-family-meta">
              <span className="lens-family-index">05</span>
              <span className="lens-family-badge">
                {t('Gamme exclusive de montures', 'Exclusive eyewear range')}
              </span>
            </div>

            <h2 id="mnt-ptite-heading" className="lens-family-title">
              La Ptite Collection
            </h2>
            <p className="lens-family-subtitle">
              {ptite?.subtitle || t('Gamme exclusive de montures', 'Exclusive eyewear range')}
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
              <span className="lens-products-kicker">
                {t('Gamme exclusive Ophtalmic Vision', 'Ophtalmic Vision Exclusive Range')}
              </span>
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
                    href="https://www.laptitecollection.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="lens-tile-link"
                  >
                    <span>{t('Découvrir laptitecollection.com', 'Explore laptitecollection.com')}</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                  <a
                    href="https://www.ophtalmic-espace.fr/EspaceClient/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="lens-tile-link lens-tile-link--subtle"
                  >
                    <span>{t('Commander sur E-SPACE', 'Order on E-SPACE')}</span>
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
        aria-label={t('Portails montures et verres', 'Frames and lenses portals')}
      >
        <div className="shell lens-pro-grid">
          <a
            href="https://www.ophtalmic-espace.fr/EspaceClient/"
            target="_blank"
            rel="noopener noreferrer"
            className="lens-pro-card"
          >
            <span className="eyebrow eyebrow--light">{t('01 · Portail Pro', '01 · Pro Portal')}</span>
            <h3 className="lens-pro-title">Ophtalmic Eyewear</h3>
            <p className="lens-pro-desc">
              {t(
                'Découvrez toutes les collections de montures et passez vos commandes 24h/24 depuis votre portail E-SPACE.',
                'Explore all frame collections and place your orders 24/7 via your E-SPACE portal.'
              )}
            </p>
            <span className="lens-pro-cta">{t('Accéder au portail ↗', 'Access the portal ↗')}</span>
          </a>

          <button
            type="button"
            className="lens-pro-card"
            onClick={() => onNavigateTo('/verres-et-montures')}
          >
            <span className="eyebrow eyebrow--light">{t('02 · Haute Optique', '02 · Haute Optique')}</span>
            <h3 className="lens-pro-title">{t('Verres Ophtalmiques', 'Ophthalmic Lenses')}</h3>
            <p className="lens-pro-desc">
              {t(
                'Associez vos montures aux 37 solutions verres Origine France Garantie, traitements et filtres Ophtalmic Vision.',
                'Pair your frames with 37 Origine France Garantie (Certified French Origin) lens solutions, coatings, and filters by Ophtalmic Vision.'
              )}
            </p>
            <span className="lens-pro-cta">{t('Explorer les verres →', 'Explore lenses →')}</span>
          </button>

          <button
            type="button"
            className="lens-pro-card lens-pro-card--dark"
            onClick={onOpenOphtalbox}
          >
            <span className="eyebrow">{t('03 · Écosystème connecté', '03 · Connected Ecosystem')}</span>
            <h3 className="lens-pro-title">OPHTALBOX</h3>
            <p className="lens-pro-desc">
              {t(
                'Découvrez l’ensemble des outils connectés Ophtalmic au service de votre magasin.',
                'Discover the complete suite of Ophtalmic connected tools designed for your practice.'
              )}
            </p>
            <span className="lens-pro-cta">{t('Voir la démonstration →', 'Watch the demo →')}</span>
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

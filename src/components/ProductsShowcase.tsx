import { useRef, useState } from 'react';

interface ProductsShowcaseProps {
  onNavigateTo?: (selector: string) => void;
}

interface SignatureProduct {
  id: string;
  index: string;
  division: string;
  name: string;
  tagline: string;
  description: string;
  highlights: string[];
  href: string;
  image: string;
  video?: string;
  imagePosition?: string;
  imageAlt: string;
  rgb: string;
}

const SIGNATURE_PRODUCTS: SignatureProduct[] = [
  {
    id: 'dynami-osm',
    index: '01',
    division: 'Ophtalmic Vision · Nominé SILMO d’Or 2026',
    name: 'Ophtalmic Dynami OSM',
    tagline: 'Le verre progressif sculpté par la dynamique du regard.',
    description:
      'En 3 minutes d’expérience immersive en réalité virtuelle, Dynami OSM mesure simultanément les mouvements des yeux et de la tête pour calculer un verre progressif Freeform véritablement sur-mesure.',
    highlights: ['Réalité virtuelle 3D', 'Mesure 3 min', 'Origine France Garantie'],
    href: '/verres-et-montures/dynami-osm',
    image: '/videos/dynami-casque-poster.webp?v=2',
    video: '/videos/dynami-casque.mp4',
    imageAlt: 'Casque de mesure oculaire dynamique Ophtalmic Dynami OSM',
    rgb: '61, 148, 235',
  },
  {
    id: 'sweet-1-day',
    index: '02',
    division: 'Contactologie · Journalière',
    name: 'Ophtalmic Sweet 1 Day',
    tagline: 'Liberté absolue et hydratation haute performance.',
    description:
      'Une lentille journalière biomimétique pensée pour accompagner chaque mouvement sans compromis, plébiscitée par les porteurs exigeants et les athlètes de haut niveau.',
    highlights: ['Port journalier', 'Matériau biomimétique', 'Plébiscitée en sport'],
    href: '/lentilles-de-contact',
    image: '/images/lentilles/ophtalmic-sweet-editorial.webp',
    imagePosition: '50% 25%',
    imageAlt: 'Univers éditorial des lentilles Ophtalmic Sweet 1 Day',
    rgb: '56, 178, 218',
  },
  {
    id: 'myorelax',
    index: '03',
    division: 'Freination de la myopie · Verres & Lentilles',
    name: 'Ophtalmic MyoRelax',
    tagline: 'Préserver aujourd’hui le regard de demain.',
    description:
      'Une gamme dédiée aux enfants et adolescents combinant verres et lentilles de freination myopique pour accompagner durablement la croissance visuelle des plus jeunes.',
    highlights: ['Enfants & adolescents', 'Freination myopique', 'Verres & lentilles'],
    href: '/lentilles-de-contact',
    image: '/images/lentilles/myorelax-enfant.webp',
    imagePosition: '50% 22%',
    imageAlt: 'Portrait éditorial enfant Ophtalmic MyoRelax',
    rgb: '168, 92, 199',
  },
  {
    id: 'jazz-essentiel',
    index: '04',
    division: 'Solutions d’entretien · Éco-conception',
    name: 'Ophtalmic Jazz Essentiel',
    tagline: 'L’essentiel pour le confort et la planète.',
    description:
      'Solution multifonctions haute tolérance conjuguant hydratation prolongée dès la pose et suppression du sur-emballage grâce à son étui à lentilles directement intégré au flacon.',
    highlights: ['Étui intégré au flacon', 'Yeux sensibles', 'Sans sur-emballage'],
    href: '/solutions-dentretien',
    image: '/images/solutions/jazz-essentiel-studio.webp',
    video: '/videos/jazz-essentiel.mp4',
    imageAlt: 'Flacon Ophtalmic Jazz Essentiel avec étui intégré',
    rgb: '45, 168, 132',
  },
  {
    id: 'hydrofeel',
    index: '05',
    division: 'Ophtalmic Santé · Sans conservateur',
    name: 'Ophtalmic Hydrofeel®',
    tagline: 'Nourrir de l’intérieur, apaiser en surface.',
    description:
      'Une gamme complète dédiée au confort des yeux secs et exposés aux écrans : gouttes lubrifiantes sans conservateur, lingettes apaisantes et micronutrition 100 % végétale.',
    highlights: ['Sans conservateur', 'Formule végétale', 'Yeux secs & écrans'],
    href: '/sante',
    image: '/images/sante/hydrofeel-gouttes-studio.webp',
    imagePosition: '50% 50%',
    imageAlt: 'Flacon Ophtalmic Hydrofeel Gouttes sans conservateur',
    rgb: '240, 196, 122',
  },
];

export function ProductsShowcase({ onNavigateTo }: ProductsShowcaseProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const stageRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, mx: 50, my: 50, active: false });

  const active = SIGNATURE_PRODUCTS[activeIdx];

  const stepProduct = (delta: number) => {
    setActiveIdx((prev) => (prev + delta + SIGNATURE_PRODUCTS.length) % SIGNATURE_PRODUCTS.length);
  };

  const handleStageMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / Math.max(rect.width, 1);
    const ny = (e.clientY - rect.top) / Math.max(rect.height, 1);
    setTilt({
      rx: (0.5 - ny) * 8,
      ry: (nx - 0.5) * 10,
      mx: nx * 100,
      my: ny * 100,
      active: true,
    });
  };

  const handleStageLeave = () => {
    setTilt({ rx: 0, ry: 0, mx: 50, my: 50, active: false });
  };

  return (
    <section
      id="produits"
      data-header-theme="dark"
      className="section-dark sig-section"
      style={{ '--sig-rgb': active.rgb } as React.CSSProperties}
      aria-labelledby="products-heading"
    >
      {/* Dynamic Ambient Optical Aura shifting with active signature product */}
      <div className="sig-ambient-aura" aria-hidden="true" />

      <div className="shell sig-shell">
        <div className="sig-header">
          <div>
            <p className="eyebrow">
              <span className="eyebrow-rule" />
              Nos produits signatures · 05 créations phares
            </p>
            <h2 id="products-heading" className="sig-title">
              L’excellence incarnée en <em>cinq signatures.</em>
            </h2>
          </div>

          <div className="sig-nav-controls" aria-label="Navigation des produits signatures">
            <span className="sig-counter">
              <strong>{active.index}</strong> / 0{SIGNATURE_PRODUCTS.length}
            </span>
            <button
              type="button"
              className="sig-nav-btn"
              onClick={() => stepProduct(-1)}
              aria-label="Produit signature précédent"
            >
              ←
            </button>
            <button
              type="button"
              className="sig-nav-btn"
              onClick={() => stepProduct(1)}
              aria-label="Produit signature suivant"
            >
              →
            </button>
          </div>
        </div>

        <div className="sig-grid">
          {/* Left: Interactive 3D-Tilt Exhibition Stage */}
          <div className="sig-stage-col">
            <div
              ref={stageRef}
              className={`sig-stage-frame ${tilt.active ? 'is-tilting' : ''}`}
              onPointerMove={handleStageMove}
              onPointerLeave={handleStageLeave}
              style={
                {
                  transform: `perspective(1100px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
                  '--mx': `${tilt.mx}%`,
                  '--my': `${tilt.my}%`,
                } as React.CSSProperties
              }
            >
              {SIGNATURE_PRODUCTS.map((prod, idx) => {
                const isCurrent = idx === activeIdx;
                return (
                  <div
                    key={prod.id}
                    className={`sig-stage-slide ${isCurrent ? 'is-active' : ''}`}
                    aria-hidden={!isCurrent}
                  >
                    {prod.video ? (
                      <video
                        src={prod.video}
                        poster={prod.image}
                        autoPlay
                        muted
                        loop
                        playsInline
                        preload="metadata"
                        className="sig-stage-media"
                      />
                    ) : (
                      <img
                        src={prod.image}
                        alt={prod.imageAlt}
                        className="sig-stage-media"
                        style={
                          prod.imagePosition ? { objectPosition: prod.imagePosition } : undefined
                        }
                        loading="lazy"
                        decoding="async"
                      />
                    )}
                  </div>
                );
              })}

              {/* Specular Glass Glare following cursor */}
              <div className="sig-stage-glare" aria-hidden="true" />
              <div className="sig-stage-vignette" aria-hidden="true" />

              {/* Floating Top Metadata Pill */}
              <div className="sig-stage-top">
                <span className="sig-stage-pill">
                  <span className="sig-stage-dot" aria-hidden="true" />
                  {active.division}
                </span>
                <span className="sig-stage-num" aria-hidden="true">
                  {active.index}
                </span>
              </div>

              {/* Floating Bottom Tagline + Quick Action */}
              <div className="sig-stage-bottom">
                <p className="sig-stage-tagline">{active.tagline}</p>
                <div className="sig-stage-chips">
                  {active.highlights.map((chip) => (
                    <span key={chip} className="sig-stage-chip">
                      {chip}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right: Interactive Architectural Product Rail */}
          <div className="sig-rail" role="tablist" aria-label="Nos cinq produits signatures">
            {SIGNATURE_PRODUCTS.map((prod, idx) => {
              const isActive = idx === activeIdx;
              return (
                <div
                  key={prod.id}
                  className={`sig-item ${isActive ? 'is-active' : ''}`}
                  onMouseEnter={() => setActiveIdx(idx)}
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className="sig-item-trigger"
                    onClick={() => setActiveIdx(idx)}
                  >
                    <span className="sig-item-num">{prod.index}</span>
                    <span className="sig-item-name">{prod.name}</span>
                    <span className="sig-item-indicator" aria-hidden="true">
                      {isActive ? '—' : '+'}
                    </span>
                  </button>

                  <div className="sig-item-body">
                    <div className="sig-item-inner">
                      <p className="sig-item-desc">{prod.description}</p>
                      <a
                        href={prod.href}
                        className="sig-item-cta"
                        onClick={(e) => {
                          if (prod.href.startsWith('/') && onNavigateTo) {
                            e.preventDefault();
                            onNavigateTo(prod.href);
                          }
                        }}
                      >
                        <span>Découvrir {prod.name}</span>
                        <span className="sig-item-arrow" aria-hidden="true">
                          →
                        </span>
                      </a>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

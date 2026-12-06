import { useCallback, useEffect, useRef, useState } from 'react';

interface ProductsShowcaseProps {
  onNavigateTo?: (selector: string) => void;
}

interface SignaturePiece {
  id: string;
  index: string;
  category: string;
  name: string;
  caption: string;
  href: string;
  image: string;
  video?: string;
  imagePosition?: string;
  imageAlt: string;
}

const SIGNATURE_PIECES: SignaturePiece[] = [
  {
    id: 'dynami-osm',
    index: '01',
    category: 'Verres progressifs · SILMO d’Or',
    name: 'Ophtalmic Dynami OSM',
    caption: 'Le verre sculpté par la dynamique du regard.',
    href: '/verres-et-montures/dynami-osm',
    image: '/videos/dynami-casque-poster.webp?v=2',
    video: '/videos/dynami-casque.mp4',
    imageAlt: 'Casque de mesure oculaire dynamique Ophtalmic Dynami OSM',
  },
  {
    id: 'sweet-1-day',
    index: '02',
    category: 'Contactologie · Journalière',
    name: 'Ophtalmic Sweet 1 Day',
    caption: 'Liberté absolue et hydratation haute performance.',
    href: '/lentilles-de-contact',
    image: '/images/lentilles/ophtalmic-sweet-editorial.webp',
    imagePosition: '50% 25%',
    imageAlt: 'Univers éditorial des lentilles Ophtalmic Sweet 1 Day',
  },
  {
    id: 'myorelax',
    index: '03',
    category: 'Freination de la myopie',
    name: 'Ophtalmic MyoRelax',
    caption: 'Préserver aujourd’hui le regard de demain.',
    href: '/lentilles-de-contact',
    image: '/images/lentilles/myorelax-enfant.webp',
    video: '/videos/myorelax.mp4',
    imagePosition: '50% 22%',
    imageAlt: 'Portrait éditorial enfant Ophtalmic MyoRelax',
  },
  {
    id: 'jazz-essentiel',
    index: '04',
    category: 'Solutions d’entretien',
    name: 'Ophtalmic Jazz Essentiel',
    caption: 'L’essentiel pour le confort et la planète.',
    href: '/solutions-dentretien',
    image: '/images/solutions/jazz-essentiel-studio.webp',
    video: '/videos/jazz-essentiel.mp4',
    imageAlt: 'Flacon Ophtalmic Jazz Essentiel avec étui intégré',
  },
  {
    id: 'hydrofeel',
    index: '05',
    category: 'Santé oculaire',
    name: 'Ophtalmic Hydrofeel®',
    caption: 'Nourrir de l’intérieur, apaiser en surface.',
    href: '/sante',
    image: '/images/sante/hydrofeel-gouttes-studio.webp',
    imagePosition: '50% 50%',
    imageAlt: 'Flacon Ophtalmic Hydrofeel Gouttes sans conservateur',
  },
];

export function ProductsShowcase({ onNavigateTo }: ProductsShowcaseProps) {
  const railRef = useRef<HTMLDivElement>(null);
  const dragStateRef = useRef({
    isDown: false,
    startX: 0,
    startScrollLeft: 0,
    hasDragged: false,
  });

  const [isDragging, setIsDragging] = useState(false);
  const [progress, setProgress] = useState(0);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const syncRailState = useCallback(() => {
    const rail = railRef.current;
    if (!rail) return;
    const maxScroll = Math.max(0, rail.scrollWidth - rail.clientWidth);
    const current = rail.scrollLeft;
    setProgress(maxScroll > 0 ? Math.min(1, Math.max(0, current / maxScroll)) : 0);
    setCanPrev(current > 12);
    setCanNext(current < maxScroll - 12);
  }, []);

  useEffect(() => {
    syncRailState();
    const rail = railRef.current;
    if (!rail) return;
    rail.addEventListener('scroll', syncRailState, { passive: true });
    window.addEventListener('resize', syncRailState);
    return () => {
      rail.removeEventListener('scroll', syncRailState);
      window.removeEventListener('resize', syncRailState);
    };
  }, [syncRailState]);

  const stepBy = (direction: -1 | 1) => {
    const rail = railRef.current;
    if (!rail) return;
    const firstCard = rail.querySelector<HTMLElement>('.sig-card');
    const stepWidth = firstCard ? firstCard.offsetWidth + 32 : 420;
    rail.scrollBy({ left: direction * stepWidth, behavior: 'smooth' });
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    const rail = railRef.current;
    if (!rail) return;
    dragStateRef.current = {
      isDown: true,
      startX: e.clientX,
      startScrollLeft: rail.scrollLeft,
      hasDragged: false,
    };
    setIsDragging(true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const state = dragStateRef.current;
    if (!state.isDown) return;
    const rail = railRef.current;
    if (!rail) return;
    const delta = e.clientX - state.startX;
    if (Math.abs(delta) > 6) {
      state.hasDragged = true;
    }
    rail.scrollLeft = state.startScrollLeft - delta * 1.15;
  };

  const endDrag = () => {
    if (!dragStateRef.current.isDown) return;
    dragStateRef.current.isDown = false;
    setIsDragging(false);
    window.setTimeout(() => {
      dragStateRef.current.hasDragged = false;
    }, 60);
  };

  const handleCardClick = (e: React.MouseEvent, href: string) => {
    if (dragStateRef.current.hasDragged) {
      e.preventDefault();
      return;
    }
    e.preventDefault();
    onNavigateTo?.(href);
  };

  return (
    <section
      id="produits"
      className="section-ivory sig-gallery-section"
      data-header-theme="light"
      aria-labelledby="produits-heading"
    >
      <div className="shell">
        <div className="sig-gallery-header">
          <div className="sig-gallery-heading">
            <span className="eyebrow">Nos signatures</span>
            <h2 id="produits-heading" className="display-section sig-gallery-title">
              Cinq créations phares.
            </h2>
          </div>

          <div className="sig-gallery-controls">
            <div className="sig-gallery-progress" aria-hidden="true">
              <span
                className="sig-gallery-progress-bar"
                style={{ width: `${Math.max(18, 18 + progress * 82)}%` }}
              />
            </div>

            <div className="sig-gallery-arrows">
              <button
                type="button"
                className="sig-gallery-arrow"
                onClick={() => stepBy(-1)}
                disabled={!canPrev}
                aria-label="Création précédente"
              >
                ←
              </button>
              <button
                type="button"
                className="sig-gallery-arrow"
                onClick={() => stepBy(1)}
                disabled={!canNext}
                aria-label="Création suivante"
              >
                →
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Full-bleed horizontal editorial lookbook rail */}
      <div
        ref={railRef}
        className={`sig-gallery-rail${isDragging ? ' is-dragging' : ''}`}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={endDrag}
        onPointerLeave={endDrag}
        onPointerCancel={endDrag}
        role="region"
        aria-label="Galerie des créations phares Ophtalmic"
      >
        <div className="sig-gallery-track">
          {SIGNATURE_PIECES.map((piece) => (
            <a
              key={piece.id}
              href={piece.href}
              className="sig-card"
              onClick={(e) => handleCardClick(e, piece.href)}
              draggable={false}
            >
              <div className="sig-card-frame">
                {piece.video ? (
                  <video
                    className="sig-card-media"
                    src={piece.video}
                    poster={piece.image}
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    aria-label={piece.imageAlt}
                  />
                ) : (
                  <img
                    className="sig-card-media"
                    src={piece.image}
                    alt={piece.imageAlt}
                    loading="lazy"
                    decoding="async"
                    draggable={false}
                    style={
                      piece.imagePosition
                        ? { objectPosition: piece.imagePosition }
                        : undefined
                    }
                  />
                )}
              </div>

              <div className="sig-card-meta">
                <div className="sig-card-eyebrow">
                  <span className="sig-card-index">{piece.index}</span>
                  <span className="sig-card-category">{piece.category}</span>
                </div>

                <div className="sig-card-title-row">
                  <h3 className="sig-card-title">{piece.name}</h3>
                  <span className="sig-card-arrow" aria-hidden="true">
                    →
                  </span>
                </div>

                <p className="sig-card-caption">{piece.caption}</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

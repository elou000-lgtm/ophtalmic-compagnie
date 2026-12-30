import { useCallback, useEffect, useRef, useState } from 'react';
import { useLocale, type Locale } from '../i18n/LocaleContext';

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

const SIGNATURE_PIECES_FR: SignaturePiece[] = [
  {
    id: 'sweet-1-day',
    index: '01',
    category: 'Contactologie · Journalière',
    name: 'Ophtalmic Sweet 1 Day',
    caption: 'Liberté absolue et hydratation haute performance.',
    href: '/lentilles-de-contact/sweet-1-day-spheric',
    image: '/images/lentilles/ophtalmic-sweet-editorial.webp',
    imagePosition: '50% 25%',
    imageAlt: 'Univers éditorial des lentilles Ophtalmic Sweet 1 Day',
  },
  {
    id: 'myorelax',
    index: '02',
    category: 'Freination de la myopie',
    name: 'Ophtalmic MyoRelax',
    caption: 'Préserver aujourd’hui le regard de demain.',
    href: '/verres-et-montures/ophtalmic-myorelax',
    image: '/images/lentilles/myorelax-enfant.webp',
    video: '/videos/myorelax.mp4?v=2',
    imagePosition: '50% 22%',
    imageAlt: 'Portrait éditorial enfant Ophtalmic MyoRelax',
  },
  {
    id: 'jazz-essentiel',
    index: '03',
    category: 'Solutions d’entretien',
    name: 'Ophtalmic Jazz Essentiel',
    caption: 'L’essentiel pour le confort et la planète.',
    href: '/solutions-dentretien#jazz-essentiel',
    image: '/images/solutions/jazz-essentiel-studio.webp',
    video: '/videos/jazz-essentiel-vertical.mp4',
    imageAlt: 'Flacon Ophtalmic Jazz Essentiel avec étui intégré',
  },
  {
    id: 'dynami-osm',
    index: '04',
    category: 'Verres progressifs · Mesure VR 3D',
    name: 'Ophtalmic DYNAMI',
    caption: 'Analyse oculaire immersive en 3 minutes pour une vision naturelle.',
    href: '/verres-et-montures/dynami-osm',
    image: '/images/dynami/dynami-signature-card.webp?v=2',
    imagePosition: '50% 28%',
    imageAlt: 'Portrait éditorial avec le casque de mesure VR Ophtalmic DYNAMI',
  },
  {
    id: 'mind',
    index: '05',
    category: 'Verres progressifs · Multi-Design®',
    name: 'Ophtalmic MIND®',
    caption: 'Adaptation naturelle et champs de vision dégagés.',
    href: '/verres-et-montures/mind',
    image: '/images/verres/mind-vertical.webp',
    imagePosition: '50% 50%',
    imageAlt: 'Verre progressif Multi-Design Ophtalmic MIND',
  },
  {
    id: 'hydrofeel',
    index: '06',
    category: 'Santé oculaire',
    name: 'Ophtalmic Hydrofeel®',
    caption: 'Nourrir de l’intérieur, apaiser en surface.',
    href: '/sante#hydrofeel',
    image: '/images/sante/hydrofeel-vertical-poster.webp?v=2',
    video: '/videos/hydrofeel-vertical.mp4?v=2',
    imagePosition: '50% 50%',
    imageAlt: 'Hydratation oculaire cristalline Ophtalmic Hydrofeel',
  },
  {
    id: 'clearplus',
    index: '07',
    category: 'Accessoires optiques',
    name: 'Ophtalmic ClearPlus®',
    caption: 'Sacs, étuis, sprays & microfibres — classiques ou personnalisables.',
    href: '/clearplus',
    image: '/images/clearplus/clearplus-signature-card.webp?v=4',
    imagePosition: '50% 50%',
    imageAlt: 'Collection d’accessoires optiques complémentaires Ophtalmic ClearPlus',
  },
];

const SIGNATURE_PIECES_EN: SignaturePiece[] = [
  {
    id: 'sweet-1-day',
    index: '01',
    category: 'Contactology · Daily disposable',
    name: 'Ophtalmic Sweet 1 Day',
    caption: 'Absolute freedom and high-performance hydration.',
    href: '/lentilles-de-contact/sweet-1-day-spheric',
    image: '/images/lentilles/ophtalmic-sweet-editorial.webp',
    imagePosition: '50% 25%',
    imageAlt: 'Editorial world of Ophtalmic Sweet 1 Day contact lenses',
  },
  {
    id: 'myorelax',
    index: '02',
    category: 'Myopia management',
    name: 'Ophtalmic MyoRelax',
    caption: 'Safeguarding tomorrow’s vision today.',
    href: '/verres-et-montures/ophtalmic-myorelax',
    image: '/images/lentilles/myorelax-enfant.webp',
    video: '/videos/myorelax.mp4?v=2',
    imagePosition: '50% 22%',
    imageAlt: 'Editorial child portrait for Ophtalmic MyoRelax',
  },
  {
    id: 'jazz-essentiel',
    index: '03',
    category: 'Lens care solutions',
    name: 'Ophtalmic Jazz Essentiel',
    caption: 'The essential choice for comfort and the planet.',
    href: '/solutions-dentretien#jazz-essentiel',
    image: '/images/solutions/jazz-essentiel-studio.webp',
    video: '/videos/jazz-essentiel-vertical.mp4',
    imageAlt: 'Ophtalmic Jazz Essentiel bottle with integrated lens case',
  },
  {
    id: 'dynami-osm',
    index: '04',
    category: 'Progressive lenses · 3D VR Measurement',
    name: 'Ophtalmic DYNAMI',
    caption: 'Immersive 3-minute ocular analysis for effortlessly natural vision.',
    href: '/verres-et-montures/dynami-osm',
    image: '/images/dynami/dynami-signature-card.webp?v=2',
    imagePosition: '50% 28%',
    imageAlt: 'Editorial portrait wearing the Ophtalmic DYNAMI VR measurement headset',
  },
  {
    id: 'mind',
    index: '05',
    category: 'Progressive lenses · Multi-Design®',
    name: 'Ophtalmic MIND®',
    caption: 'Effortless adaptation and wide, unobstructed visual fields.',
    href: '/verres-et-montures/mind',
    image: '/images/verres/mind-vertical.webp',
    imagePosition: '50% 50%',
    imageAlt: 'Ophtalmic MIND Multi-Design progressive lens',
  },
  {
    id: 'hydrofeel',
    index: '06',
    category: 'Ocular health',
    name: 'Ophtalmic Hydrofeel®',
    caption: 'Nourish from within, soothe on the surface.',
    href: '/sante#hydrofeel',
    image: '/images/sante/hydrofeel-vertical-poster.webp?v=2',
    video: '/videos/hydrofeel-vertical.mp4?v=2',
    imagePosition: '50% 50%',
    imageAlt: 'Ophtalmic Hydrofeel crystalline ocular hydration',
  },
  {
    id: 'clearplus',
    index: '07',
    category: 'Optical accessories',
    name: 'Ophtalmic ClearPlus®',
    caption: 'Bags, cases, cleaning sprays & microfiber cloths — classic or customizable.',
    href: '/clearplus',
    image: '/images/clearplus/clearplus-signature-card.webp?v=4',
    imagePosition: '50% 50%',
    imageAlt: 'Ophtalmic ClearPlus complementary optical accessories collection',
  },
];

function getSignaturePieces(locale: Locale): SignaturePiece[] {
  return locale === 'en' ? SIGNATURE_PIECES_EN : SIGNATURE_PIECES_FR;
}

export function ProductsShowcase({ onNavigateTo }: ProductsShowcaseProps) {
  const { locale, t } = useLocale();
  const signaturePieces = getSignaturePieces(locale);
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
      data-header-hide="scroll-driven"
      aria-labelledby="produits-heading"
    >
      <div className="shell">
        <div className="sig-gallery-header">
          <div className="sig-gallery-heading">
            <span className="eyebrow">{t('Nos signatures', 'Our signatures')}</span>
            <h2 id="produits-heading" className="display-section sig-gallery-title">
              {t('Nos gammes emblématiques.', 'Our signature collections.')}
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
                aria-label={t('Création précédente', 'Previous creation')}
              >
                ←
              </button>
              <button
                type="button"
                className="sig-gallery-arrow"
                onClick={() => stepBy(1)}
                disabled={!canNext}
                aria-label={t('Création suivante', 'Next creation')}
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
        aria-label={t(
          'Galerie des créations phares Ophtalmic',
          'Gallery of Ophtalmic signature creations'
        )}
      >
        <div className="sig-gallery-track">
          {signaturePieces.map((piece) => (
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

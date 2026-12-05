import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  MEDIA_CATEGORIES,
  OFFICIAL_VIDEOS,
  type MediaCategory,
  type OfficialVideo,
} from '../data/medias';

interface MediasVideosPageProps {
  onNavigateTo: (selector: string) => void;
}

function getCircularOffset(index: number, active: number, total: number): number {
  if (total <= 1) return 0;
  let diff = index - active;
  const half = total / 2;
  if (diff > half) diff -= total;
  if (diff < -half) diff += total;
  return diff;
}

export function MediasVideosPage({ onNavigateTo }: MediasVideosPageProps) {
  const [activeCategory, setActiveCategory] = useState<MediaCategory>('Toutes');
  const [activeIdx, setActiveIdx] = useState(0);
  const [activeVideo, setActiveVideo] = useState<OfficialVideo | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffsetPx, setDragOffsetPx] = useState(0);

  const dragStartXRef = useRef<number | null>(null);
  const dragDeltaRef = useRef(0);
  const didDragRef = useRef(false);
  const wheelLockRef = useRef(0);

  const filteredVideos = useMemo(() => {
    if (activeCategory === 'Toutes') return OFFICIAL_VIDEOS;
    return OFFICIAL_VIDEOS.filter((v) => v.category === activeCategory);
  }, [activeCategory]);

  const total = filteredVideos.length;
  const safeActiveIdx = total > 0 ? ((activeIdx % total) + total) % total : 0;

  const stepCarousel = useCallback(
    (delta: number) => {
      if (total <= 1) return;
      setActiveIdx((prev) => (((prev + delta) % total) + total) % total);
    },
    [total]
  );

  const handleSelectCategory = (cat: MediaCategory) => {
    setActiveCategory(cat);
    setActiveIdx(0);
  };

  // Keyboard navigation for both Lightbox and Carousel
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (activeVideo) {
        if (e.key === 'Escape') {
          setActiveVideo(null);
        } else if (e.key === 'ArrowRight') {
          const idx = OFFICIAL_VIDEOS.findIndex((v) => v.id === activeVideo.id);
          setActiveVideo(OFFICIAL_VIDEOS[(idx + 1) % OFFICIAL_VIDEOS.length]);
        } else if (e.key === 'ArrowLeft') {
          const idx = OFFICIAL_VIDEOS.findIndex((v) => v.id === activeVideo.id);
          setActiveVideo(
            OFFICIAL_VIDEOS[(idx - 1 + OFFICIAL_VIDEOS.length) % OFFICIAL_VIDEOS.length]
          );
        }
        return;
      }

      if (e.key === 'ArrowRight') {
        stepCarousel(1);
      } else if (e.key === 'ArrowLeft') {
        stepCarousel(-1);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeVideo, stepCarousel]);

  // Lock body scroll when cinema modal is open
  useEffect(() => {
    if (!activeVideo) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [activeVideo]);

  const openAdjacentModal = (delta: number) => {
    if (!activeVideo) return;
    const idx = OFFICIAL_VIDEOS.findIndex((v) => v.id === activeVideo.id);
    const nextIdx = (idx + delta + OFFICIAL_VIDEOS.length) % OFFICIAL_VIDEOS.length;
    setActiveVideo(OFFICIAL_VIDEOS[nextIdx]);
  };

  // Real-time mouse / touch drag tracking on window so dragging never drops
  useEffect(() => {
    if (!isDragging) return;

    const onMove = (e: PointerEvent) => {
      if (dragStartXRef.current === null) return;
      const dx = e.clientX - dragStartXRef.current;
      dragDeltaRef.current = dx;
      if (Math.abs(dx) > 8) {
        didDragRef.current = true;
      }
      // Step continuously when dragging across multiple cards
      if (Math.abs(dx) >= 160) {
        const dir = dx < 0 ? 1 : -1;
        stepCarousel(dir);
        dragStartXRef.current = e.clientX;
        dragDeltaRef.current = 0;
        setDragOffsetPx(0);
        return;
      }
      setDragOffsetPx(dx);
    };

    const onUp = () => {
      const dx = dragDeltaRef.current;
      dragStartXRef.current = null;
      dragDeltaRef.current = 0;
      setIsDragging(false);
      setDragOffsetPx(0);

      if (Math.abs(dx) > 40) {
        stepCarousel(dx < 0 ? 1 : -1);
      }

      if (didDragRef.current) {
        window.setTimeout(() => {
          didDragRef.current = false;
        }, 120);
      }
    };

    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', onUp);
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onUp);
    };
  }, [isDragging, stepCarousel]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    if ((e.target as HTMLElement).closest('.med-stage-arrow')) return;
    dragStartXRef.current = e.clientX;
    dragDeltaRef.current = 0;
    didDragRef.current = false;
    setIsDragging(true);
    setDragOffsetPx(0);
  };

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (Math.abs(e.deltaX) <= Math.abs(e.deltaY) || Math.abs(e.deltaX) < 18) return;
    const now = Date.now();
    if (now - wheelLockRef.current < 320) return;
    wheelLockRef.current = now;
    stepCarousel(e.deltaX > 0 ? 1 : -1);
  };

  return (
    <div className="med-page">
      {/* ── ACT 1: DIRECT SCREENING ROOM HERO + 3D COVERFLOW CAROUSEL ─────── */}
      <header
        className="section-dark med-hero med-hero--carousel"
        data-header-theme="dark"
        aria-labelledby="med-catalog-heading"
      >
        <div className="med-hero-backdrop" aria-hidden="true">
          <div className="med-hero-scrim" />
        </div>

        <div className="shell med-carousel-top">
          <p className="lens-hero-kicker">La Compagnie · Médias &amp; Vidéos</p>
          <h1 id="med-catalog-heading" className="display-hero med-hero-h1 med-hero-h1--centered">
            OPHTALMIC EN VIDÉOS.
          </h1>

          <div
            className="med-filters med-filters--centered"
            role="tablist"
            aria-label="Filtrer par thématique"
          >
            {MEDIA_CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`med-filter-pill med-filter-pill--dark ${isActive ? 'is-active' : ''}`}
                  onClick={() => handleSelectCategory(cat)}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3D Stacked Coverflow Stage */}
        <div
          className={`med-stage-wrap med-stage-wrap--dark ${isDragging ? 'is-dragging' : ''}`}
          onPointerDown={handlePointerDown}
          onWheel={handleWheel}
        >
          <button
            type="button"
            className="med-stage-arrow med-stage-arrow--dark med-stage-arrow--prev"
            onClick={() => stepCarousel(-1)}
            aria-label="Vidéo précédente"
          >
            ←
          </button>

          <div
            className="med-stage-viewport"
            style={{ transform: dragOffsetPx ? `translate3d(${dragOffsetPx * 0.45}px, 0, 0)` : undefined }}
          >
            {filteredVideos.map((video, idx) => {
              const offset = getCircularOffset(idx, safeActiveIdx, total);
              const absOffset = Math.abs(offset);
              const isVisible = absOffset <= 2;
              const isCenter = offset === 0;

              let slotClass = 'med-slide--hidden';
              if (offset === 0) slotClass = 'med-slide--center';
              else if (offset === -1) slotClass = 'med-slide--left-1';
              else if (offset === 1) slotClass = 'med-slide--right-1';
              else if (offset === -2) slotClass = 'med-slide--left-2';
              else if (offset === 2) slotClass = 'med-slide--right-2';
              else if (offset < -2) slotClass = 'med-slide--far-left';
              else if (offset > 2) slotClass = 'med-slide--far-right';

              return (
                <article
                  key={video.id}
                  className={`med-slide ${slotClass}`}
                  aria-hidden={!isVisible}
                >
                  <button
                    type="button"
                    tabIndex={isVisible ? 0 : -1}
                    className="med-slide-btn"
                    onClick={() => {
                      if (didDragRef.current) return;
                      if (isCenter) {
                        setActiveVideo(video);
                      } else {
                        setActiveIdx(idx);
                      }
                    }}
                    aria-label={
                      isCenter
                        ? `Lire la vidéo : ${video.title}`
                        : `Afficher la vidéo : ${video.title}`
                    }
                  >
                    <img
                      src={video.thumbnail}
                      alt={video.title}
                      loading={isCenter ? 'eager' : 'lazy'}
                      decoding="async"
                      draggable={false}
                    />
                    <div className="med-slide-scrim" aria-hidden="true" />

                    {/* Top index & tag */}
                    <div className="med-slide-top">
                      <span className="med-slide-badge">
                        {video.index} · {video.tag}
                      </span>
                    </div>

                    {/* Center Play Orb */}
                    <span
                      className={`med-slide-play ${isCenter ? 'is-center' : ''}`}
                      aria-hidden="true"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        width={isCenter ? '22' : '15'}
                        height={isCenter ? '22' : '15'}
                        fill="currentColor"
                      >
                        <path d="M8 5.14v13.72a1 1 0 0 0 1.53.85l11.02-6.86a1 1 0 0 0 0-1.7L9.53 4.29A1 1 0 0 0 8 5.14z" />
                      </svg>
                    </span>

                    {/* Bottom editorial caption */}
                    <div className="med-slide-bottom">
                      <h2 className="med-slide-title">{video.title}</h2>
                      {isCenter && <p className="med-slide-summary">{video.summary}</p>}
                    </div>
                  </button>
                </article>
              );
            })}
          </div>

          <button
            type="button"
            className="med-stage-arrow med-stage-arrow--dark med-stage-arrow--next"
            onClick={() => stepCarousel(1)}
            aria-label="Vidéo suivante"
          >
            →
          </button>
        </div>
      </header>

      {/* ── ACT 2: YOUTUBE CHANNEL CLOSING BAND (IVORY) ───────────────────── */}
      <section className="section-ivory med-youtube-band med-youtube-band--ivory" data-header-theme="light">
        <div className="shell med-youtube-inner">
          <p className="eyebrow eyebrow--light">
            <span className="eyebrow-rule" />
            Chaîne officielle YouTube
          </p>
          <h2 className="med-youtube-title med-youtube-title--dark">
            Suivez toute l’actualité
            <br />
            <em>en images.</em>
          </h2>
          <p className="med-youtube-copy med-youtube-copy--dark">
            Retrouvez l’intégralité de nos tutoriels, démonstrations produits et reportages sur la
            chaîne YouTube officielle d’Ophtalmic Compagnie.
          </p>
          <div className="med-youtube-actions">
            <a
              href="https://www.youtube.com/c/ophtalmiccompagnie"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-lux btn-lux-dark"
            >
              Ouvrir la chaîne YouTube <span aria-hidden="true">↗</span>
            </a>
            <button
              type="button"
              className="btn-lux btn-lux-ghost-dark"
              onClick={() => onNavigateTo('/actualites')}
            >
              Lire nos actualités <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>
      </section>

      {/* ── CINEMA LIGHTBOX MODAL ─────────────────────────────────────────── */}
      {activeVideo && (
        <div
          className="med-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={activeVideo.title}
          onClick={() => setActiveVideo(null)}
        >
          <div className="med-lightbox-panel" onClick={(e) => e.stopPropagation()}>
            <div className="med-lightbox-bar">
              <div className="med-lightbox-info">
                <span className="med-lightbox-tag">
                  {activeVideo.index} · {activeVideo.tag}
                </span>
                <h2 className="med-lightbox-title">{activeVideo.title}</h2>
              </div>

              <div className="med-lightbox-controls">
                <button
                  type="button"
                  className="med-lightbox-nav"
                  onClick={() => openAdjacentModal(-1)}
                  aria-label="Vidéo précédente"
                >
                  ←
                </button>
                <button
                  type="button"
                  className="med-lightbox-nav"
                  onClick={() => openAdjacentModal(1)}
                  aria-label="Vidéo suivante"
                >
                  →
                </button>
                <button
                  type="button"
                  className="med-lightbox-close"
                  onClick={() => setActiveVideo(null)}
                  aria-label="Fermer la vidéo"
                >
                  Fermer ✕
                </button>
              </div>
            </div>

            <div className="med-lightbox-frame">
              <iframe
                key={activeVideo.youtubeId}
                src={`https://www.youtube.com/embed/${activeVideo.youtubeId}?autoplay=1&rel=0`}
                title={activeVideo.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

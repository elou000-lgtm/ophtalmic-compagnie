import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  MEDIA_CATEGORIES,
  OFFICIAL_VIDEOS,
  type MediaCategory,
  type OfficialVideo,
} from '../data/medias';

gsap.registerPlugin(ScrollTrigger);

interface MediasVideosPageProps {
  onNavigateTo: (selector: string) => void;
}

export function MediasVideosPage({ onNavigateTo }: MediasVideosPageProps) {
  const [activeCategory, setActiveCategory] = useState<MediaCategory>('Toutes');
  const [activeVideo, setActiveVideo] = useState<OfficialVideo | null>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const featuredVideo = OFFICIAL_VIDEOS[0];

  const filteredVideos = useMemo(() => {
    if (activeCategory === 'Toutes') return OFFICIAL_VIDEOS;
    return OFFICIAL_VIDEOS.filter((v) => v.category === activeCategory);
  }, [activeCategory]);

  // Lock body scroll and listen for Escape / arrows when cinema modal is open
  useEffect(() => {
    if (!activeVideo) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveVideo(null);
      } else if (e.key === 'ArrowRight') {
        const idx = OFFICIAL_VIDEOS.findIndex((v) => v.id === activeVideo.id);
        setActiveVideo(OFFICIAL_VIDEOS[(idx + 1) % OFFICIAL_VIDEOS.length]);
      } else if (e.key === 'ArrowLeft') {
        const idx = OFFICIAL_VIDEOS.findIndex((v) => v.id === activeVideo.id);
        setActiveVideo(OFFICIAL_VIDEOS[(idx - 1 + OFFICIAL_VIDEOS.length) % OFFICIAL_VIDEOS.length]);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeVideo]);

  // Subtle staggered reveal on category change
  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const cards = grid.querySelectorAll<HTMLElement>('.med-card');
    if (!cards.length) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        cards,
        { y: 26, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.06,
          ease: 'power3.out',
          clearProps: 'transform',
        }
      );
    }, grid);

    return () => ctx.revert();
  }, [activeCategory]);

  const openAdjacent = (delta: number) => {
    if (!activeVideo) return;
    const idx = OFFICIAL_VIDEOS.findIndex((v) => v.id === activeVideo.id);
    const nextIdx = (idx + delta + OFFICIAL_VIDEOS.length) % OFFICIAL_VIDEOS.length;
    setActiveVideo(OFFICIAL_VIDEOS[nextIdx]);
  };

  return (
    <div className="med-page">
      {/* ── ACT 1: OBSIDIAN SCREENING ROOM HERO ───────────────────────────── */}
      <header className="section-dark med-hero" data-header-theme="dark">
        <div className="med-hero-backdrop" aria-hidden="true">
          <img src={featuredVideo.thumbnail} alt="" loading="eager" decoding="async" />
          <div className="med-hero-scrim" />
        </div>

        <div className="shell med-hero-shell">
          <div className="med-hero-intro">
            <p className="lens-hero-kicker">La Compagnie · Médias &amp; Vidéos</p>
            <h1 className="display-hero med-hero-h1">
              OPHTALMIC
              <br />
              <span className="med-hero-nowrap">EN VIDÉOS.</span>
            </h1>
            <p className="med-hero-lead">
              Reportages salons, innovations optiques, contactologie et conseils d’experts :
              retrouvez les films officiels d’Ophtalmic Compagnie.
            </p>
          </div>

          <button
            type="button"
            className="med-featured-stage"
            onClick={() => setActiveVideo(featuredVideo)}
            aria-label={`Lire la vidéo : ${featuredVideo.title}`}
          >
            <div className="med-featured-media">
              <img
                src={featuredVideo.thumbnail}
                alt={featuredVideo.title}
                loading="eager"
                decoding="async"
              />
              <div className="med-featured-vignette" aria-hidden="true" />
              <span className="med-play-orb med-play-orb--lg" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
                  <path d="M8 5.14v13.72a1 1 0 0 0 1.53.85l11.02-6.86a1 1 0 0 0 0-1.7L9.53 4.29A1 1 0 0 0 8 5.14z" />
                </svg>
              </span>
            </div>

            <div className="med-featured-caption">
              <div className="med-featured-meta">
                <span className="med-pill">À la une</span>
                <span className="med-meta-sep" aria-hidden="true">·</span>
                <span>{featuredVideo.tag}</span>
              </div>
              <h2 className="med-featured-title">{featuredVideo.title}</h2>
              <span className="med-watch-cta">
                Regarder le reportage <span aria-hidden="true">→</span>
              </span>
            </div>
          </button>
        </div>
      </header>

      {/* ── ACT 2: CURATED VIDEO CATALOG (IVORY) ──────────────────────────── */}
      <section
        className="section-ivory med-gallery-section"
        data-header-theme="light"
        aria-labelledby="med-catalog-heading"
      >
        <div className="shell">
          <div className="med-toolbar">
            <div>
              <p className="eyebrow eyebrow--light">
                <span className="eyebrow-rule" />
                Médiathèque officielle · {filteredVideos.length} film
                {filteredVideos.length > 1 ? 's' : ''}
              </p>
              <h2 id="med-catalog-heading" className="med-section-title">
                Toutes nos <em>vidéos.</em>
              </h2>
            </div>

            <div className="med-filters" role="tablist" aria-label="Filtrer par thématique">
              {MEDIA_CATEGORIES.map((cat) => {
                const isActive = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`med-filter-btn ${isActive ? 'is-active' : ''}`}
                    onClick={() => setActiveCategory(cat)}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          <div ref={gridRef} className="med-grid">
            {filteredVideos.map((video) => (
              <article key={video.id} className="med-card">
                <button
                  type="button"
                  className="med-card-trigger"
                  onClick={() => setActiveVideo(video)}
                  aria-label={`Lire la vidéo : ${video.title}`}
                >
                  <div className="med-card-media">
                    <img
                      src={video.thumbnail}
                      alt={video.title}
                      loading="lazy"
                      decoding="async"
                    />
                    <div className="med-card-overlay" aria-hidden="true" />
                    <span className="med-play-orb" aria-hidden="true">
                      <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
                        <path d="M8 5.14v13.72a1 1 0 0 0 1.53.85l11.02-6.86a1 1 0 0 0 0-1.7L9.53 4.29A1 1 0 0 0 8 5.14z" />
                      </svg>
                    </span>
                  </div>

                  <div className="med-card-body">
                    <div className="med-card-meta">
                      <span className="med-card-index">{video.index}</span>
                      <span className="med-meta-sep" aria-hidden="true">·</span>
                      <span>{video.tag}</span>
                    </div>
                    <h3 className="med-card-title">{video.title}</h3>
                    <p className="med-card-summary">{video.summary}</p>
                    <span className="med-card-cta">
                      Regarder <span className="med-card-arrow" aria-hidden="true">→</span>
                    </span>
                  </div>
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── ACT 3: YOUTUBE CHANNEL CLOSING BAND ───────────────────────────── */}
      <section className="section-dark med-youtube-band" data-header-theme="dark">
        <div className="shell med-youtube-inner">
          <p className="eyebrow">
            <span className="eyebrow-rule" />
            Chaîne officielle YouTube
          </p>
          <h2 className="med-youtube-title">
            Suivez toute l’actualité <em>en images.</em>
          </h2>
          <p className="med-youtube-copy">
            Retrouvez l’intégralité de nos tutoriels, démonstrations produits et reportages sur la
            chaîne YouTube officielle d’Ophtalmic Compagnie.
          </p>
          <div className="med-youtube-actions">
            <a
              href="https://www.youtube.com/c/ophtalmiccompagnie"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-solid-light"
            >
              Ouvrir la chaîne YouTube <span aria-hidden="true">↗</span>
            </a>
            <button
              type="button"
              className="btn-ghost-light"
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
                  onClick={() => openAdjacent(-1)}
                  aria-label="Vidéo précédente"
                >
                  ←
                </button>
                <button
                  type="button"
                  className="med-lightbox-nav"
                  onClick={() => openAdjacent(1)}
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

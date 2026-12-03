import { useEffect, useState } from 'react';
import { NEWS_ARTICLES, type NewsArticle } from '../data/actualites';

interface ArticleDetailPageProps {
  article: NewsArticle;
  onNavigateBack: () => void;
  onOpenArticle: (slug: string) => void;
}

export function ArticleDetailPage({
  article,
  onNavigateBack,
  onOpenArticle,
}: ArticleDetailPageProps) {
  const [readProgress, setReadProgress] = useState(0);
  const [copied, setCopied] = useState(false);

  // Live reading progress bar synchronized with scroll
  useEffect(() => {
    const onScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setReadProgress(0);
        return;
      }
      setReadProgress(Math.max(0, Math.min(1, window.scrollY / docHeight)));
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [article.slug]);

  const currentIdx = NEWS_ARTICLES.findIndex((a) => a.slug === article.slug);
  const prevArticle = currentIdx > 0 ? NEWS_ARTICLES[currentIdx - 1] : null;
  const nextArticle =
    currentIdx >= 0 && currentIdx < NEWS_ARTICLES.length - 1
      ? NEWS_ARTICLES[currentIdx + 1]
      : null;

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback ignored silently
    }
  };

  return (
    <article className="article-page" aria-labelledby="article-page-title">
      {/* Ultra-fine 2px reading progress bar */}
      <div className="article-progress-track" aria-hidden="true">
        <span
          className="article-progress-fill"
          style={{ transform: `scaleX(${readProgress})` }}
        />
      </div>

      {/* ── CINEMATIC DARK EDITORIAL HEADER ─────────────────────────────── */}
      <header className="section-dark article-hero" data-header-theme="dark">
        <div className="shell article-hero-inner">
          <div className="article-back-row">
            <button
              type="button"
              className="article-back-btn"
              onClick={onNavigateBack}
            >
              <span aria-hidden="true">←</span>
              <span>Toutes les actualités</span>
            </button>

            <div className="news-meta-line">
              <span>{article.tag}</span>
              <span aria-hidden="true">·</span>
              <time dateTime={article.isoDate}>{article.date}</time>
              <span aria-hidden="true">·</span>
              <span>{article.readTime}</span>
            </div>
          </div>

          <h1 id="article-page-title" className="article-hero-title">
            {article.title}
          </h1>

          <p className="article-hero-excerpt">{article.excerpt}</p>
        </div>
      </header>

      {/* ── FULL-BLEED CINEMASCOPE MEDIA OVERLAPPING DARK -> WHITE ──────── */}
      <div className="article-media-band">
        <div className="shell">
          <figure className="article-hero-frame">
            {article.video ? (
              <video
                src={article.video}
                poster={article.poster}
                autoPlay
                muted
                loop
                playsInline
                className="article-hero-video"
                aria-label={article.imageAlt}
              />
            ) : (
              <img
                src={article.image}
                alt={article.imageAlt}
                style={
                  article.imagePosition
                    ? { objectPosition: article.imagePosition }
                    : undefined
                }
                loading="eager"
                decoding="async"
              />
            )}
          </figure>
        </div>
      </div>

      {/* ── EDITORIAL MAGAZINE BODY ON LUMINOUS WHITE ───────────────────── */}
      <section className="section-white article-body-section" data-header-theme="light">
        <div className="shell article-body-grid">
          {/* Left Sticky Metadata & Share Column */}
          <aside className="article-aside">
            <div className="article-aside-sticky">
              <div className="article-aside-item">
                <span className="article-aside-label">Publication</span>
                <time dateTime={article.isoDate} className="article-aside-val">
                  {article.date}
                </time>
              </div>

              <div className="article-aside-item">
                <span className="article-aside-label">Rubrique</span>
                <span className="article-aside-val">{article.tag}</span>
              </div>

              <div className="article-aside-item">
                <span className="article-aside-label">Lecture</span>
                <span className="article-aside-val">{article.readTime}</span>
              </div>

              <div className="article-aside-actions">
                <button
                  type="button"
                  className="article-share-btn"
                  onClick={handleCopyLink}
                >
                  {copied ? 'Lien copié ✓' : 'Partager l’article'}
                </button>
              </div>
            </div>
          </aside>

          {/* Main Editorial Column — Exact Official Full Article Text */}
          <div className="article-prose">
            {article.paragraphs.map((p, i) => {
              const isLegalNote =
                p.startsWith('*') ||
                p.includes('dispositif médical') ||
                p.includes('dispositifs médicaux') ||
                p.includes('RCS Bobigny');

              return (
                <p
                  key={i}
                  className={
                    isLegalNote
                      ? 'article-legal-note'
                      : i === 0
                        ? 'article-paragraph article-paragraph--lead'
                        : 'article-paragraph'
                  }
                >
                  {p}
                </p>
              );
            })}

            <div className="article-official-bar">
              <a
                href="https://www.ophtalmic-espace.fr/EspaceClient/"
                target="_blank"
                rel="noopener noreferrer"
                className="cta-luxury cta-luxury--dark"
              >
                <span>Accéder à E-SPACE Client</span>
                <span className="cta-arrow" aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── PREVIOUS / NEXT EDITORIAL NAVIGATION ────────────────────────── */}
      <section className="section-ivory article-next-section" aria-label="Autres actualités">
        <div className="shell">
          <div className="article-next-head">
            <p className="eyebrow eyebrow--light">
              <span className="eyebrow-rule" />
              Continuer la lecture
            </p>
            <button
              type="button"
              className="link-editorial"
              onClick={onNavigateBack}
            >
              <span>Retour aux actualités</span>
              <span className="arrow-icon" aria-hidden="true">→</span>
            </button>
          </div>

          <div className="article-next-grid">
            {prevArticle && (
              <button
                type="button"
                className="article-next-card"
                onClick={() => onOpenArticle(prevArticle.slug)}
              >
                <span className="article-next-dir">← Article précédent</span>
                <span className="article-next-title">{prevArticle.title}</span>
                <span className="article-next-meta">
                  {prevArticle.tag} · {prevArticle.date}
                </span>
              </button>
            )}

            {nextArticle && (
              <button
                type="button"
                className="article-next-card article-next-card--right"
                onClick={() => onOpenArticle(nextArticle.slug)}
              >
                <span className="article-next-dir">Article suivant →</span>
                <span className="article-next-title">{nextArticle.title}</span>
                <span className="article-next-meta">
                  {nextArticle.tag} · {nextArticle.date}
                </span>
              </button>
            )}
          </div>
        </div>
      </section>
    </article>
  );
}

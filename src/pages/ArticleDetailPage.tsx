import { useEffect, useState } from 'react';
import { getArticleBySlug, getArticles, type NewsArticle } from '../data/actualites';
import { useLocale } from '../i18n/LocaleContext';

interface ArticleDetailPageProps {
  article: NewsArticle;
  onNavigateBack: () => void;
  onOpenArticle: (slug: string) => void;
  onNavigateTo?: (selector: string) => void;
}

export function ArticleDetailPage({
  article,
  onNavigateBack,
  onOpenArticle,
  onNavigateTo,
}: ArticleDetailPageProps) {
  const { locale, t } = useLocale();
  const [readProgress, setReadProgress] = useState(0);
  const [copied, setCopied] = useState(false);

  const articles = getArticles(locale);
  const currentArticle = getArticleBySlug(article.slug, locale) ?? article;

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
  }, [currentArticle.slug]);

  const currentIdx = articles.findIndex((a) => a.slug === currentArticle.slug);
  const prevArticle = currentIdx > 0 ? articles[currentIdx - 1] : null;
  const nextArticle =
    currentIdx >= 0 && currentIdx < articles.length - 1
      ? articles[currentIdx + 1]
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

  const shareUrl =
    typeof window !== 'undefined'
      ? window.location.href
      : `https://www.ophtalmic-compagnie.fr/actualites/${currentArticle.slug}`;
  const whatsappShareHref = `https://wa.me/?text=${encodeURIComponent(
    `${currentArticle.title} — Ophtalmic Compagnie\n${shareUrl}`
  )}`;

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
              <span>{t('Toutes les actualités', 'All news')}</span>
            </button>

            <div className="news-meta-line">
              <span>{currentArticle.tag}</span>
              <span aria-hidden="true">·</span>
              <time dateTime={currentArticle.isoDate}>{currentArticle.date}</time>
              <span aria-hidden="true">·</span>
              <span>{currentArticle.readTime}</span>
            </div>
          </div>

          <h1 id="article-page-title" className="article-hero-title">
            {currentArticle.title}
          </h1>

          <p className="article-hero-excerpt">{currentArticle.excerpt}</p>
        </div>
      </header>

      {/* ── FULL-BLEED CINEMASCOPE MEDIA OVERLAPPING DARK -> WHITE ──────── */}
      <div className="article-media-band">
        <div className="shell">
          <figure className="article-hero-frame">
            {currentArticle.video ? (
              <video
                src={currentArticle.video}
                poster={currentArticle.poster}
                autoPlay
                muted
                loop
                playsInline
                className="article-hero-video"
                aria-label={currentArticle.imageAlt}
              />
            ) : (
              <img
                src={currentArticle.image}
                alt={currentArticle.imageAlt}
                style={
                  currentArticle.imagePosition
                    ? { objectPosition: currentArticle.imagePosition }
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
                <span className="article-aside-label">{t('Publication', 'Published')}</span>
                <time dateTime={currentArticle.isoDate} className="article-aside-val">
                  {currentArticle.date}
                </time>
              </div>

              <div className="article-aside-item">
                <span className="article-aside-label">{t('Rubrique', 'Section')}</span>
                <span className="article-aside-val">{currentArticle.tag}</span>
              </div>

              <div className="article-aside-item">
                <span className="article-aside-label">{t('Lecture', 'Reading time')}</span>
                <span className="article-aside-val">{currentArticle.readTime}</span>
              </div>

              <div className="article-aside-actions">
                <a
                  href={whatsappShareHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="article-share-btn article-share-btn--whatsapp"
                  aria-label={t(
                    'Partager cet article sur WhatsApp',
                    'Share this article on WhatsApp'
                  )}
                >
                  <svg
                    className="article-share-icon"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2zm0 18.15c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.18 8.18 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24 2.2 0 4.27.86 5.82 2.42a8.183 8.183 0 0 1 2.41 5.83c.02 4.54-3.68 8.23-8.22 8.23zm4.52-6.16c-.25-.12-1.47-.72-1.7-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.12-.15.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.23.25-.87.85-.87 2.07s.89 2.4 1.01 2.56c.12.17 1.75 2.67 4.24 3.75.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.15-1.18-.06-.1-.23-.16-.48-.29z" />
                  </svg>
                  <span>{t('Partager sur WhatsApp', 'Share on WhatsApp')}</span>
                </a>

                <button
                  type="button"
                  className="article-share-btn"
                  onClick={handleCopyLink}
                >
                  {copied ? t('Lien copié ✓', 'Link copied ✓') : t('Copier le lien', 'Copy link')}
                </button>
              </div>
            </div>
          </aside>

          {/* Main Editorial Column — Exact Official Full Article Text */}
          <div className="article-prose">
            {currentArticle.paragraphs.map((p, i) => {
              const isLegalNote =
                p.startsWith('*') ||
                p.includes('dispositif médical') ||
                p.includes('dispositifs médicaux') ||
                p.includes('medical device') ||
                p.includes('medical devices') ||
                p.includes('Medical Device') ||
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

            <div className="article-official-bar" style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
              {currentArticle.slug.includes('dynami') && (
                <a
                  href="/verres-et-montures/dynami-osm"
                  className="cta-luxury cta-luxury--dark"
                  onClick={(e) => {
                    if (onNavigateTo) {
                      e.preventDefault();
                      onNavigateTo('/verres-et-montures/dynami-osm');
                    }
                  }}
                >
                  <span>{t('Découvrir Ophtalmic Dynami OSM', 'Discover Ophtalmic Dynami OSM')}</span>
                  <span className="cta-arrow" aria-hidden="true">→</span>
                </a>
              )}
              <a
                href="https://www.ophtalmic-espace.fr/EspaceClient/"
                target="_blank"
                rel="noopener noreferrer"
                className="cta-luxury cta-luxury--dark"
              >
                <span>{t('Accéder à E-SPACE', 'Access E-SPACE')}</span>
                <span className="cta-arrow" aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── PREVIOUS / NEXT EDITORIAL NAVIGATION ────────────────────────── */}
      <section className="section-ivory article-next-section" aria-label={t('Autres actualités', 'More news')}>
        <div className="shell">
          <div className="article-next-head">
            <p className="eyebrow eyebrow--light">
              <span className="eyebrow-rule" />
              {t('Continuer la lecture', 'Continue reading')}
            </p>
            <button
              type="button"
              className="link-editorial"
              onClick={onNavigateBack}
            >
              <span>{t('Retour aux actualités', 'Back to news')}</span>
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
                <span className="article-next-dir">{t('← Article précédent', '← Previous article')}</span>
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
                <span className="article-next-dir">{t('Article suivant →', 'Next article →')}</span>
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

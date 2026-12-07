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
                <button
                  type="button"
                  className="article-share-btn"
                  onClick={handleCopyLink}
                >
                  {copied ? t('Lien copié ✓', 'Link copied ✓') : t('Partager l’article', 'Share article')}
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
                <span>{t('Accéder à E-SPACE Client', 'Access E-SPACE Client')}</span>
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

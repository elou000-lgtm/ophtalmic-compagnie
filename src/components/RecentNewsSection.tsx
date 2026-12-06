import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { getArticles } from '../data/actualites';
import { useLocale } from '../i18n/LocaleContext';

gsap.registerPlugin(ScrollTrigger);

interface RecentNewsSectionProps {
  onOpenArticle: (slug: string) => void;
  onNavigateTo: (selector: string) => void;
}

export function RecentNewsSection({ onOpenArticle, onNavigateTo }: RecentNewsSectionProps) {
  const { locale, t } = useLocale();
  const recentArticles = getArticles(locale).slice(0, 3);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const cards = section.querySelectorAll<HTMLElement>('.home-news-card');
    if (!cards.length) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        cards,
        { y: 36, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.12,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: section,
            start: 'top 82%',
            once: true,
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="actualites-recentes"
      ref={sectionRef}
      data-header-theme="light"
      className="section-ivory home-news-section"
      aria-labelledby="home-news-heading"
    >
      <div className="shell">
        <div className="home-news-header">
          <div>
            <p className="eyebrow eyebrow--light">
              <span className="eyebrow-rule" />
              {t('Actualités · Journal de la Compagnie', 'News · Company Journal')}
            </p>
            <h2 id="home-news-heading" className="home-news-title">
              {t(
                <>
                  Nouveautés &amp; <em>rendez-vous.</em>
                </>,
                <>
                  News &amp; <em>highlights.</em>
                </>
              )}
            </h2>
          </div>

          <button
            type="button"
            className="home-news-all-btn"
            onClick={() => onNavigateTo('/actualites')}
          >
            {t('Toutes les actualités', 'All news')} <span aria-hidden="true">→</span>
          </button>
        </div>

        <div className="home-news-grid">
          {recentArticles.map((article) => (
            <article key={article.id} className="home-news-card">
              <button
                type="button"
                className="home-news-card-trigger"
                onClick={() => onOpenArticle(article.slug)}
              >
                <div className="home-news-media">
                  <img
                    src={article.image}
                    alt={article.imageAlt}
                    style={article.imagePosition ? { objectPosition: article.imagePosition } : undefined}
                    loading="lazy"
                    decoding="async"
                  />
                </div>

                <div className="home-news-body">
                  <div className="home-news-meta">
                    <span className="home-news-tag">{article.tag}</span>
                    <span className="home-news-dot" aria-hidden="true">·</span>
                    <time dateTime={article.isoDate}>{article.date}</time>
                  </div>

                  <h3 className="home-news-card-title">{article.title}</h3>
                  <p className="home-news-excerpt">{article.excerpt}</p>

                  <span className="home-news-read">
                    {t('Lire l’article', 'Read article')}{' '}
                    <span className="home-news-arrow" aria-hidden="true">→</span>
                  </span>
                </div>
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

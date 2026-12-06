import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { siteUrl } from '../data/ophtalmic';
import { useLocale } from '../i18n/LocaleContext';

gsap.registerPlugin(ScrollTrigger);

export function LaboratoryFullSection() {
  const { t } = useLocale();
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const video = videoRef.current;
    if (!section) return;

    const io = new IntersectionObserver(
      (entries) => {
        if (!video) return;
        const visible = entries.some((e) => e.isIntersecting);
        if (visible) {
          void video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { rootMargin: '200px 0px' }
    );
    io.observe(section);

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const media = section.querySelector<HTMLElement>('.lab-full-img');
      if (media) {
        gsap.fromTo(
          media,
          { scale: 1.12, yPercent: -5 },
          {
            scale: 1.0,
            yPercent: 5,
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.75,
            },
          }
        );
      }
    });

    return () => {
      io.disconnect();
      mm.revert();
    };
  }, []);

  return (
    <section
      id="laboratoire"
      ref={sectionRef}
      data-header-theme="dark"
      className="section-dark lab-full-section"
      aria-labelledby="lab-full-heading"
    >
      {/* Full-Width Panoramic Laboratory Background Video */}
      <div className="lab-full-media" aria-hidden="true">
        <video
          ref={videoRef}
          src="/videos/laboratory-bg.mp4"
          poster="/images/master/laboratory-bg-poster.jpg"
          className="lab-full-img"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
        />
        <div className="lab-full-scrim" />
        <div className="lab-full-prism-edges" />
      </div>

      {/* Editorial Architectural Overlay */}
      <div className="shell lab-full-content">
        <div className="lab-full-header reveal-fade">
          <p className="eyebrow">
            <span className="eyebrow-rule" />
            {t('Laboratoire de Villepinte · Île-de-France', 'Villepinte Laboratory · Île-de-France')}
          </p>
          <h2 id="lab-full-heading" className="lab-full-title">
            {t(
              <>
                La métrologie optique,
                <br />
                au service de chaque <em>micron.</em>
              </>,
              <>
                Optical metrology,
                <br />
                down to every single <em>micron.</em>
              </>
            )}
          </h2>
        </div>

        <div className="lab-full-footer reveal-fade">
          <div className="lab-full-specs">
            <div className="lab-full-spec">
              <span className="lab-full-spec-val">AFNOR Cert. 83956</span>
              <span className="lab-full-spec-label">Origine France Garantie</span>
            </div>
            <div className="lab-full-spec">
              <span className="lab-full-spec-val">Freeform</span>
              <span className="lab-full-spec-label">
                {t('Surfaçage numérique point par point', 'Point-by-point digital surfacing')}
              </span>
            </div>
            <div className="lab-full-spec">
              <span className="lab-full-spec-val">
                {t('Contrôle unitaire', 'Unit-by-unit inspection')}
              </span>
              <span className="lab-full-spec-label">
                {t('Métrologie & traitements haute précision', 'Metrology & high-precision coatings')}
              </span>
            </div>
          </div>

          <a
            href={siteUrl('/L-entreprise/Savoir-faire/')}
            target="_blank"
            rel="noopener noreferrer"
            className="link-editorial lab-full-cta"
          >
            <span>{t('Découvrir le laboratoire', 'Discover the laboratory')}</span>
            <span className="arrow-icon" aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </section>
  );
}

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { getFrenchExpertiseFacts } from '../data/ophtalmic';
import { useLocale } from '../i18n/LocaleContext';
import { ObsidianCloudTransition } from './ObsidianCloudTransition';

gsap.registerPlugin(ScrollTrigger);

interface FrenchExpertiseProps {
  onNavigateTo?: (selector: string) => void;
}

export function FrenchExpertise({ onNavigateTo }: FrenchExpertiseProps) {
  const { locale, t } = useLocale();
  const frenchExpertiseFacts = getFrenchExpertiseFacts(locale);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      // Floating Craftsmanship Plate
      const plateA = section.querySelector<HTMLElement>('.atelier-plate--primary');
      if (plateA) {
        gsap.fromTo(
          plateA,
          { y: 65 },
          {
            y: -50,
            ease: 'none',
            scrollTrigger: {
              trigger: '.atelier-spread',
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.75,
            },
          }
        );
      }

      // Verified numeric year roll-in (1986 & 2019)
      section.querySelectorAll<HTMLElement>('[data-count-target]').forEach((el) => {
        const target = Number(el.dataset.countTarget);
        const startVal = Number(el.dataset.countStart || target - 24);
        const obj = { val: startVal };
        gsap.to(obj, {
          val: target,
          duration: 1.4,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 90%',
            once: true,
          },
          onUpdate: () => {
            el.textContent = String(Math.round(obj.val));
          },
        });
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="savoir-faire"
      ref={sectionRef}
      className="section-dark savoir-atelier-section"
      aria-labelledby="savoir-heading"
    >
      {/* Seamless 100vh WebGL2 Organic Watercolor Ink-Bloom Portal (#F7F7F5 -> #080808) */}
      <ObsidianCloudTransition onNavigateTo={onNavigateTo} />

      <div className="savoir-atelier-body" data-header-theme="dark">
        <div className="shell">
          {/* Cartier 00:17–00:18 Floating Asymmetric Craftsmanship Spread */}
          <div className="atelier-spread atelier-spread--portal">
            <div className="atelier-plate atelier-plate--primary">
              <div className="media-frame atelier-frame-lg">
                <img
                  src="/images/master/visual-04-manufacturing.webp"
                  alt={t(
                    'Usinage diamant Freeform d’un verre ophtalmique de haute précision',
                    'Freeform diamond surfacing of a high-precision ophthalmic lens'
                  )}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <p className="atelier-caption">
                {t(
                  'Unité de surfaçage numérique Freeform · Villepinte',
                  'Freeform digital surfacing unit · Villepinte'
                )}
              </p>
            </div>

            <div className="atelier-editorial-col reveal-fade">
              <p className="cartier-serif-quote">
                {t(
                  <>
                    Surfacé en Île-de-France.
                    <br />
                    Certifié <em>Origine France Garantie.</em>
                  </>,
                  <>
                    Surfaced in Île-de-France.
                    <br />
                    Certified <em>Origine France Garantie.</em>
                  </>
                )}
              </p>

              <p className="body-copy atelier-brief-copy">
                {t(
                  'Depuis 2019 à Villepinte : usinage Freeform point par point, traitements haute transparence et contrôle métrologique.',
                  'Since 2019 in Villepinte: point-by-point Freeform surfacing, high-transparency coatings and metrological inspection.'
                )}
              </p>

              <div className="atelier-editorial-footer">
                <div className="savoir-badge-ofg">
                  <img
                    src="/images/brand/origine-france-garantie.png"
                    alt={t(
                      'Label Origine France Garantie',
                      'Origine France Garantie certification mark'
                    )}
                    className="savoir-badge-logo"
                    loading="lazy"
                  />
                  <div className="savoir-badge-text">
                    <span className="savoir-badge-title">Origine France Garantie</span>
                    <span className="savoir-badge-sub">
                      {t(
                        'Certification AFNOR 83956 · Villepinte',
                        'AFNOR Certification 83956 · Villepinte'
                      )}
                    </span>
                  </div>
                </div>

                <a
                  href="/historique"
                  className="link-editorial"
                  onClick={(e) => {
                    if (!onNavigateTo) return;
                    e.preventDefault();
                    onNavigateTo('/historique');
                  }}
                >
                  <span>{t('Découvrir notre histoire', 'Discover our heritage')}</span>
                  <span className="arrow-icon" aria-hidden="true">→</span>
                </a>
              </div>
            </div>
          </div>

          <div className="savoir-facts-grid savoir-facts-grid--atelier">
            {frenchExpertiseFacts.map((item, idx) => {
              const isNumeric = /^\d{4}$/.test(item.value);
              return (
                <div key={idx} className="savoir-fact-col reveal-fade">
                  <p
                    className="savoir-fact-value"
                    data-count-target={isNumeric ? item.value : undefined}
                    data-count-start={isNumeric ? Number(item.value) - 24 : undefined}
                  >
                    {item.value}
                  </p>
                  <h3 className="savoir-fact-label">{item.label}</h3>
                  <p className="body-copy">{item.detail}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function BrandStatement() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      // Soft-focus optical blur -> tack sharp editorial serif reveal (Cartier 00:12 -> 00:13!)
      section.querySelectorAll<HTMLElement>('.cartier-blur-reveal').forEach((el) => {
        gsap.fromTo(
          el,
          { filter: 'blur(12px)', opacity: 0.14, y: 34 },
          {
            filter: 'blur(0px)',
            opacity: 1,
            y: 0,
            ease: 'none',
            scrollTrigger: {
              trigger: el,
              start: 'top 90%',
              end: 'top 42%',
              scrub: 0.55,
            },
          }
        );
      });

      // Full-bleed macro optical strip subtle scroll scale
      const macroImg = section.querySelector<HTMLElement>('.collage-macro-img');
      if (macroImg) {
        gsap.fromTo(
          macroImg,
          { scale: 1.18, yPercent: -6 },
          {
            scale: 1.0,
            yPercent: 6,
            ease: 'none',
            scrollTrigger: {
              trigger: '.collage-macro-band',
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.7,
            },
          }
        );
      }

      // Architectural inner-image parallax inside the locked diptych frames
      section.querySelectorAll<HTMLElement>('.diptych-media-img').forEach((img, idx) => {
        gsap.fromTo(
          img,
          { scale: 1.12, yPercent: idx === 0 ? -4 : -6 },
          {
            scale: 1.01,
            yPercent: idx === 0 ? 4 : 6,
            ease: 'none',
            scrollTrigger: {
              trigger: img.closest('.diptych-panel') || '.diptych-editorial',
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.75,
            },
          }
        );
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="declaration"
      ref={sectionRef}
      data-header-theme="light"
      className="paper-canvas statement-editorial-section"
      aria-labelledby="statement-heading"
    >
      {/* Centered Soft-Focus Serif Statement */}
      <div className="shell statement-center-wrap">
        <h2 id="statement-heading" className="cartier-serif-editorial cartier-blur-reveal">
          Depuis 1986, Ophtalmic Compagnie met son expertise au service des professionnels de la{' '}
          <em>vision.</em>
        </h2>
      </div>

      {/* Full-Bleed Sculptural Optical Macro Band (Cartier 00:13–00:14) */}
      <div className="collage-macro-band">
        <img
          src="/images/master/visual-section-eye.webp"
          alt="Macrophotographie monochrome d’un regard aux reflets architecturaux"
          className="collage-macro-img"
          loading="lazy"
          decoding="async"
        />
      </div>

      {/* Architectural Editorial Diptych */}
      <div className="shell collage-spread">
        <div className="diptych-editorial">
          {/* Left Monumental Portrait Panel */}
          <figure className="diptych-panel diptych-panel--portrait">
            <div className="diptych-media-wrap">
              <img
                src="/images/master/visual-06-eyewear.webp"
                alt="Portrait éditorial monochrome portant des montures optiques d’architecture fine"
                className="diptych-media-img diptych-media-img--portrait"
                loading="lazy"
                decoding="async"
              />
              <div className="diptych-scrim" aria-hidden="true" />
            </div>

            <figcaption className="diptych-overlay">
              <div className="diptych-overlay-meta">
                <span className="diptych-index">01</span>
                <span className="diptych-kicker">Architecture optique</span>
              </div>
              <h4 className="diptych-title">L’équilibre du regard</h4>
              <p className="diptych-note">
                Justesse de la correction, pureté des montures et confort visuel façonné au millimètre.
              </p>
            </figcaption>
          </figure>

          {/* Right Curated Editorial Column: Philosophy Statement + Obsidian Contactology Specimen */}
          <div className="diptych-right-col">
            <div className="diptych-manifesto-card">
              <p className="diptych-manifesto-kicker">Deux disciplines · Une même exigence</p>
              <blockquote className="diptych-manifesto-quote">
                Du verre sur-mesure à la lentille de contact, chaque géométrie répond à la{' '}
                <em>singularité</em> d’un regard.
              </blockquote>

              <div className="diptych-specs-row">
                <div className="diptych-spec">
                  <span className="diptych-spec-label">Optique &amp; Montures</span>
                  <span className="diptych-spec-val">Verres Freeform &amp; Ophtalmic Eyewear</span>
                </div>
                <div className="diptych-spec">
                  <span className="diptych-spec-label">Contactologie</span>
                  <span className="diptych-spec-val">Haute perméabilité &amp; géométries techniques</span>
                </div>
              </div>
            </div>

            <figure className="diptych-panel diptych-panel--specimen">
              <div className="diptych-media-wrap">
                <img
                  src="/images/master/visual-07-contactology.webp"
                  alt="Lentille de contact cristalline posée sur surface miroir noire"
                  className="diptych-media-img"
                  loading="lazy"
                  decoding="async"
                />
                <div className="diptych-scrim diptych-scrim--soft" aria-hidden="true" />
              </div>

              <figcaption className="diptych-overlay">
                <div className="diptych-overlay-meta">
                  <span className="diptych-index">02</span>
                  <span className="diptych-kicker">Contactologie de précision</span>
                </div>
                <h4 className="diptych-title">Pureté physiologique</h4>
                <p className="diptych-note">
                  Biocompatibilité avancée, hydratation continue et tolérance durable au fil de la journée.
                </p>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}

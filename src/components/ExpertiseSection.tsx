import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { EXPERTISE_AREAS } from '../data/ophtalmic';

gsap.registerPlugin(ScrollTrigger);

interface ExpertiseSectionProps {
  onNavigateTo?: (selector: string) => void;
}

const MEDALLION_AURAS: Record<string, [string, string]> = {
  vision: ['240, 196, 122', '61, 148, 235'],
  contactologie: ['61, 148, 235', '126, 202, 255'],
  sante: ['168, 92, 199', '240, 196, 122'],
  ois: ['76, 112, 228', '168, 92, 199'],
};

export function ExpertiseSection({ onNavigateTo }: ExpertiseSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const activeArea = EXPERTISE_AREAS[activeIdx];

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const sunLayer = section.querySelector<HTMLElement>('.sunlit-shadow-overlay');
      if (sunLayer) {
        gsap.fromTo(
          sunLayer,
          { xPercent: -6, yPercent: -4 },
          {
            xPercent: 6,
            yPercent: 4,
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.8,
            },
          }
        );
      }

      const specimens = section.querySelectorAll<HTMLElement>('.specimen-orb-btn');
      specimens.forEach((el, idx) => {
        const offset = (idx % 2 === 0 ? 1 : -1) * 34 + (idx - 1.5) * 12;
        gsap.fromTo(
          el,
          { y: offset, opacity: 0.25 },
          {
            y: 0,
            opacity: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: '.specimens-row',
              start: 'top 92%',
              end: 'top 42%',
              scrub: 0.65,
            },
          }
        );
      });
    });

    return () => mm.revert();
  }, []);

  const titleParts = activeArea.title.replace(/^Ophtalmic\s+/i, '');

  return (
    <section
      id="metiers"
      ref={sectionRef}
      data-header-theme="light"
      className="sunlit-gallery-section"
      aria-labelledby="expertise-heading"
    >
      {/* Sculptural Diagonal Sunlit Architectural Shadow Overlay */}
      <div className="sunlit-shadow-overlay" aria-hidden="true" />

      <div className="shell sunlit-gallery-inner">
        <div className="sunlit-header">
          <p className="eyebrow eyebrow--light">
            <span className="eyebrow-rule" />
            Nos métiers · Quatre pôles d’expertise
            <span className="eyebrow-rule" />
          </p>
        </div>

        {/* 4 Sculptural Floating Optical Specimens with Brand Watercolor Aura */}
        <div
          className="specimens-row"
          role="tablist"
          aria-label="Sélectionner un pôle d’expertise Ophtalmic"
        >
          {EXPERTISE_AREAS.map((area, idx) => {
            const isSelected = activeIdx === idx;
            const sizeClass =
              idx === 1 || idx === 2 ? 'specimen-orb--mid' : 'specimen-orb--edge';
            const [auraRgb, auraRgb2] = MEDALLION_AURAS[area.id] ?? [
              '61, 148, 235',
              '168, 92, 199',
            ];

            return (
              <button
                key={area.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                className={`specimen-orb-btn ${sizeClass} ${isSelected ? 'is-active' : ''}`}
                style={
                  {
                    '--specimen-aura': auraRgb,
                    '--specimen-aura-2': auraRgb2,
                  } as React.CSSProperties
                }
                onMouseEnter={() => setActiveIdx(idx)}
                onClick={() => setActiveIdx(idx)}
              >
                <span className="specimen-aura" aria-hidden="true" />
                <span className="specimen-shadow" aria-hidden="true" />
                <span className="specimen-ring">
                  <img
                    src={area.specimenImage ?? area.image}
                    alt={area.imageAlt}
                    className="specimen-img"
                    style={
                      area.specimenPosition
                        ? { objectPosition: area.specimenPosition }
                        : undefined
                    }
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="specimen-glint" aria-hidden="true" />
                </span>
                <span className="specimen-index">{area.index}</span>
                <span className="specimen-short-label">
                  {area.id === 'ois'
                    ? 'Instruments & unités d’examen'
                    : area.title.replace('Ophtalmic ', '')}
                </span>
              </button>
            );
          })}
        </div>

        {/* Monumental Mixed-Serif Presentation Underneath */}
        <div className="sunlit-spotlight" aria-live="polite">
          <h2 id="expertise-heading" className="sunlit-mixed-title">
            <span className="sunlit-italic">Ophtalmic</span>{' '}
            <span className="sunlit-caps">{titleParts}</span>
          </h2>

          <p className="sunlit-chapter-sub">{activeArea.subtitle.toUpperCase()}</p>

          <p className="sunlit-description">{activeArea.description}</p>

          <div className="sunlit-actions">
            {activeArea.href.startsWith('/') && onNavigateTo ? (
              <a
                href={activeArea.href}
                className="link-editorial"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateTo(activeArea.href);
                }}
              >
                <span>Découvrir {activeArea.title}</span>
                <span className="arrow-icon" aria-hidden="true">→</span>
              </a>
            ) : (
              <a
                href={activeArea.href}
                target="_blank"
                rel="noopener noreferrer"
                className="link-editorial"
              >
                <span>Découvrir {activeArea.title}</span>
                <span className="arrow-icon" aria-hidden="true">↗</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

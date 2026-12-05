import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { EXPERTISE_AREAS } from '../data/ophtalmic';

gsap.registerPlugin(ScrollTrigger);

interface ExpertiseSectionProps {
  onNavigateTo?: (selector: string) => void;
}

interface GallerySpecimen {
  id: string;
  index: string;
  title: string;
  shortLabel: string;
  subtitle: string;
  description: string;
  href: string;
  image: string;
  position?: string;
  imageAlt: string;
  auraRgb: string;
}

interface GalleryChapter {
  roman: 'I' | 'II';
  eyebrow: string;
  chapterLabel: string;
  prefix: string;
  items: GallerySpecimen[];
}

const CHAPTER_1_AURAS: Record<string, string> = {
  vision: '214, 168, 92',
  contactologie: '53, 152, 219',
  sante: '45, 157, 111',
  ois: '91, 111, 230',
};

const GALLERY_CHAPTERS: GalleryChapter[] = [
  {
    roman: 'I',
    eyebrow: 'Nos métiers · Quatre pôles d’expertise',
    chapterLabel: 'Chapitre I · Nos métiers',
    prefix: 'Ophtalmic',
    items: EXPERTISE_AREAS.map((area) => ({
      id: area.id,
      index: area.index,
      title: area.title,
      shortLabel:
        area.id === 'ois'
          ? 'Instruments & unités d’examen'
          : area.title.replace(/^Ophtalmic\s+/i, ''),
      subtitle: area.subtitle,
      description: area.description,
      href: area.href,
      image: area.specimenImage ?? area.image,
      position: area.specimenPosition,
      imageAlt: area.imageAlt,
      auraRgb: CHAPTER_1_AURAS[area.id] ?? '61, 148, 235',
    })),
  },
  {
    roman: 'II',
    eyebrow: 'Nos signatures · Quatre innovations phares',
    chapterLabel: 'Chapitre II · Nos signatures',
    prefix: 'Signature',
    items: [
      {
        id: 'sig-dynami',
        index: '01',
        title: 'Ophtalmic Dynami OSM',
        shortLabel: 'Dynami OSM',
        subtitle: 'Nominé SILMO d’Or 2026 · Réalité virtuelle 3D',
        description:
          'Une mesure dynamique œil-tête en 3 minutes en réalité virtuelle pour sculpter un verre progressif Freeform véritablement sur-mesure.',
        href: '/verres-et-montures/dynami-osm',
        image: '/videos/dynami-casque-poster.webp?v=2',
        position: '50% 45%',
        imageAlt: 'Casque de mesure oculaire dynamique Ophtalmic Vision Dynami OSM',
        auraRgb: '61, 148, 235',
      },
      {
        id: 'sig-sweet',
        index: '02',
        title: 'Ophtalmic Sweet 1 Day',
        shortLabel: 'Sweet 1 Day',
        subtitle: 'Contactologie journalière · Confort & liberté',
        description:
          'Des lentilles journalières haute hydratation plébiscitées par les porteurs actifs et les athlètes de haut niveau pour leur douceur exceptionnelle.',
        href: '/lentilles-de-contact',
        image: '/images/lentilles/ophtalmic-sweet-editorial.webp',
        position: '50% 30%',
        imageAlt: 'Univers éditorial Ophtalmic Sweet 1 Day',
        auraRgb: '44, 168, 200',
      },
      {
        id: 'sig-myorelax',
        index: '03',
        title: 'Ophtalmic MyoRelax',
        shortLabel: 'MyoRelax',
        subtitle: 'Freination de la myopie · Verres & lentilles',
        description:
          'Une approche complète et dédiée aux jeunes porteurs pour accompagner la vision de l’enfant et freiner durablement l’évolution myopique.',
        href: '/lentilles-de-contact',
        image: '/images/lentilles/myorelax-enfant.webp',
        position: '50% 24%',
        imageAlt: 'Portrait éditorial enfant Ophtalmic MyoRelax',
        auraRgb: '155, 89, 182',
      },
      {
        id: 'sig-eyewear',
        index: '04',
        title: 'Ophtalmic Eyewear',
        shortLabel: 'Eyewear',
        subtitle: 'Portail pro montures · Collections exclusives',
        description:
          'Un espace unique réunissant montures optiques, solaires, sport, enfants et clips sur-mesure accessibles en quelques clics depuis E-SPACE.',
        href: '/montures',
        image: '/images/verres/filtres-solaires-editorial.webp',
        position: '50% 24%',
        imageAlt: 'Univers montures couture Ophtalmic Eyewear',
        auraRgb: '201, 138, 60',
      },
    ],
  },
];

export function ExpertiseSection({ onNavigateTo }: ExpertiseSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const rowRef = useRef<HTMLDivElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);
  const transitionLockRef = useRef(false);

  const [chapterIdx, setChapterIdx] = useState(0);
  const [activeIdx, setActiveIdx] = useState(0);
  const [diveState, setDiveState] = useState<{ rgb: string; active: boolean } | null>(null);

  const chapter = GALLERY_CHAPTERS[chapterIdx];
  const activeItem = chapter.items[activeIdx] ?? chapter.items[0];

  // Scroll-driven sunlit shadow & initial wave entrance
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

  // Cartier-inspired silky lateral chapter slide transition (I <-> II)
  const switchChapter = useCallback(
    (nextIdx: number) => {
      if (nextIdx === chapterIdx || transitionLockRef.current) return;
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduced || !rowRef.current) {
        setChapterIdx(nextIdx);
        setActiveIdx(0);
        return;
      }

      transitionLockRef.current = true;
      const direction = nextIdx > chapterIdx ? 1 : -1;
      const cards = rowRef.current.querySelectorAll<HTMLElement>('.specimen-orb-btn');

      gsap.to(cards, {
        x: -direction * 110,
        opacity: 0,
        scale: 0.92,
        duration: 0.36,
        stagger: direction > 0 ? 0.035 : -0.035,
        ease: 'power2.in',
        onComplete: () => {
          setChapterIdx(nextIdx);
          setActiveIdx(0);

          window.requestAnimationFrame(() => {
            const newCards = rowRef.current?.querySelectorAll<HTMLElement>('.specimen-orb-btn');
            if (newCards && newCards.length) {
              gsap.fromTo(
                newCards,
                { x: direction * 120, opacity: 0, scale: 0.92 },
                {
                  x: 0,
                  opacity: 1,
                  scale: 1,
                  duration: 0.62,
                  stagger: direction > 0 ? 0.055 : -0.055,
                  ease: 'power3.out',
                  clearProps: 'transform',
                  onComplete: () => {
                    transitionLockRef.current = false;
                  },
                }
              );
            } else {
              transitionLockRef.current = false;
            }
          });
        },
      });

      if (spotlightRef.current) {
        gsap.fromTo(
          spotlightRef.current,
          { opacity: 0.25, y: 12 },
          { opacity: 1, y: 0, duration: 0.55, delay: 0.28, ease: 'power3.out' }
        );
      }
    },
    [chapterIdx]
  );

  // Cartier-inspired chromatic optical light-dive before opening the target page
  const handleOpticalDive = useCallback(
    (item: GallerySpecimen) => {
      if (!onNavigateTo || !item.href.startsWith('/')) return;
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduced) {
        onNavigateTo(item.href);
        return;
      }

      setDiveState({ rgb: item.auraRgb, active: true });
      window.setTimeout(() => {
        onNavigateTo(item.href);
      }, 340);
      window.setTimeout(() => {
        setDiveState(null);
      }, 760);
    },
    [onNavigateTo]
  );

  const titleParts = activeItem.title.replace(/^Ophtalmic\s+/i, '');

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

      {/* Right-Edge Vertical Roman Numeral Chapter Rail (I / II) */}
      <aside className="sunlit-chapter-rail" aria-label="Changer de chapitre">
        {GALLERY_CHAPTERS.map((ch, idx) => {
          const isCurrent = idx === chapterIdx;
          return (
            <button
              key={ch.roman}
              type="button"
              className={`sunlit-chapter-dot ${isCurrent ? 'is-active' : ''}`}
              aria-pressed={isCurrent}
              aria-label={ch.chapterLabel}
              title={ch.chapterLabel}
              onClick={() => switchChapter(idx)}
            >
              {ch.roman}
            </button>
          );
        })}
      </aside>

      <div className="shell sunlit-gallery-inner">
        <div className="sunlit-header">
          <p className="eyebrow eyebrow--light">
            <span className="eyebrow-rule" />
            {chapter.eyebrow}
            <span className="eyebrow-rule" />
          </p>
        </div>

        {/* 4 Sculptural Floating Optical Specimens with Organic Watercolor Aura */}
        <div
          ref={rowRef}
          className="specimens-row"
          role="tablist"
          aria-label={chapter.chapterLabel}
        >
          {chapter.items.map((item, idx) => {
            const isSelected = activeIdx === idx;
            const sizeClass =
              idx === 1 || idx === 2 ? 'specimen-orb--mid' : 'specimen-orb--edge';

            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                className={`specimen-orb-btn ${sizeClass} ${isSelected ? 'is-active' : ''}`}
                style={{ '--specimen-aura': item.auraRgb } as React.CSSProperties}
                onMouseEnter={() => setActiveIdx(idx)}
                onClick={() => {
                  if (isSelected) {
                    handleOpticalDive(item);
                  } else {
                    setActiveIdx(idx);
                  }
                }}
              >
                <span className="specimen-aura" aria-hidden="true" />
                <span className="specimen-shadow" aria-hidden="true" />
                <span className="specimen-ring">
                  <img
                    src={item.image}
                    alt={item.imageAlt}
                    className="specimen-img"
                    style={item.position ? { objectPosition: item.position } : undefined}
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="specimen-glint" aria-hidden="true" />
                </span>
                <span className="specimen-index">{item.index}</span>
                <span className="specimen-short-label">{item.shortLabel}</span>
              </button>
            );
          })}
        </div>

        {/* Monumental Mixed-Serif Presentation Underneath */}
        <div ref={spotlightRef} className="sunlit-spotlight" aria-live="polite">
          <h2 id="expertise-heading" className="sunlit-mixed-title">
            <span className="sunlit-italic">{chapter.prefix}</span>{' '}
            <span className="sunlit-caps">{titleParts}</span>
          </h2>

          <p className="sunlit-chapter-sub">{activeItem.subtitle.toUpperCase()}</p>

          <p className="sunlit-description">{activeItem.description}</p>

          <div className="sunlit-actions">
            <a
              href={activeItem.href}
              className="link-editorial"
              onClick={(e) => {
                if (activeItem.href.startsWith('/') && onNavigateTo) {
                  e.preventDefault();
                  handleOpticalDive(activeItem);
                }
              }}
            >
              <span>Découvrir {activeItem.title}</span>
              <span className="arrow-icon" aria-hidden="true">→</span>
            </a>

            <button
              type="button"
              className="sunlit-next-chapter-btn"
              onClick={() => switchChapter(chapterIdx === 0 ? 1 : 0)}
            >
              {chapterIdx === 0 ? (
                <>
                  Chapitre II · Nos signatures <span aria-hidden="true">→</span>
                </>
              ) : (
                <>
                  <span aria-hidden="true">←</span> Chapitre I · Nos métiers
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Prismatic Chromatic Light-Dive Overlay on Navigation */}
      {diveState && (
        <div
          className={`optical-dive-veil ${diveState.active ? 'is-active' : ''}`}
          style={{ '--dive-rgb': diveState.rgb } as React.CSSProperties}
          aria-hidden="true"
        />
      )}
    </section>
  );
}

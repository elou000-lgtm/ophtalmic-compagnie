import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLocale } from '../i18n/LocaleContext';

gsap.registerPlugin(ScrollTrigger);

const MIND_SEQ_COUNT = 99;

interface MindScrollHeroProps {
  onNavigateBack: () => void;
}

interface StoryAct {
  num: string;
  chapterFr: string;
  chapterEn: string;
  eyebrowFr: string;
  eyebrowEn: string;
  titleFr: string;
  titleEmFr: string;
  titleEn: string;
  titleEmEn: string;
  subFr: string;
  subEn: string;
  start: number;
  end: number;
}

const STORY_ACTS: StoryAct[] = [
  {
    num: '01',
    chapterFr: 'Multi-Design®',
    chapterEn: 'Multi-Design®',
    eyebrowFr: 'Ophtalmic Vision · Origine France Garantie',
    eyebrowEn: 'Ophtalmic Vision · Certified French Origin',
    titleFr: 'Ophtalmic ',
    titleEmFr: 'MIND®',
    titleEn: 'Ophtalmic ',
    titleEmEn: 'MIND®',
    subFr: 'Le progressif Multi-Design® qui sublime chaque regard.',
    subEn: 'The Multi-Design® progressive that elevates every gaze.',
    start: 0,
    end: 0.1,
  },
  {
    num: '02',
    chapterFr: 'Vision dégagée',
    chapterEn: 'Unobstructed vision',
    eyebrowFr: 'Vision de loin · Intermédiaire · Près',
    eyebrowEn: 'Distance · Intermediate · Near',
    titleFr: 'Une vision dégagée ',
    titleEmFr: 'en toute liberté.',
    titleEn: 'Unobstructed vision, ',
    titleEmEn: 'effortless freedom.',
    subFr: 'Confort naturel à chaque distance, sans effet de tangage.',
    subEn: 'Natural clarity at every distance, without swim effect.',
    start: 0.12,
    end: 0.4,
  },
  {
    num: '03',
    chapterFr: 'Clear Shape Design®',
    chapterEn: 'Clear Shape Design®',
    eyebrowFr: '01 · Clear Shape Design®',
    eyebrowEn: '01 · Clear Shape Design®',
    titleFr: 'L’équilibre entre ',
    titleEmFr: 'amplitude et douceur.',
    titleEn: 'The balance of ',
    titleEmEn: 'width and softness.',
    subFr: 'Les aberrations repoussées le plus loin possible à l’extérieur du verre.',
    subEn: 'Aberrations pushed as far as possible toward the outer lens edge.',
    start: 0.42,
    end: 0.62,
  },
  {
    num: '04',
    chapterFr: 'Thin Line Process®',
    chapterEn: 'Thin Line Process®',
    eyebrowFr: '02 · Thin Line Process®',
    eyebrowEn: '02 · Thin Line Process®',
    titleFr: 'Modélisé pour ',
    titleEmFr: 'votre monture.',
    titleEn: 'Tailored to ',
    titleEmEn: 'your frame.',
    subFr: 'Façonné en France · Surfaçage Freeform Haute Résolution · 22 matériaux.',
    subEn: 'Crafted in France · High-Resolution Freeform · 22 materials.',
    start: 0.64,
    end: 0.77,
  },
  {
    num: '05',
    chapterFr: 'Adaptation immédiate',
    chapterEn: 'Immediate adaptation',
    eyebrowFr: 'Étude clinique ICO · 88 % d’approbation',
    eyebrowEn: 'ICO Clinical Study · 88% wearer approval',
    titleFr: 'Une adaptation ',
    titleEmFr: 'immédiate.',
    titleEn: 'Effortless ',
    titleEmEn: 'adaptation.',
    subFr: '90 % d’adaptation rapide, quel que soit le progressif porté auparavant.',
    subEn: '90% fast adaptation, regardless of the progressive worn previously.',
    start: 0.79,
    end: 0.89,
  },
];

export function MindScrollHero({ onNavigateBack }: MindScrollHeroProps) {
  const { t } = useLocale();
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const progressBarRef = useRef<HTMLSpanElement>(null);

  const [activeActIdx, setActiveActIdx] = useState<number>(0);
  const [chapterIdx, setChapterIdx] = useState<number>(0);
  const [hasScrolled, setHasScrolled] = useState(false);
  const [showFinalCta, setShowFinalCta] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    if (!section || !canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let disposed = false;
    const frames: Array<HTMLImageElement | null> = new Array(MIND_SEQ_COUNT).fill(null);
    let currentFrameIdx = reduced ? MIND_SEQ_COUNT - 1 : 0;

    const drawFrame = (idx: number) => {
      let img = frames[idx];
      if (!img) {
        for (let d = 1; d < MIND_SEQ_COUNT; d++) {
          if (idx - d >= 0 && frames[idx - d]) {
            img = frames[idx - d];
            break;
          }
          if (idx + d < MIND_SEQ_COUNT && frames[idx + d]) {
            img = frames[idx + d];
            break;
          }
        }
      }
      if (!img || !img.naturalWidth) return;

      const cw = canvas.width;
      const ch = canvas.height;
      const iw = img.naturalWidth;
      const ih = img.naturalHeight;

      ctx.fillStyle = '#000000';
      ctx.fillRect(0, 0, cw, ch);

      const scale = Math.max(cw / iw, ch / ih);
      const dw = iw * scale;
      const dh = ih * scale;
      const dx = (cw - dw) * 0.5;
      const dy = (ch - dh) * 0.5;

      ctx.drawImage(img, dx, dy, dw, dh);
    };

    const resize = () => {
      const rect = section.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      canvas.width = Math.max(1, Math.round(rect.width * dpr));
      canvas.height = Math.max(1, Math.round(rect.height * dpr));
      drawFrame(currentFrameIdx);
    };

    resize();
    window.addEventListener('resize', resize);

    const loadOne = (i: number) =>
      new Promise<void>((resolve) => {
        const im = new Image();
        im.decoding = 'async';
        im.onload = () => {
          if (!disposed) {
            frames[i] = im;
            if (i === currentFrameIdx) drawFrame(currentFrameIdx);
          }
          resolve();
        };
        im.onerror = () => resolve();
        im.src = `/images/mind-seq/frame-${String(i + 1).padStart(3, '0')}.jpg`;
      });

    if (reduced) {
      void loadOne(MIND_SEQ_COUNT - 1);
      setActiveActIdx(-1);
      setChapterIdx(5);
      setShowFinalCta(true);
      setHasScrolled(true);
      return () => {
        disposed = true;
        window.removeEventListener('resize', resize);
      };
    }

    // 2-pass progressive loader: frame 1 immediately -> keyframes -> all remaining frames
    void loadOne(0).then(async () => {
      if (disposed) return;
      const order: number[] = [];
      for (let i = 1; i < MIND_SEQ_COUNT; i += 4) order.push(i);
      for (let i = 1; i < MIND_SEQ_COUNT; i++) {
        if (i % 4 !== 1) order.push(i);
      }
      let cursor = 0;
      const worker = async () => {
        while (cursor < order.length && !disposed) {
          await loadOne(order[cursor++]);
        }
      };
      await Promise.all(Array.from({ length: 6 }, () => worker()));
    });

    const scrollState = { frame: 0 };
    let lastAct = 0;
    let lastChapter = 0;
    let lastScrolled = false;
    let lastFinalCta = false;

    const tween = gsap.to(scrollState, {
      frame: MIND_SEQ_COUNT - 1,
      ease: 'none',
      scrollTrigger: {
        trigger: section,
        start: 'top top',
        end: '+=280%',
        pin: true,
        scrub: 0.5,
        anticipatePin: 1,
        onUpdate: (self) => {
          const p = self.progress;
          const idx = Math.max(0, Math.min(MIND_SEQ_COUNT - 1, Math.round(scrollState.frame)));
          if (idx !== currentFrameIdx) {
            currentFrameIdx = idx;
            drawFrame(idx);
          }

          if (progressBarRef.current) {
            progressBarRef.current.style.transform = `scaleX(${p})`;
          }

          let nextAct = -1;
          for (let i = 0; i < STORY_ACTS.length; i++) {
            if (p >= STORY_ACTS[i].start && p <= STORY_ACTS[i].end) {
              nextAct = i;
              break;
            }
          }
          if (nextAct !== lastAct) {
            lastAct = nextAct;
            setActiveActIdx(nextAct);
          }

          const nextChapter =
            p < 0.11 ? 0 : p < 0.41 ? 1 : p < 0.63 ? 2 : p < 0.78 ? 3 : p < 0.9 ? 4 : 5;
          if (nextChapter !== lastChapter) {
            lastChapter = nextChapter;
            setChapterIdx(nextChapter);
          }

          const nextScrolled = p > 0.04;
          if (nextScrolled !== lastScrolled) {
            lastScrolled = nextScrolled;
            setHasScrolled(nextScrolled);
          }

          const nextFinal = p > 0.9;
          if (nextFinal !== lastFinalCta) {
            lastFinalCta = nextFinal;
            setShowFinalCta(nextFinal);
          }
        },
      },
    });

    const st = tween.scrollTrigger ?? null;

    return () => {
      disposed = true;
      window.removeEventListener('resize', resize);
      st?.kill();
    };
  }, []);

  const chapterNum = String(chapterIdx + 1).padStart(2, '0');
  const chapterLabel =
    chapterIdx < STORY_ACTS.length
      ? t(STORY_ACTS[chapterIdx].chapterFr, STORY_ACTS[chapterIdx].chapterEn)
      : 'Ophtalmic MIND®';

  return (
    <header
      ref={sectionRef}
      className="section-dark mind-scroll-hero"
      data-header-theme="dark"
      aria-labelledby="verre-detail-title"
    >
      <h1 id="verre-detail-title" className="sr-only">
        Ophtalmic MIND® — {t('Le progressif Multi-Design®', 'The Multi-Design® progressive lens')}
      </h1>

      <canvas ref={canvasRef} className="mind-scroll-canvas" aria-hidden="true" />

      {/* Editorial readability scrim — deepens gently on bottom-left while acts 1-4 display */}
      <div
        className={`mind-scroll-vignette ${activeActIdx >= 0 ? 'has-act-copy' : ''}`}
        aria-hidden="true"
      />

      {/* Minimal Luxury HUD + Choreographed Large Titles */}
      <div className="shell mind-scroll-hud">
        <div className="mind-scroll-topbar">
          <button
            type="button"
            className="article-back-btn"
            onClick={onNavigateBack}
          >
            <span aria-hidden="true">←</span>
            <span>{t('Tous les verres et montures', 'All lenses & frames')}</span>
          </button>

          <span className="mind-scroll-chapter" aria-live="polite">
            <span className="mind-scroll-chapter-num">{chapterNum}</span>
            <span className="mind-scroll-chapter-sep" aria-hidden="true">/ 06</span>
            <span className="mind-scroll-chapter-label">{chapterLabel}</span>
          </span>
        </div>

        {/* Synchronized Large Editorial Titles (Acts 1–4; Act 5 reveals pure golden MIND® logo) */}
        <div className="mind-scroll-stage-copy">
          {STORY_ACTS.map((act, idx) => {
            const isActive = activeActIdx === idx;
            return (
              <div
                key={act.num}
                className={`mind-scroll-act ${isActive ? 'is-active' : ''}`}
                aria-hidden={!isActive}
              >
                <p className="eyebrow mind-scroll-act-eyebrow">
                  <span className="eyebrow-rule" />
                  {t(act.eyebrowFr, act.eyebrowEn)}
                </p>
                <p className="cartier-serif-editorial mind-scroll-act-title">
                  {t(act.titleFr, act.titleEn)}
                  <em>{t(act.titleEmFr, act.titleEmEn)}</em>
                </p>
                <p className="mind-scroll-act-sub">{t(act.subFr, act.subEn)}</p>
              </div>
            );
          })}
        </div>

        <div className="mind-scroll-footer">
          <div className={`mind-scroll-cue ${hasScrolled ? 'is-hidden' : ''}`} aria-hidden={hasScrolled}>
            <span className="mind-scroll-cue-line" />
            <span className="mind-scroll-cue-label">
              {t('Défiler pour explorer', 'Scroll to explore')}
            </span>
          </div>

          <a
            href="https://www.ophtalmic-espace.fr/EspaceClient/"
            target="_blank"
            rel="noopener noreferrer"
            className={`cta-luxury mind-scroll-cta ${showFinalCta ? 'is-visible' : ''}`}
          >
            <span>{t('Commander sur E-SPACE', 'Order on E-SPACE')}</span>
            <span className="cta-arrow" aria-hidden="true">↗</span>
          </a>
        </div>
      </div>

      {/* Hairline champagne scrub progress bar */}
      <div className="mind-scroll-progress-track" aria-hidden="true">
        <span ref={progressBarRef} className="mind-scroll-progress-fill" />
      </div>
    </header>
  );
}

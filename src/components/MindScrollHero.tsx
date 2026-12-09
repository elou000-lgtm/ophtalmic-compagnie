import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLocale } from '../i18n/LocaleContext';

gsap.registerPlugin(ScrollTrigger);

const MIND_START_FRAME = 7; // frame-008.jpg: bright gold OPHTALMIC MIND® + glowing rim
const MIND_SEQ_COUNT = 85;

interface MindScrollHeroProps {
  onNavigateBack: () => void;
}

const CHAPTERS = [
  { num: '01', fr: 'Multi-Design®', en: 'Multi-Design®' },
  { num: '02', fr: 'Amplitude & Douceur', en: 'Width & Softness' },
  { num: '03', fr: 'Freeform France', en: 'French Freeform' },
  { num: '04', fr: 'Ophtalmic MIND®', en: 'Ophtalmic MIND®' },
];

export function MindScrollHero({ onNavigateBack }: MindScrollHeroProps) {
  const { t } = useLocale();
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const progressBarRef = useRef<HTMLSpanElement>(null);

  const [chapterIdx, setChapterIdx] = useState(0);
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
    let currentFrameIdx = reduced ? MIND_SEQ_COUNT - 1 : MIND_START_FRAME;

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

      // Cover on landscape desktop; contain on portrait mobile so baked-in text is never clipped
      const isPortrait = cw / Math.max(ch, 1) < 1.1;
      const scale = isPortrait ? Math.min(cw / iw, ch / ih) : Math.max(cw / iw, ch / ih);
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
      setChapterIdx(3);
      setShowFinalCta(true);
      setHasScrolled(true);
      return () => {
        disposed = true;
        window.removeEventListener('resize', resize);
      };
    }

    // 2-pass progressive loader: start frame immediately -> keyframes -> all remaining frames
    void loadOne(MIND_START_FRAME).then(async () => {
      if (disposed) return;
      const order: number[] = [];
      for (let i = MIND_START_FRAME + 1; i < MIND_SEQ_COUNT; i += 4) order.push(i);
      for (let i = MIND_START_FRAME + 1; i < MIND_SEQ_COUNT; i++) {
        if ((i - MIND_START_FRAME) % 4 !== 1) order.push(i);
      }
      let cursor = 0;
      const worker = async () => {
        while (cursor < order.length && !disposed) {
          await loadOne(order[cursor++]);
        }
      };
      await Promise.all(Array.from({ length: 6 }, () => worker()));
    });

    const scrollState = { frame: MIND_START_FRAME };
    let lastChapter = 0;
    let lastScrolled = false;
    let lastFinalCta = false;

    const tween = gsap.to(scrollState, {
      frame: MIND_SEQ_COUNT - 1,
      ease: 'none',
      scrollTrigger: {
        trigger: section,
        start: 'top top',
        end: '+=220%',
        pin: true,
        scrub: 0.45,
        anticipatePin: 1,
        onUpdate: (self) => {
          const p = self.progress;
          const idx = Math.max(
            MIND_START_FRAME,
            Math.min(MIND_SEQ_COUNT - 1, Math.round(scrollState.frame))
          );
          if (idx !== currentFrameIdx) {
            currentFrameIdx = idx;
            drawFrame(idx);
          }

          if (progressBarRef.current) {
            progressBarRef.current.style.transform = `scaleX(${p})`;
          }

          const nextChapter = p < 0.28 ? 0 : p < 0.56 ? 1 : p < 0.84 ? 2 : 3;
          if (nextChapter !== lastChapter) {
            lastChapter = nextChapter;
            setChapterIdx(nextChapter);
          }

          const nextScrolled = p > 0.05;
          if (nextScrolled !== lastScrolled) {
            lastScrolled = nextScrolled;
            setHasScrolled(nextScrolled);
          }

          const nextFinal = p > 0.82;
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

  const activeChapter = CHAPTERS[chapterIdx] ?? CHAPTERS[0];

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

      {/* Subtle top & bottom vignettes so the HUD stays legible over any frame */}
      <div className="mind-scroll-vignette" aria-hidden="true" />

      {/* Minimal Luxury HUD */}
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
            <span className="mind-scroll-chapter-num">{activeChapter.num}</span>
            <span className="mind-scroll-chapter-sep" aria-hidden="true">/ 04</span>
            <span className="mind-scroll-chapter-label">
              {t(activeChapter.fr, activeChapter.en)}
            </span>
          </span>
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

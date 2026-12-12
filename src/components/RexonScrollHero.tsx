import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLocale } from '../i18n/LocaleContext';

gsap.registerPlugin(ScrollTrigger);

const REXON_START_FRAME = 1;
const REXON_SEQ_COUNT = 140; // frames 001..140 from scrollrexon.mp4

interface RexonStoryAct {
  num: string;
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

const REXON_STORY_ACTS: RexonStoryAct[] = [
  {
    num: '01',
    eyebrowFr: 'Ophtalmic Intelligence System · Distribution officielle France',
    eyebrowEn: 'Ophtalmic Intelligence System · Official Distributor in France',
    titleFr: 'La résonance ',
    titleEmFr: 'au cœur du regard.',
    titleEn: 'Resonance ',
    titleEmEn: 'at the heart of the gaze.',
    subFr: 'Traitement régénératif non invasif de la sécheresse oculaire.',
    subEn: 'Non-invasive regenerative treatment for dry eye disease.',
    start: 0.0,
    end: 0.24,
  },
  {
    num: '02',
    eyebrowFr: '01 · Technologie QMR® brevetée · 4–64 MHz',
    eyebrowEn: '01 · Patented QMR® Technology · 4–64 MHz',
    titleFr: 'Résonance Moléculaire ',
    titleEmFr: 'Quantique.',
    titleEn: 'Quantum Molecular ',
    titleEmEn: 'Resonance.',
    subFr: 'Un signal haute fréquence non thermique qui réduit l’inflammation chronique.',
    subEn: 'A non-thermal high-frequency signal that reduces chronic inflammation.',
    start: 0.25,
    end: 0.52,
  },
  {
    num: '03',
    eyebrowFr: '02 · Régénération tissulaire & protocole mains libres',
    eyebrowEn: '02 · Tissue Regeneration & Hands-Free Protocol',
    titleFr: 'Non invasif. Indolore. ',
    titleEmFr: 'Régénératif.',
    titleEn: 'Non-invasive. Painless. ',
    titleEmEn: 'Regenerative.',
    subFr: '4 séances de 20 minutes espacées d’une semaine — activation naturelle des CSM.',
    subEn: '4 sessions of 20 minutes spaced one week apart — natural MSC activation.',
    start: 0.53,
    end: 0.76,
  },
  {
    num: '04',
    eyebrowFr: 'TFOS DEWS III · Dispositif médical Classe IIa MDR',
    eyebrowEn: 'TFOS DEWS III · Class IIa MDR Medical Device',
    titleFr: 'Un soulagement ',
    titleEmFr: 'durable.',
    titleEn: 'Long-lasting ',
    titleEmEn: 'relief.',
    subFr: 'Restauration du film lacrymal et de la surface oculaire.',
    subEn: 'Restoration of the tear film and ocular surface.',
    start: 0.77,
    end: 1.0,
  },
];

export function RexonScrollHero() {
  const { t } = useLocale();
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const progressBarRef = useRef<HTMLSpanElement>(null);
  const [activeActIdx, setActiveActIdx] = useState<number>(0);
  const [hasScrolled, setHasScrolled] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    if (!section || !canvas) return;

    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const frames: (HTMLImageElement | null)[] = new Array(REXON_SEQ_COUNT).fill(null);
    let currentFrameIdx = reduced ? REXON_SEQ_COUNT - 1 : 0;
    let disposed = false;

    const drawFrame = (idx: number) => {
      let img = frames[idx];
      if (!img) {
        for (let offset = 1; offset < REXON_SEQ_COUNT; offset++) {
          if (idx - offset >= 0 && frames[idx - offset]) {
            img = frames[idx - offset];
            break;
          }
          if (idx + offset < REXON_SEQ_COUNT && frames[idx + offset]) {
            img = frames[idx + offset];
            break;
          }
        }
      }
      if (!img || !img.complete || img.naturalWidth === 0) return;

      const cw = canvas.width;
      const ch = canvas.height;
      const iw = img.naturalWidth;
      const ih = img.naturalHeight;

      ctx.fillStyle = '#080808';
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
        im.src = `/images/rexon-seq/frame-${String(i + REXON_START_FRAME).padStart(3, '0')}.jpg?v=2`;
      });

    if (reduced) {
      void loadOne(REXON_SEQ_COUNT - 1);
      setActiveActIdx(REXON_STORY_ACTS.length - 1);
      setHasScrolled(true);
      return () => {
        disposed = true;
        window.removeEventListener('resize', resize);
      };
    }

    // 2-pass progressive loader: frame 1 immediately -> keyframes -> remaining frames
    void loadOne(0).then(async () => {
      if (disposed) return;
      const order: number[] = [];
      for (let i = 1; i < REXON_SEQ_COUNT; i += 4) order.push(i);
      for (let i = 1; i < REXON_SEQ_COUNT; i++) {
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
    let lastScrolled = false;
    const isMobileViewport = window.innerWidth <= 760;

    const tween = gsap.to(scrollState, {
      frame: REXON_SEQ_COUNT - 1,
      ease: 'none',
      scrollTrigger: {
        trigger: section,
        start: 'top top',
        end: isMobileViewport ? '+=360%' : '+=500%',
        pin: true,
        scrub: 0.85,
        anticipatePin: 1,
        onUpdate: (self) => {
          const p = self.progress;
          const idx = Math.max(0, Math.min(REXON_SEQ_COUNT - 1, Math.round(scrollState.frame)));
          if (idx !== currentFrameIdx) {
            currentFrameIdx = idx;
            drawFrame(idx);
          }

          if (progressBarRef.current) {
            progressBarRef.current.style.transform = `scaleX(${p})`;
          }

          let nextAct = REXON_STORY_ACTS.length - 1;
          for (let i = 0; i < REXON_STORY_ACTS.length; i++) {
            if (p <= REXON_STORY_ACTS[i].end) {
              nextAct = i;
              break;
            }
          }
          if (nextAct !== lastAct) {
            lastAct = nextAct;
            setActiveActIdx(nextAct);
          }

          const nextScrolled = p > 0.04;
          if (nextScrolled !== lastScrolled) {
            lastScrolled = nextScrolled;
            setHasScrolled(nextScrolled);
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

  return (
    <header
      ref={sectionRef}
      className="section-dark mind-scroll-hero rexon-scroll-hero"
      data-header-theme="dark"
      aria-label={t(
        'Rexon-Eye® — Traitement régénératif de la sécheresse oculaire',
        'Rexon-Eye® — Regenerative treatment for dry eye disease'
      )}
    >
      <canvas ref={canvasRef} className="mind-scroll-canvas" aria-hidden="true" />

      {/* Editorial readability scrim */}
      <div
        className={`mind-scroll-vignette ${activeActIdx >= 0 ? 'has-act-copy' : ''}`}
        aria-hidden="true"
      />

      {/* Synchronized Large Bilingual Titles */}
      <div className="shell mind-scroll-hud">
        <div className="mind-scroll-stage-copy">
          {REXON_STORY_ACTS.map((act, idx) => {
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
                  {idx === 0 && (
                    <span className="rexon-scroll-brand">
                      Rexon&#8209;Eye<sup>®</sup>
                    </span>
                  )}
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
        </div>
      </div>

      {/* Hairline champagne scrub progress bar */}
      <div className="mind-scroll-progress-track" aria-hidden="true">
        <span ref={progressBarRef} className="mind-scroll-progress-fill" />
      </div>
    </header>
  );
}

import { useEffect, useRef, useState } from 'react';
import { useLocale } from '../i18n/LocaleContext';

const FRAME_COUNT = 125;

function frameSrc(i: number) {
  return `/images/movitra/motus-seq/frame-${String(i).padStart(3, '0')}.webp`;
}

export function MovitraMotusScroll() {
  const { t } = useLocale();
  const trackRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const imagesRef = useRef<Array<HTMLImageElement | null>>(new Array(FRAME_COUNT).fill(null));
  const stateRef = useRef({
    target: 0,
    current: 0,
    lastDrawn: -1,
  });

  const [beat, setBeat] = useState<0 | 1 | 2>(0);
  const [progressPct, setProgressPct] = useState(0);

  // Preload all 125 WebP frames progressively (first frame immediately, then all frames)
  useEffect(() => {
    let cancelled = false;

    const loadFrame = (idx: number) => {
      const img = new Image();
      img.decoding = 'async';
      img.src = frameSrc(idx);
      img.onload = () => {
        if (cancelled) return;
        imagesRef.current[idx] = img;
        if (idx === 0 && stateRef.current.lastDrawn === -1) {
          drawFrame(0);
        }
      };
    };

    const drawFrame = (idx: number) => {
      const canvas = canvasRef.current;
      const img = imagesRef.current[idx];
      if (!canvas || !img || !img.complete || img.naturalWidth === 0) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const cw = Math.round(canvas.clientWidth * dpr);
      const ch = Math.round(canvas.clientHeight * dpr);
      if (cw === 0 || ch === 0) return;
      if (canvas.width !== cw || canvas.height !== ch) {
        canvas.width = cw;
        canvas.height = ch;
      }

      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, cw, ch);

      // Contain-bottom fit so the titanium bridge fills the lower 75% cleanly
      const imgRatio = img.naturalWidth / img.naturalHeight;
      const canvasRatio = cw / ch;
      let dw = cw;
      let dh = ch;
      if (canvasRatio > imgRatio) {
        dh = ch;
        dw = ch * imgRatio;
      } else {
        dw = cw;
        dh = cw / imgRatio;
      }
      const dx = (cw - dw) * 0.5;
      const dy = ch - dh;
      ctx.drawImage(img, dx, dy, dw, dh);
      stateRef.current.lastDrawn = idx;
    };

    // Load key frames first (0, 30, 60, 90, 124), then all remaining frames
    loadFrame(0);
    for (let i = 1; i < FRAME_COUNT; i++) {
      loadFrame(i);
    }

    let rafId = 0;
    const onResize = () => {
      stateRef.current.lastDrawn = -1;
    };
    window.addEventListener('resize', onResize);

    const tick = () => {
      rafId = window.requestAnimationFrame(tick);
      const el = trackRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const totalScroll = Math.max(1, el.offsetHeight - window.innerHeight);
      const scrolled = Math.max(0, Math.min(totalScroll, -rect.top));
      const p = scrolled / totalScroll;

      const st = stateRef.current;
      st.target = p * (FRAME_COUNT - 1);
      st.current += (st.target - st.current) * 0.18;
      if (Math.abs(st.target - st.current) < 0.05) {
        st.current = st.target;
      }

      const idx = Math.max(0, Math.min(FRAME_COUNT - 1, Math.round(st.current)));
      if (idx !== st.lastDrawn) {
        // Find nearest loaded frame if exact frame still downloading
        let drawIdx = idx;
        if (!imagesRef.current[drawIdx]) {
          for (let offset = 1; offset < 12; offset++) {
            if (idx - offset >= 0 && imagesRef.current[idx - offset]) {
              drawIdx = idx - offset;
              break;
            }
            if (idx + offset < FRAME_COUNT && imagesRef.current[idx + offset]) {
              drawIdx = idx + offset;
              break;
            }
          }
        }
        drawFrame(drawIdx);
      }

      const nextBeat: 0 | 1 | 2 = p < 0.34 ? 0 : p < 0.68 ? 1 : 2;
      setBeat((prev) => (prev === nextBeat ? prev : nextBeat));
      const pct = Math.round(p * 100);
      setProgressPct((prev) => (prev === pct ? prev : pct));
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      cancelled = true;
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  const beats = [
    {
      eyebrow: t('01 · Brevet international MOTUS®', '01 · International Patent MOTUS®'),
      title: t(
        <>
          La précision horlogère au cœur du <em>pont en titane.</em>
        </>,
        <>
          Horological precision inside the <em>titanium bridge.</em>
        </>
      ),
      sub: t(
        'Faites défiler pour actionner le mécanisme rotatif breveté Movitra.',
        'Scroll to activate the patented Movitra rotating mechanism.'
      ),
    },
    {
      eyebrow: t('02 · Mécanisme de rotation breveté', '02 · Patented Rotation Mechanism'),
      title: t(
        <>
          La face pivote d’un <em>geste fluide.</em>
        </>,
        <>
          The frame twists in one <em>fluid gesture.</em>
        </>
      ),
      sub: t(
        'Conçu avec des micro-composants usinés au micron, dissimulé derrière le plan des verres.',
        'Engineered from precision-machined micro-components concealed behind the lens plane.'
      ),
    },
    {
      eyebrow: t('03 · Protection intégrale', '03 · Complete Lens Protection'),
      title: t(
        <>
          Les branches verrouillent et protègent <em>les deux faces des verres.</em>
        </>,
        <>
          The temples fold around and shield <em>both sides of the lenses.</em>
        </>
      ),
      sub: t(
        'Zéro rayure, résistance au quotidien — l’innovation brevetée qui fait la signature Movitra.',
        'Scratch-free everyday durability — the patented innovation that defines Movitra.'
      ),
    },
  ];

  const activeBeat = beats[beat];

  return (
    <section
      id="movitra-motus"
      ref={trackRef}
      data-header-theme="light"
      className="mvt-scroll-track"
      aria-label={t(
        'Animation interactive du système rotatif breveté MOTUS',
        'Interactive scroll animation of the patented MOTUS rotating system'
      )}
    >
      <div className="mvt-scroll-sticky">
        <canvas ref={canvasRef} className="mvt-scroll-canvas" />

        <div className="mvt-scroll-overlay">
          <div className="shell mvt-scroll-head" key={beat}>
            <p className="eyebrow eyebrow--light">
              <span className="eyebrow-rule" />
              {activeBeat.eyebrow}
              <span className="eyebrow-rule" />
            </p>
            <h2 className="cartier-serif-editorial mvt-scroll-title">
              {activeBeat.title}
            </h2>
            <p className="mvt-scroll-sub">{activeBeat.sub}</p>
          </div>
        </div>

        <div className="mvt-scroll-hud" aria-hidden="true">
          <span>MOTUS®</span>
          <div className="mvt-scroll-bar">
            <span style={{ width: `${progressPct}%` }} />
          </div>
          <span>{Math.round((progressPct / 100) * 180)}°</span>
        </div>
      </div>
    </section>
  );
}

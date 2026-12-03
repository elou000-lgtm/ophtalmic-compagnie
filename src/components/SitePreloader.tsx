import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

export function SitePreloader() {
  const [done, setDone] = useState(() => {
    if (typeof window === 'undefined') return true;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  const rootRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLImageElement>(null);
  const ringRef = useRef<SVGCircleElement>(null);
  const metaRef = useRef<HTMLDivElement>(null);
  const barFillRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (done) return;
    const root = rootRef.current;
    const logo = logoRef.current;
    const ring = ringRef.current;
    const meta = metaRef.current;
    const barFill = barFillRef.current;
    const counter = counterRef.current;
    if (!root || !logo || !ring || !meta || !barFill || !counter) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const circumference = 2 * Math.PI * 108;
    gsap.set(ring, {
      strokeDasharray: circumference,
      strokeDashoffset: circumference,
    });
    gsap.set(logo, { opacity: 0, scale: 0.94, filter: 'blur(10px)' });
    gsap.set(meta, { opacity: 0, y: 10 });
    gsap.set(barFill, { scaleX: 0, transformOrigin: 'left center' });

    const progress = { val: 0 };

    const tl = gsap.timeline({
      onComplete: () => {
        document.body.style.overflow = prevOverflow;
        setDone(true);
      },
    });

    // 1. Optical focus-in of logo + ring sweep + hairline progress (0.00 -> 1.15s)
    tl.to(
      logo,
      {
        opacity: 1,
        scale: 1,
        filter: 'blur(0px)',
        duration: 0.95,
        ease: 'power3.out',
      },
      0.08
    );

    tl.to(
      ring,
      {
        strokeDashoffset: 0,
        duration: 1.15,
        ease: 'power2.inOut',
      },
      0.05
    );

    tl.to(
      meta,
      {
        opacity: 1,
        y: 0,
        duration: 0.65,
        ease: 'power2.out',
      },
      0.22
    );

    tl.to(
      barFill,
      {
        scaleX: 1,
        duration: 1.15,
        ease: 'power2.inOut',
      },
      0.05
    );

    tl.to(
      progress,
      {
        val: 100,
        duration: 1.15,
        ease: 'power2.inOut',
        onUpdate: () => {
          counter.textContent = String(Math.round(progress.val)).padStart(2, '0');
        },
      },
      0.05
    );

    // 2. Brief poised hold at 100, then dissolve emblem & sweep obsidian curtain upward
    tl.to(
      [logo, meta, ring.parentElement],
      {
        opacity: 0,
        y: -16,
        duration: 0.42,
        ease: 'power2.in',
      },
      1.32
    );

    tl.to(
      root,
      {
        yPercent: -100,
        duration: 0.82,
        ease: 'power4.inOut',
      },
      1.5
    );

    return () => {
      tl.kill();
      document.body.style.overflow = prevOverflow;
    };
  }, [done]);

  if (done) return null;

  return (
    <div ref={rootRef} className="site-preloader" aria-hidden="true">
      <div className="site-preloader-glow" />

      <div className="site-preloader-center">
        <div className="site-preloader-emblem">
          <svg
            className="site-preloader-ring"
            viewBox="0 0 240 240"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <circle
              cx="120"
              cy="120"
              r="108"
              stroke="rgba(255, 255, 255, 0.08)"
              strokeWidth="0.75"
            />
            <circle
              ref={ringRef}
              cx="120"
              cy="120"
              r="108"
              stroke="rgba(214, 189, 143, 0.65)"
              strokeWidth="1"
              strokeLinecap="round"
              transform="rotate(-90 120 120)"
            />
          </svg>

          <img
            ref={logoRef}
            src="/images/brand/ophtalmic-logo-white.png?v=2"
            alt="Ophtalmic Compagnie"
            className="site-preloader-logo"
          />
        </div>

        <div ref={metaRef} className="site-preloader-meta">
          <span className="site-preloader-caption">Haute Optique Française · Depuis 1986</span>
          <div className="site-preloader-bar">
            <div ref={barFillRef} className="site-preloader-bar-fill" />
          </div>
          <span ref={counterRef} className="site-preloader-count">
            00
          </span>
        </div>
      </div>
    </div>
  );
}

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

export function SitePreloader() {
  const [done, setDone] = useState(() => {
    if (typeof window === 'undefined') return true;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  const rootRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    if (done) return;
    const root = rootRef.current;
    const logo = logoRef.current;
    if (!root || !logo) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    gsap.set(logo, { opacity: 0, scale: 0.94, filter: 'blur(12px)' });

    const tl = gsap.timeline({
      onComplete: () => {
        document.body.style.overflow = prevOverflow;
        setDone(true);
      },
    });

    // 1. Pure optical focus-in of the Ophtalmic logo
    tl.to(
      logo,
      {
        opacity: 1,
        scale: 1,
        filter: 'blur(0px)',
        duration: 0.95,
        ease: 'power3.out',
      },
      0.1
    );

    // 2. Poised hold, then dissolve logo & lift the obsidian curtain
    tl.to(
      logo,
      {
        opacity: 0,
        y: -14,
        duration: 0.38,
        ease: 'power2.in',
      },
      1.2
    );

    tl.to(
      root,
      {
        yPercent: -100,
        duration: 0.8,
        ease: 'power4.inOut',
      },
      1.36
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
      <img
        ref={logoRef}
        src="/images/brand/ophtalmic-logo-white.png?v=2"
        alt="Ophtalmic Compagnie"
        className="site-preloader-logo-pure"
      />
    </div>
  );
}

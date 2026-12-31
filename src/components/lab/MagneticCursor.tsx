'use client';

import { useEffect, useRef, useState } from 'react';

export function MagneticCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState<string>('');
  const [active, setActive] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (!isFinePointer) return;

    document.body.classList.add('has-custom-cursor');
    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let rafId = 0;

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
      }

      const rawTarget = e.target as HTMLElement | null;
      if (rawTarget?.closest('[data-native-cursor="true"]')) {
        setHidden(true);
        setLabel('');
        setActive(false);
        return;
      }
      setHidden(false);

      const target = rawTarget?.closest('[data-cursor], a, button') as HTMLElement | null;
      if (target) {
        const custom = target.getAttribute('data-cursor');
        setLabel(custom ?? '');
        setActive(true);
      } else {
        setLabel('');
        setActive(false);
      }
    };

    const tick = () => {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    const onLeave = () => {
      setActive(false);
      setLabel('');
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    rafId = requestAnimationFrame(tick);

    return () => {
      document.body.classList.remove('has-custom-cursor');
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      className={`pointer-events-none fixed inset-0 z-[100] hidden transition-opacity duration-150 lg:block ${
        hidden ? 'opacity-0' : 'opacity-100'
      }`}
      aria-hidden="true"
    >
      {/* Precision center dot */}
      <div
        ref={dotRef}
        className={`fixed left-0 top-0 rounded-full bg-[#d9381e] transition-opacity duration-200 ${
          label ? 'h-0 w-0 opacity-0' : 'h-2 w-2 opacity-100'
        }`}
      />
      {/* Trailing magnetic ring / contextual pill */}
      <div
        ref={ringRef}
        className={`fixed left-0 top-0 flex items-center justify-center rounded-full font-mono text-[10px] font-semibold tracking-[0.14em] uppercase transition-all duration-200 ${
          label
            ? 'h-12 w-12 bg-[#d9381e] text-[#f0ece3] shadow-lg shadow-[#d9381e]/25'
            : active
              ? 'h-11 w-11 border border-[#d9381e] bg-[#d9381e]/10 text-transparent'
              : 'h-7 w-7 border border-[#0e0e0d]/45 bg-transparent mix-blend-difference'
        }`}
      >
        {label}
      </div>
    </div>
  );
}

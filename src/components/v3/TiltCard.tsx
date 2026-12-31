'use client';

import { useRef, useState } from 'react';

export function TiltCard({
  children,
  className = '',
  onClick,
}: {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState('perspective(900px) rotateX(0deg) rotateY(0deg)');
  const [glare, setGlare] = useState({ x: 50, y: 50, opacity: 0 });

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rotY = (px - 0.5) * 9;
    const rotX = (0.5 - py) * 9;
    setTransform(`perspective(900px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) translateY(-3px)`);
    setGlare({ x: px * 100, y: py * 100, opacity: 0.16 });
  };

  const onLeave = () => {
    setTransform('perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0px)');
    setGlare((g) => ({ ...g, opacity: 0 }));
  };

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      onClick={onClick}
      style={{ transform, transition: glare.opacity ? 'transform 100ms ease-out' : 'transform 420ms ease-out' }}
      className={`relative overflow-hidden will-change-transform ${className}`}
    >
      {/* Dynamic specular glare */}
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: glare.opacity,
          background: `radial-gradient(280px circle at ${glare.x}% ${glare.y}%, rgba(184,255,44,0.45), transparent 65%)`,
        }}
      />
      {children}
    </div>
  );
}

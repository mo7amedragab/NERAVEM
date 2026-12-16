import { useState } from 'react';
import { BRAND_IMAGES } from '../../data/assets';

interface HeroOrbitalVisualProps {
  alt: string;
}

export function HeroOrbitalVisual({ alt }: HeroOrbitalVisualProps) {
  const [tilt, setTilt] = useState({ x: 0, y: 0, hovered: false });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: nx * 18, y: ny * 18, hovered: true });
  };

  return (
    <div
      onPointerMove={handlePointerMove}
      onPointerLeave={() => setTilt({ x: 0, y: 0, hovered: false })}
      className="relative flex h-[280px] w-full items-center justify-center sm:h-[420px] lg:h-[520px]"
      aria-hidden="true"
    >
      {/* Dynamic Tallium Blue -> Orange Ambient Pulse */}
      <div
        className="nv-pulse-soft pointer-events-none absolute h-[300px] w-[300px] rounded-full sm:h-[460px] sm:w-[460px]"
        style={{
          background:
            'radial-gradient(circle, rgba(59,130,246,0.34) 0%, rgba(249,115,22,0.22) 45%, rgba(139,92,246,0.1) 70%, transparent 80%)',
        }}
      />

      {/* Pointer-Reactive Orbital Gyroscope Container */}
      <div
        className="relative flex items-center justify-center transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
        style={{
          transform: `translate3d(${tilt.x}px, ${tilt.y}px, 0) scale(${tilt.hovered ? 1.035 : 1})`,
        }}
      >
        {/* Outer Orbit Ring + Tallium Blue, Orange & Violet Glowing Nodes */}
        <div className="nv-orbit-slow pointer-events-none absolute h-[255px] w-[255px] rounded-full border border-[#3B82F6]/30 sm:h-[395px] sm:w-[395px] lg:h-[470px] lg:w-[470px]">
          <span
            className="nv-node-pulse absolute -top-1.5 left-1/2 h-3.5 w-3.5 -translate-x-1/2 rounded-full bg-[#3B82F6]"
            style={{ boxShadow: '0 0 24px 6px rgba(59,130,246,0.95)' }}
          />
          <span
            className="nv-node-pulse absolute bottom-7 right-5 h-3 w-3 rounded-full bg-[#F97316]"
            style={{ boxShadow: '0 0 22px 5px rgba(249,115,22,0.92)' }}
          />
          <span
            className="absolute top-1/2 -left-1 h-2.5 w-2.5 rounded-full bg-[#60A5FA]"
            style={{ boxShadow: '0 0 16px 3px rgba(96,165,250,0.85)' }}
          />
        </div>

        {/* Middle Reverse Orbit Ring */}
        <div className="nv-orbit-reverse pointer-events-none absolute h-[200px] w-[200px] rounded-full border border-dashed border-[#F97316]/45 sm:h-[310px] sm:w-[310px] lg:h-[360px] lg:w-[360px]">
          <span
            className="absolute top-8 -left-1.5 h-2.5 w-2.5 rounded-full bg-[#8B5CF6]"
            style={{ boxShadow: '0 0 18px 4px rgba(139,92,246,0.9)' }}
          />
          <span
            className="absolute -bottom-1 right-1/3 h-2.5 w-2.5 rounded-full bg-[#10B981]"
            style={{ boxShadow: '0 0 18px 4px rgba(16,185,129,0.88)' }}
          />
          <span
            className="absolute top-1/4 -right-1 h-2.5 w-2.5 rounded-full bg-[#FB923C]"
            style={{ boxShadow: '0 0 16px 4px rgba(251,146,60,0.9)' }}
          />
        </div>

        {/* Inner Luminous Core Sphere */}
        <div
          className="nv-float-gentle relative h-[155px] w-[155px] overflow-hidden rounded-full border border-[#3B82F6]/60 bg-[#050810] sm:h-[225px] sm:w-[225px] lg:h-[270px] lg:w-[270px]"
          style={{
            boxShadow: tilt.hovered
              ? '0 0 90px -6px rgba(249,115,22,0.58), 0 0 50px -10px rgba(59,130,246,0.65)'
              : '0 0 80px -10px rgba(59,130,246,0.55)',
          }}
        >
          <img
            src={BRAND_IMAGES.heroMonolith}
            alt={alt}
            loading="eager"
            decoding="sync"
            fetchPriority="high"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover opacity-92 mix-blend-lighten transition-transform duration-500"
          />
          <div
            className="absolute inset-0 rounded-full"
            style={{
              background:
                'radial-gradient(circle at 28% 24%, rgba(96,165,250,0.28) 0%, rgba(249,115,22,0.12) 48%, rgba(0,0,0,0.72) 100%)',
            }}
          />
        </div>
      </div>
    </div>
  );
}

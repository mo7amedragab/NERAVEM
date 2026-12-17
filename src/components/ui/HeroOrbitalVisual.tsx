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
    setTilt({ x: nx * 26, y: ny * 26, hovered: true });
  };

  return (
    <div
      onPointerMove={handlePointerMove}
      onPointerLeave={() => setTilt({ x: 0, y: 0, hovered: false })}
      className="relative flex h-[215px] w-full items-center justify-center sm:h-[260px] lg:h-[305px]"
      aria-hidden="true"
    >
      {/* Open borderless multi-color ambient pulse reacting to --accent */}
      <div
        className="nv-pulse-soft pointer-events-none absolute h-[240px] w-[240px] rounded-full sm:h-[320px] sm:w-[320px] lg:h-[360px] lg:w-[360px]"
        style={{
          background:
            'radial-gradient(circle, color-mix(in srgb, var(--accent) 42%, transparent) 0%, rgba(249, 115, 22, 0.26) 44%, rgba(139, 92, 246, 0.16) 68%, transparent 80%)',
        }}
      />

      {/* Pointer-Reactive Floating Orbital Gyroscope (no box frame) */}
      <div
        className="relative flex items-center justify-center transition-transform duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
        style={{
          transform: `translate3d(${tilt.x}px, ${tilt.y}px, 0) scale(${tilt.hovered ? 1.06 : 1})`,
        }}
      >
        {/* Outer Orbit Ring + Multi-Color Glowing Nodes */}
        <div
          className="nv-orbit-slow pointer-events-none absolute h-[205px] w-[205px] rounded-full border sm:h-[250px] sm:w-[250px] lg:h-[295px] lg:w-[295px]"
          style={{ borderColor: 'color-mix(in srgb, var(--accent) 42%, transparent)' }}
        >
          <span
            className="nv-node-pulse absolute -top-1.5 left-1/2 h-3.5 w-3.5 -translate-x-1/2 rounded-full bg-[#3B82F6]"
            style={{ boxShadow: '0 0 24px 6px rgba(59,130,246,0.95)' }}
          />
          <span
            className="nv-node-pulse absolute bottom-5 right-3 h-3 w-3 rounded-full bg-[#F97316]"
            style={{ boxShadow: '0 0 22px 6px rgba(249,115,22,0.95)' }}
          />
          <span
            className="absolute top-1/2 -left-1 h-2.5 w-2.5 rounded-full bg-[#60A5FA]"
            style={{ boxShadow: '0 0 18px 4px rgba(96,165,250,0.9)' }}
          />
        </div>

        {/* Middle Reverse Orbit Ring */}
        <div className="nv-orbit-reverse pointer-events-none absolute h-[160px] w-[160px] rounded-full border border-dashed border-[#F97316]/55 sm:h-[195px] sm:w-[195px] lg:h-[230px] lg:w-[230px]">
          <span
            className="nv-node-pulse absolute top-6 -left-1.5 h-2.5 w-2.5 rounded-full bg-[#8B5CF6]"
            style={{ boxShadow: '0 0 20px 5px rgba(139,92,246,0.95)' }}
          />
          <span
            className="nv-node-pulse absolute -bottom-1 right-1/3 h-2.5 w-2.5 rounded-full bg-[#10B981]"
            style={{ boxShadow: '0 0 20px 5px rgba(16,185,129,0.95)' }}
          />
          <span
            className="absolute top-1/4 -right-1 h-2.5 w-2.5 rounded-full bg-[#FB923C]"
            style={{ boxShadow: '0 0 18px 4px rgba(251,146,60,0.92)' }}
          />
        </div>

        {/* Inner Luminous Core Sphere */}
        <div
          className="nv-float-gentle relative h-[120px] w-[120px] overflow-hidden rounded-full border bg-[#050810] sm:h-[148px] sm:w-[148px] lg:h-[175px] lg:w-[175px]"
          style={{
            borderColor: 'color-mix(in srgb, var(--accent) 68%, transparent)',
            boxShadow: tilt.hovered
              ? '0 0 92px -4px rgba(249,115,22,0.62), 0 0 56px -6px color-mix(in srgb, var(--accent) 78%, transparent)'
              : '0 0 74px -8px color-mix(in srgb, var(--accent) 62%, transparent)',
          }}
        >
          <img
            src={BRAND_IMAGES.heroMonolith}
            alt={alt}
            loading="eager"
            decoding="sync"
            fetchPriority="high"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover opacity-92 mix-blend-lighten transition-transform duration-300"
          />
          <div
            className="absolute inset-0 rounded-full"
            style={{
              background:
                'radial-gradient(circle at 28% 24%, color-mix(in srgb, var(--accent) 34%, transparent) 0%, rgba(249,115,22,0.16) 48%, rgba(5,8,16,0.72) 100%)',
            }}
          />
        </div>
      </div>
    </div>
  );
}

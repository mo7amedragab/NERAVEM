import { useEffect, useRef } from 'react';

export function CursorAmbientGlow() {
  const outerRef = useRef<HTMLDivElement | null>(null);
  const innerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reducedMotion) {
      return;
    }

    let targetX = window.innerWidth * 0.5;
    let targetY = window.innerHeight * 0.35;
    let outerX = targetX;
    let outerY = targetY;
    let innerX = targetX;
    let innerY = targetY;
    let isVisible = false;
    let rafId: number | null = null;

    const setVisibility = (visible: boolean) => {
      if (isVisible === visible) return;
      isVisible = visible;
      if (outerRef.current) {
        outerRef.current.style.opacity = visible ? '0.68' : '0';
      }
      if (innerRef.current) {
        innerRef.current.style.opacity = visible ? '0.72' : '0';
      }
    };

    const tick = () => {
      outerX += (targetX - outerX) * 0.16;
      outerY += (targetY - outerY) * 0.16;
      innerX += (targetX - innerX) * 0.3;
      innerY += (targetY - innerY) * 0.3;

      if (outerRef.current) {
        outerRef.current.style.transform = `translate3d(${outerX - 180}px, ${outerY - 180}px, 0)`;
      }
      if (innerRef.current) {
        innerRef.current.style.transform = `translate3d(${innerX - 75}px, ${innerY - 75}px, 0)`;
      }

      const stillMoving =
        Math.abs(targetX - outerX) > 0.35 ||
        Math.abs(targetY - outerY) > 0.35 ||
        Math.abs(targetX - innerX) > 0.35 ||
        Math.abs(targetY - innerY) > 0.35;

      if (stillMoving) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = null;
      }
    };

    const scheduleTick = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return;
      targetX = event.clientX;
      targetY = event.clientY;
      setVisibility(true);
      scheduleTick();
    };

    const handlePointerLeave = () => {
      setVisibility(false);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.documentElement.addEventListener('mouseleave', handlePointerLeave);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      document.documentElement.removeEventListener('mouseleave', handlePointerLeave);
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  return (
    <div
      className="pointer-events-none fixed inset-0 z-10 overflow-hidden"
      aria-hidden="true"
    >
      <div
        ref={outerRef}
        className="absolute top-0 left-0 h-[360px] w-[360px] rounded-full opacity-0 transition-opacity duration-300"
        style={{
          background:
            'radial-gradient(circle, color-mix(in srgb, var(--accent) 9%, transparent) 0%, color-mix(in srgb, var(--accent) 3.5%, transparent) 44%, transparent 72%)',
          mixBlendMode: 'screen',
          willChange: 'transform, opacity',
        }}
      />
      <div
        ref={innerRef}
        className="absolute top-0 left-0 h-[150px] w-[150px] rounded-full opacity-0 transition-opacity duration-200"
        style={{
          background:
            'radial-gradient(circle, color-mix(in srgb, var(--accent) 12%, transparent) 0%, transparent 68%)',
          mixBlendMode: 'screen',
          willChange: 'transform, opacity',
        }}
      />
    </div>
  );
}

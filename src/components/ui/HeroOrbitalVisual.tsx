import { useEffect, useRef } from 'react';

interface HeroOrbitalVisualProps {
  accentColor: string;
  isRtl?: boolean;
  alt?: string;
}

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace('#', '').trim();
  if (clean.length !== 6) return [59, 130, 246];
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return [
    Number.isNaN(r) ? 59 : r,
    Number.isNaN(g) ? 130 : g,
    Number.isNaN(b) ? 246 : b,
  ];
}

function getHarmonicTriad(hex: string): {
  mid: [number, number, number];
  edge: [number, number, number];
} {
  const lower = hex.trim().toLowerCase();
  if (lower === '#f97316') {
    // Vivid Sunset Orange -> Coral Rose mid -> Electric Violet-Magenta edge
    return { mid: [251, 113, 133], edge: [168, 85, 247] };
  }
  if (lower === '#8b5cf6') {
    // Luminous Violet -> Electric Cobalt mid -> Vibrant Cyan edge
    return { mid: [59, 130, 246], edge: [34, 211, 238] };
  }
  // Electric Blue -> Royal Violet mid -> Radiant Cyan-Teal edge
  return { mid: [139, 92, 246], edge: [56, 189, 248] };
}

function normalize3(x: number, y: number, z: number): [number, number, number] {
  const len = Math.hypot(x, y, z) || 1;
  return [x / len, y / len, z / len];
}

function cross3(
  ax: number,
  ay: number,
  az: number,
  bx: number,
  by: number,
  bz: number
): [number, number, number] {
  return [ay * bz - az * by, az * bx - ax * bz, ax * by - ay * bx];
}

/**
 * Compute shortest squared distance from point P to segment AB, plus segment fraction u in [0,1].
 */
function pointToSegmentDistSq(
  px: number,
  py: number,
  ax: number,
  ay: number,
  bx: number,
  by: number
): { distSq: number; u: number; dx: number; dy: number } {
  const abx = bx - ax;
  const aby = by - ay;
  const lenSq = abx * abx + aby * aby;
  if (lenSq < 0.0001) {
    const dx = px - ax;
    const dy = py - ay;
    return { distSq: dx * dx + dy * dy, u: 0, dx, dy };
  }
  const u = Math.max(0, Math.min(1, ((px - ax) * abx + (py - ay) * aby) / lenSq));
  const cx = ax + u * abx;
  const cy = ay + u * aby;
  const dx = px - cx;
  const dy = py - cy;
  return { distSq: dx * dx + dy * dy, u, dx, dy };
}

/**
 * Interactive High-Density Dual-Sphere Wireframe Nexus:
 * - Tightly packed 220 + 148 contour strands + dense woven latitude grid
 * - Opposing surface rotations: upper dome strands revolve RIGHT, lower dome strands revolve LEFT
 * - Real damped harmonic guitar-string pluck physics when cursor strums across any wire
 * - Smooth progressive tri-tone color harmony continuously synced with site --accent
 */
export function HeroOrbitalVisual({
  accentColor,
  isRtl = false,
}: HeroOrbitalVisualProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const targetRgbRef = useRef<[number, number, number]>(hexToRgb(accentColor));
  const targetTriadRef = useRef(getHarmonicTriad(accentColor));
  const rtlRef = useRef<boolean>(isRtl);

  useEffect(() => {
    targetRgbRef.current = hexToRgb(accentColor);
    targetTriadRef.current = getHarmonicTriad(accentColor);
  }, [accentColor]);

  useEffect(() => {
    rtlRef.current = isRtl;
  }, [isRtl]);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId: number | null = null;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let isVisible = true;
    let isPageActive = document.visibilityState !== 'hidden';

    let curR = targetRgbRef.current[0];
    let curG = targetRgbRef.current[1];
    let curB = targetRgbRef.current[2];
    let midR = targetTriadRef.current.mid[0];
    let midG = targetTriadRef.current.mid[1];
    let midB = targetTriadRef.current.mid[2];
    let edgeR = targetTriadRef.current.edge[0];
    let edgeG = targetTriadRef.current.edge[1];
    let edgeB = targetTriadRef.current.edge[2];
    let rtlFrom = rtlRef.current ? 1 : 0;
    let rtlTo = rtlFrom;
    let rtlProgress = 1;

    // Normalized parallax coordinates
    let pointerNormX = 0;
    let pointerNormY = 0;
    let smoothPx = 0;
    let smoothPy = 0;

    // Local canvas cursor state for guitar-string strumming physics
    let mouseLocalX = -9999;
    let mouseLocalY = -9999;
    let prevLocalX = -9999;
    let prevLocalY = -9999;
    let mouseInside = false;

    // Hyper-dense, tight-spaced contour strands matching Tallium curvature (zero GC allocations)
    const isNarrowInitial = window.innerWidth < 768;
    const RIBS_PRIMARY = isNarrowInitial ? 190 : 340;
    const RIBS_SECONDARY = isNarrowInitial ? 136 : 240;
    const ARC_SEGS = isNarrowInitial ? 32 : 44;
    const COLS = ARC_SEGS + 1;

    const primSX = new Float32Array(RIBS_PRIMARY * COLS);
    const primSY = new Float32Array(RIBS_PRIMARY * COLS);
    const primDepth = new Float32Array(RIBS_PRIMARY);
    const primAmp = new Float32Array(RIBS_PRIMARY);
    const primPhase = new Float32Array(RIBS_PRIMARY);
    const primNode = new Float32Array(RIBS_PRIMARY);

    const secSX = new Float32Array(RIBS_SECONDARY * COLS);
    const secSY = new Float32Array(RIBS_SECONDARY * COLS);
    const secDepth = new Float32Array(RIBS_SECONDARY);
    const secAmp = new Float32Array(RIBS_SECONDARY);
    const secPhase = new Float32Array(RIBS_SECONDARY);
    const secNode = new Float32Array(RIBS_SECONDARY);

    const activePrimList = new Int32Array(RIBS_PRIMARY);
    const activeSecList = new Int32Array(RIBS_SECONDARY);

    const resize = () => {
      const rect = container.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = Math.max(rect.width, 320);
      height = Math.max(rect.height, 420);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
    };

    const handlePointerMove = (e: PointerEvent) => {
      pointerNormX = (e.clientX / Math.max(window.innerWidth, 1) - 0.5) * 2;
      pointerNormY = (e.clientY / Math.max(window.innerHeight, 1) - 0.5) * 2;

      const rect = container.getBoundingClientRect();
      const lx = e.clientX - rect.left;
      const ly = e.clientY - rect.top;
      const inside = lx >= 0 && lx <= rect.width && ly >= 0 && ly <= rect.height;

      if (inside) {
        if (!mouseInside) {
          prevLocalX = lx;
          prevLocalY = ly;
        }
        mouseLocalX = lx;
        mouseLocalY = ly;
        mouseInside = true;
      } else {
        mouseInside = false;
      }
    };

    const handlePointerLeave = () => {
      mouseInside = false;
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('mouseleave', handlePointerLeave, { passive: true });

    let time = 0;
    let lastTimestamp = performance.now();

    const startLoop = () => {
      if (rafId !== null || reducedMotion || !isVisible || !isPageActive) return;
      lastTimestamp = performance.now();
      rafId = window.requestAnimationFrame(renderFrame);
    };

    const stopLoop = () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    const stepPluckPhysics = (
      ribs: number,
      sxArr: Float32Array,
      syArr: Float32Array,
      depthArr: Float32Array,
      ampArr: Float32Array,
      phaseArr: Float32Array,
      nodeArr: Float32Array,
      dt: number,
      mvx: number,
      mvy: number,
      mSpeed: number,
      hasImpulse: boolean
    ) => {
      const damping = Math.exp(-dt * 2.15);
      const phaseStep = dt * 44;
      const hitRadiusSq = 30 * 30;
      const invTotalSegs = 1 / ARC_SEGS;
      const checkMid = hasImpulse && mSpeed > 18;
      const midMx = mouseLocalX - mvx * 0.5;
      const midMy = mouseLocalY - mvy * 0.5;

      for (let i = 0; i < ribs; i++) {
        if (ampArr[i] !== 0) {
          phaseArr[i] += phaseStep;
          ampArr[i] *= damping;
          if (Math.abs(ampArr[i]) < 0.08) {
            ampArr[i] = 0;
            phaseArr[i] = 0;
          }
        }

        if (!hasImpulse || depthArr[i] < -0.02) continue;

        const base = i * COLS;
        let bestDistSq = hitRadiusSq;
        let bestU = 0.5;
        let bestDx = 0;
        let bestDy = 0;
        let bestNx = 0;
        let bestNy = 0;

        for (let j = 2; j < COLS - 3; j += 2) {
          const ax = sxArr[base + j];
          const ay = syArr[base + j];
          const bx = sxArr[base + j + 2];
          const by = syArr[base + j + 2];

          const hit = pointToSegmentDistSq(mouseLocalX, mouseLocalY, ax, ay, bx, by);
          if (hit.distSq < bestDistSq) {
            bestDistSq = hit.distSq;
            bestU = (j + hit.u * 2) * invTotalSegs;
            bestDx = hit.dx;
            bestDy = hit.dy;
            const segLen = Math.hypot(bx - ax, by - ay) || 1;
            bestNx = -(by - ay) / segLen;
            bestNy = (bx - ax) / segLen;
          }

          if (checkMid) {
            const hitMid = pointToSegmentDistSq(midMx, midMy, ax, ay, bx, by);
            if (hitMid.distSq < bestDistSq) {
              bestDistSq = hitMid.distSq;
              bestU = (j + hitMid.u * 2) * invTotalSegs;
              bestDx = hitMid.dx;
              bestDy = hitMid.dy;
              const segLen = Math.hypot(bx - ax, by - ay) || 1;
              bestNx = -(by - ay) / segLen;
              bestNy = (bx - ax) / segLen;
            }
          }
        }

        if (bestDistSq < hitRadiusSq) {
          const proximity = 1 - Math.sqrt(bestDistSq) / 30;
          const dotVel = mvx * bestNx + mvy * bestNy;
          const sideSign =
            Math.abs(dotVel) > 0.3
              ? Math.sign(dotVel)
              : Math.sign(bestDx * bestNx + bestDy * bestNy) || 1;

          const impulseStrength = Math.min(
            24,
            (7.5 + Math.min(mSpeed, 34) * 0.52) * (0.48 + 0.52 * proximity)
          );
          const candidateAmp = sideSign * impulseStrength;

          if (Math.abs(candidateAmp) > Math.abs(ampArr[i]) * 0.72) {
            ampArr[i] = candidateAmp;
            phaseArr[i] = 0;
            nodeArr[i] = Math.max(0.14, Math.min(0.86, bestU));
          }
        }
      }
    };

    const applyVibrationOffset = (
      ribs: number,
      sxArr: Float32Array,
      syArr: Float32Array,
      ampArr: Float32Array,
      phaseArr: Float32Array,
      nodeArr: Float32Array,
      activeOut: Int32Array
    ): number => {
      let activeCount = 0;
      for (let i = 0; i < ribs; i++) {
        const amp = ampArr[i];
        if (Math.abs(amp) <= 0.08) continue;

        activeOut[activeCount++] = i;
        const base = i * COLS;
        const osc = amp * Math.cos(phaseArr[i]);
        const node = nodeArr[i];

        for (let j = 1; j < COLS - 1; j++) {
          const t = j / ARC_SEGS;
          const localPeak = Math.exp(-9 * (t - node) * (t - node));
          const envelope =
            Math.sin(Math.PI * t) * (0.76 + 0.44 * localPeak) +
            Math.sin(2 * Math.PI * t) * 0.14 * Math.sin(phaseArr[i] * 0.5);

          const px = sxArr[base + j - 1];
          const py = syArr[base + j - 1];
          const nxPt = sxArr[base + j + 1];
          const nyPt = syArr[base + j + 1];
          const tx = nxPt - px;
          const ty = nyPt - py;
          const len = Math.hypot(tx, ty) || 1;
          const normX = -ty / len;
          const normY = tx / len;

          const disp = osc * envelope;
          sxArr[base + j] += normX * disp;
          syArr[base + j] += normY * disp;
        }
      }
      return activeCount;
    };

    const renderFrame = (now: number) => {
      rafId = null;
      if (width <= 0 || height <= 0) {
        startLoop();
        return;
      }

      const dt = Math.min((now - lastTimestamp) / 1000, 0.05);
      lastTimestamp = now;

      // Very slow progressive color transition synced with site --accent
      const colorStep = Math.min(1, dt * 0.34);
      const pointerStep = Math.min(1, dt * 1.1);

      const [tr, tg, tb] = targetRgbRef.current;
      const { mid, edge } = targetTriadRef.current;

      curR += (tr - curR) * colorStep;
      curG += (tg - curG) * colorStep;
      curB += (tb - curB) * colorStep;
      midR += (mid[0] - midR) * colorStep;
      midG += (mid[1] - midG) * colorStep;
      midB += (mid[2] - midB) * colorStep;
      edgeR += (edge[0] - edgeR) * colorStep;
      edgeG += (edge[1] - edgeG) * colorStep;
      edgeB += (edge[2] - edgeB) * colorStep;

      smoothPx += (pointerNormX - smoothPx) * pointerStep;
      smoothPy += (pointerNormY - smoothPy) * pointerStep;

      const waveA = 0.5 + 0.5 * Math.sin(time * 0.16);
      const blend1R = Math.round(curR * (1 - waveA * 0.28) + midR * (waveA * 0.28));
      const blend1G = Math.round(curG * (1 - waveA * 0.28) + midG * (waveA * 0.28));
      const blend1B = Math.round(curB * (1 - waveA * 0.28) + midB * (waveA * 0.28));

      const blend2R = Math.round(midR * (1 - waveA * 0.32) + edgeR * (waveA * 0.32));
      const blend2G = Math.round(midG * (1 - waveA * 0.32) + edgeG * (waveA * 0.32));
      const blend2B = Math.round(midB * (1 - waveA * 0.32) + edgeB * (waveA * 0.32));

      const r = Math.round(curR);
      const g = Math.round(curG);
      const b = Math.round(curB);
      const r2 = Math.round(midR);
      const g2 = Math.round(midG);
      const b2 = Math.round(midB);
      const r3 = Math.round(edgeR);
      const g3 = Math.round(edgeG);
      const b3 = Math.round(edgeB);

      const hr = Math.min(255, Math.round(curR * 0.68 + 255 * 0.32));
      const hg = Math.min(255, Math.round(curG * 0.68 + 255 * 0.32));
      const hb = Math.min(255, Math.round(curB * 0.68 + 255 * 0.32));

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const targetRtlMix = rtlRef.current ? 1 : 0;
      const easeInOutCubic = (t: number) =>
        t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

      if (reducedMotion) {
        rtlFrom = targetRtlMix;
        rtlTo = targetRtlMix;
        rtlProgress = 1;
      } else if (rtlTo !== targetRtlMix) {
        const curEased =
          rtlProgress >= 1
            ? rtlTo
            : rtlFrom + (rtlTo - rtlFrom) * easeInOutCubic(rtlProgress);
        rtlFrom = curEased;
        rtlTo = targetRtlMix;
        rtlProgress = 0;
      }

      if (rtlProgress < 1) {
        rtlProgress = Math.min(1, rtlProgress + dt / 0.64);
      }

      const easedRtl =
        rtlProgress >= 1
          ? rtlTo
          : rtlFrom + (rtlTo - rtlFrom) * easeInOutCubic(rtlProgress);

      const isMobile = width < 768;
      // Smoothly sweeps +1 (LTR right-anchored) -> -1 (RTL left-anchored)
      const dirSign = 1 - 2 * easedRtl;

      const scale = Math.min(
        width * (isMobile ? 0.78 : 0.64),
        height * (isMobile ? 0.72 : 0.88)
      );
      const ltrX = width * (isMobile ? 0.8 : 0.815);
      const rtlX = width * (isMobile ? 0.2 : 0.185);
      const nexusX = ltrX + (rtlX - ltrX) * easedRtl;
      const nexusY = height * (isMobile ? 0.56 : 0.56);
      const focalDist = scale * 4.5;

      // Soft radial ambient glow centered slightly into the twin domes
      const ambientGlow = ctx.createRadialGradient(
        nexusX - dirSign * scale * 0.18,
        nexusY - scale * 0.08,
        scale * 0.03,
        nexusX - dirSign * scale * 0.34,
        nexusY - scale * 0.14,
        scale * 1.85
      );
      ambientGlow.addColorStop(0, `rgba(${hr}, ${hg}, ${hb}, 0.24)`);
      ambientGlow.addColorStop(0.28, `rgba(${r}, ${g}, ${b}, 0.15)`);
      ambientGlow.addColorStop(0.58, `rgba(${blend2R}, ${blend2G}, ${blend2B}, 0.07)`);
      ambientGlow.addColorStop(1, 'rgba(5, 8, 16, 0)');
      ctx.fillStyle = ambientGlow;
      ctx.fillRect(0, 0, width, height);

      // Angled 3D viewpoint matching Tallium's sweeping dome curvature
      const yaw = dirSign * -0.24 + smoothPx * 0.045;
      const pitch = 0.1 + smoothPy * 0.038;
      const cosY = Math.cos(yaw);
      const sinY = Math.sin(yaw);
      const cosX = Math.cos(pitch);
      const sinX = Math.sin(pitch);

      const project = (x: number, y: number, z: number) => {
        const x1 = x * cosY - z * sinY;
        const z1 = x * sinY + z * cosY;
        const y2 = y * cosX - z1 * sinX;
        const z2 = y * sinX + z1 * cosX;

        const p = focalDist / (focalDist - z2 * scale * 0.42);
        return {
          sx: nexusX + x1 * scale * p,
          sy: nexusY + y2 * scale * p,
          rz: z2,
        };
      };

      // Three progressive harmonic gradients synced across both spheres
      const gradFamilyA = ctx.createLinearGradient(
        nexusX + dirSign * scale * 0.06,
        nexusY + scale * 0.08,
        nexusX - dirSign * scale * 1.45,
        nexusY - scale * 0.96
      );
      gradFamilyA.addColorStop(0, `rgba(${hr}, ${hg}, ${hb}, 0.95)`);
      gradFamilyA.addColorStop(0.22, `rgba(${r}, ${g}, ${b}, 0.9)`);
      gradFamilyA.addColorStop(0.56, `rgba(${blend1R}, ${blend1G}, ${blend1B}, 0.66)`);
      gradFamilyA.addColorStop(0.84, `rgba(${r2}, ${g2}, ${b2}, 0.22)`);
      gradFamilyA.addColorStop(1, `rgba(${r3}, ${g3}, ${b3}, 0.03)`);

      const gradFamilyB = ctx.createLinearGradient(
        nexusX + dirSign * scale * 0.04,
        nexusY - scale * 0.04,
        nexusX - dirSign * scale * 1.38,
        nexusY - scale * 0.9
      );
      gradFamilyB.addColorStop(0, `rgba(${r}, ${g}, ${b}, 0.92)`);
      gradFamilyB.addColorStop(0.28, `rgba(${blend2R}, ${blend2G}, ${blend2B}, 0.84)`);
      gradFamilyB.addColorStop(0.62, `rgba(${r3}, ${g3}, ${b3}, 0.5)`);
      gradFamilyB.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0.04)`);

      const gradFamilyC = ctx.createLinearGradient(
        nexusX,
        nexusY + scale * 0.04,
        nexusX - dirSign * scale * 1.3,
        nexusY - scale * 0.86
      );
      gradFamilyC.addColorStop(0, `rgba(${hr}, ${hg}, ${hb}, 0.9)`);
      gradFamilyC.addColorStop(0.26, `rgba(${r2}, ${g2}, ${b2}, 0.82)`);
      gradFamilyC.addColorStop(0.6, `rgba(${r3}, ${g3}, ${b3}, 0.55)`);
      gradFamilyC.addColorStop(1, `rgba(${blend1R}, ${blend1G}, ${blend1B}, 0.04)`);

      const gradSecondaryA = ctx.createLinearGradient(
        nexusX,
        nexusY,
        nexusX + dirSign * scale * 0.96,
        nexusY + scale * 0.38
      );
      gradSecondaryA.addColorStop(0, `rgba(${hr}, ${hg}, ${hb}, 0.95)`);
      gradSecondaryA.addColorStop(0.32, `rgba(${r}, ${g}, ${b}, 0.86)`);
      gradSecondaryA.addColorStop(0.7, `rgba(${blend2R}, ${blend2G}, ${blend2B}, 0.54)`);
      gradSecondaryA.addColorStop(1, `rgba(${r3}, ${g3}, ${b3}, 0.16)`);

      const gradSecondaryB = ctx.createLinearGradient(
        nexusX,
        nexusY,
        nexusX + dirSign * scale * 0.92,
        nexusY + scale * 0.42
      );
      gradSecondaryB.addColorStop(0, `rgba(${r}, ${g}, ${b}, 0.92)`);
      gradSecondaryB.addColorStop(0.36, `rgba(${blend1R}, ${blend1G}, ${blend1B}, 0.82)`);
      gradSecondaryB.addColorStop(0.74, `rgba(${r3}, ${g3}, ${b3}, 0.52)`);
      gradSecondaryB.addColorStop(1, `rgba(${r2}, ${g2}, ${b2}, 0.16)`);

      const gradGlowPass = ctx.createRadialGradient(
        nexusX,
        nexusY,
        scale * 0.02,
        nexusX - dirSign * scale * 0.16,
        nexusY - scale * 0.06,
        scale * 1.48
      );
      gradGlowPass.addColorStop(0, `rgba(${r}, ${g}, ${b}, 0.25)`);
      gradGlowPass.addColorStop(0.45, `rgba(${blend1R}, ${blend1G}, ${blend1B}, 0.13)`);
      gradGlowPass.addColorStop(1, `rgba(${r3}, ${g3}, ${b3}, 0.02)`);

      // ==================================================================
      // 1. Tallium Upper-Left Dome (340 tight wires rotating cleanly RIGHT)
      //    Oriented along (-0.84, -0.48, 0.24) so the outer dome bows low-left
      //    & sweeps dramatically across the top-right, curving cleanly to the pinch!
      // ==================================================================
      const [ux1, uy1, uz1] = normalize3(-dirSign * 0.84, -0.48, 0.24);
      const c1 = cross3(ux1, uy1, uz1, 0, 0, 1);
      const [vx1, vy1, vz1] = normalize3(c1[0], c1[1], c1[2]);
      const c2 = cross3(ux1, uy1, uz1, vx1, vy1, vz1);
      const [wx1, wy1, wz1] = normalize3(c2[0], c2[1], c2[2]);

      const rPrim = 0.78;
      const spinPrimary = -time * 0.064;

      for (let i = 0; i < RIBS_PRIMARY; i++) {
        const theta = (i / RIBS_PRIMARY) * Math.PI * 2 + spinPrimary;
        const cosT = Math.cos(theta);
        const sinT = Math.sin(theta);
        const rowBase = i * COLS;
        let dSum = 0;

        for (let j = 0; j < COLS; j++) {
          const t = j / ARC_SEGS;
          const phi = t * Math.PI * 0.94;
          const sinP = Math.sin(phi);
          const oneMinusCos = 1 - Math.cos(phi);

          const lx = rPrim * (oneMinusCos * ux1 + sinP * (cosT * vx1 + sinT * wx1));
          const ly = rPrim * (oneMinusCos * uy1 + sinP * (cosT * vy1 + sinT * wy1));
          const lz = rPrim * (oneMinusCos * uz1 + sinP * (cosT * vz1 + sinT * wz1));

          const p = project(lx, ly, lz);
          primSX[rowBase + j] = p.sx;
          primSY[rowBase + j] = p.sy;
          dSum += p.rz;
        }
        primDepth[i] = dSum / COLS;
      }

      // ==================================================================
      // 2. Tallium Lower-Right Dome (240 tight wires rotating cleanly LEFT)
      //    Oriented along (+0.90, +0.28, +0.22) so its glowing upper rim leaps
      //    UP-RIGHT from the pinch point toward ~30% height off the right edge!
      // ==================================================================
      const [ux2, uy2, uz2] = normalize3(dirSign * 0.9, 0.28, 0.22);
      const c3 = cross3(ux2, uy2, uz2, 0, 0, 1);
      const [vx2, vy2, vz2] = normalize3(c3[0], c3[1], c3[2]);
      const c4 = cross3(ux2, uy2, uz2, vx2, vy2, vz2);
      const [wx2, wy2, wz2] = normalize3(c4[0], c4[1], c4[2]);

      const rSec = 0.58;
      const spinSecondary = -time * 0.078;

      for (let i = 0; i < RIBS_SECONDARY; i++) {
        const theta = (i / RIBS_SECONDARY) * Math.PI * 2 + spinSecondary;
        const cosT = Math.cos(theta);
        const sinT = Math.sin(theta);
        const rowBase = i * COLS;
        let dSum = 0;

        for (let j = 0; j < COLS; j++) {
          const t = j / ARC_SEGS;
          const phi = t * Math.PI * 0.9;
          const sinP = Math.sin(phi);
          const oneMinusCos = 1 - Math.cos(phi);

          const lx = rSec * (oneMinusCos * ux2 + sinP * (cosT * vx2 + sinT * wx2));
          const ly = rSec * (oneMinusCos * uy2 + sinP * (cosT * vy2 + sinT * wy2));
          const lz = rSec * (oneMinusCos * uz2 + sinP * (cosT * vz2 + sinT * wz2));

          const p = project(lx, ly, lz);
          secSX[rowBase + j] = p.sx;
          secSY[rowBase + j] = p.sy;
          dSum += p.rz;
        }
        secDepth[i] = dSum / COLS;
      }

      // ==================================================================
      // 3. Guitar-String Mouse Interaction Physics
      // ==================================================================
      let activePrimCount = 0;
      let activeSecCount = 0;
      if (!reducedMotion) {
        const mvx = mouseInside ? mouseLocalX - prevLocalX : 0;
        const mvy = mouseInside ? mouseLocalY - prevLocalY : 0;
        const mSpeed = Math.hypot(mvx, mvy);
        const hasImpulse = mouseInside && mSpeed > 0.6;

        stepPluckPhysics(
          RIBS_PRIMARY,
          primSX,
          primSY,
          primDepth,
          primAmp,
          primPhase,
          primNode,
          dt,
          mvx,
          mvy,
          mSpeed,
          hasImpulse
        );
        stepPluckPhysics(
          RIBS_SECONDARY,
          secSX,
          secSY,
          secDepth,
          secAmp,
          secPhase,
          secNode,
          dt,
          mvx,
          mvy,
          mSpeed,
          hasImpulse
        );

        activePrimCount = applyVibrationOffset(
          RIBS_PRIMARY,
          primSX,
          primSY,
          primAmp,
          primPhase,
          primNode,
          activePrimList
        );
        activeSecCount = applyVibrationOffset(
          RIBS_SECONDARY,
          secSX,
          secSY,
          secAmp,
          secPhase,
          secNode,
          activeSecList
        );

        prevLocalX = mouseLocalX;
        prevLocalY = mouseLocalY;
      }

      // ==================================================================
      // RENDERING (Pure sleek Tallium contour mesh — tight-packed strands!)
      // ==================================================================
      // 1) Whisper-soft back-hemisphere contours for translucent 3D depth without clutter
      ctx.beginPath();
      for (let i = 0; i < RIBS_PRIMARY; i += 2) {
        if (primDepth[i] >= 0) continue;
        const base = i * COLS;
        ctx.moveTo(primSX[base], primSY[base]);
        for (let j = 1; j < COLS; j++) ctx.lineTo(primSX[base + j], primSY[base + j]);
      }
      for (let i = 0; i < RIBS_SECONDARY; i += 2) {
        if (secDepth[i] >= 0) continue;
        const base = i * COLS;
        ctx.moveTo(secSX[base], secSY[base]);
        for (let j = 1; j < COLS; j++) ctx.lineTo(secSX[base + j], secSY[base + j]);
      }
      ctx.strokeStyle = `rgba(${blend1R}, ${blend1G}, ${blend1B}, 0.085)`;
      ctx.lineWidth = 0.45;
      ctx.stroke();

      // 2) Tri-family interleaved ultra-tight front strands on Upper Sphere
      const frontGrads = [gradFamilyA, gradFamilyB, gradFamilyC];
      for (let fam = 0; fam < 3; fam++) {
        ctx.beginPath();
        for (let i = fam; i < RIBS_PRIMARY; i += 3) {
          if (primDepth[i] < -0.02) continue;
          const base = i * COLS;
          ctx.moveTo(primSX[base], primSY[base]);
          for (let j = 1; j < COLS; j++) ctx.lineTo(primSX[base + j], primSY[base + j]);
        }
        if (fam === 0) {
          ctx.strokeStyle = gradGlowPass;
          ctx.lineWidth = 1.6;
          ctx.stroke();
        }
        ctx.strokeStyle = frontGrads[fam];
        ctx.lineWidth = fam === 0 ? 0.72 : 0.66;
        ctx.stroke();
      }

      // 3) Dual-interleaved ultra-tight front strands on Lower Sphere
      const secGrads = [gradSecondaryA, gradSecondaryB];
      for (let fam = 0; fam < 2; fam++) {
        ctx.beginPath();
        for (let i = fam; i < RIBS_SECONDARY; i += 2) {
          if (secDepth[i] < -0.02) continue;
          const base = i * COLS;
          ctx.moveTo(secSX[base], secSY[base]);
          for (let j = 1; j < COLS; j++) ctx.lineTo(secSX[base + j], secSY[base + j]);
        }
        if (fam === 0) {
          ctx.strokeStyle = gradGlowPass;
          ctx.lineWidth = 1.5;
          ctx.stroke();
        }
        ctx.strokeStyle = secGrads[fam];
        ctx.lineWidth = 0.68;
        ctx.stroke();
      }

      // 4) Luminous plucked guitar-string highlight on active vibrating wires
      if (activePrimCount > 0 || activeSecCount > 0) {
        ctx.beginPath();
        for (let k = 0; k < activePrimCount; k++) {
          const i = activePrimList[k];
          const base = i * COLS;
          ctx.moveTo(primSX[base], primSY[base]);
          for (let j = 1; j < COLS; j++) ctx.lineTo(primSX[base + j], primSY[base + j]);
        }
        for (let k = 0; k < activeSecCount; k++) {
          const i = activeSecList[k];
          const base = i * COLS;
          ctx.moveTo(secSX[base], secSY[base]);
          for (let j = 1; j < COLS; j++) ctx.lineTo(secSX[base + j], secSY[base + j]);
        }
        ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, 0.28)`;
        ctx.lineWidth = 3.0;
        ctx.stroke();
        ctx.strokeStyle = `rgba(${hr}, ${hg}, ${hb}, 0.94)`;
        ctx.lineWidth = 1.15;
        ctx.stroke();
      }

      // 5) Radiant pinch nexus bloom where both kissing domes meet
      const coreScreen = project(0, 0, 0);
      const pinchBloom = ctx.createRadialGradient(
        coreScreen.sx,
        coreScreen.sy,
        1,
        coreScreen.sx,
        coreScreen.sy,
        scale * 0.24
      );
      pinchBloom.addColorStop(0, `rgba(255, 255, 255, 0.84)`);
      pinchBloom.addColorStop(0.22, `rgba(${hr}, ${hg}, ${hb}, 0.56)`);
      pinchBloom.addColorStop(0.58, `rgba(${r}, ${g}, ${b}, 0.2)`);
      pinchBloom.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);
      ctx.fillStyle = pinchBloom;
      ctx.beginPath();
      ctx.arc(coreScreen.sx, coreScreen.sy, scale * 0.24, 0, Math.PI * 2);
      ctx.fill();

      // Subtle slow traveling light glints along select front strands
      const glintIndices = [24, 108, 192, 276];
      for (let k = 0; k < glintIndices.length; k++) {
        const ribIdx = Math.min(RIBS_PRIMARY - 1, glintIndices[k]);
        if (primDepth[ribIdx] < -0.03) continue;
        const progress = ((time * 0.055 + k * 0.26) % 1) * (ARC_SEGS - 1);
        const idx0 = Math.floor(progress);
        const frac = progress - idx0;
        const base = ribIdx * COLS;
        const px = primSX[base + idx0] + (primSX[base + idx0 + 1] - primSX[base + idx0]) * frac;
        const py = primSY[base + idx0] + (primSY[base + idx0 + 1] - primSY[base + idx0]) * frac;

        ctx.beginPath();
        ctx.arc(px, py, 3.4, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${blend2R}, ${blend2G}, ${blend2B}, 0.34)`;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(px, py, 1.35, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${hr}, ${hg}, ${hb}, 0.9)`;
        ctx.fill();
      }

      if (!reducedMotion && isVisible && isPageActive) {
        time += dt;
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        if (isVisible) {
          startLoop();
        } else {
          stopLoop();
        }
      },
      { threshold: 0.01 }
    );
    observer.observe(container);

    const handleVisibility = () => {
      isPageActive = document.visibilityState !== 'hidden';
      if (isPageActive) {
        startLoop();
      } else {
        stopLoop();
      }
    };
    document.addEventListener('visibilitychange', handleVisibility);

    renderFrame(performance.now());
    startLoop();

    return () => {
      stopLoop();
      observer.disconnect();
      document.removeEventListener('visibilitychange', handleVisibility);
      document.removeEventListener('mouseleave', handlePointerLeave);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', handlePointerMove);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      <canvas ref={canvasRef} className="block h-full w-full" />
      <div
        className={`pointer-events-none absolute inset-0 bg-gradient-to-r from-[#050810] via-[#050810]/65 via-42% to-transparent transition-opacity duration-500 ${
          isRtl ? 'opacity-0' : 'opacity-100'
        }`}
      />
      <div
        className={`pointer-events-none absolute inset-0 bg-gradient-to-l from-[#050810] via-[#050810]/65 via-42% to-transparent transition-opacity duration-500 ${
          isRtl ? 'opacity-100' : 'opacity-0'
        }`}
      />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#050810] to-transparent" />
    </div>
  );
}

import { useEffect, useRef } from 'react';

interface ParticleFieldProps {
  /** Disables motion cleanly for accessibility tests or static fallback. */
  disabled?: boolean;
  className?: string;
}

interface OrbitalStar {
  orbitRadius: number;
  angle: number;
  angularVelocity: number;
  depthZ: number;
  eccentricity: number;
  baseSize: number;
  alpha: number;
  twinklePhase: number;
}

/**
 * Original CaloViet Deep-Space 3D Orbital Particle Field (CaloMotion V2.0).
 * Pure lightweight Canvas 2D (zero WebGL / Three.js bloat):
 * - Mounted ONLY on public Landing Page hero (NEVER on operational workspaces).
 * - Automatically pauses when offscreen (IntersectionObserver) or when document is hidden.
 * - Renders a single calm static starfield (zero RAF loop) under prefers-reduced-motion.
 */
export function ParticleField({ disabled = false, className = '' }: ParticleFieldProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (typeof navigator !== 'undefined' && /jsdom/i.test(navigator.userAgent)) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotionQuery =
      typeof window !== 'undefined' && typeof window.matchMedia === 'function'
        ? window.matchMedia('(prefers-reduced-motion: reduce)')
        : null;

    let isReduced = disabled || Boolean(reducedMotionQuery?.matches);
    let isVisible = true;
    let rafId: number | null = null;
    let lastTime = performance.now();
    const pointer = { x: -9999, y: -9999, active: false };
    let stars: OrbitalStar[] = [];

    const buildStars = (w: number, h: number) => {
      const count = w < 640 ? 64 : 132;
      const maxR = Math.hypot(w * 0.56, h * 0.58);
      const list: OrbitalStar[] = [];
      for (let i = 0; i < count; i++) {
        const s1 = Math.abs(Math.sin(i * 12.9898 + 1.37));
        const s2 = Math.abs(Math.cos(i * 78.233 + 0.61));
        const depthZ = 0.32 + s1 * 0.68;
        const orbitRadius = 90 + Math.pow(s2, 0.72) * (maxR - 90);
        list.push({
          orbitRadius,
          angle: (i / count) * Math.PI * 2 + s1 * 1.4,
          angularVelocity: (0.000032 + depthZ * 0.000052) * (i % 5 === 0 ? -0.6 : 1),
          depthZ,
          eccentricity: 0.52 + (i % 4) * 0.08,
          baseSize: 0.75 + depthZ * 1.65,
          alpha: 0.14 + depthZ * 0.56,
          twinklePhase: i * 0.91
        });
      }
      stars = list;
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = Math.max(1, Math.floor(rect.width));
      const height = Math.max(1, Math.floor(rect.height));
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildStars(width, height);
    };

    const drawFrame = (now: number) => {
      const dt = Math.min(now - lastTime, 50);
      lastTime = now;
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      const cx = w * 0.5;
      const cy = h * 0.38;

      ctx.clearRect(0, 0, w, h);

      ctx.save();
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.045)';
      ctx.lineWidth = 1;
      for (const factor of [0.24, 0.42, 0.64]) {
        ctx.beginPath();
        ctx.ellipse(cx, cy, w * factor, w * factor * 0.48, -0.14, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.restore();

      const projected: Array<{ x: number; y: number; z: number; alpha: number; r: number }> = [];

      for (const s of stars) {
        if (!isReduced) {
          s.angle += s.angularVelocity * dt;
        }
        const rawX = Math.cos(s.angle) * s.orbitRadius;
        const rawY = Math.sin(s.angle) * s.orbitRadius * s.eccentricity;
        const tilt = -0.14;
        let x = cx + rawX * Math.cos(tilt) - rawY * Math.sin(tilt);
        let y = cy + rawX * Math.sin(tilt) + rawY * Math.cos(tilt);

        if (!isReduced && pointer.active) {
          const parallaxX = ((pointer.x - cx) / Math.max(w, 1)) * 18 * s.depthZ;
          const parallaxY = ((pointer.y - cy) / Math.max(h, 1)) * 12 * s.depthZ;
          x -= parallaxX;
          y -= parallaxY;

          const dx = x - pointer.x;
          const dy = y - pointer.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 130 && dist > 0.1) {
            const push = ((130 - dist) / 130) * 16 * s.depthZ;
            x += (dx / dist) * push;
            y += (dy / dist) * push;
          }
        }

        const twinkle = isReduced ? 1 : 0.78 + 0.22 * Math.sin(now * 0.0014 + s.twinklePhase);
        const a = Math.min(0.88, s.alpha * twinkle);
        projected.push({ x, y, z: s.depthZ, alpha: a, r: s.baseSize });
      }

      if (!isReduced && pointer.active) {
        ctx.lineWidth = 0.75;
        for (const pt of projected) {
          const dist = Math.hypot(pt.x - pointer.x, pt.y - pointer.y);
          if (dist < 140) {
            const lineAlpha = (1 - dist / 140) * 0.18 * pt.z;
            ctx.strokeStyle = `rgba(255, 255, 255, ${lineAlpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(pointer.x, pointer.y);
            ctx.lineTo(pt.x, pt.y);
            ctx.stroke();
          }
        }
      }

      for (const pt of projected) {
        if (pt.z > 0.78) {
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, pt.r * 2.6, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255, 255, 255, ${(pt.alpha * 0.14).toFixed(3)})`;
          ctx.fill();
        }
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, pt.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${pt.alpha.toFixed(3)})`;
        ctx.fill();
      }
    };

    const stopLoop = () => {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    const tick = (now: number) => {
      if (!isVisible || document.hidden || isReduced) {
        stopLoop();
        return;
      }
      drawFrame(now);
      rafId = requestAnimationFrame(tick);
    };

    const startIfAllowed = () => {
      stopLoop();
      lastTime = performance.now();
      drawFrame(lastTime);
      if (!isReduced && isVisible && !document.hidden) {
        rafId = requestAnimationFrame(tick);
      }
    };

    resize();
    startIfAllowed();

    const onPointerMove = (evt: PointerEvent) => {
      if (evt.pointerType !== 'mouse' || isReduced) return;
      const rect = canvas.getBoundingClientRect();
      pointer.x = evt.clientX - rect.left;
      pointer.y = evt.clientY - rect.top;
      pointer.active = true;
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    const onVisibility = () => {
      if (document.hidden) stopLoop();
      else startIfAllowed();
    };

    const onMotionChange = (evt: MediaQueryListEvent) => {
      isReduced = disabled || evt.matches;
      startIfAllowed();
    };

    let observer: IntersectionObserver | null = null;
    if (typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        (entries) => {
          isVisible = Boolean(entries[0]?.isIntersecting);
          if (isVisible) startIfAllowed();
          else stopLoop();
        },
        { threshold: 0.05 }
      );
      observer.observe(canvas);
    }

    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerleave', onPointerLeave);
    document.addEventListener('visibilitychange', onVisibility);
    reducedMotionQuery?.addEventListener?.('change', onMotionChange);

    return () => {
      stopLoop();
      observer?.disconnect();
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerleave', onPointerLeave);
      document.removeEventListener('visibilitychange', onVisibility);
      reducedMotionQuery?.removeEventListener?.('change', onMotionChange);
    };
  }, [disabled]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      data-testid="caloviet-particle-field"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    />
  );
}

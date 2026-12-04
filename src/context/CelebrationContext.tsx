import React, { createContext, useCallback, useContext, useEffect, useRef } from 'react';

export type BurstPreset = 'confetti' | 'hearts' | 'stars' | 'grand';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rotation: number;
  vRot: number;
  color: string;
  shape: 'rect' | 'circle' | 'heart' | 'star';
  alpha: number;
  decay: number;
  gravity: number;
}

interface CelebrationContextValue {
  triggerBurst: (preset?: BurstPreset, originXRatio?: number, originYRatio?: number) => void;
}

const COLORS = [
  '#FF6FA5',
  '#FFB830',
  '#7ED6DF',
  '#A29BFE',
  '#55EFC4',
  '#FF9F89',
  '#FD79A8',
  '#FFEAA7',
];

const HEART_COLORS = ['#FF5D9E', '#FF85B3', '#FFB3C6', '#E84393', '#FFD166'];

const CelebrationContext = createContext<CelebrationContextValue | null>(null);

function drawHeart(ctx: CanvasRenderingContext2D, size: number) {
  ctx.beginPath();
  const s = size * 0.5;
  ctx.moveTo(0, s * 0.35);
  ctx.bezierCurveTo(-s, -s * 0.5, -s * 1.4, s * 0.7, 0, s * 1.45);
  ctx.bezierCurveTo(s * 1.4, s * 0.7, s, -s * 0.5, 0, s * 0.35);
  ctx.fill();
}

function drawStar(ctx: CanvasRenderingContext2D, size: number) {
  ctx.beginPath();
  const spikes = 5;
  const outer = size * 0.65;
  const inner = size * 0.3;
  for (let i = 0; i < spikes * 2; i++) {
    const r = i % 2 === 0 ? outer : inner;
    const angle = (i * Math.PI) / spikes - Math.PI / 2;
    const x = Math.cos(angle) * r;
    const y = Math.sin(angle) * r;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.fill();
}

export const CelebrationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<Particle[]>([]);
  const rafRef = useRef<number | null>(null);

  const runLoop = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) {
      rafRef.current = null;
      return;
    }
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      rafRef.current = null;
      return;
    }

    const dpr = window.devicePixelRatio || 1;
    const width = window.innerWidth;
    const height = window.innerHeight;
    if (canvas.width !== Math.floor(width * dpr) || canvas.height !== Math.floor(height * dpr)) {
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
    }

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, width, height);

    const alive: Particle[] = [];
    for (const p of particlesRef.current) {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += p.gravity;
      p.vx *= 0.99;
      p.rotation += p.vRot;
      p.alpha -= p.decay;

      if (p.alpha > 0.02 && p.y < height + 40) {
        alive.push(p);
        ctx.save();
        ctx.globalAlpha = Math.max(0, Math.min(1, p.alpha));
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.fillStyle = p.color;

        if (p.shape === 'rect') {
          ctx.fillRect(-p.size * 0.5, -p.size * 0.32, p.size, p.size * 0.64);
        } else if (p.shape === 'circle') {
          ctx.beginPath();
          ctx.arc(0, 0, p.size * 0.42, 0, Math.PI * 2);
          ctx.fill();
        } else if (p.shape === 'heart') {
          drawHeart(ctx, p.size);
        } else {
          drawStar(ctx, p.size);
        }
        ctx.restore();
      }
    }

    particlesRef.current = alive;
    if (alive.length > 0) {
      rafRef.current = requestAnimationFrame(runLoop);
    } else {
      ctx.clearRect(0, 0, width, height);
      rafRef.current = null;
    }
  }, []);

  const triggerBurst = useCallback(
    (preset: BurstPreset = 'confetti', originXRatio = 0.5, originYRatio = 0.45) => {
      if (typeof window === 'undefined') return;
      const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
      const width = window.innerWidth;
      const height = window.innerHeight;
      const ox = width * originXRatio;
      const oy = height * originYRatio;

      const countMap: Record<BurstPreset, number> = {
        confetti: reducedMotion ? 22 : 64,
        hearts: reducedMotion ? 18 : 48,
        stars: reducedMotion ? 16 : 42,
        grand: reducedMotion ? 32 : 115,
      };

      const count = countMap[preset];
      const next: Particle[] = [];

      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed =
          preset === 'grand' ? 3.5 + Math.random() * 9.5 : 2.5 + Math.random() * 7.2;

        let shape: Particle['shape'] = 'rect';
        let color = COLORS[i % COLORS.length];

        if (preset === 'hearts') {
          shape = i % 4 === 0 ? 'star' : 'heart';
          color = HEART_COLORS[i % HEART_COLORS.length];
        } else if (preset === 'stars') {
          shape = i % 3 === 0 ? 'circle' : 'star';
          color = i % 2 === 0 ? '#FFB830' : COLORS[i % COLORS.length];
        } else if (preset === 'grand') {
          const r = i % 4;
          shape = r === 0 ? 'heart' : r === 1 ? 'star' : r === 2 ? 'rect' : 'circle';
          color = r === 0 ? HEART_COLORS[i % HEART_COLORS.length] : COLORS[i % COLORS.length];
        } else {
          shape = i % 3 === 0 ? 'circle' : i % 5 === 0 ? 'star' : 'rect';
        }

        const spawnX =
          preset === 'grand' ? width * (0.2 + Math.random() * 0.6) : ox + (Math.random() - 0.5) * 40;
        const spawnY =
          preset === 'grand' ? height * (0.25 + Math.random() * 0.35) : oy + (Math.random() - 0.5) * 30;

        next.push({
          x: spawnX,
          y: spawnY,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - (preset === 'hearts' ? 3.2 : 4.2),
          size: shape === 'heart' || shape === 'star' ? 11 + Math.random() * 10 : 8 + Math.random() * 8,
          rotation: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 0.16,
          color,
          shape,
          alpha: 1,
          decay: 0.0085 + Math.random() * 0.007,
          gravity: preset === 'hearts' ? 0.09 : 0.16,
        });
      }

      // Cap total particles so mobile stays silky smooth
      particlesRef.current = [...particlesRef.current.slice(-140), ...next];
      if (rafRef.current === null) {
        rafRef.current = requestAnimationFrame(runLoop);
      }
    },
    [runLoop]
  );

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  return (
    <CelebrationContext.Provider value={{ triggerBurst }}>
      {children}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-50 h-full w-full"
      />
    </CelebrationContext.Provider>
  );
};

export function useCelebration(): CelebrationContextValue {
  const ctx = useContext(CelebrationContext);
  if (!ctx) {
    throw new Error('useCelebration must be used within CelebrationProvider');
  }
  return ctx;
}

import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { KandyanLotusCrest } from './HeritageMotifs';
import type { TranslationContent } from '../data/translations';

interface CinematicIntroProps {
  t: TranslationContent;
  isOpen: boolean;
  onComplete: () => void;
}

export function CinematicIntro({ t, isOpen, onComplete }: CinematicIntroProps) {
  const [phase, setPhase] = useState<'motif' | 'presents' | 'temple'>('motif');
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      const tEnd = window.setTimeout(onComplete, 900);
      return () => window.clearTimeout(tEnd);
    }

    const t1 = window.setTimeout(() => setPhase('presents'), 900);
    const t2 = window.setTimeout(() => setPhase('temple'), 2000);
    const t3 = window.setTimeout(() => onComplete(), 3400);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
    };
  }, [isOpen, onComplete]);

  useEffect(() => {
    if (!isOpen) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let rafId = 0;
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const particles = Array.from({ length: 34 }, (_, i) => ({
      x: ((i * 97) % 100) / 100,
      y: ((i * 53) % 100) / 100,
      r: 1 + (i % 3) * 0.65,
      vy: 0.00018 + (i % 4) * 0.00006,
      alpha: 0.2 + (i % 5) * 0.12,
    }));

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const p of particles) {
        p.y -= p.vy;
        if (p.y < -0.02) p.y = 1.02;
        ctx.beginPath();
        ctx.arc(p.x * canvas.width, p.y * canvas.height, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(212, 175, 55, ${p.alpha})`;
        ctx.fill();
      }
      rafId = window.requestAnimationFrame(render);
    };
    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={t.intro.title}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.75, ease: [0.16, 1, 0.3, 1] } }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-[#101014] text-[#FFF8E7] px-6"
        >
          {/* Subtle temple backdrop revealed in final beat */}
          <motion.div
            initial={{ opacity: 0, scale: 1.12 }}
            animate={{
              opacity: phase === 'temple' ? 0.38 : 0,
              scale: phase === 'temple' ? 1.02 : 1.12,
            }}
            transition={{ duration: 1.3, ease: 'easeOut' }}
            className="absolute inset-0 bg-cover bg-center pointer-events-none"
            style={{
              backgroundImage: "url('/src/assets/images/temple_night_illuminated.webp')",
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#101014]/85 via-[#420D19]/35 to-[#101014]/95 pointer-events-none" />

          {/* Floating golden particles */}
          <canvas
            ref={canvasRef}
            className="absolute inset-0 pointer-events-none"
            aria-hidden="true"
          />

          {/* Skip Intro button */}
          <button
            type="button"
            onClick={onComplete}
            className="absolute top-6 right-6 z-20 rounded-full border border-[#D4AF37]/45 bg-[#101014]/75 px-4 py-2.5 text-xs font-medium tracking-widest uppercase text-[#D8C3A0] hover:border-[#D4AF37] hover:text-[#FFF8E7] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37] cursor-pointer"
          >
            {t.intro.skip}
          </button>

          {/* Opening Sequence Content */}
          <div className="relative z-10 flex flex-col items-center text-center max-w-3xl">
            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="mb-6"
            >
              <KandyanLotusCrest className="w-20 h-20 sm:w-24 sm:h-24" />
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{
                opacity: phase === 'presents' || phase === 'temple' ? 1 : 0,
                y: phase === 'presents' || phase === 'temple' ? 0 : 12,
              }}
              transition={{ duration: 0.7 }}
              className="text-xs sm:text-sm tracking-[0.35em] text-[#D4AF37] uppercase mb-5"
            >
              {t.intro.presents}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{
                opacity: phase === 'temple' ? 1 : 0.2,
                y: phase === 'temple' ? 0 : 10,
              }}
              transition={{ duration: 0.8 }}
              className="font-display text-3xl sm:text-5xl md:text-6xl font-semibold tracking-[0.14em] text-[#FFF8E7]"
            >
              {t.intro.title}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: phase === 'temple' ? 0.9 : 0 }}
              transition={{ duration: 0.8, delay: 0.15 }}
              className="font-editorial text-lg sm:text-xl text-[#D8C3A0] mt-3 italic"
            >
              {t.intro.subtitle}
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

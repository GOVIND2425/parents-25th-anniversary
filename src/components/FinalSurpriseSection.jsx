import { useCallback, useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUp, Heart, Sparkles } from 'lucide-react';
import { ANNIVERSARY_CONFIG } from '../data/anniversaryData';

const PALETTE = ['#F8F3E9', '#EFE0BA', '#D6B56D', '#B9A16A', '#FFFFFF'];

export default function FinalSurpriseSection() {
  const canvasRef = useRef(null);
  const particlesRef = useRef([]);
  const shouldReduceMotion = useReducedMotion();

  const spawnBurst = useCallback((x, y, count = 46) => {
    for (let i = 0; i < count; i += 1) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.25;
      const speed = 1.4 + Math.random() * 4.4;
      particlesRef.current.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        alpha: 1,
        decay: 0.009 + Math.random() * 0.012,
        radius: 1.5 + Math.random() * 2.5,
        color: PALETTE[Math.floor(Math.random() * PALETTE.length)],
      });
    }
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let animationId = 0;
    let width = 0;
    let height = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    let lastBurst = 0;

    const render = (time) => {
      ctx.clearRect(0, 0, width, height);

      if (!shouldReduceMotion) {
        if (time - lastBurst > 1700 && width > 0 && height > 0) {
          lastBurst = time;
          const bx = width * (0.15 + Math.random() * 0.7);
          const by = height * (0.14 + Math.random() * 0.42);
          spawnBurst(bx, by, 40);
        }

        const nextParticles = [];
        for (const p of particlesRef.current) {
          p.x += p.vx;
          p.y += p.vy;
          p.vy += 0.045;
          p.vx *= 0.985;
          p.alpha -= p.decay;

          if (p.alpha > 0.02) {
            nextParticles.push(p);
            ctx.save();
            ctx.globalAlpha = p.alpha;
            ctx.fillStyle = p.color;
            ctx.shadowBlur = 12;
            ctx.shadowColor = '#D6B56D';
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
          }
        }
        particlesRef.current = nextParticles;
      }

      animationId = window.requestAnimationFrame(render);
    };

    animationId = window.requestAnimationFrame(render);

    return () => {
      window.removeEventListener('resize', resize);
      window.cancelAnimationFrame(animationId);
    };
  }, [shouldReduceMotion, spawnBurst]);

  const handleCanvasClick = (event) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    spawnBurst(event.clientX - rect.left, event.clientY - rect.top, 50);
  };

  const triggerTripleBurst = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    spawnBurst(rect.width * 0.28, rect.height * 0.28, 46);
    spawnBurst(rect.width * 0.5, rect.height * 0.2, 56);
    spawnBurst(rect.width * 0.72, rect.height * 0.3, 46);
  };

  return (
    <section
      id="finale"
      onClick={handleCanvasClick}
      className="relative min-h-screen flex items-center justify-center overflow-hidden px-4 sm:px-6 py-24 text-[#F8F3E9]"
    >
      {/* Subtle Golden Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[32rem] w-[32rem] rounded-full bg-[#D6B56D]/15 blur-[120px]"
      />

      {/* Golden Fireworks Canvas */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
      />

      {/* Grand Celebration Card */}
      <motion.div
        initial={{ opacity: 0, y: 28, scale: 0.96 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.9 }}
        className="relative z-10 max-w-3xl w-full mx-auto text-center rounded-[2rem] border border-[#B9A16A]/65 bg-[#14263D]/86 backdrop-blur-md px-6 py-12 sm:px-14 sm:py-16 shadow-[0_30px_90px_rgba(0,0,0,0.5),0_0_55px_rgba(214,181,109,0.16)]"
      >
        <div className="inline-flex items-center gap-2 rounded-full border border-[#B9A16A]/55 bg-[#203650]/90 px-4 py-1.5 text-xs uppercase tracking-[0.28em] text-[#D6B56D] mb-6">
          <Sparkles className="h-3.5 w-3.5" />
          <span>8 December 2001 – 8 December 2026</span>
          <Sparkles className="h-3.5 w-3.5" />
        </div>

        <h2 className="font-serif text-2xl sm:text-4xl font-semibold tracking-[0.18em] uppercase text-[#F8F3E9]">
          {ANNIVERSARY_CONFIG.finaleHeadline}
        </h2>

        <p className="mt-2 font-cursive text-5xl sm:text-6xl md:text-7xl pb-1 drop-shadow-[0_2px_18px_rgba(214,181,109,0.34)]">
          <span className="text-gold-gradient">
            {ANNIVERSARY_CONFIG.finaleSubheadline.replace(/\s*❤️$/, '')}
          </span>{' '}
          <span className="inline-block text-[0.65em] align-middle" aria-hidden="true">
            ❤️
          </span>
        </p>

        {/* Highly Visible Names */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.75, delay: 0.15 }}
          className="my-7 rounded-2xl border border-[#D6B56D]/60 bg-[#203650]/95 px-5 py-4 sm:px-8 sm:py-5 shadow-[0_0_32px_rgba(214,181,109,0.22)]"
        >
          <p className="font-serif text-xl sm:text-3xl md:text-4xl font-bold tracking-[0.14em] text-[#D6B56D] drop-shadow-[0_2px_12px_rgba(214,181,109,0.35)]">
            {ANNIVERSARY_CONFIG.finaleNames}
          </p>
        </motion.div>

        <p className="font-serif italic text-xl sm:text-2xl text-[#F8F3E9]">
          {ANNIVERSARY_CONFIG.finaleTagline}
        </p>
        <p className="mt-2 text-sm sm:text-base text-[#F8F3E9]/85 tracking-wide">
          {ANNIVERSARY_CONFIG.finaleBlessing}
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              triggerTripleBurst();
            }}
            className="btn-shimmer relative overflow-hidden inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#B9A16A] via-[#D6B56D] to-[#EAD29A] px-7 py-3.5 text-sm font-semibold tracking-wide text-[#14263D] shadow-[0_12px_35px_rgba(214,181,109,0.38)] hover:scale-[1.03] transition-transform cursor-pointer"
          >
            <Sparkles className="h-4 w-4" />
            Launch Celebration Fireworks
          </button>

          <a
            href="#hero"
            onClick={(e) => e.stopPropagation()}
            className="inline-flex items-center gap-2 rounded-full border border-[#B9A16A]/60 bg-[#203650] px-6 py-3.5 text-sm font-medium text-[#F8F3E9] hover:bg-[#294464] transition-colors"
          >
            <ArrowUp className="h-4 w-4 text-[#D6B56D]" />
            Replay from Beginning
          </a>
        </div>

        <div className="mt-9 pt-6 border-t border-[#B9A16A]/35 flex items-center justify-center gap-2 text-sm sm:text-base font-serif italic text-[#D6B56D]">
          <Heart className="h-4 w-4 fill-[#D6B56D]/40 shrink-0" />
          <span>{ANNIVERSARY_CONFIG.finaleFooter}</span>
          <Heart className="h-4 w-4 fill-[#D6B56D]/40 shrink-0" />
        </div>
      </motion.div>
    </section>
  );
}

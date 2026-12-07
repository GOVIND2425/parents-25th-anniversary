import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

function drawHeart(ctx, size) {
  const s = size * 0.5;
  ctx.beginPath();
  ctx.moveTo(0, s * 0.35);
  ctx.bezierCurveTo(s * 0.05, -s * 0.25, -s * 0.95, -s * 0.25, -s * 0.95, s * 0.38);
  ctx.bezierCurveTo(-s * 0.95, s * 0.85, -s * 0.28, s * 1.15, 0, s * 1.42);
  ctx.bezierCurveTo(s * 0.28, s * 1.15, s * 0.95, s * 0.85, s * 0.95, s * 0.38);
  ctx.bezierCurveTo(s * 0.95, -s * 0.25, -s * 0.05, -s * 0.25, 0, s * 0.35);
  ctx.closePath();
}

function drawPetal(ctx, size) {
  ctx.beginPath();
  ctx.moveTo(0, -size * 0.65);
  ctx.bezierCurveTo(size * 0.55, -size * 0.25, size * 0.6, size * 0.4, 0, size * 0.7);
  ctx.bezierCurveTo(-size * 0.6, size * 0.4, -size * 0.55, -size * 0.25, 0, -size * 0.65);
  ctx.closePath();
}

export default function AmbientPetals() {
  const canvasRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let animationId = 0;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    // 1. Continuously rising champagne-gold hearts (#D6B56D)
    const hearts = Array.from({ length: 24 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: 10 + Math.random() * 18,
      speedY: 0.32 + Math.random() * 0.72,
      swayAmp: 12 + Math.random() * 24,
      swayFreq: 0.0006 + Math.random() * 0.0009,
      phase: Math.random() * Math.PI * 2,
      alpha: 0.16 + Math.random() * 0.38,
      glow: 8 + Math.random() * 14,
      filled: Math.random() > 0.32,
      tilt: (Math.random() - 0.5) * 0.28,
    }));

    // 2. Tiny golden sparkling particles
    const sparkles = Array.from({ length: 48 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: 0.9 + Math.random() * 1.6,
      vx: (Math.random() - 0.5) * 0.18,
      vy: -(0.12 + Math.random() * 0.25),
      phase: Math.random() * Math.PI * 2,
      twinkleSpeed: 0.002 + Math.random() * 0.0025,
      color: Math.random() > 0.25 ? '#D6B56D' : '#F8F3E9',
    }));

    // 3. Softly floating golden bokeh particles
    const bokeh = Array.from({ length: 10 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: 18 + Math.random() * 34,
      vx: (Math.random() - 0.5) * 0.16,
      vy: -(0.1 + Math.random() * 0.18),
      alpha: 0.035 + Math.random() * 0.055,
      phase: Math.random() * Math.PI * 2,
    }));

    // 4. Elegant drifting champagne-rose petals
    const petals = Array.from({ length: 10 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: 10 + Math.random() * 7,
      speedY: 0.24 + Math.random() * 0.35,
      speedX: (Math.random() - 0.5) * 0.28,
      rot: Math.random() * Math.PI * 2,
      rotSpeed: (Math.random() - 0.5) * 0.012,
      alpha: 0.22 + Math.random() * 0.2,
      phase: Math.random() * Math.PI * 2,
    }));

    const renderFrame = (time) => {
      ctx.clearRect(0, 0, width, height);

      // Draw soft floating golden bokeh orbs
      for (const orb of bokeh) {
        if (!shouldReduceMotion) {
          orb.x += orb.vx + Math.sin(time * 0.0004 + orb.phase) * 0.08;
          orb.y += orb.vy;
          if (orb.y < -orb.radius * 2) {
            orb.y = height + orb.radius * 2;
            orb.x = Math.random() * width;
          }
          if (orb.x < -orb.radius * 2) orb.x = width + orb.radius * 2;
          if (orb.x > width + orb.radius * 2) orb.x = -orb.radius * 2;
        }

        const grad = ctx.createRadialGradient(orb.x, orb.y, 0, orb.x, orb.y, orb.radius);
        grad.addColorStop(0, `rgba(214, 181, 109, ${orb.alpha})`);
        grad.addColorStop(1, 'rgba(214, 181, 109, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(orb.x, orb.y, orb.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      // Draw tiny golden sparkles
      for (const s of sparkles) {
        if (!shouldReduceMotion) {
          s.x += s.vx;
          s.y += s.vy;
          if (s.y < -10) {
            s.y = height + 10;
            s.x = Math.random() * width;
          }
          if (s.x < -10) s.x = width + 10;
          if (s.x > width + 10) s.x = -10;
        }

        const alpha = shouldReduceMotion
          ? 0.45
          : 0.2 + 0.65 * (0.5 + 0.5 * Math.sin(time * s.twinkleSpeed + s.phase));

        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.fillStyle = s.color;
        ctx.shadowBlur = 8;
        ctx.shadowColor = '#D6B56D';
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Draw elegant floating petals
      for (const p of petals) {
        if (!shouldReduceMotion) {
          p.y += p.speedY;
          p.x += p.speedX + Math.sin(time * 0.0008 + p.phase) * 0.35;
          p.rot += p.rotSpeed;
          if (p.y > height + 30) {
            p.y = -30;
            p.x = Math.random() * width;
          }
          if (p.x < -30) p.x = width + 30;
          if (p.x > width + 30) p.x = -30;
        }

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.globalAlpha = p.alpha;
        const pGrad = ctx.createLinearGradient(0, -p.size, 0, p.size);
        pGrad.addColorStop(0, '#F8F3E9');
        pGrad.addColorStop(1, '#D6B56D');
        ctx.fillStyle = pGrad;
        drawPetal(ctx, p.size);
        ctx.fill();
        ctx.restore();
      }

      // Draw continuously rising glowing champagne-gold hearts (#D6B56D)
      for (const h of hearts) {
        if (!shouldReduceMotion) {
          h.y -= h.speedY;
          if (h.y < -40) {
            h.y = height + 40;
            h.x = Math.random() * width;
          }
        }

        const swayX = shouldReduceMotion
          ? 0
          : Math.sin(time * h.swayFreq + h.phase) * h.swayAmp;

        ctx.save();
        ctx.translate(h.x + swayX, h.y);
        ctx.rotate(h.tilt + (shouldReduceMotion ? 0 : Math.sin(time * 0.001 + h.phase) * 0.1));
        ctx.globalAlpha = h.alpha;
        ctx.shadowBlur = h.glow;
        ctx.shadowColor = 'rgba(214, 181, 109, 0.85)';

        drawHeart(ctx, h.size);
        if (h.filled) {
          ctx.fillStyle = '#D6B56D';
          ctx.fill();
        } else {
          ctx.strokeStyle = '#D6B56D';
          ctx.lineWidth = 1.4;
          ctx.stroke();
        }
        ctx.restore();
      }

      if (!shouldReduceMotion) {
        animationId = window.requestAnimationFrame(renderFrame);
      }
    };

    if (shouldReduceMotion) {
      renderFrame(0);
    } else {
      animationId = window.requestAnimationFrame(renderFrame);
    }

    return () => {
      window.removeEventListener('resize', resize);
      if (animationId) {
        window.cancelAnimationFrame(animationId);
      }
    };
  }, [shouldReduceMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full"
    />
  );
}

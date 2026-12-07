import { motion, useReducedMotion } from 'framer-motion';

const EMBLEM_PARTICLES = [
  { id: 1, x: -135, y: -70, size: 3.5, delay: 0, dur: 4.2 },
  { id: 2, x: 138, y: -55, size: 2.5, delay: 0.9, dur: 3.8 },
  { id: 3, x: -120, y: 88, size: 3, delay: 1.5, dur: 4.5 },
  { id: 4, x: 126, y: 82, size: 4, delay: 0.4, dur: 4.0 },
  { id: 5, x: 0, y: -152, size: 3, delay: 1.1, dur: 3.6 },
  { id: 6, x: 0, y: 152, size: 2.8, delay: 2.0, dur: 4.4 },
  { id: 7, x: -158, y: 10, size: 2.4, delay: 0.6, dur: 3.9 },
  { id: 8, x: 158, y: -6, size: 3.2, delay: 1.7, dur: 4.1 },
];

export default function JubileeEmblem({ size = 'md', gradPrefix = 'emblem' }) {
  const shouldReduceMotion = useReducedMotion();

  const dimensions =
    size === 'lg'
      ? 'h-64 w-64 sm:h-80 sm:w-80'
      : 'h-60 w-60 sm:h-72 sm:w-72';

  const medallionSize =
    size === 'lg'
      ? 'h-40 w-40 sm:h-48 sm:w-48'
      : 'h-36 w-36 sm:h-44 sm:w-44';

  return (
    <div className={`relative mx-auto flex items-center justify-center ${dimensions}`}>
      {/* Soft Golden Glowing Light Behind Emblem */}
      <motion.div
        aria-hidden="true"
        animate={
          shouldReduceMotion
            ? undefined
            : { scale: [1, 1.14, 1], opacity: [0.42, 0.82, 0.42] }
        }
        transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute inset-2 rounded-full bg-gradient-to-tr from-[#D6B56D]/40 via-[#F8F3E9]/22 to-[#B9A16A]/40 blur-2xl"
      />

      {/* Soft Glowing Particles Floating Around Emblem */}
      {EMBLEM_PARTICLES.map((p) => (
        <motion.span
          key={p.id}
          aria-hidden="true"
          animate={
            shouldReduceMotion
              ? { opacity: 0.6 }
              : {
                  y: [p.y, p.y - 10, p.y],
                  x: [p.x, p.x + (p.id % 2 === 0 ? 6 : -6), p.x],
                  opacity: [0.2, 0.95, 0.2],
                  scale: [0.8, 1.3, 0.8],
                }
          }
          transition={{
            duration: p.dur,
            delay: p.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          style={{ width: p.size * 2, height: p.size * 2 }}
          className="pointer-events-none absolute rounded-full bg-[#D6B56D] shadow-[0_0_12px_rgba(214,181,109,0.9)]"
        />
      ))}

      {/* Ring 1: Outer Dashed Circular Ring Rotating Slowly */}
      <motion.svg
        aria-hidden="true"
        animate={shouldReduceMotion ? undefined : { rotate: 360 }}
        transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 320 320"
        fill="none"
      >
        <defs>
          <linearGradient
            id={`${gradPrefix}-outer`}
            x1="0"
            y1="0"
            x2="320"
            y2="320"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#F8F3E9" />
            <stop offset="45%" stopColor="#D6B56D" />
            <stop offset="100%" stopColor="#B9A16A" />
          </linearGradient>
        </defs>
        <circle
          cx="160"
          cy="160"
          r="150"
          stroke={`url(#${gradPrefix}-outer)`}
          strokeWidth="2.2"
          strokeDasharray="9 6"
        />
        <circle
          cx="160"
          cy="160"
          r="140"
          stroke="#B9A16A"
          strokeOpacity="0.65"
          strokeWidth="1.2"
        />
        {/* Orbiting Golden & Ivory Dots on Outer Ring */}
        {[0, 45, 90, 135, 180, 225, 270, 315].map((deg, idx) => {
          const rad = (deg * Math.PI) / 180;
          const cx = 160 + 150 * Math.cos(rad);
          const cy = 160 + 150 * Math.sin(rad);
          return (
            <circle
              key={deg}
              cx={cx}
              cy={cy}
              r={idx % 2 === 0 ? 4.2 : 2.8}
              fill={idx % 2 === 0 ? '#D6B56D' : '#F8F3E9'}
            />
          );
        })}
      </motion.svg>

      {/* Ring 2: Counter-Rotating Middle Concentric Ring with Orbiting Dots */}
      <motion.svg
        aria-hidden="true"
        animate={shouldReduceMotion ? undefined : { rotate: -360 }}
        transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
        className="absolute inset-4 h-[calc(100%-2rem)] w-[calc(100%-2rem)]"
        viewBox="0 0 280 280"
        fill="none"
      >
        <circle
          cx="140"
          cy="140"
          r="124"
          stroke="#D6B56D"
          strokeOpacity="0.58"
          strokeWidth="1.4"
          strokeDasharray="4 7"
        />
        <circle
          cx="140"
          cy="140"
          r="112"
          stroke="#B9A16A"
          strokeOpacity="0.45"
          strokeWidth="1"
        />
        {[20, 110, 200, 290].map((deg, idx) => {
          const rad = (deg * Math.PI) / 180;
          const cx = 140 + 124 * Math.cos(rad);
          const cy = 140 + 124 * Math.sin(rad);
          return (
            <circle
              key={deg}
              cx={cx}
              cy={cy}
              r={3.2}
              fill={idx % 2 === 0 ? '#F8F3E9' : '#D6B56D'}
            />
          );
        })}
      </motion.svg>

      {/* Ring 3: Fast Gentle Inner Orbiting Ivory & Gold Sparkle Dots */}
      <motion.svg
        aria-hidden="true"
        animate={shouldReduceMotion ? undefined : { rotate: 360 }}
        transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
        className="absolute inset-8 h-[calc(100%-4rem)] w-[calc(100%-4rem)]"
        viewBox="0 0 240 240"
        fill="none"
      >
        <circle
          cx="120"
          cy="120"
          r="102"
          stroke="#D6B56D"
          strokeOpacity="0.32"
          strokeWidth="1"
        />
        {[0, 120, 240].map((deg, idx) => {
          const rad = (deg * Math.PI) / 180;
          const cx = 120 + 102 * Math.cos(rad);
          const cy = 120 + 102 * Math.sin(rad);
          return (
            <circle
              key={deg}
              cx={cx}
              cy={cy}
              r={2.8}
              fill={idx === 0 ? '#F8F3E9' : '#D6B56D'}
            />
          );
        })}
      </motion.svg>

      {/* Centre Circular Golden Medallion */}
      <div
        className={`relative flex flex-col items-center justify-center rounded-full bg-gradient-to-br from-[#203650] via-[#14263D] to-[#0E1C2E] border-2 border-[#D6B56D]/80 shadow-[inset_0_2px_22px_rgba(214,181,109,0.24),0_0_48px_rgba(214,181,109,0.38)] ${medallionSize}`}
      >
        <motion.span
          animate={shouldReduceMotion ? undefined : { scale: [1, 1.045, 1] }}
          transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
          className="jubilee-glow font-serif text-6xl sm:text-7xl md:text-[5.25rem] font-bold leading-none text-silver-gold-gradient select-none"
        >
          25
        </motion.span>
        <span className="mt-1.5 text-[10px] sm:text-xs font-semibold uppercase tracking-[0.34em] text-[#D6B56D]">
          YEARS
        </span>
      </div>
    </div>
  );
}


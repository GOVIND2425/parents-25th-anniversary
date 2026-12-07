import { motion } from 'framer-motion';
import { ChevronDown, Sparkles } from 'lucide-react';
import { ANNIVERSARY_CONFIG } from '../data/anniversaryData';
import JubileeEmblem from './JubileeEmblem';

export default function HeroSection() {
  const scrollToJourney = () => {
    const target = document.getElementById('journey');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden px-4 pt-20 pb-14 sm:py-24"
    >
      {/* Subtle golden radial highlight behind the opening stage */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[34rem] w-[34rem] rounded-full bg-[#D6B56D]/12 blur-3xl"
      />

      {/* Grand Silver Jubilee Opening Container */}
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-full max-w-3xl mx-auto rounded-[2rem] border border-[#B9A16A]/45 bg-[#14263D]/72 backdrop-blur-md px-5 py-9 sm:px-12 sm:py-12 text-center shadow-[0_26px_90px_rgba(0,0,0,0.45),0_0_50px_rgba(214,181,109,0.12)]"
      >
        {/* Top Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.12 }}
          className="inline-flex items-center gap-2 rounded-full border border-[#B9A16A]/55 bg-[#203650]/85 px-4 py-1.5 text-[11px] sm:text-xs font-medium uppercase tracking-[0.24em] text-[#D6B56D] shadow-sm mb-4"
        >
          <Sparkles className="h-3.5 w-3.5 text-[#D6B56D]" />
          <span>{ANNIVERSARY_CONFIG.openingEyebrow}</span>
          <Sparkles className="h-3.5 w-3.5 text-[#D6B56D]" />
        </motion.div>

        {/* Couple Names */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.22 }}
          className="font-serif text-lg sm:text-2xl tracking-[0.14em] uppercase text-[#F8F3E9] font-medium mb-6"
        >
          {ANNIVERSARY_CONFIG.coupleNames}
        </motion.p>

        {/* Centre Animated Silver Jubilee Emblem */}
        <motion.div
          initial={{ opacity: 0, scale: 0.88 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.3 }}
        >
          <JubileeEmblem size="lg" gradPrefix="hero-emblem" />
        </motion.div>

        {/* Titles & Dates Below Emblem */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.52 }}
          className="mt-7"
        >
          <h1 className="font-serif text-3xl sm:text-5xl font-semibold tracking-[0.24em] text-[#F8F3E9]">
            {ANNIVERSARY_CONFIG.jubileeTitle}
          </h1>

          <p className="mt-2 font-cursive text-4xl sm:text-6xl text-gold-gradient pb-1 drop-shadow-[0_2px_16px_rgba(214,181,109,0.28)]">
            {ANNIVERSARY_CONFIG.jubileeSubtitle}
          </p>

          <div className="my-4 flex items-center justify-center gap-3">
            <span className="h-px w-12 sm:w-20 bg-gradient-to-r from-transparent to-[#B9A16A]/80" />
            <span className="inline-block h-1.5 w-1.5 rotate-45 bg-[#D6B56D]" />
            <span className="h-px w-12 sm:w-20 bg-gradient-to-l from-transparent to-[#B9A16A]/80" />
          </div>

          <p className="font-serif text-xs sm:text-base tracking-[0.22em] uppercase text-[#D6B56D] font-semibold">
            {ANNIVERSARY_CONFIG.dateRangeUpper}
          </p>
        </motion.div>

        {/* Opening Screen Journey CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.72 }}
          className="mt-8"
        >
          <button
            type="button"
            onClick={scrollToJourney}
            className="btn-shimmer group relative inline-flex items-center gap-2.5 overflow-hidden rounded-full bg-gradient-to-r from-[#B9A16A] via-[#D6B56D] to-[#EAD29A] px-7 sm:px-9 py-3.5 sm:py-4 text-sm sm:text-base font-semibold tracking-wide text-[#14263D] shadow-[0_12px_36px_rgba(214,181,109,0.38)] transition-all duration-300 hover:scale-[1.03] hover:shadow-[0_16px_46px_rgba(214,181,109,0.55)] active:scale-[0.99] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F8F3E9]"
          >
            <span>{ANNIVERSARY_CONFIG.openingCta}</span>
            <ChevronDown className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" />
          </button>
        </motion.div>
      </motion.div>
    </section>
  );
}

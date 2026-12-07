import { motion } from 'framer-motion';
import { Heart, Sparkles } from 'lucide-react';
import { ANNIVERSARY_CONFIG } from '../data/anniversaryData';
import JubileeEmblem from './JubileeEmblem';

export default function SilverJubileeSection() {
  return (
    <section id="jubilee" className="relative py-24 sm:py-32 px-4 sm:px-6 overflow-hidden">
      {/* Subtle Golden Ambient Aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[30rem] w-[30rem] rounded-full bg-[#D6B56D]/14 blur-3xl"
      />

      <div className="relative z-10 max-w-4xl mx-auto rounded-[2rem] border border-[#B9A16A]/45 bg-[#203650]/72 backdrop-blur-md px-6 py-14 sm:px-12 sm:py-18 text-center shadow-[0_24px_80px_rgba(0,0,0,0.45),0_0_40px_rgba(214,181,109,0.12)]">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7 }}
          className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-[#D6B56D] font-medium mb-8"
        >
          <Sparkles className="h-3.5 w-3.5" />
          <span>Silver Jubilee Celebration</span>
          <Sparkles className="h-3.5 w-3.5" />
        </motion.div>

        {/* Animated Emblem with Glowing 25, Rotating Rings & Orbiting Sparkles */}
        <motion.div
          initial={{ opacity: 0, scale: 0.88 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <JubileeEmblem size="lg" gradPrefix="jubilee-emblem" />
        </motion.div>

        {/* Jubilee Titles */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.75, delay: 0.15 }}
          className="mt-10"
        >
          <h2 className="font-serif text-3xl sm:text-5xl font-semibold tracking-[0.22em] text-[#F8F3E9]">
            {ANNIVERSARY_CONFIG.jubileeTitle}
          </h2>
          <p className="mt-3 font-cursive text-4xl sm:text-6xl text-gold-gradient pb-2 drop-shadow-[0_2px_18px_rgba(214,181,109,0.3)]">
            {ANNIVERSARY_CONFIG.jubileeSubtitle}
          </p>

          <div className="my-5 flex items-center justify-center gap-3">
            <span className="h-px w-12 sm:w-20 bg-[#B9A16A]/65" />
            <Heart className="h-4 w-4 text-[#D6B56D] fill-[#D6B56D]/40" />
            <span className="h-px w-12 sm:w-20 bg-[#B9A16A]/65" />
          </div>

          <p className="font-serif italic text-xl sm:text-2xl text-[#F8F3E9]/90">
            {ANNIVERSARY_CONFIG.jubileeTagline}
          </p>
        </motion.div>
      </div>
    </section>
  );
}

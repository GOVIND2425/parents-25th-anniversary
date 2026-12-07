import { motion } from 'framer-motion';
import { Heart, Sparkles } from 'lucide-react';
import { ANNIVERSARY_CONFIG, MILESTONES } from '../data/anniversaryData';

export default function JourneyTimeline() {
  return (
    <section id="journey" className="relative py-20 sm:py-28 px-4 sm:px-6 overflow-hidden">
      <div className="max-w-4xl mx-auto">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.75 }}
          className="text-center mb-14 sm:mb-20"
        >
          <p className="text-xs uppercase tracking-[0.28em] text-[#D6B56D] font-medium mb-3">
            Their Love Story • 2001 – 2026
          </p>
          <h2 className="font-cursive text-4xl sm:text-5xl md:text-6xl pb-2 drop-shadow-[0_2px_16px_rgba(214,181,109,0.22)]">
            <span className="text-gold-gradient">
              {ANNIVERSARY_CONFIG.journeyHeading.replace(/\s*❤️$/, '')}
            </span>{' '}
            <span className="inline-block text-[0.65em] align-middle" aria-hidden="true">
              ❤️
            </span>
          </h2>
          <p className="mt-3 font-serif italic text-lg sm:text-xl text-[#F8F3E9]/85 max-w-2xl mx-auto">
            {ANNIVERSARY_CONFIG.journeySubtitle}
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Animated Vertical Gold Connecting Line */}
          <motion.div
            aria-hidden="true"
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 1.25, ease: 'easeOut' }}
            style={{ originY: 0 }}
            className="absolute left-5 md:left-1/2 top-2 bottom-2 w-[2px] -translate-x-1/2 bg-gradient-to-b from-[#B9A16A]/35 via-[#D6B56D] to-[#F8F3E9]/75 shadow-[0_0_12px_rgba(214,181,109,0.5)]"
          />

          <div className="space-y-10 sm:space-y-12">
            {MILESTONES.map((milestone, index) => {
              const isLeft = index % 2 === 0;
              const isFinale = milestone.year === '2026';

              return (
                <motion.div
                  key={milestone.year}
                  initial={{ opacity: 0, y: 28, x: isLeft ? -16 : 16 }}
                  whileInView={{ opacity: 1, y: 0, x: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.7, delay: index * 0.08 }}
                  className={`relative flex items-center md:justify-between ${
                    isLeft ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  {/* Glowing Timeline Dot */}
                  <motion.div
                    initial={{ scale: 0.7, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.5, delay: index * 0.08 + 0.12 }}
                    className={`absolute left-5 md:left-1/2 -translate-x-1/2 z-10 flex h-10 w-10 items-center justify-center rounded-full border-2 shadow-md ${
                      isFinale
                        ? 'border-[#F8F3E9] bg-gradient-to-br from-[#EFE0BA] to-[#D6B56D] text-[#14263D] shadow-[0_0_24px_rgba(214,181,109,0.75)]'
                        : 'border-[#D6B56D] bg-[#203650] text-[#D6B56D] shadow-[0_0_16px_rgba(214,181,109,0.45)]'
                    }`}
                  >
                    {isFinale ? (
                      <Sparkles className="h-4 w-4" />
                    ) : (
                      <Heart className="h-4 w-4 fill-[#D6B56D]/35" />
                    )}
                  </motion.div>

                  {/* Milestone Card */}
                  <div className="ml-14 md:ml-0 md:w-[44%]">
                    <div
                      className={`group rounded-2xl border p-5 sm:p-6 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 ${
                        isFinale
                          ? 'border-[#D6B56D]/75 bg-[#203650]/95 shadow-[0_18px_48px_rgba(0,0,0,0.45),0_0_32px_rgba(214,181,109,0.22)]'
                          : 'border-[#B9A16A]/45 bg-[#203650]/88 shadow-[0_12px_34px_rgba(0,0,0,0.35)] hover:border-[#D6B56D]/80 hover:shadow-[0_18px_42px_rgba(0,0,0,0.42),0_0_24px_rgba(214,181,109,0.18)]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-block rounded-full bg-[#14263D] border border-[#B9A16A]/55 px-3 py-0.5 text-xs font-semibold tracking-[0.18em] text-[#D6B56D]">
                          {milestone.year}
                        </span>
                        <Heart className="h-3.5 w-3.5 text-[#D6B56D]/70 fill-[#D6B56D]/25" />
                      </div>
                      <h3 className="mt-3 font-serif text-xl sm:text-2xl font-semibold text-[#F8F3E9] leading-snug">
                        {milestone.title}
                      </h3>
                    </div>
                  </div>

                  {/* Spacer on Desktop */}
                  <div className="hidden md:block md:w-[44%]" />
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

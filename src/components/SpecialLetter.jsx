import { motion } from 'framer-motion';
import { ANNIVERSARY_CONFIG } from '../data/anniversaryData';

export default function SpecialLetter() {
  return (
    <section id="letter" className="relative py-20 sm:py-28 px-4 sm:px-6">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 28, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.18 }}
          transition={{ duration: 0.85 }}
          className="relative rounded-[2rem] p-3 sm:p-5 bg-[#203650]/90 shadow-[0_26px_80px_rgba(0,0,0,0.5),0_0_45px_rgba(214,181,109,0.14)] border border-[#B9A16A]/55 backdrop-blur-md"
        >
          {/* Letter Paper */}
          <div className="letter-paper relative rounded-[1.5rem] border border-[#B9A16A]/40 px-6 py-10 sm:px-12 sm:py-14 md:px-16 md:py-16">
            {/* Golden Wax Seal */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.6 }}
              className="flex justify-center mb-6"
            >
              <div
                aria-hidden="true"
                className="relative flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-[#EAD29A] via-[#D6B56D] to-[#B9A16A] shadow-[0_8px_24px_rgba(214,181,109,0.45)] border-2 border-[#F8F3E9]/70"
              >
                <span className="font-serif text-xl font-bold tracking-wider text-[#14263D]">
                  25
                </span>
              </div>
            </motion.div>

            {/* Letter Heading */}
            <motion.h2
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.65 }}
              className="text-center font-cursive text-4xl sm:text-5xl mb-8 pb-1 drop-shadow-[0_2px_12px_rgba(214,181,109,0.22)]"
            >
              <span className="text-gold-gradient">
                {ANNIVERSARY_CONFIG.letterHeading.replace(/\s*❤️$/, '')}
              </span>{' '}
              <span className="inline-block text-[0.7em] align-middle" aria-hidden="true">
                ❤️
              </span>
            </motion.h2>

            {/* Handwritten Paragraphs with Staggered Reveal */}
            <div className="space-y-5 sm:space-y-6 font-handwriting text-2xl sm:text-[1.7rem] leading-[1.65] text-[#F8F3E9]">
              {ANNIVERSARY_CONFIG.letterParagraphs.map((paragraph, index) => {
                const isClosing = index === ANNIVERSARY_CONFIG.letterParagraphs.length - 1;
                return (
                  <motion.p
                    key={index}
                    initial={{ opacity: 0, y: 14, filter: 'blur(3px)' }}
                    whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    viewport={{ once: true, amount: 0.45 }}
                    transition={{ duration: 0.65, delay: index * 0.08 }}
                    className={
                      isClosing
                        ? 'pt-3 text-center font-semibold text-[#D6B56D] tracking-wide text-2xl sm:text-3xl drop-shadow-[0_2px_14px_rgba(214,181,109,0.35)]'
                        : 'text-[#F8F3E9]/95'
                    }
                  >
                    {paragraph}
                  </motion.p>
                );
              })}
            </div>

            {/* Handwritten Sign-Off */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.7, delay: 0.25 }}
              className="mt-10 pt-6 border-t border-[#B9A16A]/30 text-center space-y-1"
            >
              <p className="font-handwriting text-2xl sm:text-3xl text-[#F8F3E9]">
                {ANNIVERSARY_CONFIG.letterSignOffLine1}
              </p>
              <p className="font-serif italic text-lg sm:text-xl text-[#D6B56D] tracking-wide">
                {ANNIVERSARY_CONFIG.letterSignOffLine2}
              </p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

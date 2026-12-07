import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUp } from 'lucide-react';

export default function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 420);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          onClick={scrollToTop}
          aria-label="Back to top"
          initial={{ opacity: 0, y: 12, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.9 }}
          transition={{ duration: 0.25 }}
          className="fixed bottom-4 left-4 sm:bottom-6 sm:left-6 z-40 flex items-center gap-1.5 rounded-full border border-[#B9A16A]/65 bg-[#203650]/92 backdrop-blur-md px-3.5 py-2.5 text-xs font-medium text-[#F8F3E9] shadow-[0_10px_28px_rgba(0,0,0,0.45)] transition-all duration-300 hover:border-[#D6B56D] hover:text-[#D6B56D] hover:scale-105 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B56D]"
        >
          <ArrowUp className="h-4 w-4 text-[#D6B56D]" />
          <span className="hidden sm:inline">Top</span>
        </motion.button>
      )}
    </AnimatePresence>
  );
}


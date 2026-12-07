import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const NAV_ITEMS = [
  { label: 'Welcome', href: '#hero' },
  { label: 'Love Story', href: '#journey' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Letter', href: '#letter' },
  { label: '25 Years', href: '#jubilee' },
  { label: 'Surprise', href: '#finale' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: 'easeOut' }}
      className="fixed top-0 inset-x-0 z-40 flex justify-center px-4 pt-3 sm:pt-4 pointer-events-none"
    >
      <nav
        aria-label="Primary navigation"
        className={`pointer-events-auto flex items-center gap-1 sm:gap-2 rounded-full px-3 sm:px-5 py-2 transition-all duration-500 border ${
          scrolled
            ? 'bg-[#14263D]/92 backdrop-blur-md border-[#B9A16A]/65 shadow-[0_10px_34px_rgba(0,0,0,0.45)]'
            : 'bg-[#203650]/82 backdrop-blur-md border-[#B9A16A]/45 shadow-[0_8px_24px_rgba(0,0,0,0.28)]'
        }`}
      >
        <a
          href="#hero"
          className="font-serif text-sm sm:text-base font-semibold tracking-wider text-[#D6B56D] px-2 py-1 whitespace-nowrap"
        >
          25<span className="text-[#F8F3E9] text-xs align-top">th</span>
        </a>
        <span className="h-3.5 w-px bg-[#B9A16A]/45 hidden sm:inline-block" />
        <ul className="flex items-center gap-0.5 sm:gap-1 overflow-x-auto max-w-[78vw] sm:max-w-none no-scrollbar">
          {NAV_ITEMS.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="block rounded-full px-2.5 sm:px-3 py-1 text-[11px] sm:text-xs font-medium tracking-wide text-[#F8F3E9]/90 hover:text-[#D6B56D] hover:bg-[#D6B56D]/15 transition-colors whitespace-nowrap"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </motion.header>
  );
}

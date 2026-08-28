import React from 'react';
import { ChevronUp } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useScrollProgress } from '../../hooks/useScrollProgress';

export const BackToTop: React.FC = () => {
  const { scrollProgress } = useScrollProgress();
  const isVisible = scrollProgress > 15;

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          id="back-to-top-btn"
          type="button"
          onClick={scrollToTop}
          initial={{ opacity: 0, scale: 0.8, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 20 }}
          whileHover={{ scale: 1.1, y: -2 }}
          whileTap={{ scale: 0.95 }}
          className="fixed bottom-6 right-6 z-40 p-3 rounded-2xl bg-[#18181b]/90 hover:bg-[#27272a] text-[#FF7A00] border border-white/15 hover:border-[#FF7A00]/50 shadow-2xl backdrop-blur-md transition-colors cursor-pointer group"
          aria-label="Scroll back to top"
        >
          <ChevronUp className="w-5 h-5 transition-transform group-hover:-translate-y-0.5" />
        </motion.button>
      )}
    </AnimatePresence>
  );
};

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Terminal } from 'lucide-react';
import { personalProfile } from '../../data/profile';

interface LoadingScreenProps {
  onComplete?: () => void;
}

export const LoadingScreen: React.FC<LoadingScreenProps> = ({ onComplete }) => {
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setLoadingProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setIsFinished(true);
            onComplete?.();
          }, 300);
          return 100;
        }
        const step = Math.floor(Math.random() * 20) + 10;
        return Math.min(prev + step, 100);
      });
    }, 120);

    return () => clearInterval(interval);
  }, [onComplete]);

  const handleSkip = () => {
    setIsFinished(true);
    onComplete?.();
  };

  return (
    <AnimatePresence>
      {!isFinished && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-50 bg-[#050505] flex flex-col items-center justify-center p-6 text-white select-none cursor-pointer"
          onClick={handleSkip}
        >
          <div className="w-full max-w-sm flex flex-col items-center">
            {/* Holographic Logo Icon */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.4 }}
              className="relative mb-6"
            >
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-[#FF7A00] to-[#FF3B30] p-0.5 shadow-[0_0_40px_rgba(255,122,0,0.5)]">
                <div className="w-full h-full bg-[#09090b] rounded-[14px] flex items-center justify-center">
                  <Terminal className="w-7 h-7 text-[#FF7A00]" />
                </div>
              </div>
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
                className="absolute -inset-2 border border-dashed border-[#FF7A00]/40 rounded-3xl"
              />
            </motion.div>

            {/* Identity Title */}
            <h1 className="text-xl font-bold font-mono tracking-tight text-white mb-1">
              {personalProfile.nickname}
            </h1>
            <p className="text-xs text-neutral-400 font-mono mb-8">
              Initializing Portfolio Core...
            </p>

            {/* Cyber Loading Bar */}
            <div className="w-full h-1.5 bg-neutral-900 rounded-full overflow-hidden border border-white/10 relative mb-3">
              <motion.div
                className="h-full bg-gradient-to-r from-[#FF7A00] via-[#FF3B30] to-[#00C853] shadow-[0_0_15px_#FF7A00]"
                style={{ width: `${loadingProgress}%` }}
              />
            </div>

            {/* Status indicators */}
            <div className="w-full flex items-center justify-between text-[11px] font-mono text-neutral-400">
              <span className="flex items-center gap-1.5 text-neutral-300">
                <Sparkles className="w-3 h-3 text-[#FF7A00]" />
                <span>Loading Assets</span>
              </span>
              <span className="text-[#FF7A00] font-bold">{loadingProgress}%</span>
            </div>

            <button
              type="button"
              onClick={handleSkip}
              className="mt-8 text-[11px] font-mono text-neutral-400 hover:text-white transition-colors"
            >
              Click anywhere to skip
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

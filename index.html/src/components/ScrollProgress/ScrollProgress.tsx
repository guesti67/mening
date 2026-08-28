import React from 'react';
import { useScrollProgress } from '../../hooks/useScrollProgress';

export const ScrollProgress: React.FC = () => {
  const { scrollProgress } = useScrollProgress();

  return (
    <div
      id="scroll-progress-bar-container"
      className="fixed top-0 left-0 right-0 h-1 z-50 bg-black/20 pointer-events-none"
      aria-hidden="true"
    >
      <div
        className="h-full bg-gradient-to-r from-[#FF7A00] via-[#FF3B30] to-[#00C853] transition-all duration-75 shadow-[0_0_12px_rgba(255,122,0,0.8)]"
        style={{ width: `${scrollProgress}%` }}
      />
    </div>
  );
};

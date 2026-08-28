import React from 'react';
import { Sparkles, Heart, Terminal, ArrowUp } from 'lucide-react';
import { personalProfile } from '../../data/profile';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative py-12 px-4 sm:px-6 lg:px-8 bg-[#040405] border-t border-white/10 text-neutral-400 overflow-hidden">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
        {/* Brand identity */}
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-[#111114] border border-white/10 flex items-center justify-center text-[#FF7A00]">
            <Terminal className="w-4 h-4" />
          </div>
          <div>
            <span className="font-mono text-sm font-bold text-white block">
              {personalProfile.nickname}
            </span>
            <span className="text-[11px] text-neutral-400 font-mono">
              {personalProfile.fullName} • Fergana, Uzbekistan
            </span>
          </div>
        </div>

        {/* Central Dedication: Made with ❤️ by as.fergana_ */}
        <div className="text-center">
          <p className="text-xs sm:text-sm text-neutral-300 font-medium flex items-center justify-center gap-1">
            <span>Made with</span>
            <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500 inline-block animate-pulse" />
            <span>by</span>
            <span className="font-mono font-bold text-[#FF7A00]">
              {personalProfile.nickname}
            </span>
          </p>
          <span className="text-[10px] font-mono text-neutral-400 mt-0.5 block">
            Future Software Engineer • All Rights Reserved
          </span>
        </div>

        {/* Back to top mini button */}
        <button
          type="button"
          onClick={scrollToTop}
          className="px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-mono text-neutral-300 hover:text-white transition-colors flex items-center gap-1.5 cursor-pointer"
        >
          <span>Back to Top</span>
          <ArrowUp className="w-3.5 h-3.5 text-[#FF7A00]" />
        </button>
      </div>
    </footer>
  );
};

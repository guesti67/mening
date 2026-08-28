import React from 'react';
import { motion } from 'motion/react';
import { School, Languages, Code, Calculator, Award, Sparkles, CheckCircle2, ChevronRight } from 'lucide-react';
import { JourneyMilestone } from '../../types';
import confetti from 'canvas-confetti';

interface JourneyNodeProps {
  milestone: JourneyMilestone;
  index: number;
  isSelected: boolean;
  onSelect: (milestone: JourneyMilestone) => void;
}

export const JourneyNode: React.FC<JourneyNodeProps> = ({
  milestone,
  index,
  isSelected,
  onSelect,
}) => {
  const getIcon = () => {
    switch (milestone.iconName) {
      case 'School':
        return <School className="w-5 h-5 sm:w-6 sm:h-6" />;
      case 'Languages':
        return <Languages className="w-5 h-5 sm:w-6 sm:h-6" />;
      case 'Code':
        return <Code className="w-5 h-5 sm:w-6 sm:h-6" />;
      case 'Calculator':
        return <Calculator className="w-5 h-5 sm:w-6 sm:h-6" />;
      default:
        return <Sparkles className="w-5 h-5 sm:w-6 sm:h-6" />;
    }
  };

  const handleNodeClick = () => {
    // Trigger celebratory confetti burst around the node click
    try {
      confetti({
        particleCount: 25,
        spread: 60,
        origin: { y: 0.7 },
        colors: ['#FF7A00', '#00C853', '#3B82F6', '#FF3B30'],
      });
    } catch {
      // ignore
    }
    onSelect(milestone);
  };

  return (
    <div className="relative group flex flex-col items-center">
      {/* Interactive Node Button */}
      <motion.button
        type="button"
        onClick={handleNodeClick}
        whileHover={{ scale: 1.12, y: -4 }}
        whileTap={{ scale: 0.95 }}
        className={`relative w-16 h-16 sm:w-20 sm:h-20 rounded-3xl p-1 transition-all duration-300 cursor-pointer flex items-center justify-center ${
          isSelected
            ? 'ring-4 ring-[#FF7A00] shadow-[0_0_35px_rgba(255,122,0,0.7)]'
            : 'hover:shadow-[0_0_25px_rgba(255,122,0,0.4)]'
        }`}
        style={{
          background: `linear-gradient(135deg, ${milestone.color}, #111)`,
        }}
      >
        {/* Holographic glowing pulse */}
        <div
          className="absolute -inset-1 rounded-3xl blur-md opacity-50 group-hover:opacity-100 transition-opacity animate-pulse"
          style={{ backgroundColor: milestone.color }}
        />

        {/* Node Center Core with Bold Typography */}
        <div className="relative w-full h-full bg-[#111111] rounded-2xl flex flex-col items-center justify-center text-white border border-white/20">
          <div style={{ color: milestone.color }}>{getIcon()}</div>
          <span className="text-[11px] font-mono font-black mt-0.5 tracking-tight" style={{ color: milestone.color }}>
            '{milestone.year.split('–')[0].trim().slice(-2)}
          </span>
        </div>

        {/* Level XP badge */}
        <div className="absolute -top-2 -right-2 px-1.5 py-0.5 rounded-full bg-[#111111] border border-white/20 text-[9px] font-mono font-bold text-white shadow-lg">
          LVL {milestone.level}
        </div>
      </motion.button>

      {/* Under-node summary info */}
      <div className="mt-3 text-center flex flex-col items-center max-w-[160px]">
        <span className="text-[11px] font-mono text-[#FF7A00] font-bold px-2 py-0.5 rounded-md bg-[#FF7A00]/10 border border-[#FF7A00]/20 mb-1">
          {milestone.year}
        </span>
        <h4 className="text-xs sm:text-sm font-bold text-white tracking-tight line-clamp-1">
          {milestone.institution}
        </h4>
        <p className="text-[11px] text-neutral-400 font-medium line-clamp-1">
          {milestone.title}
        </p>

        {/* Click to inspect prompt */}
        <button
          type="button"
          onClick={handleNodeClick}
          className="mt-1 text-[10px] text-neutral-400 group-hover:text-white flex items-center gap-0.5 transition-colors"
        >
          <span>Inspect</span>
          <ChevronRight className="w-2.5 h-2.5" />
        </button>
      </div>
    </div>
  );
};

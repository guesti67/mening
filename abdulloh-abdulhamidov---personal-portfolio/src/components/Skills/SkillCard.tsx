import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Laptop, Sigma, BookOpen, BrainCircuit, Zap, CheckCircle2 } from 'lucide-react';
import { SkillItem } from '../../types';

interface SkillCardProps {
  skill: SkillItem;
  index: number;
}

export const SkillCard: React.FC<SkillCardProps> = ({ skill, index }) => {
  const [animatedCount, setAnimatedCount] = useState(0);
  const [isInView, setIsInView] = useState(false);

  // SVG Circular progress math
  const size = 100;
  const strokeWidth = 8;
  const center = size / 2;
  const radius = center - strokeWidth;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (skill.percentage / 100) * circumference;

  const getIcon = () => {
    switch (skill.iconName) {
      case 'Laptop':
        return <Laptop className="w-5 h-5" />;
      case 'Sigma':
        return <Sigma className="w-5 h-5" />;
      case 'BookOpen':
        return <BookOpen className="w-5 h-5" />;
      case 'BrainCircuit':
        return <BrainCircuit className="w-5 h-5" />;
      case 'Zap':
        return <Zap className="w-5 h-5" />;
      default:
        return <Laptop className="w-5 h-5" />;
    }
  };

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const duration = 1500;
    const stepTime = 20;
    const totalSteps = duration / stepTime;
    const increment = skill.percentage / totalSteps;

    const timer = setInterval(() => {
      start += increment;
      if (start >= skill.percentage) {
        setAnimatedCount(skill.percentage);
        clearInterval(timer);
      } else {
        setAnimatedCount(Math.floor(start));
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [isInView, skill.percentage]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      onViewportEnter={() => setIsInView(true)}
      transition={{ delay: index * 0.1, duration: 0.6 }}
      whileHover={{ y: -6, scale: 1.02 }}
      className="relative p-6 sm:p-7 rounded-3xl bg-[#111115]/90 border border-white/10 hover:border-[#FF7A00]/40 shadow-2xl backdrop-blur-xl transition-all duration-300 group flex flex-col justify-between"
    >
      {/* Glow highlight on hover */}
      <div
        className="absolute -inset-0.5 rounded-3xl blur-md opacity-0 group-hover:opacity-30 transition-opacity pointer-events-none"
        style={{ backgroundColor: skill.color }}
      />

      <div className="relative z-10">
        {/* Top bar with Category & Icon */}
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center text-white shadow-lg"
              style={{ backgroundColor: `${skill.color}20`, color: skill.color }}
            >
              {getIcon()}
            </div>
            <div>
              <span className="text-[11px] font-mono text-neutral-400 block">
                {skill.category}
              </span>
              <h3 className="text-base sm:text-lg font-bold text-white tracking-tight">
                {skill.name}
              </h3>
            </div>
          </div>
        </div>

        {/* Circular Progress Ring with Center Percentage */}
        <div className="flex items-center justify-center my-4">
          <div className="relative w-[100px] h-[100px] flex items-center justify-center">
            <svg className="w-full h-full transform -rotate-90" viewBox={`0 0 ${size} ${size}`}>
              {/* Background ring */}
              <circle
                cx={center}
                cy={center}
                r={radius}
                stroke="rgba(255, 255, 255, 0.08)"
                strokeWidth={strokeWidth}
                fill="none"
              />
              {/* Animated Progress ring */}
              <motion.circle
                cx={center}
                cy={center}
                r={radius}
                stroke={skill.color}
                strokeWidth={strokeWidth}
                strokeDasharray={circumference}
                strokeDashoffset={isInView ? strokeDashoffset : circumference}
                strokeLinecap="round"
                fill="none"
                transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
                style={{
                  filter: `drop-shadow(0 0 6px ${skill.color})`,
                }}
              />
            </svg>

            {/* Inner Percentage Counter */}
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-xl font-extrabold font-mono text-white">
                {animatedCount}%
              </span>
              <span className="text-[9px] font-mono text-neutral-400 uppercase">
                Mastery
              </span>
            </div>
          </div>
        </div>

        {/* Description */}
        <p className="text-xs text-neutral-400 leading-relaxed mt-2 text-center">
          {skill.description}
        </p>
      </div>

      {/* Bottom verified indicator */}
      <div className="relative z-10 mt-5 pt-3 border-t border-white/5 flex items-center justify-between text-[10px] font-mono text-neutral-400">
        <span className="flex items-center gap-1 text-emerald-400">
          <CheckCircle2 className="w-3 h-3" />
          <span>Verified Level</span>
        </span>
        <span className="text-white font-bold">{skill.percentage} / 100</span>
      </div>
    </motion.div>
  );
};

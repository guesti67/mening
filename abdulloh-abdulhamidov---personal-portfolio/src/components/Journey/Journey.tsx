import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Gamepad2, Award, Zap, CheckCircle2, ChevronRight, X, Compass, Terminal, BookOpen, Star } from 'lucide-react';
import { journeyMilestones } from '../../data/journey';
import { JourneyMilestone } from '../../types';
import { JourneyNode } from './JourneyNode';

export const Journey: React.FC = () => {
  const [selectedMilestone, setSelectedMilestone] = useState<JourneyMilestone | null>(
    journeyMilestones[2] // Default to Robbit IT programming milestone
  );

  return (
    <section id="journey" className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 bg-[#050507] overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-[#FF7A00]/10 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute bottom-10 left-0 w-[500px] h-[500px] bg-[#3B82F6]/10 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute inset-0 bg-cyber-grid opacity-30 pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#00C853]/10 border border-[#00C853]/20 text-[#00C853] text-xs font-mono mb-4"
          >
            <Gamepad2 className="w-4 h-4" />
            <span>PROGRESSION MAP & MILESTONES</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tighter font-heading mb-4"
          >
            Educational <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF7A00] to-[#FF3B30]">Journey</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-neutral-400 text-sm sm:text-base leading-relaxed"
          >
            Follow the educational timeline stations. Click any node to unlock quest statistics, curriculum highlights, and earned skill tree proficiencies.
          </motion.p>
        </div>

        {/* --- DESKTOP PROGRESSION MAP (Hidden on mobile) --- */}
        <div className="hidden lg:block relative p-10 rounded-3xl bg-[#0c0c10]/90 border border-white/10 shadow-2xl backdrop-blur-2xl mb-12">
          {/* Header Stats Bar within Game Map */}
          <div className="flex items-center justify-between pb-6 border-b border-white/10 mb-10">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#00C853] animate-ping" />
                <span className="text-xs font-mono text-white font-bold">STAGE: ACTIVE PATHWAY</span>
              </div>
              <span className="text-xs text-neutral-500 font-mono">|</span>
              <span className="text-xs font-mono text-neutral-400">Total EXP: 22,000 XP</span>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-xs font-mono text-[#FF7A00]">4 Milestones Connected</span>
              <div className="flex gap-1">
                {journeyMilestones.map((_, i) => (
                  <span key={i} className="w-2 h-2 rounded-full bg-[#FF7A00]" />
                ))}
              </div>
            </div>
          </div>

          {/* Map Surface with Curved SVG Energy Path */}
          <div className="relative h-[340px] w-full flex items-center justify-between px-8">
            {/* SVG Connecting Flow Lines */}
            <svg
              className="absolute inset-0 w-full h-full pointer-events-none"
              viewBox="0 0 900 300"
              fill="none"
              preserveAspectRatio="none"
            >
              {/* Background glowing path */}
              <path
                d="M 120,130 C 260,240 380,50 560,110 C 680,150 750,220 820,150"
                stroke="rgba(255, 122, 0, 0.2)"
                strokeWidth="6"
                strokeDasharray="8 8"
              />

              {/* Animated energy pulse path */}
              <motion.path
                d="M 120,130 C 260,240 380,50 560,110 C 680,150 750,220 820,150"
                stroke="url(#gradient-line)"
                strokeWidth="3"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              />

              <defs>
                <linearGradient id="gradient-line" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#00C853" />
                  <stop offset="35%" stopColor="#3B82F6" />
                  <stop offset="70%" stopColor="#FF7A00" />
                  <stop offset="100%" stopColor="#A855F7" />
                </linearGradient>
              </defs>
            </svg>

            {/* Render Desktop Milestone Stations */}
            <div className="relative z-10 w-full flex items-center justify-between">
              {journeyMilestones.map((milestone, index) => (
                <div
                  key={milestone.id}
                  className="transition-transform duration-300"
                  style={{
                    transform: index % 2 === 1 ? 'translateY(45px)' : 'translateY(-35px)',
                  }}
                >
                  <JourneyNode
                    milestone={milestone}
                    index={index}
                    isSelected={selectedMilestone?.id === milestone.id}
                    onSelect={setSelectedMilestone}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* --- MOBILE PROGRESSION LIST (Smooth vertical nodes) --- */}
        <div className="lg:hidden space-y-6 mb-12">
          {journeyMilestones.map((milestone, index) => {
            const isSelected = selectedMilestone?.id === milestone.id;
            return (
              <motion.div
                key={milestone.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                onClick={() => setSelectedMilestone(milestone)}
                className={`relative p-5 rounded-2xl bg-[#0c0c10] border transition-all cursor-pointer ${
                  isSelected
                    ? 'border-[#FF7A00] shadow-[0_0_25px_rgba(255,122,0,0.3)] bg-[#141418]'
                    : 'border-white/10 hover:border-white/20'
                }`}
              >
                <div className="flex items-start gap-4">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center text-white shrink-0 shadow-md"
                    style={{ backgroundColor: milestone.color }}
                  >
                    <span className="font-mono font-bold text-xs">LVL {milestone.level}</span>
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="text-xs font-mono text-[#FF7A00] font-bold">
                        {milestone.year}
                      </span>
                      <span className="text-[10px] font-mono text-neutral-400 px-2 py-0.5 rounded bg-white/5">
                        {milestone.xp}
                      </span>
                    </div>

                    <h4 className="text-base font-bold text-white tracking-tight">
                      {milestone.institution} — {milestone.title}
                    </h4>

                    <p className="text-xs text-neutral-400 mt-1 leading-relaxed line-clamp-2">
                      {milestone.description}
                    </p>

                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {milestone.skillsUnlocked.slice(0, 3).map((skill, i) => (
                        <span
                          key={i}
                          className="text-[10px] px-2 py-0.5 rounded bg-white/5 border border-white/5 text-neutral-300"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* --- DETAILED INSPECTOR PANEL FOR CURRENTLY SELECTED MILESTONE --- */}
        {selectedMilestone && (
          <motion.div
            key={selectedMilestone.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="relative p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-[#121216] to-[#0a0a0d] border border-white/15 shadow-2xl overflow-hidden"
          >
            {/* Ambient accent orb */}
            <div
              className="absolute -top-12 -right-12 w-48 h-48 rounded-full blur-[80px] opacity-40 pointer-events-none"
              style={{ backgroundColor: selectedMilestone.color }}
            />

            <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-white/10">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-bold bg-[#FF7A00]/10 border border-[#FF7A00]/30 text-[#FF7A00]">
                    {selectedMilestone.year}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-mono bg-white/5 border border-white/10 text-neutral-300">
                    Category: {selectedMilestone.category}
                  </span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-extrabold text-white font-heading">
                  {selectedMilestone.institution} — <span style={{ color: selectedMilestone.color }}>{selectedMilestone.title}</span>
                </h3>
              </div>

              <div className="flex items-center gap-4 bg-white/5 px-4 py-3 rounded-2xl border border-white/10 shrink-0">
                <div>
                  <span className="text-[10px] text-neutral-400 font-mono uppercase block">Quest Level</span>
                  <span className="text-xl font-bold font-mono text-white">Level {selectedMilestone.level}</span>
                </div>
                <div className="w-px h-8 bg-white/10" />
                <div>
                  <span className="text-[10px] text-neutral-400 font-mono uppercase block">XP Awarded</span>
                  <span className="text-xl font-bold font-mono text-[#00C853]">{selectedMilestone.xp}</span>
                </div>
              </div>
            </div>

            {/* Description & Skill Tree Unlocks */}
            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="text-xs uppercase font-mono tracking-wider text-neutral-400 font-semibold mb-2 flex items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5 text-[#FF7A00]" />
                  <span>Curriculum & Knowledge Focus</span>
                </h4>
                <p className="text-sm text-neutral-300 leading-relaxed bg-black/40 p-4 rounded-2xl border border-white/5">
                  {selectedMilestone.description}
                </p>
              </div>

              <div>
                <h4 className="text-xs uppercase font-mono tracking-wider text-neutral-400 font-semibold mb-2 flex items-center gap-1.5">
                  <Award className="w-3.5 h-3.5 text-[#00C853]" />
                  <span>Skills & Competencies Unlocked</span>
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {selectedMilestone.skillsUnlocked.map((skill, index) => (
                    <div
                      key={index}
                      className="p-2.5 rounded-xl bg-black/40 border border-white/5 flex items-center gap-2 text-xs text-neutral-200"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#00C853] shrink-0" />
                      <span className="font-medium">{skill}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
};

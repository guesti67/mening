import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Printer, Download, MapPin, Mail, Send, Award, BookOpen, Laptop, Sparkles, CheckCircle2 } from 'lucide-react';
import { personalProfile } from '../data/profile';
import { skillData } from '../data/skills';
import { journeyMilestones } from '../data/journey';
import { goalData } from '../data/goals';

interface DigitalResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const DigitalResumeModal: React.FC<DigitalResumeModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/80 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="relative w-full max-w-3xl bg-[#0e0e11] border border-white/15 rounded-3xl shadow-2xl overflow-hidden z-10 my-8 text-neutral-200"
        >
          {/* Top Bar / Header Action Controls */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-[#141418]">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-red-500/80 inline-block" />
              <span className="w-3 h-3 rounded-full bg-yellow-500/80 inline-block" />
              <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block" />
              <span className="ml-2 text-xs font-mono text-neutral-400">CV — {personalProfile.nickname}.pdf</span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrint}
                className="px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-medium flex items-center gap-1.5 transition-colors"
                title="Print or Save as PDF"
              >
                <Printer className="w-3.5 h-3.5 text-[#FF7A00]" />
                <span className="hidden sm:inline">Print / Save PDF</span>
              </button>
              <button
                type="button"
                onClick={onClose}
                className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-neutral-400 hover:text-white transition-colors"
                aria-label="Close modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Printable Resume Content */}
          <div className="p-6 sm:p-8 space-y-6 max-h-[75vh] overflow-y-auto">
            {/* Header / Identity */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/10">
              <div>
                <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-[#FF7A00]/10 border border-[#FF7A00]/20 text-[#FF7A00] text-xs font-mono mb-2">
                  <Sparkles className="w-3 h-3" />
                  <span>@{personalProfile.nickname}</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                  {personalProfile.fullName}
                </h2>
                <p className="text-sm text-[#FF7A00] font-medium mt-0.5">
                  Young Student & Future Software Engineer
                </p>
                <p className="text-xs text-neutral-400 flex items-center gap-1.5 mt-2">
                  <MapPin className="w-3.5 h-3.5 text-neutral-400" />
                  <span>{personalProfile.city}, {personalProfile.country} • Age {personalProfile.age}</span>
                </p>
              </div>

              <div className="space-y-1 text-xs text-neutral-300 font-mono bg-white/5 p-3 rounded-xl border border-white/10">
                <div className="flex items-center gap-2">
                  <Mail className="w-3 h-3 text-[#FF7A00]" />
                  <span>{personalProfile.socials.email}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Send className="w-3 h-3 text-sky-400" />
                  <span>@{personalProfile.socials.telegram}</span>
                </div>
              </div>
            </div>

            {/* Profile Bio */}
            <div>
              <h3 className="text-xs uppercase font-mono tracking-wider text-[#FF7A00] font-semibold mb-2">
                About & Vision
              </h3>
              <p className="text-sm text-neutral-300 leading-relaxed bg-[#141418] p-4 rounded-xl border border-white/5">
                "{personalProfile.bio}"
              </p>
            </div>

            {/* Education & Progression */}
            <div>
              <h3 className="text-xs uppercase font-mono tracking-wider text-[#00C853] font-semibold mb-3 flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5" />
                <span>Education & Key Courses</span>
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {journeyMilestones.map((milestone) => (
                  <div
                    key={milestone.id}
                    className="p-3.5 rounded-xl bg-[#141418] border border-white/10 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs font-bold text-white">{milestone.title}</span>
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/5 text-[#FF7A00]">
                          {milestone.year}
                        </span>
                      </div>
                      <p className="text-xs text-neutral-400 font-medium">{milestone.institution}</p>
                      <p className="text-[11px] text-neutral-400 mt-1.5 line-clamp-2">
                        {milestone.description}
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-1 mt-2.5">
                      {milestone.skillsUnlocked.slice(0, 2).map((skill, i) => (
                        <span key={i} className="text-[9px] px-1.5 py-0.5 rounded bg-white/5 text-neutral-300">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Verified Proficiency Skills */}
            <div>
              <h3 className="text-xs uppercase font-mono tracking-wider text-sky-400 font-semibold mb-3 flex items-center gap-1.5">
                <Award className="w-3.5 h-3.5" />
                <span>Core Proficiencies</span>
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {skillData.map((skill) => (
                  <div
                    key={skill.id}
                    className="flex items-center justify-between p-2.5 rounded-xl bg-[#141418] border border-white/5"
                  >
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#00C853]" />
                      <span className="text-xs font-medium text-white">{skill.name}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-16 h-1.5 bg-neutral-800 rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full"
                          style={{ width: `${skill.percentage}%`, backgroundColor: skill.color }}
                        />
                      </div>
                      <span className="text-xs font-mono font-bold text-neutral-200">
                        {skill.percentage}%
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Key Goals */}
            <div>
              <h3 className="text-xs uppercase font-mono tracking-wider text-[#FF3B30] font-semibold mb-3 flex items-center gap-1.5">
                <Laptop className="w-3.5 h-3.5" />
                <span>Strategic Future Milestones</span>
              </h3>
              <div className="space-y-2">
                {goalData.slice(0, 3).map((goal) => (
                  <div
                    key={goal.id}
                    className="flex items-start gap-2.5 p-2.5 rounded-xl bg-[#141418] border border-white/5 text-xs"
                  >
                    <span className="font-mono text-[#FF7A00] font-bold">{goal.number}</span>
                    <div>
                      <span className="font-medium text-white">{goal.title}</span>
                      <p className="text-[11px] text-neutral-400 mt-0.5">{goal.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Footer Action */}
          <div className="p-4 bg-[#141418] border-t border-white/10 flex items-center justify-between">
            <span className="text-[11px] text-neutral-400 font-mono">
              Designed & verified for Abdulloh Abdulhamidov
            </span>
            <button
              type="button"
              onClick={handlePrint}
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#FF7A00] to-[#FF3B30] hover:opacity-90 text-white text-xs font-semibold flex items-center gap-2 transition-all shadow-lg"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download / Save</span>
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

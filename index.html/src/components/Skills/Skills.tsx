import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, Award, Zap, TrendingUp } from 'lucide-react';
import { skillData } from '../../data/skills';
import { SkillCard } from './SkillCard';

export const Skills: React.FC = () => {
  return (
    <section id="skills" className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 bg-[#07070a] overflow-hidden">
      {/* Ambient background glows */}
      <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-[#FF7A00]/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-96 h-96 bg-[#00C853]/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FF7A00]/10 border border-[#FF7A00]/20 text-[#FF7A00] text-xs font-mono mb-4"
          >
            <Zap className="w-3.5 h-3.5" />
            <span>CORE EXPERTISE & METRICS</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tighter font-heading mb-4"
          >
            Core <span className="text-[#FF7A00]">Capabilities</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-neutral-400 text-sm sm:text-base leading-relaxed"
          >
            Rigorous benchmarks reflecting dedication, rapid absorption, and consistent practice across software, logic, language, and problem solving.
          </motion.p>
        </div>

        {/* Skill Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillData.map((skill, index) => (
            <SkillCard key={skill.id} skill={skill} index={index} />
          ))}

          {/* Aggregate Skill Metric Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="relative p-6 sm:p-7 rounded-3xl bg-gradient-to-br from-[#1c140e] via-[#111115] to-[#0d1410] border border-[#FF7A00]/30 shadow-2xl backdrop-blur-xl flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-2 text-xs font-mono text-[#FF7A00] mb-3">
                <TrendingUp className="w-4 h-4 text-[#FF7A00]" />
                <span>OVERALL APTITUDE</span>
              </div>
              <h3 className="text-xl font-bold text-white font-heading mb-2">
                High Velocity Learner
              </h3>
              <p className="text-xs text-neutral-300 leading-relaxed mb-4">
                Maintaining an average proficiency score above 95% with high cognitive velocity and structured discipline.
              </p>
            </div>

            <div className="pt-4 border-t border-white/10 flex items-center justify-between">
              <span className="text-xs font-mono text-neutral-400">Mean Efficiency</span>
              <span className="text-2xl font-extrabold font-mono text-transparent bg-clip-text bg-gradient-to-r from-[#FF7A00] to-[#00C853]">
                95.0%
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

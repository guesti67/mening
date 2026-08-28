import React from 'react';
import { motion } from 'motion/react';
import { Terminal, Cpu, Globe, Compass, Rocket, Sparkles, CheckCircle, ArrowUpRight, Target } from 'lucide-react';
import { goalData } from '../../data/goals';

export const Goals: React.FC = () => {
  const getGoalIcon = (iconName: string) => {
    switch (iconName) {
      case 'Terminal':
        return <Terminal className="w-5 h-5 text-[#FF7A00]" />;
      case 'Cpu':
        return <Cpu className="w-5 h-5 text-purple-400" />;
      case 'Globe':
        return <Globe className="w-5 h-5 text-sky-400" />;
      case 'Compass':
        return <Compass className="w-5 h-5 text-[#00C853]" />;
      case 'Rocket':
        return <Rocket className="w-5 h-5 text-[#FF3B30]" />;
      default:
        return <Target className="w-5 h-5 text-[#FF7A00]" />;
    }
  };

  return (
    <section id="goals" className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 bg-[#07070a] overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/3 left-10 w-96 h-96 bg-[#FF7A00]/10 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-[#3B82F6]/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-4xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FF7A00]/10 border border-[#FF7A00]/20 text-[#FF7A00] text-xs font-mono mb-4"
          >
            <Target className="w-3.5 h-3.5" />
            <span>ROADMAP & ASPIRATIONS</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tighter font-heading mb-4"
          >
            Main <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF7A00] via-[#FF8A00] to-[#00C853]">Goals</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-neutral-400 text-sm sm:text-base leading-relaxed"
          >
            Long-term aspirations guiding daily learning habits, technical projects, and cognitive development.
          </motion.p>
        </div>

        {/* Vertical Timeline */}
        <div className="relative pl-6 sm:pl-10 border-l-2 border-white/10 space-y-12">
          {/* Animated Glowing Energy Line overlay */}
          <motion.div
            className="absolute top-0 left-[-2px] bottom-0 w-[2px] bg-gradient-to-b from-[#FF7A00] via-[#00C853] to-[#FF3B30]"
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, ease: 'easeInOut' }}
            style={{ transformOrigin: 'top' }}
          />

          {goalData.map((goal, index) => (
            <motion.div
              key={goal.id}
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.12, duration: 0.6 }}
              className="relative group"
            >
              {/* Timeline Indicator Node */}
              <div className="absolute -left-[35px] sm:-left-[51px] top-6 w-8 h-8 rounded-full bg-[#0a0a0c] border-2 border-[#FF7A00] flex items-center justify-center text-xs font-mono font-bold text-white shadow-[0_0_15px_rgba(255,122,0,0.5)] group-hover:scale-125 transition-transform duration-300">
                {goal.number}
              </div>

              {/* Goal Card Container */}
              <div className="p-6 sm:p-8 rounded-3xl bg-[#111116]/90 border border-white/10 hover:border-[#FF7A00]/40 shadow-2xl backdrop-blur-xl transition-all duration-300 group-hover:translate-x-1">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center">
                      {getGoalIcon(goal.iconName)}
                    </div>
                    <div>
                      <span className="text-[11px] font-mono text-[#FF7A00] font-bold block">
                        MILESTONE {goal.number}
                      </span>
                      <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
                        {goal.title}
                      </h3>
                    </div>
                  </div>

                  <span className="self-start sm:self-auto px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-neutral-300">
                    {goal.status}
                  </span>
                </div>

                <p className="text-sm text-neutral-300 leading-relaxed mb-5">
                  {goal.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 pt-4 border-t border-white/5">
                  {goal.tags.map((tag, tIndex) => (
                    <span
                      key={tIndex}
                      className="px-2.5 py-1 rounded-lg bg-[#18181f] border border-white/5 text-[11px] font-mono text-neutral-300"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

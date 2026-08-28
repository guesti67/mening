import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Gamepad2, Waves, Sparkles, CheckCircle2, Trophy, Flame } from 'lucide-react';
import { hobbyData } from '../../data/hobbies';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

export const Hobbies: React.FC = () => {
  const prefersReduced = usePrefersReducedMotion();
  const [tilt, setTilt] = useState<{ [key: string]: { x: number; y: number } }>({});

  const handleMouseMove = (id: string, e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -10;
    const rotateY = ((x - centerX) / centerX) * 10;

    setTilt((prev) => ({
      ...prev,
      [id]: { x: rotateX, y: rotateY },
    }));
  };

  const handleMouseLeave = (id: string) => {
    setTilt((prev) => ({
      ...prev,
      [id]: { x: 0, y: 0 },
    }));
  };

  return (
    <section id="hobbies" className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 bg-[#050507] overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 right-10 w-96 h-96 bg-[#FF7A00]/10 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-96 h-96 bg-[#00C853]/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FF7A00]/10 border border-[#FF7A00]/20 text-[#FF7A00] text-xs font-mono mb-4"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>BALANCE & PASSION</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tighter font-heading mb-4"
          >
            Hobbies & <span className="text-[#FF7A00]">Interests</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-neutral-400 text-sm sm:text-base leading-relaxed"
          >
            Engaging in activities that cultivate quick reflex reactions, deep strategic thought, and peak physical wellness.
          </motion.p>
        </div>

        {/* 2-Card Interactive Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {hobbyData.map((hobby, index) => {
            const currentTilt = tilt[hobby.id] || { x: 0, y: 0 };
            const isGaming = hobby.id === 'gaming';

            return (
              <motion.div
                key={hobby.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15, duration: 0.6 }}
                onMouseMove={(e) => handleMouseMove(hobby.id, e)}
                onMouseLeave={() => handleMouseLeave(hobby.id)}
                style={{
                  transform: `perspective(1000px) rotateX(${currentTilt.x}deg) rotateY(${currentTilt.y}deg)`,
                  transition: 'transform 0.15s ease-out',
                }}
                className="relative p-8 sm:p-10 rounded-3xl bg-[#111116]/90 border border-white/10 hover:border-white/20 shadow-2xl backdrop-blur-2xl transition-all duration-300 group overflow-hidden flex flex-col justify-between"
              >
                {/* Glowing Corner Aura */}
                <div
                  className="absolute -top-20 -right-20 w-64 h-64 rounded-full blur-[90px] opacity-20 group-hover:opacity-40 transition-opacity pointer-events-none"
                  style={{ backgroundColor: isGaming ? '#FF7A00' : '#00C853' }}
                />

                {/* Floating Big Watermark Icon */}
                <div className="absolute bottom-4 right-4 opacity-5 group-hover:opacity-10 transition-opacity pointer-events-none text-white">
                  {isGaming ? (
                    <Gamepad2 className="w-48 h-48" />
                  ) : (
                    <Waves className="w-48 h-48" />
                  )}
                </div>

                <div className="relative z-10">
                  {/* Top Badge */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-3">
                      <div
                        className="w-14 h-14 rounded-2xl flex items-center justify-center text-3xl shadow-xl border border-white/10"
                        style={{
                          background: isGaming
                            ? 'linear-gradient(135deg, rgba(255,122,0,0.2), rgba(255,59,48,0.2))'
                            : 'linear-gradient(135deg, rgba(0,200,83,0.2), rgba(59,130,246,0.2))',
                        }}
                      >
                        {hobby.emoji}
                      </div>
                      <div>
                        <span className="text-xs font-mono text-neutral-400 block">
                          ACTIVITY {index + 1}
                        </span>
                        <h3 className="text-2xl sm:text-3xl font-extrabold text-white font-heading">
                          {hobby.title}
                        </h3>
                      </div>
                    </div>

                    <span
                      className="px-3 py-1 rounded-full text-xs font-mono font-bold"
                      style={{
                        backgroundColor: isGaming ? 'rgba(255,122,0,0.15)' : 'rgba(0,200,83,0.15)',
                        color: isGaming ? '#FF7A00' : '#00C853',
                      }}
                    >
                      {hobby.tagline}
                    </span>
                  </div>

                  {/* Description */}
                  <p className="text-sm text-neutral-300 leading-relaxed mb-8">
                    {hobby.description}
                  </p>

                  {/* Highlights Bullet List */}
                  <div className="space-y-2.5 mb-6">
                    <span className="text-[11px] font-mono uppercase tracking-wider text-neutral-400 block">
                      Core Cognitive & Physical Benefits
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {hobby.highlights.map((highlight, hIndex) => (
                        <div
                          key={hIndex}
                          className="p-3 rounded-2xl bg-[#17171d]/80 border border-white/5 flex items-center gap-2.5 text-xs text-neutral-200"
                        >
                          <CheckCircle2
                            className="w-4 h-4 shrink-0"
                            style={{ color: isGaming ? '#FF7A00' : '#00C853' }}
                          />
                          <span>{highlight}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Bottom Footer Stat */}
                <div className="relative z-10 pt-6 border-t border-white/10 flex items-center justify-between text-xs font-mono text-neutral-400">
                  <div className="flex items-center gap-1.5 text-white">
                    {isGaming ? <Flame className="w-4 h-4 text-[#FF7A00]" /> : <Trophy className="w-4 h-4 text-[#00C853]" />}
                    <span>{isGaming ? 'Strategy & Agility' : 'Stamina & Discipline'}</span>
                  </div>
                  <span className="text-neutral-500">Regular Practice</span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

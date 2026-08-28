import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { MapPin, Globe, Sparkles, Clock, Copy, Check, User, Heart, Compass, Laptop, BookOpen } from 'lucide-react';
import { personalProfile } from '../../data/profile';

export const About: React.FC = () => {
  const [copiedNickname, setCopiedNickname] = useState(false);
  const [localTime, setLocalTime] = useState('');

  // Live Fergana, Uzbekistan time (UTC+5)
  useEffect(() => {
    const updateTime = () => {
      const options: Intl.DateTimeFormatOptions = {
        timeZone: 'Asia/Tashkent',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true,
      };
      const formatter = new Intl.DateTimeFormat([], options);
      setLocalTime(formatter.format(new Date()));
    };

    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleCopyNickname = () => {
    navigator.clipboard.writeText(personalProfile.nickname);
    setCopiedNickname(true);
    setTimeout(() => setCopiedNickname(false), 2000);
  };

  const personalAttributes = [
    { label: 'Full Name', value: personalProfile.fullName, icon: User },
    { label: 'Nickname', value: personalProfile.nickname, icon: Sparkles, copyable: true },
    { label: 'Age', value: `${personalProfile.age} Years Old`, icon: Clock },
    { label: 'City', value: personalProfile.city, icon: MapPin },
    { label: 'Country', value: personalProfile.country, icon: Globe },
  ];

  return (
    <section id="about" className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 bg-[#070709] overflow-hidden">
      {/* Background glow & subtle patterns */}
      <div className="absolute top-1/3 left-0 w-96 h-96 bg-[#FF7A00]/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-96 h-96 bg-[#00C853]/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute inset-0 bg-cyber-dots pointer-events-none opacity-30" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FF7A00]/10 border border-[#FF7A00]/20 text-[#FF7A00] text-xs font-mono mb-4"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>DISCOVER THE PERSON</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tighter font-heading mb-4"
          >
            About <span className="text-[#FF7A00]">Abdulloh</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-neutral-400 text-sm sm:text-base leading-relaxed"
          >
            Passionate young technologist building foundational mastery in coding, mathematics, and global communication.
          </motion.p>
        </div>

        {/* Bento Grid layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1: Core Bio & Quote (Spans 2 columns on desktop) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="md:col-span-2 relative p-8 rounded-3xl bg-[#111114]/90 border border-white/10 hover:border-[#FF7A00]/30 shadow-2xl backdrop-blur-xl transition-all duration-300 group flex flex-col justify-between"
          >
            <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 transition-opacity">
              <Laptop className="w-32 h-32 text-[#FF7A00]" />
            </div>

            <div>
              <div className="flex items-center gap-2 text-xs font-mono text-[#FF7A00] mb-4">
                <span className="w-2 h-2 rounded-full bg-[#FF7A00]" />
                <span>MISSION & PHILOSOPHY</span>
              </div>

              <blockquote className="text-xl sm:text-2xl font-semibold text-white leading-relaxed mb-6 font-heading">
                "{personalProfile.bio}"
              </blockquote>
            </div>

            {/* Core Values Tag Badges */}
            <div className="pt-6 border-t border-white/10 flex flex-wrap gap-2">
              <span className="px-3 py-1.5 rounded-xl bg-white/5 border border-white/10 text-xs text-neutral-300 flex items-center gap-1.5">
                <Laptop className="w-3.5 h-3.5 text-[#FF7A00]" />
                <span>Future Software Engineer</span>
              </span>
              <span className="px-3 py-1.5 rounded-xl bg-white/5 border border-white/10 text-xs text-neutral-300 flex items-center gap-1.5">
                <Compass className="w-3.5 h-3.5 text-[#00C853]" />
                <span>Math Enthusiast</span>
              </span>
              <span className="px-3 py-1.5 rounded-xl bg-white/5 border border-white/10 text-xs text-neutral-300 flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5 text-sky-400" />
                <span>English Learner</span>
              </span>
            </div>
          </motion.div>

          {/* Card 2: Live Location & Time Widget */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="p-8 rounded-3xl bg-[#111114]/90 border border-white/10 hover:border-[#00C853]/30 shadow-2xl backdrop-blur-xl transition-all duration-300 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2 text-xs font-mono text-[#00C853]">
                  <span className="w-2 h-2 rounded-full bg-[#00C853] animate-ping" />
                  <span>LOCATION & TIME</span>
                </div>
                <Globe className="w-5 h-5 text-neutral-500" />
              </div>

              <h3 className="text-2xl font-bold text-white font-heading mb-1">
                {personalProfile.city}
              </h3>
              <p className="text-xs text-neutral-400 mb-6">{personalProfile.country} • Central Asia</p>

              {/* Live Clock Display */}
              <div className="p-4 rounded-2xl bg-[#09090b] border border-white/10 mb-4">
                <span className="text-[10px] text-neutral-400 font-mono block mb-1">LOCAL TIME (UTC+5)</span>
                <div className="text-2xl font-mono font-bold text-emerald-400 tracking-wider">
                  {localTime || 'Loading...'}
                </div>
              </div>
            </div>

            <p className="text-xs text-neutral-400 leading-relaxed">
              Studying and building from Fergana with a global mindset and worldwide tech ambition.
            </p>
          </motion.div>

          {/* Card 3: Key Personal Credentials List (Spans all columns) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="md:col-span-3 p-8 rounded-3xl bg-[#111114]/90 border border-white/10 shadow-2xl backdrop-blur-xl"
          >
            <h3 className="text-xs uppercase font-mono tracking-wider text-neutral-400 mb-6 flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5 text-[#FF7A00]" />
              <span>Verified Personal Profile Information</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {personalAttributes.map((attr, index) => {
                const IconComponent = attr.icon;
                return (
                  <div
                    key={index}
                    className="p-4 rounded-2xl bg-[#17171c]/60 border border-white/5 hover:border-white/20 transition-all"
                  >
                    <div className="flex items-center gap-2 text-neutral-400 mb-2">
                      <IconComponent className="w-3.5 h-3.5 text-[#FF7A00]" />
                      <span className="text-[11px] font-mono">{attr.label}</span>
                    </div>

                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-semibold text-white truncate">
                        {attr.value}
                      </span>
                      {attr.copyable && (
                        <button
                          type="button"
                          onClick={handleCopyNickname}
                          className="p-1 rounded-lg bg-white/5 hover:bg-white/10 text-neutral-400 hover:text-white transition-colors"
                          title="Copy nickname"
                        >
                          {copiedNickname ? (
                            <Check className="w-3.5 h-3.5 text-emerald-400" />
                          ) : (
                            <Copy className="w-3.5 h-3.5" />
                          )}
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

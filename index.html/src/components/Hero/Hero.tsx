import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowDown, Sparkles, FileText, Send, Code, Compass, Terminal, ShieldCheck, MapPin } from 'lucide-react';
import { personalProfile } from '../../data/profile';
import { ProfileImageUpload } from '../ProfileImageUpload/ProfileImageUpload';
import { ParticleCanvas } from '../ParticleCanvas';
import { useMousePosition } from '../../hooks/useMousePosition';

interface HeroProps {
  onOpenCV: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenCV }) => {
  const { normalizedX, normalizedY } = useMousePosition();
  const [subtitleIndex, setSubtitleIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  // Subtitle typing & cycle animation
  useEffect(() => {
    const currentFullText = personalProfile.subtitles[subtitleIndex];
    const typingSpeed = isDeleting ? 40 : 80;

    const timeout = setTimeout(() => {
      if (!isDeleting) {
        setDisplayedText(currentFullText.slice(0, displayedText.length + 1));
        if (displayedText === currentFullText) {
          setTimeout(() => setIsDeleting(true), 2000);
        }
      } else {
        setDisplayedText(currentFullText.slice(0, displayedText.length - 1));
        if (displayedText === '') {
          setIsDeleting(false);
          setSubtitleIndex((prev) => (prev + 1) % personalProfile.subtitles.length);
        }
      }
    }, typingSpeed);

    return () => clearTimeout(timeout);
  }, [displayedText, isDeleting, subtitleIndex]);

  const scrollToJourney = () => {
    const el = document.getElementById('journey');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-24 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden bg-[#050505]"
    >
      {/* Dynamic Background Particle System */}
      <ParticleCanvas />

      {/* Ambient Glowing Orbs with Mouse Parallax */}
      <motion.div
        className="absolute top-1/4 left-1/5 w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-[#FF7A00]/15 blur-[120px] pointer-events-none -z-10"
        animate={{
          x: normalizedX * 30,
          y: normalizedY * 30,
        }}
        transition={{ type: 'spring', damping: 50, stiffness: 200 }}
      />
      <motion.div
        className="absolute bottom-1/4 right-1/5 w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-[#00C853]/15 blur-[120px] pointer-events-none -z-10"
        animate={{
          x: -normalizedX * 30,
          y: -normalizedY * 30,
        }}
        transition={{ type: 'spring', damping: 50, stiffness: 200 }}
      />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-[#FF3B30]/10 blur-[150px] pointer-events-none -z-10" />

      {/* Cyber Grid Texture */}
      <div className="absolute inset-0 bg-cyber-grid pointer-events-none opacity-40 -z-10" />

      <div className="relative max-w-6xl w-full mx-auto flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-16 z-10">
        {/* Left Column: Text & Hero Identity */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="flex-1 text-center lg:text-left flex flex-col items-center lg:items-start"
        >
          {/* Status pill */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#18181b] border border-white/10 text-xs text-neutral-300 mb-6 shadow-lg"
          >
            <span className="w-2 h-2 rounded-full bg-[#00C853] animate-pulse" />
            <span className="font-mono text-white font-medium">as.fergana_</span>
            <span className="text-neutral-500">•</span>
            <span className="text-neutral-400 flex items-center gap-1">
              <MapPin className="w-3 h-3 text-[#FF7A00]" />
              Fergana, UZ
            </span>
          </motion.div>

          {/* Main Display Name with Bold Typography */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.7 }}
            className="mb-4"
          >
            <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tighter text-white leading-[0.88] font-heading">
              ABDULLOH<br />
              <span className="text-[#FF7A00]">ABDULHAMIDOV</span>
            </h1>
            <p className="text-neutral-400 font-mono text-xs sm:text-sm tracking-widest uppercase mt-3">
              @{personalProfile.nickname}
            </p>
          </motion.div>

          {/* Animated Typing Subtitle & Focus Points */}
          <div className="space-y-2 mb-6 text-left w-full max-w-xl">
            <div className="h-8 flex items-center mb-2">
              <p className="text-base sm:text-lg font-mono text-neutral-300 flex items-center">
                <span className="text-[#00C853] mr-2 font-bold">&gt;</span>
                <span className="text-white font-bold">{displayedText}</span>
                <span className="inline-block w-2 h-4 sm:h-5 bg-[#FF7A00] ml-1.5 animate-pulse" />
              </p>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 text-xs font-mono text-neutral-300">
              <p className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#00C853] shadow-[0_0_8px_#00C853]" />
                <span>Young Student</span>
              </p>
              <span className="hidden sm:inline text-neutral-600">•</span>
              <p className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#FF7A00] shadow-[0_0_8px_#FF7A00]" />
                <span>Future Software Engineer</span>
              </p>
              <span className="hidden sm:inline text-neutral-600">•</span>
              <p className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#FF3B30] shadow-[0_0_8px_#FF3B30]" />
                <span>Math & English Learner</span>
              </p>
            </div>
          </div>

          {/* Sub-description in stylish bio box */}
          <div className="w-full max-w-xl bg-[#111111]/90 p-5 rounded-2xl border border-white/5 shadow-xl backdrop-blur-md mb-8 text-left">
            <div className="flex justify-between items-center mb-2">
              <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-neutral-500">
                Personal Bio
              </span>
              <span className="px-2 py-0.5 bg-[#00C853]/10 text-[#00C853] text-[10px] font-mono font-bold rounded border border-[#00C853]/25">
                Age 12 • Fergana
              </span>
            </div>
            <p className="text-xs sm:text-sm leading-relaxed text-neutral-300 italic font-serif">
              "{personalProfile.bio}"
            </p>
          </div>

          {/* Action CTAs */}
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 sm:gap-4 w-full">
            {/* Explore Journey CTA */}
            <motion.button
              type="button"
              onClick={scrollToJourney}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="px-6 py-3.5 rounded-2xl bg-gradient-to-r from-[#FF7A00] to-[#FF3B30] hover:opacity-95 text-white font-semibold text-sm shadow-[0_0_30px_rgba(255,122,0,0.4)] flex items-center gap-2.5 transition-all cursor-pointer"
            >
              <Compass className="w-4 h-4" />
              <span>Explore Journey</span>
            </motion.button>

            {/* Download CV CTA */}
            <motion.button
              type="button"
              onClick={onOpenCV}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="px-5 py-3.5 rounded-2xl bg-[#18181b] hover:bg-[#222226] border border-white/15 hover:border-white/30 text-white font-medium text-sm flex items-center gap-2 transition-all shadow-md cursor-pointer"
            >
              <FileText className="w-4 h-4 text-[#FF7A00]" />
              <span>Download CV</span>
            </motion.button>

            {/* Get in Touch CTA */}
            <motion.button
              type="button"
              onClick={scrollToContact}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="px-5 py-3.5 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 text-neutral-300 hover:text-white font-medium text-sm flex items-center gap-2 transition-all cursor-pointer"
            >
              <Send className="w-4 h-4 text-emerald-400" />
              <span>Contact</span>
            </motion.button>
          </div>

          {/* Mini Highlights under buttons */}
          <div className="mt-8 pt-6 border-t border-white/10 grid grid-cols-3 gap-4 text-center lg:text-left w-full max-w-md">
            <div>
              <span className="text-xl sm:text-2xl font-bold font-mono text-white">12</span>
              <p className="text-[11px] text-neutral-400 uppercase tracking-wider">Years Old</p>
            </div>
            <div>
              <span className="text-xl sm:text-2xl font-bold font-mono text-[#FF7A00]">97%</span>
              <p className="text-[11px] text-neutral-400 uppercase tracking-wider">Fast Learning</p>
            </div>
            <div>
              <span className="text-xl sm:text-2xl font-bold font-mono text-[#00C853]">4+</span>
              <p className="text-[11px] text-neutral-400 uppercase tracking-wider">Active Paths</p>
            </div>
          </div>
        </motion.div>

        {/* Right Column: Real Profile Photo Uploader (NO synthesized human faces) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center justify-center"
        >
          {/* Card backdrop container */}
          <div className="relative p-6 sm:p-8 rounded-3xl bg-[#0c0c0e]/80 border border-white/10 shadow-2xl backdrop-blur-xl flex flex-col items-center">
            {/* Header tag */}
            <div className="w-full flex items-center justify-between gap-4 mb-5 pb-3 border-b border-white/10">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#FF7A00]" />
                <span className="text-xs font-mono text-neutral-300 font-semibold">
                  Official Profile Avatar
                </span>
              </div>
              <div className="text-[10px] font-mono text-neutral-500 flex items-center gap-1">
                <ShieldCheck className="w-3 h-3 text-[#00C853]" />
                <span>Verified</span>
              </div>
            </div>

            {/* Reusable ProfileImageUpload Component */}
            <ProfileImageUpload size="xl" showUploadButton={true} />

            {/* Instruction tooltip note */}
            <p className="text-[11px] text-neutral-400 text-center max-w-xs mt-4 leading-normal">
              Click avatar or use the button above to upload Abdulloh's genuine photo from your computer.
            </p>
          </div>
        </motion.div>
      </div>

      {/* Scroll Down Indicator */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-neutral-500 cursor-pointer hover:text-white transition-colors"
        onClick={scrollToJourney}
      >
        <span className="text-[10px] font-mono tracking-widest uppercase">Scroll</span>
        <ArrowDown className="w-4 h-4 text-[#FF7A00]" />
      </motion.div>
    </section>
  );
};

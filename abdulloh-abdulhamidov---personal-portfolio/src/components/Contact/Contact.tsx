import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Send, Github, Instagram, Copy, Check, ExternalLink, Sparkles, MapPin, MessageSquare, CheckCircle2 } from 'lucide-react';
import { personalProfile } from '../../data/profile';
import confetti from 'canvas-confetti';

export const Contact: React.FC = () => {
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [messageName, setMessageName] = useState('');
  const [messageText, setMessageText] = useState('');
  const [sentSuccess, setSentSuccess] = useState(false);

  const handleCopy = (text: string, fieldName: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(fieldName);
    try {
      confetti({
        particleCount: 20,
        spread: 50,
        origin: { y: 0.8 },
        colors: ['#FF7A00', '#00C853', '#3B82F6'],
      });
    } catch {
      // ignore
    }
    setTimeout(() => setCopiedField(null), 2500);
  };

  const handleDirectEmail = (e: React.FormEvent) => {
    e.preventDefault();
    if (!messageText.trim()) return;

    const subject = encodeURIComponent(`Message from ${messageName || 'Portfolio Visitor'}`);
    const body = encodeURIComponent(messageText);
    window.location.href = `mailto:${personalProfile.socials.email}?subject=${subject}&body=${body}`;
    setSentSuccess(true);
    setTimeout(() => setSentSuccess(false), 4000);
  };

  const contactMethods = [
    {
      id: 'github',
      title: 'GitHub',
      handle: 'abdulxamidova81-code',
      link: personalProfile.socials.github,
      icon: Github,
      color: '#FFFFFF',
      bgColor: 'rgba(255, 255, 255, 0.08)',
      actionText: 'Visit Profile',
      canCopy: true,
      copyValue: personalProfile.socials.github,
    },
    {
      id: 'telegram',
      title: 'Telegram',
      handle: `@${personalProfile.socials.telegram}`,
      link: `https://t.me/${personalProfile.socials.telegram}`,
      icon: Send,
      color: '#229ED9',
      bgColor: 'rgba(34, 158, 217, 0.12)',
      actionText: 'Open Telegram',
      canCopy: true,
      copyValue: `@${personalProfile.socials.telegram}`,
    },
    {
      id: 'instagram',
      title: 'Instagram',
      handle: personalProfile.socials.instagram,
      link: `https://instagram.com/${personalProfile.socials.instagram}`,
      icon: Instagram,
      color: '#E1306C',
      bgColor: 'rgba(225, 48, 108, 0.12)',
      actionText: 'Follow on Instagram',
      canCopy: true,
      copyValue: personalProfile.socials.instagram,
    },
    {
      id: 'email',
      title: 'Email',
      handle: personalProfile.socials.email,
      link: `mailto:${personalProfile.socials.email}`,
      icon: Mail,
      color: '#FF7A00',
      bgColor: 'rgba(255, 122, 0, 0.12)',
      actionText: 'Send Email',
      canCopy: true,
      copyValue: personalProfile.socials.email,
    },
  ];

  return (
    <section id="contact" className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 bg-[#050507] overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 left-1/3 w-[500px] h-[500px] bg-[#FF7A00]/10 rounded-full blur-[180px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[500px] h-[500px] bg-[#00C853]/10 rounded-full blur-[180px] pointer-events-none" />
      <div className="absolute inset-0 bg-cyber-dots opacity-25 pointer-events-none" />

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
            <span>LET'S CONNECT</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tighter font-heading mb-4"
          >
            Get In <span className="text-[#FF7A00]">Touch</span>
          </motion.h2>

          <p className="text-neutral-400 text-sm sm:text-base leading-relaxed">
            Reach out directly for discussions about programming, mathematics, or future learning collaborations.
          </p>
        </div>

        {/* Identity Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="p-6 rounded-3xl bg-[#111115]/80 border border-white/10 shadow-2xl backdrop-blur-xl mb-12 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
        >
          <div>
            <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
              {personalProfile.fullName}
            </h3>
            <div className="flex items-center gap-3 mt-1 text-xs text-neutral-400 font-mono">
              <span className="text-[#FF7A00] font-semibold">@{personalProfile.nickname}</span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <MapPin className="w-3 h-3 text-[#00C853]" />
                {personalProfile.city}, {personalProfile.country}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#00C853] animate-pulse" />
            <span className="text-xs font-mono text-emerald-400 font-medium">
              Available for tech chats & study groups
            </span>
          </div>
        </motion.div>

        {/* Contact Methods Grid & Quick Message */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Contact Cards (Spans 2 cols) */}
          <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {contactMethods.map((method, index) => {
              const IconComp = method.icon;
              const isCopied = copiedField === method.id;

              return (
                <motion.div
                  key={method.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.08, duration: 0.5 }}
                  className="p-6 rounded-3xl bg-[#111115]/90 border border-white/10 hover:border-white/25 shadow-2xl backdrop-blur-xl transition-all duration-300 group flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div
                        className="w-12 h-12 rounded-2xl flex items-center justify-center text-white shadow-md border border-white/10"
                        style={{ backgroundColor: method.bgColor, color: method.color }}
                      >
                        <IconComp className="w-6 h-6" />
                      </div>

                      {method.canCopy && (
                        <button
                          type="button"
                          onClick={() => handleCopy(method.copyValue, method.id)}
                          className="px-2.5 py-1 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-mono text-neutral-300 hover:text-white transition-colors flex items-center gap-1.5 cursor-pointer"
                          title="Copy to clipboard"
                        >
                          {isCopied ? (
                            <>
                              <Check className="w-3 h-3 text-[#00C853]" />
                              <span className="text-[#00C853]">Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3 h-3" />
                              <span>Copy</span>
                            </>
                          )}
                        </button>
                      )}
                    </div>

                    <span className="text-xs font-mono text-neutral-400 block">{method.title}</span>
                    <p className="text-sm sm:text-base font-bold text-white font-mono break-all mt-1">
                      {method.handle}
                    </p>
                  </div>

                  <div className="pt-5 mt-5 border-t border-white/5">
                    <a
                      href={method.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#FF7A00] group-hover:text-white transition-colors"
                    >
                      <span>{method.actionText}</span>
                      <ExternalLink className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Quick Direct Message Composer */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="p-6 sm:p-7 rounded-3xl bg-[#111115]/90 border border-white/10 shadow-2xl backdrop-blur-xl flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-2 text-xs font-mono text-[#FF7A00] mb-3">
                <MessageSquare className="w-4 h-4" />
                <span>DIRECT NOTE</span>
              </div>
              <h3 className="text-lg font-bold text-white font-heading mb-1">
                Send a Message
              </h3>
              <p className="text-xs text-neutral-400 leading-relaxed mb-4">
                Opens your email client with a pre-addressed draft to Abdulloh.
              </p>

              <form onSubmit={handleDirectEmail} className="space-y-3">
                <div>
                  <label htmlFor="contact-name" className="block text-[11px] font-mono text-neutral-400 mb-1">
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    placeholder="e.g. Alex"
                    value={messageName}
                    onChange={(e) => setMessageName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#09090b] border border-white/10 text-xs text-white placeholder-neutral-600 focus:outline-hidden focus:border-[#FF7A00] transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-[11px] font-mono text-neutral-400 mb-1">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={3}
                    placeholder="Write a message for Abdulloh..."
                    value={messageText}
                    onChange={(e) => setMessageText(e.target.value)}
                    required
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#09090b] border border-white/10 text-xs text-white placeholder-neutral-600 focus:outline-hidden focus:border-[#FF7A00] transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 rounded-xl bg-gradient-to-r from-[#FF7A00] to-[#FF3B30] hover:opacity-95 text-white font-semibold text-xs flex items-center justify-center gap-2 shadow-lg transition-all cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Send via Email</span>
                </button>
              </form>
            </div>

            {sentSuccess && (
              <div className="mt-3 flex items-center gap-1.5 text-xs text-emerald-400 font-mono">
                <CheckCircle2 className="w-4 h-4" />
                <span>Launching email draft!</span>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

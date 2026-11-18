import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Copy, Check, Globe, Instagram, Github, Mail, ArrowUpRight } from 'lucide-react';

export const ContactFooter: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const emailAddress = 'raizianofficial@gmail.com';

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(emailAddress);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch (err) {
      // Fallback
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    }
  };

  const socials = [
    {
      name: 'Website',
      label: 'raizian.in',
      url: 'https://raizian.in',
      icon: Globe,
    },
    {
      name: 'Instagram',
      label: '@rawatxsunny',
      url: 'https://instagram.com/rawatxsunny',
      icon: Instagram,
    },
    {
      name: 'GitHub',
      label: 'RaizianOfficial',
      url: 'https://github.com/RaizianOfficial',
      icon: Github,
    },
    {
      name: 'Email',
      label: 'raizianofficial@gmail.com',
      url: `mailto:${emailAddress}`,
      icon: Mail,
    },
  ];

  return (
    <footer id="contact" className="relative pt-20 pb-12 bg-[#121212] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Full-width metallic charcoal-to-silver gradient card */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="relative rounded-3xl p-8 sm:p-12 lg:p-16 border border-[#333333] bg-gradient-to-br from-[#222222] via-[#1A1A1A] to-[#121212] shadow-2xl overflow-hidden mb-20"
        >
          {/* Metallic sheen glow */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-white/10 via-transparent to-transparent rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-gradient-to-tr from-[#00F0FF]/10 via-transparent to-transparent rounded-full blur-3xl pointer-events-none" />

          {/* Eyebrow */}
          <div className="flex items-center gap-2 text-xs font-mono tracking-[0.25em] text-[#A0A0A0] uppercase mb-6">
            <span className="text-[#00F0FF]">✦</span>
            <span>GET IN TOUCH // INITIATE COLLABORATION</span>
          </div>

          {/* Bold Condensed Display Headline */}
          <h2 className="text-3xl sm:text-5xl lg:text-7xl font-display font-black tracking-tighter uppercase text-white mb-8 max-w-4xl leading-tight">
            LET&apos;S CREATE SOMETHING EXTRAORDINARY <span className="text-[#00F0FF]">✦</span>
          </h2>

          <p className="text-base sm:text-lg text-[#B0B0B0] max-w-2xl mb-10 font-sans leading-relaxed">
            Have a startup vision, a high-impact web design build, an IoT project, or an engineering role? I collaborate with founders, brands, and ambitious teams worldwide.
          </p>

          {/* Interactive One-Click Copy Email & Direct Links */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mb-12">
            {/* Copy Button */}
            <motion.button
              onClick={handleCopyEmail}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className={`relative px-6 py-4 rounded-xl font-mono text-sm font-semibold tracking-wider flex items-center justify-center gap-3 transition-all duration-300 border ${
                copied
                  ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/60 shadow-[0_0_20px_rgba(16,185,129,0.25)]'
                  : 'bg-white text-black border-white hover:bg-[#E2E8F0]'
              }`}
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-emerald-400" />
                  <span>COPIED ✓</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 text-black" />
                  <span>COPY: {emailAddress}</span>
                </>
              )}
            </motion.button>

            {/* Direct Mailto */}
            <a
              href={`mailto:${emailAddress}`}
              className="px-6 py-4 rounded-xl font-mono text-sm tracking-wider flex items-center justify-center gap-2 bg-[#141414] hover:bg-[#202020] text-white border border-[#2E2E2E] transition-all"
            >
              <Mail className="w-4 h-4 text-[#888888]" />
              <span>SEND EMAIL DIRECTLY</span>
              <ArrowUpRight className="w-4 h-4 text-[#888888]" />
            </a>
          </div>

          {/* Clickable Social Pills Group */}
          <div className="pt-8 border-t border-[#2A2A2A] flex flex-wrap items-center gap-3">
            <span className="text-xs font-mono tracking-widest text-[#777777] uppercase mr-2">
              NETWORK CHANNELS:
            </span>
            {socials.map((social) => {
              const Icon = social.icon;
              return (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-2 px-4 py-2 rounded-xl bg-[#141414] hover:bg-[#222222] border border-[#282828] hover:border-[#444444] text-xs font-mono text-[#CCCCCC] hover:text-white transition-all shadow-sm"
                >
                  <Icon className="w-3.5 h-3.5 text-[#888888] group-hover:text-white transition-colors" />
                  <span>{social.name}:</span>
                  <span className="text-white font-medium">{social.label}</span>
                  <ArrowUpRight className="w-3 h-3 text-[#666666] group-hover:text-white transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </a>
              );
            })}
          </div>
        </motion.div>

        {/* Minimal Bottom Footer */}
        <div className="pt-8 border-t border-[#222222] flex flex-col sm:flex-row items-center justify-between text-xs font-mono text-[#777777] gap-4">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-white/40" />
            <span>© 2026 SUNNY RAWAT • RAIZIAN. ALL RIGHTS RESERVED.</span>
          </div>

          <div className="flex items-center gap-6">
            <span className="text-[#555555]">DESIGNED WITH SWISS PRECISION</span>
            <span className="text-[#00F0FF]">KINETIC REACT ✦</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

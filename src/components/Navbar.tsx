import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, RotateCcw } from 'lucide-react';

interface NavbarProps {
  onReplayIntro: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onReplayIntro }) => {
  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
      className="fixed top-0 left-0 right-0 z-40 bg-[#121212]/85 backdrop-blur-xl border-b border-[#2A2A2A]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand & Identity */}
        <div className="flex items-center gap-4">
          <a
            href="#"
            className="group flex items-center gap-2.5 text-white tracking-wider font-semibold text-sm font-mono"
          >
            <span className="w-2.5 h-2.5 bg-white rounded-none transform rotate-45 group-hover:rotate-90 group-hover:bg-[#00F0FF] transition-transform duration-300" />
            <span className="font-bold tracking-tight text-base font-display">SUNNY RAWAT</span>
            <span className="text-[10px] tracking-widest text-[#888888] px-2 py-0.5 rounded border border-[#333333] bg-[#1A1A1A] hidden sm:inline-block">
              RAIZIAN
            </span>
          </a>

          {/* Status Badge */}
          <div className="hidden md:flex items-center gap-2 px-3 py-1 rounded-full bg-[#181818] border border-[#282828] text-[11px] font-mono text-[#AAAAAA]">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span>AVAILABLE FOR SELECT BUILDS</span>
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="hidden lg:flex items-center gap-8 text-xs font-mono tracking-widest text-[#999999]">
          <a
            href="#capabilities"
            className="hover:text-white transition-colors duration-200 relative group py-1"
          >
            01 // WHAT I DO
            <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-white group-hover:w-full transition-all duration-300" />
          </a>
          <a
            href="#work"
            className="hover:text-white transition-colors duration-200 relative group py-1"
          >
            02 // SELECTED WORK
            <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-white group-hover:w-full transition-all duration-300" />
          </a>
          <a
            href="#contact"
            className="hover:text-white transition-colors duration-200 relative group py-1"
          >
            03 // CONTACT
            <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-white group-hover:w-full transition-all duration-300" />
          </a>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <button
            onClick={onReplayIntro}
            title="Replay Preloader Sequence"
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-[#2A2A2A] bg-[#1A1A1A] hover:bg-[#242424] text-[#888888] hover:text-white transition-all text-xs font-mono"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">REPLAY</span>
          </button>

          <a
            href="#contact"
            className="flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-white text-black font-semibold text-xs tracking-wider uppercase hover:bg-[#E2E8F0] active:scale-95 transition-all shadow-sm"
          >
            <span>LET&apos;S TALK</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </motion.header>
  );
};

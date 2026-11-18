import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface TechItem {
  id: string;
  name: string;
  category: 'core' | 'ai';
  iconUrl?: string;
  isCustomSvg?: boolean;
}

const TECH_STACK: TechItem[] = [
  // Core Dev & Design Stack
  {
    id: 'html5',
    name: 'HTML5',
    category: 'core',
    iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg',
  },
  {
    id: 'css3',
    name: 'CSS3',
    category: 'core',
    iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg',
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    category: 'core',
    iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg',
  },
  {
    id: 'react',
    name: 'React',
    category: 'core',
    iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg',
  },
  {
    id: 'nodejs',
    name: 'Node.js',
    category: 'core',
    iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg',
  },
  {
    id: 'git',
    name: 'Git',
    category: 'core',
    iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg',
  },
  {
    id: 'github',
    name: 'GitHub',
    category: 'core',
    iconUrl: 'https://cdn.simpleicons.org/github/ffffff',
  },
  {
    id: 'vscode',
    name: 'VS Code',
    category: 'core',
    iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vscode/vscode-original.svg',
  },
  {
    id: 'figma',
    name: 'Figma',
    category: 'core',
    iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/figma/figma-original.svg',
  },
  // AI Coding Arsenal
  {
    id: 'gemini',
    name: 'Google Gemini',
    category: 'ai',
    iconUrl: 'https://cdn.simpleicons.org/googlegemini/8E75B2',
  },
  {
    id: 'claude',
    name: 'Claude AI',
    category: 'ai',
    iconUrl: 'https://cdn.simpleicons.org/claude/D97757',
  },
  {
    id: 'antigravity',
    name: 'Antigravity',
    category: 'ai',
    isCustomSvg: true,
  },
];

// Fallback Gemini 4-Point Star SVG
const GeminiFallbackSvg = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
    <defs>
      <linearGradient id="geminiGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#1BA1E2" />
        <stop offset="50%" stopColor="#9C27B0" />
        <stop offset="100%" stopColor="#E91E63" />
      </linearGradient>
    </defs>
    <path
      d="M12 0C12 6.627 6.627 12 0 12C6.627 12 12 17.373 12 24C12 17.373 17.373 12 24 12C17.373 12 12 6.627 12 0Z"
      fill="url(#geminiGrad)"
    />
  </svg>
);

// Antigravity custom sharp vector orbital / gravity-well badge
const AntigravityEmblemSvg = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5 text-white" fill="none" stroke="currentColor">
    <circle cx="12" cy="12" r="9" stroke="#555555" strokeWidth="1" strokeDasharray="3 3" />
    <ellipse cx="12" cy="12" rx="9" ry="3.5" transform="rotate(-30 12 12)" stroke="#FFFFFF" strokeWidth="1.5" />
    <ellipse cx="12" cy="12" rx="9" ry="3.5" transform="rotate(30 12 12)" stroke="#A1A1AA" strokeWidth="1.2" />
    <circle cx="12" cy="12" r="3" fill="#FFFFFF" />
    <circle cx="12" cy="12" r="1" fill="#121212" />
  </svg>
);

export const TechStackDock: React.FC = () => {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const handleImageError = (id: string) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  const coreItems = TECH_STACK.filter((item) => item.category === 'core');
  const aiItems = TECH_STACK.filter((item) => item.category === 'ai');

  return (
    <div className="w-full flex flex-col md:flex-row items-center justify-center gap-3 select-none">
      {/* Dev & Design Stack Cluster */}
      <div className="flex items-center gap-1.5 sm:gap-2 px-3 py-2 rounded-2xl bg-[#1A1A1A]/90 backdrop-blur-md border border-[#2E2E2E] shadow-2xl flex-wrap justify-center">
        <span className="text-[10px] font-mono tracking-widest text-[#666666] uppercase px-1 mr-1 hidden sm:inline-block">
          CORE
        </span>
        {coreItems.map((item) => (
          <div key={item.id} className="relative">
            <AnimatePresence>
              {hoveredId === item.id && (
                <motion.div
                  initial={{ opacity: 0, y: 6, scale: 0.9 }}
                  animate={{ opacity: 1, y: -8, scale: 1 }}
                  exit={{ opacity: 0, y: 4, scale: 0.9 }}
                  transition={{ duration: 0.15 }}
                  className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1.5 px-2 py-1 rounded bg-[#0A0A0A] border border-[#3A3A3A] text-[11px] font-mono text-white whitespace-nowrap shadow-xl pointer-events-none z-50 flex items-center gap-1"
                >
                  <span>{item.name}</span>
                </motion.div>
              )}
            </AnimatePresence>

            <motion.div
              onMouseEnter={() => setHoveredId(item.id)}
              onMouseLeave={() => setHoveredId(null)}
              whileHover={{ y: -4, scale: 1.08, borderColor: '#555555' }}
              transition={{ type: 'spring', stiffness: 400, damping: 25 }}
              className="w-11 h-11 rounded-xl bg-[#1A1A1A] border border-[#2C2C2C] flex items-center justify-center cursor-pointer transition-colors duration-200"
            >
              {!failedImages[item.id] && item.iconUrl ? (
                <img
                  src={item.iconUrl}
                  alt={item.name}
                  className="w-6 h-6 object-contain"
                  loading="lazy"
                  onError={() => handleImageError(item.id)}
                />
              ) : (
                <span className="text-[10px] font-mono font-bold text-[#AAAAAA]">
                  {item.name.slice(0, 2).toUpperCase()}
                </span>
              )}
            </motion.div>
          </div>
        ))}
      </div>

      {/* AI Coding Arsenal Pill Group */}
      <div className="flex items-center gap-1.5 sm:gap-2 px-3 py-2 rounded-2xl bg-[#1A1A1A]/95 backdrop-blur-md border border-[#353535] shadow-2xl flex-wrap justify-center">
        <span className="text-[10px] font-mono tracking-widest text-[#00F0FF] uppercase px-1 mr-1 flex items-center gap-1">
          <span className="w-1.5 h-1.5 rounded-full bg-[#00F0FF] animate-pulse" />
          AI ARSENAL
        </span>

        {aiItems.map((item) => (
          <div key={item.id} className="relative">
            <AnimatePresence>
              {hoveredId === item.id && (
                <motion.div
                  initial={{ opacity: 0, y: 6, scale: 0.9 }}
                  animate={{ opacity: 1, y: -8, scale: 1 }}
                  exit={{ opacity: 0, y: 4, scale: 0.9 }}
                  transition={{ duration: 0.15 }}
                  className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1.5 px-2.5 py-1 rounded bg-[#0A0A0A] border border-[#00F0FF]/40 text-[11px] font-mono text-white whitespace-nowrap shadow-xl pointer-events-none z-50 flex items-center gap-1.5"
                >
                  <span className="text-[#00F0FF]">✦</span>
                  <span>{item.name}</span>
                  {item.id === 'antigravity' && (
                    <span className="text-[9px] px-1 py-0.2 rounded bg-white/10 text-zinc-300">
                      ANTIGRAVITY + CLAUDE
                    </span>
                  )}
                </motion.div>
              )}
            </AnimatePresence>

            <motion.div
              onMouseEnter={() => setHoveredId(item.id)}
              onMouseLeave={() => setHoveredId(null)}
              whileHover={{ y: -4, scale: 1.08, borderColor: '#00F0FF' }}
              transition={{ type: 'spring', stiffness: 400, damping: 25 }}
              className="w-11 h-11 rounded-xl bg-[#1A1A1A] border border-[#2C2C2C] flex items-center justify-center cursor-pointer transition-colors duration-200"
            >
              {item.isCustomSvg ? (
                <AntigravityEmblemSvg />
              ) : item.id === 'gemini' && failedImages[item.id] ? (
                <GeminiFallbackSvg />
              ) : !failedImages[item.id] && item.iconUrl ? (
                <img
                  src={item.iconUrl}
                  alt={item.name}
                  className="w-6 h-6 object-contain"
                  loading="lazy"
                  onError={() => handleImageError(item.id)}
                />
              ) : (
                <span className="text-[10px] font-mono font-bold text-[#AAAAAA]">
                  {item.name.slice(0, 2).toUpperCase()}
                </span>
              )}
            </motion.div>
          </div>
        ))}
      </div>
    </div>
  );
};

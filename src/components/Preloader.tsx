import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface PreloaderProps {
  onComplete: () => void;
  replayTrigger?: number;
}

const LETTERS = [
  { char: 'P', x: 158 },
  { char: 'O', x: 248 },
  { char: 'R', x: 338 },
  { char: 'T', x: 428 },
  { char: 'F', x: 513 },
  { char: 'O', x: 598 },
  { char: 'L', x: 683 },
  { char: 'I', x: 753 },
  { char: 'O', x: 843 },
];

export const Preloader: React.FC<PreloaderProps> = ({ onComplete, replayTrigger = 0 }) => {
  const [phase, setPhase] = useState<'drawing' | 'filling' | 'flash' | 'curtain' | 'complete'>('drawing');
  const [activeLetterIdx, setActiveLetterIdx] = useState(0);

  useEffect(() => {
    setPhase('drawing');
    setActiveLetterIdx(0);

    // Letter indicator ticker
    const letterTimers: ReturnType<typeof setTimeout>[] = [];
    LETTERS.forEach((_, idx) => {
      const timer = setTimeout(() => {
        setActiveLetterIdx(idx);
      }, idx * 220);
      letterTimers.push(timer);
    });

    // Step 2: Fill flood after letter-by-letter drawing finishes (~2.55s)
    const tFill = setTimeout(() => {
      setPhase('filling');
    }, 2600);

    // Step 3: High-energy flash burst at 3.4s
    const tFlash = setTimeout(() => {
      setPhase('flash');
    }, 3400);

    // Step 4: Vertical curtain wipe at 3.7s
    const tCurtain = setTimeout(() => {
      setPhase('curtain');
    }, 3700);

    // Step 5: Complete at 4.15s
    const tComplete = setTimeout(() => {
      setPhase('complete');
      onComplete();
    }, 4150);

    return () => {
      letterTimers.forEach(clearTimeout);
      clearTimeout(tFill);
      clearTimeout(tFlash);
      clearTimeout(tCurtain);
      clearTimeout(tComplete);
    };
  }, [replayTrigger, onComplete]);

  if (phase === 'complete') return null;

  return (
    <AnimatePresence>
      <motion.div
        key="preloader-overlay"
        initial={{ y: 0 }}
        animate={{
          y: phase === 'curtain' ? '-100%' : 0,
        }}
        transition={{
          duration: 0.5,
          ease: [0.77, 0, 0.175, 1], // snappy curtain wipe ease
        }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A0A0A] overflow-hidden select-none"
      >
        {/* Subtle background Swiss coordinate grid */}
        <div className="absolute inset-0 bg-grid-pattern opacity-15 pointer-events-none" />
        <div className="absolute top-8 left-8 text-[11px] font-mono uppercase tracking-[0.3em] text-[#666666] flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#00F0FF] animate-ping" />
          SYSTEM INIT // KINETIC SWISS SEQUENCE
        </div>
        <div className="absolute bottom-8 right-8 text-[11px] font-mono tracking-[0.25em] text-[#555555]">
          LAT 28.6139° N / LON 77.2090° E
        </div>

        {/* High energy radial flash burst at 3.4s */}
        {phase === 'flash' && (
          <motion.div
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: [0, 0.95, 0.4, 0], scale: [0.6, 1.4, 2.2, 3] }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className="absolute inset-0 z-40 bg-gradient-to-r from-white via-[#00F0FF]/30 to-white pointer-events-none"
          />
        )}

        {/* Central Display Container */}
        <div className="relative z-20 flex flex-col items-center justify-center px-4 w-full max-w-5xl">
          <svg
            viewBox="0 0 1000 220"
            className="w-full max-w-4xl h-auto overflow-visible"
            aria-label="PORTFOLIO"
          >
            <defs>
              {/* Glowing Outline Filter */}
              <filter id="glowFilter" x="-40%" y="-40%" width="180%" height="180%">
                <feGaussianBlur stdDeviation="3.5" result="coloredBlur" />
                <feMerge>
                  <feMergeNode in="coloredBlur" />
                  <feMergeNode in="coloredBlur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>

              {/* Vertical fill clipping gradient / mask */}
              <linearGradient id="fillGradient" x1="0%" y1="100%" x2="0%" y2="0%">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="100%" stopColor="#E2E8F0" />
              </linearGradient>

              {/* Clip path for liquid fill rise */}
              <clipPath id="liquidClip">
                <motion.rect
                  x="0"
                  y="0"
                  width="1000"
                  height="220"
                  initial={{ y: 220 }}
                  animate={{
                    y: phase === 'filling' || phase === 'flash' || phase === 'curtain' ? 0 : 220,
                  }}
                  transition={{
                    duration: 0.75,
                    ease: [0.25, 1, 0.5, 1],
                  }}
                />
              </clipPath>
            </defs>

            {/* Background letter outlines for Swiss architectural depth */}
            {LETTERS.map(({ char, x }) => (
              <text
                key={`bg-${char}-${x}`}
                x={x}
                y="155"
                textAnchor="middle"
                style={{
                  fontFamily: "'Space Grotesk', 'Syne', sans-serif",
                  fontSize: "135px",
                  fontWeight: 800,
                  stroke: "rgba(255,255,255,0.08)",
                  strokeWidth: "1.5px",
                  fill: "none",
                }}
              >
                {char}
              </text>
            ))}

            {/* Step 1: Slow, Sequential Letter-by-Letter Glowing Outline Drawing */}
            {LETTERS.map(({ char, x }, index) => (
              <g key={`stroke-group-${char}-${index}`} filter="url(#glowFilter)">
                <motion.text
                  x={x}
                  y="155"
                  textAnchor="middle"
                  style={{
                    fontFamily: "'Space Grotesk', 'Syne', sans-serif",
                    fontSize: "135px",
                    fontWeight: 800,
                    stroke: "#FFFFFF",
                    strokeWidth: "2px",
                    fill: "transparent",
                    filter: "drop-shadow(0 0 8px rgba(255,255,255,0.9)) drop-shadow(0 0 16px rgba(0,240,255,0.7))",
                  }}
                  initial={{
                    strokeDasharray: 600,
                    strokeDashoffset: 600,
                    opacity: 0,
                  }}
                  animate={{
                    strokeDashoffset: 0,
                    opacity: 1,
                  }}
                  transition={{
                    duration: 0.8,
                    delay: index * 0.22,
                    ease: [0.65, 0, 0.35, 1],
                  }}
                >
                  {char}
                </motion.text>
              </g>
            ))}

            {/* Step 2: Liquid/Clip-Path Fill floods bottom-to-top (starts at 2.6s) */}
            <g clipPath="url(#liquidClip)">
              {LETTERS.map(({ char, x }) => (
                <text
                  key={`fill-${char}-${x}`}
                  x={x}
                  y="155"
                  textAnchor="middle"
                  style={{
                    fontFamily: "'Space Grotesk', 'Syne', sans-serif",
                    fontSize: "135px",
                    fontWeight: 800,
                    fill: "url(#fillGradient)",
                  }}
                >
                  {char}
                </text>
              ))}
            </g>
          </svg>

          {/* Minimalist Subtext & Progress Meter */}
          <div className="w-full max-w-md mt-8 flex items-center justify-between text-xs font-mono text-[#888888]">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="flex items-center gap-2"
            >
              <span className="text-white font-bold">SUNNY RAWAT</span>
              <span className="text-[#444444]">/</span>
              <span>RAIZIAN</span>
            </motion.div>

            {/* Kinetic Progress Bar */}
            <div className="relative h-[2px] bg-[#222222] mx-4 flex-1 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 3.4, ease: "linear" }}
                className="h-full bg-gradient-to-r from-[#00F0FF] via-white to-[#00F0FF] shadow-[0_0_8px_#00F0FF]"
              />
            </div>

            <div className="font-mono text-[#CCCCCC] text-[11px] min-w-[130px] text-right">
              {phase === 'drawing' && (
                <span className="text-[#00F0FF]">
                  01 // LETTER [{LETTERS[activeLetterIdx]?.char}] {activeLetterIdx + 1}/9
                </span>
              )}
              {phase === 'filling' && (
                <span className="text-white">02 // LIQUID FLOOD</span>
              )}
              {(phase === 'flash' || phase === 'curtain') && (
                <span className="text-emerald-400">03 // SYNC READY</span>
              )}
            </div>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

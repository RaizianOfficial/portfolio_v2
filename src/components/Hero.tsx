import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform, useSpring, useMotionValue } from 'framer-motion';
import { TechStackDock } from './TechStackDock';

// Geometric Wireframe Fallback Silhouette Component
const GeometricWireframeFallback: React.FC = () => {
  return (
    <div className="relative w-full h-full flex items-end justify-center select-none pointer-events-none">
      <svg
        viewBox="0 0 600 750"
        className="w-full max-w-[480px] h-auto object-contain filter drop-shadow-[0_0_35px_rgba(255,255,255,0.08)]"
        fill="none"
      >
        <defs>
          <linearGradient id="facetGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.85" />
            <stop offset="60%" stopColor="#444444" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#111111" stopOpacity="0.9" />
          </linearGradient>
          <linearGradient id="facetGrad2" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#888888" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#1a1a1a" stopOpacity="0.85" />
          </linearGradient>
        </defs>

        {/* Outer Coordinate Rings */}
        <circle cx="300" cy="340" r="240" stroke="#FFFFFF" strokeOpacity="0.07" strokeDasharray="3 6" />
        <circle cx="300" cy="340" r="180" stroke="#00F0FF" strokeOpacity="0.12" strokeDasharray="2 4" />
        <line x1="300" y1="40" x2="300" y2="700" stroke="#FFFFFF" strokeOpacity="0.08" />

        {/* Torso & Shoulder Facets */}
        <polygon points="120,750 240,490 300,530 180,750" fill="url(#facetGrad2)" stroke="#333333" strokeWidth="1.5" />
        <polygon points="480,750 360,490 300,530 420,750" fill="url(#facetGrad1)" stroke="#333333" strokeWidth="1.5" />
        <polygon points="240,490 360,490 300,550" fill="#181818" stroke="#444444" strokeWidth="1" />
        <polygon points="300,550 250,750 350,750" fill="#0D0D0D" stroke="#222222" strokeWidth="1" />

        {/* Collar & Neck Facets */}
        <polygon points="260,500 300,540 340,500 325,410 275,410" fill="#202020" stroke="#555555" strokeWidth="1" />
        <polygon points="275,410 300,470 325,410" fill="#141414" stroke="#333333" strokeWidth="1" />

        {/* Head Facets & Chiaroscuro Planes */}
        <polygon points="300,230 250,330 275,420 300,440" fill="url(#facetGrad1)" stroke="#FFFFFF" strokeWidth="1.2" />
        <polygon points="300,230 350,330 325,420 300,440" fill="url(#facetGrad2)" stroke="#555555" strokeWidth="1.2" />
        <polygon points="250,330 300,380 275,420" fill="#333333" stroke="#666666" strokeWidth="1" />
        <polygon points="350,330 300,380 325,420" fill="#1F1F1F" stroke="#444444" strokeWidth="1" />

        {/* Futuristic Minimal Eyewear */}
        <polygon points="240,310 295,310 290,345 248,340" fill="#0A0A0A" stroke="#FFFFFF" strokeWidth="2" />
        <polygon points="305,310 360,310 352,340 310,345" fill="#0A0A0A" stroke="#FFFFFF" strokeWidth="2" />
        <line x1="295" y1="318" x2="305" y2="318" stroke="#FFFFFF" strokeWidth="2.5" />
        <line x1="248" y1="316" x2="288" y2="328" stroke="#FFFFFF" strokeWidth="2" strokeOpacity="0.9" />
        <line x1="312" y1="328" x2="352" y2="316" stroke="#FFFFFF" strokeWidth="2" strokeOpacity="0.9" />

        {/* Scanning telemetry line */}
        <motion.line
          x1="220"
          x2="380"
          y1="340"
          y2="340"
          stroke="#00F0FF"
          strokeWidth="1.5"
          initial={{ y: 0, opacity: 0.2 }}
          animate={{ y: [0, 60, -40, 0], opacity: [0.2, 0.8, 0.4, 0.2] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* Architectural Hair Cap */}
        <polygon points="240,315 235,260 270,185 300,180 330,185 365,260 360,315 340,240 300,225 260,240" fill="#080808" stroke="#333333" strokeWidth="1.5" />
      </svg>
    </div>
  );
};

export const Hero: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [imageError, setImageError] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  // Scroll parallax for giant typography
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  // Top row moves left, bottom row moves right on scroll
  const xRow1 = useTransform(scrollYProgress, [0, 1], ["0%", "-18%"]);
  const xRow2 = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0.15]);
  const heroScale = useTransform(scrollYProgress, [0, 0.8], [1, 0.94]);

  // Mouse interactive tilt/reaction
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothMouseX = useSpring(mouseX, { stiffness: 60, damping: 20 });
  const smoothMouseY = useSpring(mouseY, { stiffness: 60, damping: 20 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const { clientX, clientY } = e;
    const { innerWidth, innerHeight } = window;
    const xNorm = (clientX / innerWidth - 0.5) * 35; // px shift
    const yNorm = (clientY / innerHeight - 0.5) * 20;
    mouseX.set(xNorm);
    mouseY.set(yNorm);
  };

  return (
    <section
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="relative min-h-screen w-full bg-[#121212] overflow-hidden flex flex-col justify-between pt-20 pb-8 swiss-border-b"
    >
      {/* Subtle background ambient mesh */}
      <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[650px] h-[350px] bg-gradient-to-b from-white/[0.03] to-transparent rounded-full blur-3xl pointer-events-none" />

      {/* BACKGROUND PARALLAX TYPOGRAPHY (Behind Character) */}
      <div className="absolute inset-0 z-0 flex flex-col justify-center pointer-events-none select-none overflow-hidden space-y-6">
        {/* Row 1: SUNNY RAWAT */}
        <motion.div
          style={{ x: xRow1 }}
          className="whitespace-nowrap font-display text-[15vw] sm:text-[14vw] lg:text-[13vw] font-black uppercase tracking-tighter leading-none text-white/[0.035] hw-accel"
        >
          SUNNY RAWAT ✦ SUNNY RAWAT ✦ SUNNY RAWAT ✦ SUNNY RAWAT
        </motion.div>

        {/* Row 2: VIBE CODER • DEVELOPER */}
        <motion.div
          style={{ x: xRow2 }}
          className="whitespace-nowrap font-display text-[13vw] sm:text-[12vw] lg:text-[11vw] font-black uppercase tracking-tighter leading-none text-white/[0.03] hw-accel"
        >
          VIBE CODER • DEVELOPER • ARCHITECT • FOUNDER @ RAIZIAN •
        </motion.div>
      </div>

      {/* TOP EDITORIAL OVERLAY & EYEBROW BADGE */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-4 sm:pt-6">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#2A2A2A] pb-4"
        >
          {/* Eyebrow Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#181818] border border-[#303030] text-[11px] sm:text-xs font-mono tracking-widest text-[#CCCCCC] w-fit shadow-md">
            <span className="w-1.5 h-1.5 rounded-full bg-[#00F0FF] animate-ping" />
            <span>VIBE CODER • MID-LEVEL FRONTEND DEV • FOUNDER @ RAIZIAN</span>
          </div>

          {/* Subtitle Telemetry / Index */}
          <div className="text-[11px] font-mono text-[#666666] tracking-widest flex items-center gap-4">
            <span className="hidden md:inline">INDEX // 2026</span>
            <span>SYSTEM VER 2.4.0</span>
            <span className="text-[#00F0FF]">LIVE</span>
          </div>
        </motion.div>
      </div>

      {/* CENTERPIECE VIEWPORT: FLANKING EDITORIAL HEADLINES & CHARACTER */}
      <div className="relative z-10 flex-1 flex items-center justify-center w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 my-auto min-h-[460px] sm:min-h-[520px]">
        {/* Split Flanking / Overlapping Display Headlines */}
        <div className="absolute inset-0 flex items-center justify-between pointer-events-none select-none px-2 sm:px-6">
          {/* Left Flank: CREATIVE */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col"
          >
            <span className="font-display text-4xl sm:text-6xl md:text-8xl lg:text-9xl font-extrabold uppercase tracking-tighter text-white/90 leading-none">
              CREATIVE
            </span>
            <span className="font-mono text-xs sm:text-sm tracking-[0.3em] text-[#777777] mt-1 pl-1">
              // DESIGN & CODE SYNTHESIS
            </span>
          </motion.div>

          {/* Right Flank: ARCHITECT */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-end text-right"
          >
            <span className="font-display text-4xl sm:text-6xl md:text-8xl lg:text-9xl font-extrabold uppercase tracking-tighter text-white/90 leading-none">
              ARCHITECT
            </span>
            <span className="font-mono text-xs sm:text-sm tracking-[0.3em] text-[#777777] mt-1 pr-1">
              // DIGITAL ECOSYSTEMS
            </span>
          </motion.div>
        </div>

        {/* CENTERPIECE CHARACTER CUTOUT (Anchored to the bottom with gradient fade) */}
        <motion.div
          style={{
            x: smoothMouseX,
            y: smoothMouseY,
            opacity: heroOpacity,
            scale: heroScale,
          }}
          className="relative z-10 w-full max-w-[340px] sm:max-w-[440px] md:max-w-[500px] lg:max-w-[540px] h-[440px] sm:h-[500px] md:h-[580px] lg:h-[630px] flex items-end justify-center pointer-events-auto"
        >
          {/* Bottom fade mask wrapper */}
          <div className="relative w-full h-full flex items-end justify-center mask-bottom-fade">
            {!imageError ? (
              <img
                src="/hero-portrait.png"
                alt="Sunny Rawat - High Contrast Editorial Cutout"
                className="w-full h-full object-contain object-bottom grayscale contrast-125 filter drop-shadow-[0_20px_50px_rgba(0,0,0,0.95)] transition-all duration-700"
                onLoad={() => setImageLoaded(true)}
                onError={() => {
                  setImageError(true);
                }}
              />
            ) : (
              <GeometricWireframeFallback />
            )}

            {/* If image is loading and not error, render wireframe underneath as instantaneous visual */}
            {!imageLoaded && !imageError && (
              <div className="absolute inset-0 flex items-end justify-center">
                <GeometricWireframeFallback />
              </div>
            )}
          </div>

          {/* Precision Focus Reticles & Target Marks */}
          <div className="absolute top-12 left-2 sm:left-6 flex flex-col gap-1 font-mono text-[9px] text-[#666666] pointer-events-none">
            <span className="text-[#00F0FF]">◤ TARGET LOCKED</span>
            <span>SCALE: 1.00</span>
          </div>

          <div className="absolute bottom-16 right-2 sm:right-6 flex flex-col gap-1 text-right font-mono text-[9px] text-[#666666] pointer-events-none">
            <span>RES: 4K HIGH CONTRAST</span>
            <span className="text-white/60">◢ ETH: 0xRAWAT</span>
          </div>
        </motion.div>
      </div>

      {/* DESKTOP & MOBILE HERO SKILL & STACK DOCK (Visible directly inside hero viewport) */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-20 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-4"
      >
        <TechStackDock />
      </motion.div>
    </section>
  );
};

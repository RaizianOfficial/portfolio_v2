import React, { useRef, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Globe } from 'lucide-react';

// Canvas Particle Engine for Card 2
const InteractiveCanvasPreview: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    const particles: Array<{
      x: number;
      y: number;
      vx: number;
      vy: number;
      radius: number;
    }> = [];

    const numParticles = 24;
    for (let i = 0; i < numParticles; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.8,
        vy: (Math.random() - 0.5) * 0.8,
        radius: Math.random() * 2 + 1,
      });
    }

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Draw connecting lines
      for (let i = 0; i < numParticles; i++) {
        for (let j = i + 1; j < numParticles; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 85) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(0, 240, 255, ${0.35 * (1 - dist / 85)})`;
            ctx.lineWidth = 1;
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }

      // Draw particles
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = '#FFFFFF';
        ctx.fill();
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };

    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <div className="relative w-full h-44 rounded-xl bg-[#0F0F0F] border border-[#242424] overflow-hidden flex items-center justify-center">
      <canvas ref={canvasRef} className="w-full h-full block" />
      <div className="absolute top-2 left-3 font-mono text-[9px] text-[#00F0FF] tracking-wider flex items-center gap-1.5 pointer-events-none">
        <span className="w-1.5 h-1.5 rounded-full bg-[#00F0FF] animate-ping" />
        CANVAS SIM // 60FPS
      </div>
    </div>
  );
};

// IoT Live Telemetry Simulation for Card 3
const IoTTelemetryPreview: React.FC = () => {
  const [temp, setTemp] = useState(24.6);
  const [relays, setRelays] = useState([true, false, true, true]);

  useEffect(() => {
    const interval = setInterval(() => {
      setTemp((prev) => Number((prev + (Math.random() - 0.48) * 0.4).toFixed(1)));
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full h-44 rounded-xl bg-[#0F0F0F] border border-[#242424] p-3 flex flex-col justify-between font-mono text-xs select-none">
      <div className="flex items-center justify-between border-b border-[#222222] pb-2">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-[10px] text-[#888888] tracking-widest">ESP32-NODE-01</span>
        </div>
        <span className="text-[10px] text-emerald-400">ONLINE // 14ms</span>
      </div>

      <div className="grid grid-cols-2 gap-2 my-2">
        <div className="rounded-lg bg-[#141414] border border-[#222222] p-2 flex flex-col justify-between">
          <span className="text-[9px] text-[#666666]">SENSOR TEMP</span>
          <span className="text-base font-bold text-white tracking-tight">{temp}°C</span>
        </div>
        <div className="rounded-lg bg-[#141414] border border-[#222222] p-2 flex flex-col justify-between">
          <span className="text-[9px] text-[#666666]">HUMIDITY</span>
          <span className="text-base font-bold text-white tracking-tight">48.2%</span>
        </div>
      </div>

      <div className="flex items-center justify-between pt-1 border-t border-[#222222]">
        <span className="text-[9px] text-[#666666]">RELAY BANK:</span>
        <div className="flex items-center gap-1.5">
          {relays.map((active, i) => (
            <button
              key={i}
              type="button"
              onClick={() =>
                setRelays((prev) => {
                  const next = [...prev];
                  next[i] = !next[i];
                  return next;
                })
              }
              className={`px-1.5 py-0.5 rounded text-[9px] font-bold transition-colors ${
                active ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40' : 'bg-[#181818] text-[#555] border border-[#252525]'
              }`}
            >
              R{i + 1}:{active ? 'ON' : 'OFF'}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export const SelectedWork: React.FC = () => {
  return (
    <section id="work" className="relative py-24 bg-[#121212] swiss-border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-16 pb-6 border-b border-[#2A2A2A] gap-4"
        >
          <div>
            <div className="flex items-center gap-2 text-xs font-mono tracking-[0.25em] text-[#888888] uppercase mb-2">
              <span className="text-[#00F0FF]">✦</span>
              <span>SECTION 02 // FEATURED BUILDS</span>
            </div>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-display font-extrabold tracking-tight text-white uppercase">
              SELECTED WORK
            </h2>
          </div>
          <p className="text-sm font-mono text-[#888888] max-w-md">
            Production grade digital architectures, creative computing experiments, and physical IoT hardware.
          </p>
        </motion.div>

        {/* 3 Tall Bento Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Card 1: Raizian Studio */}
          <motion.div
            initial={{ opacity: 1, y: 0 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            whileHover={{ y: -6 }}
            transition={{ duration: 0.3 }}
            className="group rounded-2xl bg-[#1A1A1A] border border-[#2A2A2A] hover:border-[#4A4A4A] p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 relative overflow-hidden"
          >
            <div>
              {/* Card Header & ↗ Trigger */}
              <div className="flex items-center justify-between mb-5">
                <span className="text-[10px] font-mono tracking-widest text-[#888888] px-2.5 py-1 rounded bg-[#121212] border border-[#282828] uppercase">
                  FOUNDER PROJECT
                </span>
                <a
                  href="https://raizian.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-xl bg-[#121212] border border-[#2C2C2C] flex items-center justify-center text-white group-hover:bg-white group-hover:text-black transition-all duration-300"
                  aria-label="Open Raizian Studio"
                >
                  <ArrowUpRight className="w-4 h-4 transform group-hover:rotate-45 transition-transform duration-300" />
                </a>
              </div>

              {/* Animated Preview Frame */}
              <div className="relative w-full h-44 rounded-xl bg-gradient-to-br from-[#181818] via-[#121212] to-[#0A0A0A] border border-[#262626] p-4 mb-6 overflow-hidden flex flex-col justify-between group-hover:border-[#00F0FF]/40 transition-colors">
                <div className="flex items-center justify-between text-xs font-mono text-[#777]">
                  <span className="font-bold text-white flex items-center gap-1.5">
                    <Globe className="w-3.5 h-3.5 text-[#00F0FF]" />
                    RAIZIAN.IN
                  </span>
                  <span className="text-[9px] px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                    LIVE PRODUCTION
                  </span>
                </div>

                <div className="space-y-1.5 my-auto">
                  <div className="text-lg font-display font-bold text-white tracking-tight">
                    Digital Product & Creative Studio
                  </div>
                  <div className="text-[11px] font-mono text-[#888888]">
                    High-contrast web systems & conversion architecture.
                  </div>
                </div>

                <div className="flex items-center justify-between text-[10px] font-mono text-[#555] pt-2 border-t border-[#202020]">
                  <span>VISITORS: 10K+</span>
                  <span className="text-white">RAIZIAN ECOSYSTEM ✦</span>
                </div>
              </div>

              {/* Copy */}
              <h3 className="text-2xl font-display font-bold text-white mb-2 group-hover:text-[#00F0FF] transition-colors">
                Raizian Studio
              </h3>
              <p className="text-sm text-[#A0A0A0] leading-relaxed mb-4">
                Digital agency ecosystem and high-contrast web architecture built for modern brands. Engineered with obsessive visual polish, swift load times, and custom interaction design.
              </p>
            </div>

            <div className="pt-4 border-t border-[#262626] flex items-center justify-between">
              <span className="text-xs font-mono text-[#777777]">CLIENT VENTURES // 2026</span>
              <a
                href="https://raizian.in"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-mono text-white flex items-center gap-1 hover:underline"
              >
                <span>raizian.in</span>
                <ExternalLink className="w-3 h-3 text-[#888]" />
              </a>
            </div>
          </motion.div>

          {/* Card 2: 3D Interactive Web Worlds & Canvas Engines */}
          <motion.div
            initial={{ opacity: 1, y: 0 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            whileHover={{ y: -6 }}
            transition={{ duration: 0.3 }}
            className="group rounded-2xl bg-[#1A1A1A] border border-[#2A2A2A] hover:border-[#4A4A4A] p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 relative overflow-hidden"
          >
            <div>
              {/* Card Header & ↗ Trigger */}
              <div className="flex items-center justify-between mb-5">
                <span className="text-[10px] font-mono tracking-widest text-[#00F0FF] px-2.5 py-1 rounded bg-[#121212] border border-[#00F0FF]/30 uppercase flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#00F0FF] animate-ping" />
                  EXPERIMENT // 60FPS
                </span>
                <a
                  href="https://couple-game-sigma.vercel.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-xl bg-[#121212] border border-[#2C2C2C] flex items-center justify-center text-white group-hover:bg-[#00F0FF] group-hover:text-black transition-all duration-300"
                  aria-label="Open 3D Interactive Worlds Project"
                >
                  <ArrowUpRight className="w-4 h-4 transform group-hover:rotate-45 transition-transform duration-300" />
                </a>
              </div>

              {/* Animated Interactive HTML5 Canvas Preview */}
              <div className="mb-6 relative group/preview">
                <InteractiveCanvasPreview />
                <a
                  href="https://couple-game-sigma.vercel.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="absolute bottom-2 right-2 px-2 py-1 rounded bg-black/75 border border-[#333] hover:border-[#00F0FF] text-[10px] font-mono text-white/80 hover:text-[#00F0FF] flex items-center gap-1 backdrop-blur-sm transition-all"
                >
                  <span>LIVE DEMO</span>
                  <ExternalLink className="w-2.5 h-2.5" />
                </a>
              </div>

              {/* Copy */}
              <h3 className="text-2xl font-display font-bold text-white mb-2 group-hover:text-[#00F0FF] transition-colors">
                <a
                  href="https://couple-game-sigma.vercel.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline flex items-center gap-2"
                >
                  <span>3D Interactive Worlds & Canvas Engines</span>
                  <ExternalLink className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
              </h3>
              <p className="text-sm text-[#A0A0A0] leading-relaxed mb-4">
                Real-time Three.js environments, WebGL shaders, and 60FPS HTML5 Canvas physics simulations. Pushing browsers beyond static interfaces into spatial experiences.
              </p>
            </div>

            <div className="pt-4 border-t border-[#262626] flex items-center justify-between">
              <span className="text-xs font-mono text-[#777777]">GRAPHICS PIPELINE</span>
              <a
                href="https://couple-game-sigma.vercel.app"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-mono text-[#00F0FF] flex items-center gap-1 hover:underline"
              >
                <span>couple-game-sigma.vercel.app</span>
                <ExternalLink className="w-3 h-3 text-[#00F0FF]" />
              </a>
            </div>
          </motion.div>

          {/* Card 3: ESP32 Smart IoT Automation */}
          <motion.div
            initial={{ opacity: 1, y: 0 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            whileHover={{ y: -6 }}
            transition={{ duration: 0.3 }}
            className="group rounded-2xl bg-[#1A1A1A] border border-[#2A2A2A] hover:border-[#4A4A4A] p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 relative overflow-hidden"
          >
            <div>
              {/* Card Header & ↗ Trigger */}
              <div className="flex items-center justify-between mb-5">
                <span className="text-[10px] font-mono tracking-widest text-emerald-400 px-2.5 py-1 rounded bg-[#121212] border border-emerald-500/30 uppercase">
                  HARDWARE & CLOUD
                </span>
                <div className="w-9 h-9 rounded-xl bg-[#121212] border border-[#2C2C2C] flex items-center justify-center text-white group-hover:bg-white group-hover:text-black transition-all duration-300">
                  <ArrowUpRight className="w-4 h-4 transform group-hover:rotate-45 transition-transform duration-300" />
                </div>
              </div>

              {/* Animated Telemetry Preview */}
              <div className="mb-6">
                <IoTTelemetryPreview />
              </div>

              {/* Copy */}
              <h3 className="text-2xl font-display font-bold text-white mb-2 group-hover:text-[#00F0FF] transition-colors">
                ESP32 Smart IoT Automation
              </h3>
              <p className="text-sm text-[#A0A0A0] leading-relaxed mb-4">
                Hardware-to-cloud relay scheduling, sensor telemetry networks, and real-time security dashboards. Built on custom C++ firmware and WebSocket live listeners.
              </p>
            </div>

            <div className="pt-4 border-t border-[#262626] flex items-center justify-between">
              <span className="text-xs font-mono text-[#777777]">MICROCONTROLLER</span>
              <span className="text-xs font-mono text-emerald-400">ESP32 + MQTT</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

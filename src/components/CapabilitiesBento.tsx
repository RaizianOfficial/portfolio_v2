import React from 'react';
import { motion } from 'framer-motion';
import {
  Code,
  Layout,
  Palette,
  Film,
  Mic,
  Cpu,
  Rocket,
  ArrowUpRight,
} from 'lucide-react';

interface Capability {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  tags: string[];
  colSpan: string;
  badge?: string;
  highlight?: boolean;
}

const CAPABILITIES: Capability[] = [
  {
    id: 'frontend-vibe',
    number: '01',
    title: 'Frontend Dev & Vibe Coding',
    subtitle: 'AI-AUGMENTED SPEED • TYPESAFE EXCELLENCE',
    description:
      'Rapidly shipping production React, TypeScript & Tailwind interfaces using AI-augmented engineering workflows, Antigravity, and Claude. Blending intuitive vibe-coding pace with strict architectural standards.',
    icon: Code,
    tags: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'AI-Assisted'],
    colSpan: 'md:col-span-2 lg:col-span-2',
    badge: 'RAPID SHIPPER',
    highlight: true,
  },
  {
    id: 'landing-pages',
    number: '02',
    title: 'Landing Page Building',
    subtitle: 'EDITORIAL DARK-MODE • SWISS GRID',
    description:
      'High-converting, editorial dark-mode and Swiss-grid landing pages engineered for startups and creators. Obsessive spacing, crisp typographic hierarchies, and micro-animations that turn visitors into fans.',
    icon: Layout,
    tags: ['Swiss Grid', 'Dark Mode', 'Conversion-Optimized', 'Web Performance'],
    colSpan: 'md:col-span-1 lg:col-span-1',
    badge: 'CONVERSION DRIVEN',
  },
  {
    id: 'non-ai-slop',
    number: '03',
    title: 'Non-AI Slop Posters & Visuals',
    subtitle: 'AUTHENTIC HUMAN CRAFT • ZERO SLOP',
    description:
      'Authentic, grid-locked graphic design, typography-driven posters, and sharp brand identity. Deliberate art direction, intentional texture, and disciplined vector layouts—zero generic AI-slop aesthetics.',
    icon: Palette,
    tags: ['Graphic Design', 'Typography', 'Poster Art', 'Identity Systems'],
    colSpan: 'md:col-span-1 lg:col-span-1',
    badge: 'HUMAN CRAFT',
  },
  {
    id: 'video-editing',
    number: '04',
    title: 'Video Editing & Shooting',
    subtitle: 'HIGH-RETENTION PACING • CINEMATIC FLOW',
    description:
      'High-retention pacing, crisp color grading, camera framing, and dynamic motion cuts. Crafted for short-form virality, launch keynotes, and product reveal narratives that command undivided attention.',
    icon: Film,
    tags: ['Dynamic Cuts', 'Color Grading', 'Sound Design', 'Story Arc'],
    colSpan: 'md:col-span-1 lg:col-span-1',
    badge: 'HIGH RETENTION',
  },
  {
    id: 'public-speaking',
    number: '05',
    title: 'Public Speaking & Communication',
    subtitle: 'TECHNICAL STORYTELLING • STAGE IMPACT',
    description:
      'Clear technical storytelling, stage confidence, and persuasive brand pitching. Translating complex technical mechanics into gripping insights that resonate with engineers, founders, and crowds alike.',
    icon: Mic,
    tags: ['Keynote Talks', 'Pitch Decks', 'Tech Storytelling', 'Leadership'],
    colSpan: 'md:col-span-1 lg:col-span-1',
    badge: 'KEYNOTE READY',
  },
  {
    id: 'iot-hardware',
    number: '06',
    title: 'IoT & Hardware Projects',
    subtitle: 'EMBEDDED SYSTEMS • CLOUD TELEMETRY',
    description:
      'Real-world microcontroller systems built with ESP32, sensor arrays, relays, and live web dashboards. Bridging physical microelectronics seamlessly with modern cloud APIs and real-time responsive web UIs.',
    icon: Cpu,
    tags: ['ESP32', 'Sensors & Relays', 'MQTT / WebSockets', 'Hardware-to-Cloud'],
    colSpan: 'md:col-span-1 lg:col-span-1',
    badge: 'PHYSICAL COMPUTING',
  },
  {
    id: 'entrepreneurship',
    number: '07',
    title: 'Entrepreneurship (Raizian)',
    subtitle: 'FOUNDER @ RAIZIAN • PRODUCT STUDIO',
    description:
      'Building and scaling Raizian (raizian.in), a modern digital product & creative studio. Directing product strategy, engineering client software, and cultivating an independent ecosystem of high-impact web ventures.',
    icon: Rocket,
    tags: ['Studio Founder', 'Product Strategy', 'Client Solutions', 'Venture Ops'],
    colSpan: 'md:col-span-2 lg:col-span-2',
    badge: 'FOUNDER ECOSYSTEM',
    highlight: true,
  },
];

export const CapabilitiesBento: React.FC = () => {
  return (
    <section id="capabilities" className="relative py-24 bg-[#121212] swiss-border-b">
      {/* Subtle coordinate markers */}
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
              <span>SECTION 01 // CAPABILITIES</span>
            </div>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-display font-extrabold tracking-tight text-white uppercase">
              WHAT I DO
            </h2>
          </div>
          <p className="text-sm font-mono text-[#888888] max-w-md">
            Seven unified disciplines spanning AI-augmented code, tactile physical systems, and visual brand architecture.
          </p>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {CAPABILITIES.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={{
                  y: -5,
                  transition: { duration: 0.2, ease: 'easeOut' },
                }}
                className={`group relative rounded-2xl bg-[#1A1A1A] border border-[#2A2A2A] hover:border-[#4A4A4A] p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 overflow-hidden ${
                  item.colSpan
                } ${item.highlight ? 'bg-gradient-to-br from-[#1C1C1C] via-[#1A1A1A] to-[#161616]' : ''}`}
              >
                {/* Subtle corner hover glow */}
                <div className="absolute top-0 right-0 w-36 h-36 bg-gradient-to-br from-white/[0.04] to-transparent rounded-full blur-2xl group-hover:from-[#00F0FF]/10 transition-all duration-500 pointer-events-none" />

                {/* Card Top: Number, Badge, and Icon */}
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs text-[#555555] group-hover:text-white transition-colors duration-200">
                        {item.number} //
                      </span>
                      {item.badge && (
                        <span className="text-[10px] font-mono tracking-widest px-2 py-0.5 rounded bg-[#121212] border border-[#2A2A2A] text-[#999999] group-hover:border-[#00F0FF]/50 group-hover:text-[#00F0FF] transition-all">
                          {item.badge}
                        </span>
                      )}
                    </div>
                    <div className="w-10 h-10 rounded-xl bg-[#121212] border border-[#2A2A2A] flex items-center justify-center text-white group-hover:scale-110 group-hover:border-white transition-all duration-300">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>

                  <div className="text-[10px] font-mono tracking-widest text-[#777777] uppercase mb-1">
                    {item.subtitle}
                  </div>
                  <h3 className="text-xl sm:text-2xl font-display font-bold text-white tracking-tight mb-3 group-hover:text-[#00F0FF] transition-colors duration-200">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#A0A0A0] leading-relaxed mb-6 font-sans">
                    {item.description}
                  </p>
                </div>

                {/* Card Bottom: Tags & Trigger */}
                <div className="pt-4 border-t border-[#262626] flex items-center justify-between flex-wrap gap-2">
                  <div className="flex flex-wrap gap-1.5">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[11px] font-mono px-2 py-0.5 rounded bg-[#141414] border border-[#262626] text-[#888888]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="w-7 h-7 rounded-lg bg-[#141414] border border-[#262626] flex items-center justify-center text-[#666666] group-hover:text-white group-hover:border-white transition-all ml-auto">
                    <ArrowUpRight className="w-4 h-4 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

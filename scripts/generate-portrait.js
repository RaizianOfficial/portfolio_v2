import fs from 'fs';

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 800" width="600" height="800">
  <defs>
    <radialGradient id="halo" cx="50%" cy="38%" r="50%">
      <stop offset="0%" stop-color="#ffffff" stop-opacity="0.12"/>
      <stop offset="100%" stop-color="#000000" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="bodyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#222222"/>
      <stop offset="70%" stop-color="#141414"/>
      <stop offset="100%" stop-color="#121212"/>
    </linearGradient>
    <linearGradient id="edgeGlow" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#ffffff" stop-opacity="0.8"/>
      <stop offset="50%" stop-color="#555555" stop-opacity="0.2"/>
      <stop offset="100%" stop-color="#ffffff" stop-opacity="0.8"/>
    </linearGradient>
  </defs>

  <!-- Ambient background glow -->
  <circle cx="300" cy="360" r="280" fill="url(#halo)"/>

  <!-- Precision Wireframe & Swiss Coordinate Overlay -->
  <g stroke="#ffffff" stroke-opacity="0.08" stroke-width="1" fill="none">
    <circle cx="300" cy="350" r="160" stroke-dasharray="2 6"/>
    <circle cx="300" cy="350" r="220" stroke-dasharray="4 8"/>
    <circle cx="300" cy="350" r="280" stroke-dasharray="1 12"/>
    <line x1="300" y1="40" x2="300" y2="760"/>
    <line x1="40" y1="350" x2="560" y2="350"/>
    <line x1="120" y1="120" x2="480" y2="480"/>
    <line x1="480" y1="120" x2="120" y2="480"/>
  </g>

  <!-- Torso & Tailored Obsidian Coat -->
  <path d="M120 800 C130 630, 200 520, 240 495 C265 480, 335 480, 360 495 C400 520, 470 630, 480 800 Z" fill="url(#bodyGrad)" stroke="#333333" stroke-width="2"/>
  
  <!-- Lapels & Inner Structure -->
  <path d="M240 495 L275 660 L300 700 L325 660 L360 495 Z" fill="#181818" stroke="#2c2c2c" stroke-width="1.5"/>
  <path d="M280 520 L300 780 L320 520 Z" fill="#0d0d0d"/>
  
  <!-- Modern Geometric High-Collar & Neck -->
  <path d="M255 510 L300 550 L345 510 L335 405 L265 405 Z" fill="#242424" stroke="#444444" stroke-width="1.5"/>
  <path d="M275 415 L300 480 L325 415 Z" fill="#1a1a1a"/>

  <!-- Sculpted Head & Jaw Structure -->
  <path d="M245 320 C240 415, 268 448, 300 448 C332 448, 360 415, 355 320 C350 215, 250 215, 245 320 Z" fill="#ededed" stroke="#ffffff" stroke-width="1.5"/>
  
  <!-- Chiaroscuro Shadow Side -->
  <path d="M300 220 L355 320 C358 395, 336 438, 300 448 Z" fill="#888888" opacity="0.65"/>

  <!-- High-Fashion Dark Vision Visor / Geometric Glasses -->
  <g>
    <polygon points="236,298 294,298 288,338 244,332" fill="#050505" stroke="#ffffff" stroke-width="2"/>
    <polygon points="306,298 364,298 356,332 312,338" fill="#050505" stroke="#ffffff" stroke-width="2"/>
    <line x1="294" y1="308" x2="306" y2="308" stroke="#ffffff" stroke-width="3"/>
    
    <!-- Visor Specular Highlights -->
    <line x1="242" y1="306" x2="286" y2="322" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round" opacity="0.9"/>
    <line x1="314" y1="322" x2="358" y2="306" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round" opacity="0.9"/>
    <circle cx="282" cy="312" r="2" fill="#00f0ff" opacity="0.8"/>
    <circle cx="318" cy="312" r="2" fill="#00f0ff" opacity="0.8"/>
  </g>

  <!-- Editorial Hair Silhouette -->
  <path d="M236 300 C230 205, 270 170, 310 170 C365 170, 370 215, 364 290 C352 230, 325 200, 285 200 C255 200, 240 240, 236 300 Z" fill="#0a0a0a" stroke="#222222" stroke-width="1.5"/>

  <!-- Cybernetic Grid / Node Accent Points -->
  <circle cx="200" cy="560" r="3" fill="#ffffff" opacity="0.6"/>
  <circle cx="400" cy="560" r="3" fill="#ffffff" opacity="0.6"/>
  <line x1="200" y1="560" x2="240" y2="520" stroke="#ffffff" stroke-opacity="0.3" stroke-dasharray="2 4"/>
  <line x1="400" y1="560" x2="360" y2="520" stroke="#ffffff" stroke-opacity="0.3" stroke-dasharray="2 4"/>

  <!-- Swiss Coordinate Typography -->
  <text x="300" y="780" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="11" letter-spacing="4" fill="#666666">SUNNY RAWAT // 28.6139° N 77.2090° E</text>
</svg>`;

fs.writeFileSync('public/hero-portrait.svg', svg);
console.log('Saved public/hero-portrait.svg');

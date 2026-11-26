import React from 'react';

// Exact Brand Hex Codes from Slide 22 & 23
export const BRAND_COLORS = {
  blue: '#4076E6',   // Electric Cobalt Blue
  red: '#D1211E',    // Poppy Red
  black: '#000000',  // Jet Black
  white: '#FFFFFF',  // Crisp White
  grayLight: '#F4F4F4',
  grayDark: '#141414'
};

// 1. Wavy Arm Ribbon — Undulating serpentine arm from the character mascot
export function WavyArmDivider({ 
  color = '#4076E6', 
  shadowColor = '#D1211E',
  strokeWidth = 3.5, 
  className = '',
  withShadow = true 
}) {
  return (
    <div className={`w-full overflow-hidden flex items-center py-2 ${className}`}>
      <svg 
        className="w-full h-6" 
        viewBox="0 0 1200 24" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
      >
        {withShadow && (
          <path
            d="M0 14 Q 30 2 60 14 T 120 14 T 180 14 T 240 14 T 300 14 T 360 14 T 420 14 T 480 14 T 540 14 T 600 14 T 660 14 T 720 14 T 780 14 T 840 14 T 900 14 T 960 14 T 1020 14 T 1080 14 T 1140 14 T 1200 14"
            stroke={shadowColor}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            fill="none"
            opacity="0.85"
            transform="translate(2, 2)"
          />
        )}
        <path
          d="M0 12 Q 30 0 60 12 T 120 12 T 180 12 T 240 12 T 300 12 T 360 12 T 420 12 T 480 12 T 540 12 T 600 12 T 660 12 T 720 12 T 780 12 T 840 12 T 900 12 T 960 12 T 1020 12 T 1080 12 T 1140 12 T 1200 12"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          fill="none"
        />
      </svg>
    </div>
  );
}

// 2. Intertwined Wavy S-Curve Symbol (The exact icon from Slide 22 brand lockup)
export function IntertwinedWavySMark({ size = 36, className = '' }) {
  return (
    <div className={`inline-flex items-center justify-center ${className}`}>
      <svg width={size} height={size} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Red intertwined wave */}
        <path
          d="M12 14 C 12 8, 22 8, 24 16 C 26 24, 36 24, 36 34 C 36 42, 26 42, 24 34"
          stroke="#D1211E"
          strokeWidth="6"
          strokeLinecap="round"
          fill="none"
        />
        {/* Blue intertwined wave */}
        <path
          d="M36 14 C 36 8, 26 8, 24 16 C 22 24, 12 24, 12 34 C 12 42, 22 42, 24 34"
          stroke="#4076E6"
          strokeWidth="6"
          strokeLinecap="round"
          fill="none"
          style={{ mixBlendMode: 'multiply' }}
        />
      </svg>
    </div>
  );
}

// 3. Radiating Spikes Burst — Crown of spikes from mascot head (Slide 23)
export function RadiatingSpikesBurst({ size = 48, className = '' }) {
  return (
    <div className={`inline-flex items-center justify-center ${className}`}>
      <svg 
        width={size} 
        height={size} 
        viewBox="0 0 64 64" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Center vertical tall red spike */}
        <line x1="32" y1="4" x2="32" y2="24" stroke="#D1211E" strokeWidth="3.5" strokeLinecap="round" />
        {/* Flanking black spikes */}
        <line x1="42" y1="8" x2="36" y2="25" stroke="#000000" strokeWidth="3" strokeLinecap="round" />
        <line x1="22" y1="8" x2="28" y2="25" stroke="#000000" strokeWidth="3" strokeLinecap="round" />
        {/* Flanking red diagonal spikes */}
        <line x1="50" y1="16" x2="39" y2="28" stroke="#D1211E" strokeWidth="3" strokeLinecap="round" />
        <line x1="14" y1="16" x2="25" y2="28" stroke="#D1211E" strokeWidth="3" strokeLinecap="round" />
        {/* Outer tick bursts */}
        <line x1="56" y1="28" x2="44" y2="32" stroke="#000000" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="8" y1="28" x2="20" y2="32" stroke="#000000" strokeWidth="2.5" strokeLinecap="round" />
        {/* Concentric eye base */}
        <circle cx="32" cy="44" r="14" fill="#FFFFFF" stroke="#000000" strokeWidth="2.5" />
        <circle cx="32" cy="44" r="7" fill="#000000" />
        <circle cx="32" cy="44" r="2.5" fill="#D1211E" />
      </svg>
    </div>
  );
}

// 4. Concentric Eye Target (Bullseye)
export function ConcentricEyeTarget({ size = 32, className = '' }) {
  return (
    <div className={`inline-flex items-center justify-center ${className}`}>
      <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
        <circle cx="16" cy="16" r="14" stroke="#000000" strokeWidth="2" fill="#FFFFFF" />
        <circle cx="16" cy="16" r="8" stroke="#D1211E" strokeWidth="1.5" />
        <circle cx="16" cy="16" r="4" fill="#4076E6" />
        <circle cx="16" cy="16" r="1.5" fill="#FFFFFF" />
      </svg>
    </div>
  );
}

// 5. Connective Node Constellation (Slide 22 & 23 Ecosystem Network)
export function ConstellationNodeGraph({ className = '', color = '#FFFFFF' }) {
  return (
    <svg className={`w-full h-full ${className}`} viewBox="0 0 200 200" fill="none">
      {/* Network lines */}
      <line x1="30" y1="50" x2="90" y2="90" stroke={color} strokeWidth="1.5" strokeDasharray="3 3" opacity="0.7" />
      <line x1="90" y1="90" x2="160" y2="50" stroke={color} strokeWidth="1.5" strokeDasharray="3 3" opacity="0.7" />
      <line x1="90" y1="90" x2="140" y2="150" stroke={color} strokeWidth="1.5" strokeDasharray="3 3" opacity="0.7" />
      <line x1="90" y1="90" x2="50" y2="160" stroke={color} strokeWidth="1.5" strokeDasharray="3 3" opacity="0.7" />
      <line x1="140" y1="150" x2="180" y2="140" stroke={color} strokeWidth="1.2" strokeDasharray="3 3" opacity="0.5" />
      
      {/* Nodes */}
      <circle cx="90" cy="90" r="7" fill={color} />
      <circle cx="90" cy="90" r="14" stroke={color} strokeWidth="1" opacity="0.4" />
      <circle cx="30" cy="50" r="5" fill="#D1211E" />
      <circle cx="160" cy="50" r="6" fill="#4076E6" />
      <circle cx="140" cy="150" r="6" fill={color} />
      <circle cx="50" cy="160" r="5" fill="#D1211E" />
      <circle cx="180" cy="140" r="4" fill="#4076E6" />
    </svg>
  );
}

// 6. Character Watermark Badge (Bottom-left subtle brand mark as in Slide 23)
export function CharacterWatermark({ variant = 'white', className = '' }) {
  const isWhite = variant === 'white';
  return (
    <div className={`flex items-center gap-1.5 select-none ${className}`}>
      <img 
        src="/assets/brand/nxt-character-icon.png" 
        alt="NXT LVL" 
        className="w-4 h-4 object-contain" 
      />
      <span className={`font-mono text-[9px] font-black tracking-widest ${isWhite ? 'text-white' : 'text-black'}`}>
        NXTLVL
      </span>
    </div>
  );
}

// 7. Brand Stamp / Emblem (Shared with Showroom concepts)
export function EditorialStamp({ 
  text = 'NXT LVL • ESCAPE ORDINARY', 
  number = '10',
  className = '' 
}) {
  return (
    <div className={`inline-flex items-center gap-2 px-3 py-1 bg-white border border-[#000000] shadow-[2px_2px_0px_#D1211E] text-xs font-mono font-bold text-[#000000] uppercase tracking-wider ${className}`}>
      <span className="w-2 h-2 rounded-full bg-[#4076E6] animate-pulse" />
      <span>{text}</span>
      <span className="text-[#D1211E]">[{number}]</span>
    </div>
  );
}

// 8. 10th Anniversary Brand Stamp (Crown Spikes + Concentric Eye + Big '10')
export function AnniversaryTenStamp({ size = 44, className = '' }) {
  return (
    <div className={`inline-flex flex-col items-center select-none ${className}`}>
      <RadiatingSpikesBurst size={size * 0.75} className="mb-0.5" />
      <div className="flex items-center font-condensed font-black leading-none text-2xl tracking-tighter">
        <span className="text-[#000000]">1</span>
        <span className="relative inline-flex items-center justify-center w-5 h-5 rounded-full border-2 border-[#D1211E] mx-0.5">
          <span className="w-2 h-2 rounded-full bg-[#4076E6]" />
        </span>
      </div>
      <span className="font-extended text-[7px] font-bold text-[#D1211E] tracking-widest uppercase">
        YEARS
      </span>
    </div>
  );
}

// 9. Oversized Architectural Mascot Silhouette (Watermark / Background Graphic)
export function OversizedMascotWatermark({ 
  className = '', 
  color = '#4076E6', 
  opacity = 0.08,
  size = 500
}) {
  return (
    <div className={`pointer-events-none select-none ${className}`} style={{ opacity }}>
      <svg width={size} height={size} viewBox="0 0 500 500" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Crown Spikes */}
        <line x1="250" y1="40" x2="250" y2="120" stroke="#D1211E" strokeWidth="16" strokeLinecap="round" />
        <line x1="295" y1="55" x2="265" y2="125" stroke={color} strokeWidth="14" strokeLinecap="round" />
        <line x1="205" y1="55" x2="235" y2="125" stroke={color} strokeWidth="14" strokeLinecap="round" />
        <line x1="335" y1="90" x2="280" y2="135" stroke="#D1211E" strokeWidth="14" strokeLinecap="round" />
        <line x1="165" y1="90" x2="220" y2="135" stroke="#D1211E" strokeWidth="14" strokeLinecap="round" />
        <line x1="365" y1="140" x2="300" y2="155" stroke={color} strokeWidth="12" strokeLinecap="round" />
        <line x1="135" y1="140" x2="200" y2="155" stroke={color} strokeWidth="12" strokeLinecap="round" />
        {/* Concentric Head / Eye */}
        <circle cx="250" cy="200" r="55" stroke={color} strokeWidth="12" fill="none" />
        <circle cx="250" cy="200" r="30" stroke="#D1211E" strokeWidth="8" fill="none" />
        <circle cx="250" cy="200" r="14" fill={color} />
        {/* Serpentine Wavy Arms */}
        {/* Left Arm */}
        <path
          d="M 210 270 Q 170 230 130 250 T 50 240 T 10 260"
          stroke={color}
          strokeWidth="20"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M 210 270 Q 170 230 130 250 T 50 240 T 10 260"
          stroke="#D1211E"
          strokeWidth="6"
          strokeLinecap="round"
          fill="none"
          transform="translate(4, 4)"
          opacity="0.8"
        />
        {/* Right Arm */}
        <path
          d="M 290 270 Q 330 230 370 250 T 450 240 T 490 260"
          stroke={color}
          strokeWidth="20"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M 290 270 Q 330 230 370 250 T 450 240 T 490 260"
          stroke="#D1211E"
          strokeWidth="6"
          strokeLinecap="round"
          fill="none"
          transform="translate(4, 4)"
          opacity="0.8"
        />
        {/* Squatting Body & Legs */}
        <path
          d="M 220 270 L 280 270 L 290 310 L 210 310 Z"
          fill={color}
        />
        <path
          d="M 215 310 L 190 380 L 160 440 L 180 440 L 210 380 L 230 330"
          stroke={color}
          strokeWidth="20"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        <path
          d="M 285 310 L 310 380 L 340 440 L 320 440 L 290 380 L 270 330"
          stroke={color}
          strokeWidth="20"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </svg>
    </div>
  );
}

// 10. The 3 Core Client Journeys Section (Event, Service, Talent)
export function ClientJourneysTrio({ 
  variant = 'light', // 'light' | 'dark' | 'paper' | 'split'
  className = '' 
}) {
  const isDark = variant === 'dark';
  const isPaper = variant === 'paper';
  
  const journeys = [
    {
      num: '01',
      tag: 'PRODUCTION & CURATION',
      title: 'I WANT TO ORGANISE AN EVENT',
      description: 'End-to-end event creation, creative scenography, talent booking, licensing, sound engineering, and production management across Mauritius.',
      action: 'Plan Your Event',
      badge: 'PRODUCTIONS',
      color: '#D1211E',
      icon: 'spark'
    },
    {
      num: '02',
      tag: 'ECOSYSTEM ACCESS',
      title: 'I NEED A SERVICE',
      description: 'Access premier creative direction, stage architecture, audiovisual rentals, bar concepts, brand activations, and cultural marketing through our vetted network.',
      action: 'Explore Services',
      badge: 'SERVICES',
      color: '#4076E6',
      icon: 'network'
    },
    {
      num: '03',
      tag: 'CREATIVE NETWORK',
      title: 'I WANT TO OFFER MY SERVICES',
      description: 'Join the NXT LVL creative roster. We connect musicians, DJs, sound architects, visual artists, stage technicians, and culinary pioneers with landmark projects.',
      action: 'Join The Roster',
      badge: 'TALENT',
      color: '#000000',
      icon: 'talent'
    }
  ];

  return (
    <section className={`py-16 px-4 sm:px-6 relative overflow-hidden ${className}`}>
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 mb-10 pb-4 border-b border-black/10">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="w-2 h-2 rounded-full bg-[#D1211E] animate-pulse" />
              <span className="font-extended text-[10px] font-bold text-[#4076E6] tracking-widest uppercase">
                THREE CLIENT JOURNEYS
              </span>
            </div>
            <h2 className="font-condensed font-black text-3xl sm:text-5xl uppercase tracking-tight text-current">
              HOW DO YOU WANT TO WORK WITH US?
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-gray-600 max-w-md font-sans">
            More than events. A network of possibilities. Select your journey to connect with our creative ecosystem.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {journeys.map((j) => (
            <div
              key={j.num}
              className={`p-6 sm:p-8 rounded-2xl border transition-all duration-300 relative group flex flex-col justify-between ${
                isDark
                  ? 'bg-neutral-900 border-white/10 hover:border-[#D1211E] text-white'
                  : isPaper
                  ? 'bg-[#EDE9E0] border-black/15 hover:border-black text-black'
                  : 'bg-white border-black/10 hover:border-[#4076E6] hover:shadow-xl text-black'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-black/5 text-[#D1211E]">
                    JOURNEY {j.num}
                  </span>
                  <span 
                    className="font-extended text-[9px] font-bold tracking-wider px-2 py-0.5 rounded uppercase text-white"
                    style={{ backgroundColor: j.color }}
                  >
                    {j.badge}
                  </span>
                </div>

                <h3 className="font-condensed font-black text-2xl sm:text-3xl uppercase leading-tight mb-3">
                  {j.title}
                </h3>

                <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300 leading-relaxed font-sans mb-6">
                  {j.description}
                </p>
              </div>

              <div className="pt-4 border-t border-black/10 flex items-center justify-between">
                <span className="font-extended text-xs font-bold uppercase tracking-wider group-hover:text-[#4076E6] transition-colors flex items-center gap-2">
                  {j.action}
                  <span className="font-mono text-sm font-bold">→</span>
                </span>
                <div className="w-8 h-8 rounded-full border border-black/20 flex items-center justify-center group-hover:bg-[#D1211E] group-hover:text-white group-hover:border-[#D1211E] transition-all">
                  ↗
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// 11. The 4 Strategic Brand Pillars Section (Slide 22 & 23 Baseline)
export function BrandPillarsSection({
  variant = 'light',
  className = ''
}) {
  const isDark = variant === 'dark';
  
  const pillars = [
    {
      num: '01',
      title: 'THE ECOSYSTEM',
      tagline: 'ONE NETWORK. ENDLESS POSSIBILITIES.',
      description: 'An interconnected matrix of Mauritian spaces, creators, visual artists, and sound technicians operating as one creative family.',
      color: '#4076E6',
      icon: 'nodes'
    },
    {
      num: '02',
      title: 'THE TALENT',
      tagline: 'LOCAL ROOTS. GLOBAL VISION.',
      description: 'Curating and amplifying the island’s most extraordinary musicians, DJs, performers, and audio visionaries on world-class stages.',
      color: '#D1211E',
      icon: 'talent'
    },
    {
      num: '03',
      title: 'THE EXPERIENCE',
      tagline: 'ESCAPE THE ORDINARY.',
      description: 'Iconic festivals (Darkwoods, Groovboat) and bespoke sensory gatherings designed to leave an indelible mark on human memory.',
      color: '#4076E6',
      icon: 'experience'
    },
    {
      num: '04',
      title: 'THE NEXT LEVEL WAY',
      tagline: 'EXCELLENCE IS IN THE DETAILS.',
      description: 'Our proprietary four-stage production standard: Listen · Understand · Create · Elevate. Precision execution in every detail.',
      color: '#000000',
      icon: 'way'
    }
  ];

  return (
    <section className={`py-16 px-4 sm:px-6 relative overflow-hidden ${className}`}>
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 mb-10 pb-4 border-b border-black/10">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <IntertwinedWavySMark size={18} />
              <span className="font-extended text-[10px] font-bold text-[#D1211E] tracking-widest uppercase">
                STRATEGIC BRAND PILLARS
              </span>
            </div>
            <h2 className="font-condensed font-black text-3xl sm:text-5xl uppercase tracking-tight text-current">
              BUILT ON TRUST. DRIVEN BY CONNECTION.
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300 max-w-md font-sans">
            The four strategic foundations established in the approved NXT LVL brand architecture.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {pillars.map((p) => (
            <div
              key={p.num}
              className={`p-6 rounded-2xl border transition-all duration-300 relative group flex flex-col justify-between ${
                isDark
                  ? 'bg-black/60 border-white/10 hover:border-white/30 text-white'
                  : 'bg-white border-black/10 hover:border-black/30 hover:shadow-lg text-black'
              }`}
              style={{ borderTop: `4px solid ${p.color}` }}
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="font-mono text-xs font-bold" style={{ color: p.color }}>
                    PILLAR {p.num}
                  </span>
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: p.color }} />
                </div>
                <h3 className="font-condensed font-black text-2xl uppercase leading-tight mb-1">
                  {p.title}
                </h3>
                <p className="font-extended text-[9px] font-bold text-gray-500 uppercase tracking-wider mb-3">
                  {p.tagline}
                </p>
                <p className="text-xs text-gray-600 dark:text-gray-300 leading-relaxed font-sans">
                  {p.description}
                </p>
              </div>

              <div className="pt-4 mt-6 border-t border-black/10 flex items-center justify-between text-[11px] font-mono font-bold">
                <span style={{ color: p.color }}>EXPLORE PILLAR</span>
                <span>→</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

import React from 'react';
import { ArrowRight, Sparkles, Tag, Eye, Layers } from 'lucide-react';
import BrandLogo, { BrandFullLockup } from '../brand/BrandLogo.jsx';
import { 
  WavyArmDivider, 
  RadiatingSpikesBurst, 
  ConcentricEyeTarget, 
  EditorialStamp,
  OversizedMascotWatermark,
  IntertwinedWavySMark,
  ConstellationNodeGraph,
  ClientJourneysTrio,
  BrandPillarsSection
} from '../brand/BrandMotifs.jsx';
import ConceptBottomCTA from '../common/ConceptBottomCTA.jsx';
import { BRAND_CONTENT } from '../../data/brandContent.js';

export default function Concept10BrutalistMonochrome({
  concept,
  isSelected,
  onToggleSelect,
  comment,
  onSaveComment,
  onPrevConcept,
  onNextConcept,
  onBackToHub,
  onOpenSummary
}) {
  return (
    <div className="min-h-screen bg-[#F7F7F8] text-[#000000] font-sans selection:bg-[#4076E6] selection:text-white overflow-x-hidden relative">
      {/* Background Architectural Mascot Silhouette */}
      <div className="fixed top-24 right-0 pointer-events-none z-0 opacity-10">
        <OversizedMascotWatermark size={650} color="#000000" opacity={0.12} />
      </div>

      {/* Top Editorial Drop Bar */}
      <div className="border-b-2 border-black bg-black text-white py-2 px-6 flex items-center justify-between text-xs font-mono uppercase font-bold sticky top-16 z-30">
        <div className="flex items-center gap-3">
          <span className="w-2.5 h-2.5 rounded-full bg-[#D1211E] animate-ping" />
          <span>EDITORIAL DROP // CURATION X • 2025</span>
          <span className="hidden sm:inline text-neutral-400">|</span>
          <span className="hidden sm:inline text-[#4076E6]">NXT LVL 10-YEAR CELEBRATION</span>
        </div>
        <div className="flex items-center gap-6 text-[11px]">
          <span className="hidden sm:inline">MAURITIUS ARCHIVE</span>
          <span className="px-2 py-0.5 bg-[#D1211E] text-white font-mono font-bold rounded text-[10px]">
            DROP 10
          </span>
        </div>
      </div>

      {/* 1. STICKY HEADER */}
      <header className="sticky top-[102px] z-30 bg-white/95 backdrop-blur-md border-b-2 border-black px-6 sm:px-8 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <BrandLogo size="lg" />

          <nav className="hidden lg:flex items-center space-x-8 text-xs font-mono font-bold uppercase tracking-wider">
            <a href="#journeys" className="hover:text-[#4076E6] transition-colors">[01_JOURNEYS]</a>
            <a href="#pillars" className="hover:text-[#4076E6] transition-colors">[02_PILLARS]</a>
            <a href="#drops" className="hover:text-[#4076E6] transition-colors">[03_3X3_MATRIX]</a>
            <a href="#services" className="hover:text-[#4076E6] transition-colors">[04_SERVICES]</a>
            <a href="#selected-work" className="hover:text-[#4076E6] transition-colors">[05_LOOKBOOK]</a>
          </nav>

          <div className="flex items-center gap-3">
            <EditorialStamp text="EDITORIAL DROP" number="10" className="hidden sm:inline-flex" />
            <a
              href="#contact"
              className="px-6 py-2.5 bg-[#D1211E] text-white text-xs font-mono font-bold uppercase tracking-widest hover:bg-[#4076E6] transition-colors shadow-[3px_3px_0px_#000000]"
            >
              Access The Drop →
            </a>
          </div>
        </div>
      </header>

      {/* 2. HERO SECTION — 3x3 PHOTO TILE MATRIX */}
      <section className="py-14 sm:py-20 px-6 sm:px-8 max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-2 border-2 border-black px-3 py-1.5 text-xs font-mono font-bold bg-white shadow-[3px_3px_0px_#4076E6]">
              <RadiatingSpikesBurst size={24} />
              <span>THE EDITORIAL DROP // N° 10</span>
            </div>

            <h1 className="text-5xl sm:text-7xl lg:text-8xl font-condensed font-black uppercase tracking-tight text-[#000000] leading-[0.92]">
              THE EDITORIAL <br />
              <span className="text-[#4076E6]">DROP.</span>
            </h1>

            <p className="text-neutral-700 text-base sm:text-lg leading-relaxed font-sans font-normal">
              We treat each cultural production, creative service, and talent booking like a limited-edition collector’s drop. High energy, monumental scale, and indelible memories.
            </p>

            <WavyArmDivider color="#4076E6" shadowColor="#D1211E" className="my-2" />

            <div className="pt-2 flex flex-wrap gap-4">
              <a
                href="#journeys"
                className="px-8 py-3.5 bg-black text-white font-mono text-xs font-bold uppercase tracking-widest hover:bg-[#D1211E] transition-colors shadow-[3px_3px_0px_#4076E6]"
              >
                Inspect 3 Journeys
              </a>
              <a
                href="#pillars"
                className="px-6 py-3.5 bg-white border-2 border-black font-mono text-xs font-bold uppercase tracking-wider hover:border-[#4076E6] transition-colors"
              >
                The 4 Pillars
              </a>
            </div>

            {/* Sub-label Stamp */}
            <div className="pt-4 border-t border-black/15 flex items-center justify-between text-xs font-mono text-neutral-600">
              <span className="font-bold text-black">EDITION: 10 YEARS OF EXTRAORDINARY</span>
              <span className="text-[#D1211E] font-bold">100% UNCOMPROMISED</span>
            </div>
          </div>

          {/* Right 3x3 Photo Matrix */}
          <div className="lg:col-span-7" id="drops">
            <div className="grid grid-cols-3 gap-2 border-4 border-black p-2.5 bg-black shadow-[8px_8px_0px_#D1211E] relative">
              {/* Corner Intertwined S badge */}
              <div className="absolute -top-5 -right-5 z-20 bg-white p-2 border-2 border-black shadow-[3px_3px_0px_#4076E6]">
                <IntertwinedWavySMark size={28} />
              </div>

              {[
                { img: '/assets/photos/darkwoods_1.jpg', tag: 'CHAMAREL' },
                { img: '/assets/photos/nxt_level_81514864_10221311333314853_6286808549032984576_o.jpg', tag: 'MELODIC' },
                { img: '/assets/photos/darkwoods_2.jpg', tag: 'SANCTUARY' },
                { img: '/assets/brand/nxt-experience-vibe.png', tag: 'LIGHTS' },
                { img: '/assets/photos/darkwoods_3.jpg', tag: 'STAGE' },
                { img: '/assets/brand/nxt-crowd-stage.png', tag: 'CROWD' },
                { img: '/assets/photos/darkwoods_1.jpg', tag: 'FESTIVAL' },
                { img: '/assets/photos/darkwoods_2.jpg', tag: 'SOUND' },
                { img: '/assets/photos/darkwoods_3.jpg', tag: 'VIBE' },
              ].map((tile, idx) => (
                <div key={idx} className="aspect-square bg-neutral-900 overflow-hidden relative group border border-white/20">
                  <img
                    src={tile.img}
                    alt={tile.tag}
                    className="w-full h-full object-cover filter contrast-110 group-hover:scale-105 transition-transform duration-500"
                    onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=600&q=80'; }}
                  />
                  <div className={`absolute ${idx === 2 ? 'bottom-1.5 right-1.5' : 'top-1 right-1'} bg-black text-white text-[8px] font-mono px-1.5 py-0.5 font-bold`}>
                    {tile.tag}
                  </div>
                  {idx === 4 && (
                    <div className="absolute inset-0 bg-[#D1211E]/30 flex items-center justify-center pointer-events-none">
                      <ConcentricEyeTarget size={32} />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. CORE MANIFESTO */}
      <section className="py-20 px-6 sm:px-8 border-y-2 border-black bg-white relative z-10">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <ConcentricEyeTarget size={36} className="mx-auto" />
          <span className="font-extended text-[11px] font-bold text-[#D1211E] tracking-widest uppercase block">
            MORE THAN EVENTS. A NETWORK OF POSSIBILITIES.
          </span>
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-condensed font-black uppercase text-[#000000] leading-tight">
            "Ten years of curating the rare, the real, and the raw across the island of Mauritius."
          </h2>
          <p className="text-neutral-600 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto font-sans font-normal">
            Whether booking an entire festival production, hiring premier sound architecture, or offering your talents to the ecosystem, NXT LVL is your gateway to next-tier cultural impact.
          </p>
        </div>
      </section>

      {/* 4. THE 3 CLIENT JOURNEYS */}
      <div id="journeys">
        <ClientJourneysTrio variant="light" className="border-b-2 border-black bg-[#F7F7F8]" />
      </div>

      {/* 5. THE 4 STRATEGIC BRAND PILLARS */}
      <div id="pillars">
        <BrandPillarsSection variant="light" className="border-b-2 border-black bg-white" />
      </div>

      {/* 6. EXPERIENCES CATALOG */}
      <section id="experiences" className="py-20 px-6 sm:px-8 max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-12 border-b-2 border-black pb-4 gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="w-2.5 h-2.5 rounded-full bg-[#D1211E]" />
              <span className="text-xs font-mono text-[#D1211E] uppercase font-bold">[03_LIMITED_DROPS]</span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-condensed font-black uppercase text-black">Curated Drops & Formats</h2>
          </div>
          <span className="font-mono text-xs text-neutral-500">PRODUCTION SPECS ACROSS MAURITIUS</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              num: 'DROP 01',
              title: 'The DarkWoods',
              tag: 'FESTIVAL DROP',
              desc: 'High-density forest sanctuary. Tensile bamboo scenography, spatial acoustics, international roster, 2,500 attendees.',
              color: '#4076E6'
            },
            {
              num: 'DROP 02',
              title: 'Groovboat',
              tag: 'OCEANIC DROP',
              desc: 'Catamaran lagoon voyages with custom sound arrays, curated house music, and sunset golden-hour euphoria.',
              color: '#D1211E'
            },
            {
              num: 'DROP 03',
              title: 'Corporate Galas',
              tag: 'HAUTE DROP',
              desc: 'Elevating corporate institutions, product reveals, and luxury galas into unforgettable multi-sensory experiences.',
              color: '#000000'
            },
            {
              num: 'DROP 04',
              title: 'PURE Sessions',
              tag: 'AUDIOPHILE DROP',
              desc: 'Raw warehouse and secret garden gatherings built around uncompromising line-array acoustic engineering.',
              color: '#4076E6'
            }
          ].map((exp, i) => (
            <div
              key={i}
              className="p-6 border-4 border-black hover:shadow-[6px_6px_0px_#D1211E] transition-all bg-white flex flex-col justify-between"
              style={{ borderTop: `8px solid ${exp.color}` }}
            >
              <div>
                <div className="flex justify-between items-center mb-3">
                  <span className="font-mono text-xs font-bold" style={{ color: exp.color }}>{exp.num}</span>
                  <span className="font-mono text-[9px] uppercase px-2 py-0.5 bg-black text-white font-bold">
                    {exp.tag}
                  </span>
                </div>
                <h3 className="text-2xl font-condensed font-black uppercase mb-2">{exp.title}</h3>
                <p className="text-xs text-neutral-600 leading-relaxed font-sans">{exp.desc}</p>
              </div>

              <div className="pt-4 mt-6 border-t-2 border-black flex items-center justify-between text-xs font-mono font-bold">
                <span style={{ color: exp.color }}>INQUIRE DROP</span>
                <span>→</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 7. SERVICES MATRIX */}
      <section id="services" className="py-20 px-6 sm:px-8 bg-black text-white border-y-2 border-black relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-12 border-b border-white/20 pb-4 gap-4">
            <div>
              <span className="text-xs font-mono text-[#D1211E] uppercase font-bold block mb-1">[04_SERVICES]</span>
              <h2 className="text-4xl sm:text-5xl font-condensed font-black uppercase">Creative Capabilities</h2>
            </div>
            <p className="text-xs font-mono text-neutral-400 max-w-sm">
              Modular production capabilities accessible across the Mauritian creative spectrum.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {BRAND_CONTENT.servicesCatalog.map((cat, i) => (
              <div key={i} className="p-6 bg-neutral-900 border border-white/20 space-y-4 hover:border-[#4076E6] transition-all">
                <span className="text-xs font-mono text-[#D1211E] font-bold block">CATEGORY 0{i + 1}</span>
                <h3 className="text-xl font-condensed font-black uppercase border-b border-white/10 pb-2">{cat.category}</h3>
                <ul className="space-y-2 text-xs font-mono text-neutral-300">
                  {cat.services.map((s, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-[#4076E6]" />
                      <span>{s}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. SELECTED WORK */}
      <section id="selected-work" className="py-20 px-6 sm:px-8 max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-12 border-b-2 border-black pb-4 gap-4">
          <div>
            <span className="text-xs font-mono text-[#4076E6] uppercase font-bold block mb-1">[05_LOOKBOOK]</span>
            <h2 className="text-4xl sm:text-5xl font-condensed font-black uppercase">Lookbook Archive</h2>
          </div>
          <span className="font-mono text-xs text-neutral-500">10-YEAR PRODUCTION ARCHIVE</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {BRAND_CONTENT.projects.slice(0, 3).map((p) => (
            <div key={p.id} className="border-4 border-black p-4 space-y-4 shadow-[6px_6px_0px_#4076E6] bg-white">
              <div className="aspect-[4/3] overflow-hidden border-2 border-black relative group">
                <img 
                  src={p.image} 
                  alt={p.title} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
                  onError={(e) => { e.target.src = p.fallbackImage; }} 
                />
                <div className="absolute top-2 right-2 bg-black text-white font-mono text-[10px] px-2 py-0.5 font-bold">
                  {p.year}
                </div>
              </div>
              <div className="flex justify-between items-center text-xs font-mono">
                <span className="text-[#4076E6] font-bold">{p.location}</span>
                <span className="text-neutral-500">{p.category}</span>
              </div>
              <h3 className="text-2xl font-condensed font-black uppercase">{p.title}</h3>
              <p className="text-xs text-neutral-600 font-sans leading-relaxed">{p.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 9. COMMISSION SECTION / CONTACT */}
      <section id="contact" className="py-20 px-6 sm:px-8 bg-black text-white text-center relative overflow-hidden">
        {/* Background Mascot Watermark */}
        <div className="absolute -bottom-20 -right-20 pointer-events-none opacity-20">
          <OversizedMascotWatermark size={600} color="#FFFFFF" opacity={0.3} />
        </div>

        <div className="max-w-2xl mx-auto space-y-6 relative z-10">
          <RadiatingSpikesBurst size={48} className="mx-auto" />
          <span className="font-extended text-xs font-bold tracking-widest uppercase block bg-[#D1211E] text-white px-3 py-1 inline-block">
            ESCAPE THE ORDINARY
          </span>
          <h2 className="text-4xl sm:text-6xl font-condensed font-black uppercase">
            Unlock The Next Drop
          </h2>
          <p className="text-xs sm:text-sm font-mono text-neutral-400">
            Tell us about your next festival, private activation, or talent availability.
          </p>

          <form onSubmit={(e) => { e.preventDefault(); alert("Inquiry submitted in preview mode!"); }} className="p-8 bg-white text-black border-4 border-black space-y-4 text-left font-mono shadow-[8px_8px_0px_#D1211E]">
            <input type="text" required placeholder="NAME / ORGANISATION" className="w-full bg-[#FAF9F6] border-2 border-black p-3 text-xs focus:outline-none focus:border-[#4076E6]" />
            <input type="email" required placeholder="EMAIL ADDRESS" className="w-full bg-[#FAF9F6] border-2 border-black p-3 text-xs focus:outline-none focus:border-[#4076E6]" />
            <textarea rows={3} placeholder="TELL US ABOUT YOUR INQUIRY..." className="w-full bg-[#FAF9F6] border-2 border-black p-3 text-xs focus:outline-none focus:border-[#4076E6] resize-none" />
            <button type="submit" className="w-full py-4 bg-[#D1211E] text-white font-mono text-xs font-bold uppercase tracking-widest hover:bg-[#4076E6] transition-colors shadow-md">
              Send Inquiry [→]
            </button>
          </form>
        </div>
      </section>

      {/* 10. FOOTER */}
      <footer className="py-12 px-6 sm:px-8 border-t-2 border-black bg-white text-xs font-mono text-neutral-600">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <BrandLogo size="sm" />
          <p>© 2025 NXT LVL The Editorial Drop • Mauritius</p>
          <div className="flex items-center gap-3">
            <span className="w-2 h-2 rounded-full bg-[#D1211E]" />
            <span className="text-black font-bold">ESCAPE THE ORDINARY</span>
          </div>
        </div>
      </footer>

      {/* MANDATORY CLIENT SELECTION CALL TO ACTION */}
      <ConceptBottomCTA
        concept={concept}
        isSelected={isSelected}
        onToggleSelect={onToggleSelect}
        comment={comment}
        onSaveComment={onSaveComment}
        onPrevConcept={onPrevConcept}
        onNextConcept={onNextConcept}
        onBackToHub={onBackToHub}
        onOpenSummary={onOpenSummary}
      />
    </div>
  );
}

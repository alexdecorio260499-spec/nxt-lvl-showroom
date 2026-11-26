import React from 'react';
import { ArrowRight, Sparkles, Tag, Check, Grid } from 'lucide-react';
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

export default function Concept08ModernAbstract({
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
    <div className="min-h-screen bg-white text-[#000000] font-sans selection:bg-[#4076E6] selection:text-white overflow-x-hidden relative">
      {/* Background Architectural Mascot Silhouette */}
      <div className="fixed top-28 right-0 pointer-events-none z-0 opacity-10">
        <OversizedMascotWatermark size={650} color="#4076E6" opacity={0.12} />
      </div>

      {/* Top Sticker Tape */}
      <div className="border-b-2 border-black bg-[#FAF9F6] py-2 px-6 flex items-center justify-between text-xs font-mono uppercase font-bold sticky top-16 z-30">
        <div className="flex items-center gap-3">
          <span className="w-2.5 h-2.5 rounded-full bg-[#D1211E] animate-ping" />
          <span>COLLAGE GRID // RISO ECOSYSTEM 2025</span>
          <span className="hidden sm:inline text-neutral-400">|</span>
          <span className="hidden sm:inline text-[#4076E6]">VOL. 10</span>
        </div>
        <div className="flex items-center gap-4 text-neutral-700">
          <span className="hidden sm:inline">PORT LOUIS • TAMARIN</span>
          <span className="px-2 py-0.5 bg-black text-white text-[10px] rounded">
            NXT LVL X
          </span>
        </div>
      </div>

      {/* 1. NAVIGATION */}
      <header className="sticky top-[102px] z-30 bg-white/95 backdrop-blur-md border-b-2 border-black px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <BrandLogo size="lg" />

          <nav className="hidden lg:flex items-center space-x-6 text-xs font-mono font-bold uppercase tracking-wider">
            <a href="#journeys" className="hover:text-[#4076E6] transition-colors">[01_JOURNEYS]</a>
            <a href="#pillars" className="hover:text-[#4076E6] transition-colors">[02_PILLARS]</a>
            <a href="#experiences" className="hover:text-[#4076E6] transition-colors">[03_TILES]</a>
            <a href="#services" className="hover:text-[#4076E6] transition-colors">[04_SERVICES]</a>
            <a href="#selected-work" className="hover:text-[#4076E6] transition-colors">[05_COLLAGES]</a>
          </nav>

          <div className="flex items-center gap-3">
            <EditorialStamp text="COLLAGE GRID" number="08" className="hidden sm:inline-flex" />
            <a
              href="#contact"
              className="px-6 py-2.5 bg-[#4076E6] text-white text-xs font-mono font-bold uppercase tracking-widest hover:bg-[#000000] transition-colors shadow-[3px_3px_0px_#D1211E]"
            >
              Say Hello! →
            </a>
          </div>
        </div>
      </header>

      {/* 2. HERO SECTION — THE RISO COLLAGE GRID */}
      <section className="py-12 sm:py-16 px-6 max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Tile 1: Red Statement Box */}
          <div className="lg:col-span-4 bg-[#D1211E] text-white p-8 border-4 border-black shadow-[6px_6px_0px_#000000] flex flex-col justify-between relative overflow-hidden">
            {/* Mascot Watermark Corner */}
            <div className="absolute -bottom-10 -right-10 pointer-events-none opacity-20">
              <RadiatingSpikesBurst size={180} />
            </div>

            <div className="space-y-4 relative z-10">
              <span className="bg-black text-white px-2.5 py-1 text-xs font-mono font-bold inline-block">
                STICKER 01 // MANIFESTO
              </span>
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-condensed font-black uppercase tracking-tight leading-[0.88]">
                SAY <br />
                HELLO!
              </h1>
              <p className="text-white/95 text-xs font-mono uppercase font-bold leading-relaxed pt-2">
                EVENTS / SERVICES / TALENT / MAURITIUS / 2025
              </p>
            </div>

            <div className="pt-6 border-t border-white/20 relative z-10 flex justify-between items-end">
              <div>
                <span className="text-3xl font-condensed font-black block">10 YEARS</span>
                <span className="text-[10px] font-mono uppercase tracking-wider">ESCAPE THE ORDINARY</span>
              </div>
              <ConcentricEyeTarget size={28} />
            </div>
          </div>

          {/* Tile 2: Center Photo & Wavy Ribbons */}
          <div className="lg:col-span-5 border-4 border-black p-5 bg-[#FAF9F6] shadow-[6px_6px_0px_#4076E6] flex flex-col justify-between">
            <div className="flex items-center justify-between border-b-2 border-black pb-3 mb-3">
              <div className="flex items-center gap-2">
                <RadiatingSpikesBurst size={28} />
                <span className="text-xs font-mono font-bold uppercase text-[#4076E6]">NXT LVL CULTURAL LAB</span>
              </div>
              <span className="text-xs font-mono text-neutral-500 font-bold">EDITION 08</span>
            </div>

            <div className="aspect-[4/3] overflow-hidden border-2 border-black relative my-2">
              <img
                src="/assets/photos/darkwoods_1.jpg"
                alt="Collage Event Photo"
                className="w-full h-full object-cover filter contrast-110"
                onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=1000&q=80'; }}
              />
              <div className="absolute top-2 left-2 bg-white px-2.5 py-1 border border-black text-[10px] font-mono font-bold">
                CHAMAREL VALLEY // 2,500 ATTENDEES
              </div>
              <div className="absolute -bottom-8 -right-8 w-32 h-32 rounded-full border-[14px] border-[#D1211E] pointer-events-none" />
            </div>

            <WavyArmDivider color="#4076E6" shadowColor="#D1211E" />
          </div>

          {/* Tile 3: Blue Mini-Poster Tile with Constellation Network */}
          <div className="lg:col-span-3 bg-[#4076E6] text-white p-6 border-4 border-black shadow-[6px_6px_0px_#D1211E] flex flex-col justify-between relative overflow-hidden">
            {/* Background Constellation Graph */}
            <div className="absolute inset-0 pointer-events-none opacity-20">
              <ConstellationNodeGraph color="#FFFFFF" />
            </div>

            <div className="space-y-4 relative z-10">
              <span className="bg-white text-black px-2.5 py-1 text-[10px] font-mono font-bold uppercase inline-block">
                ROSTER // ECOSYSTEM
              </span>
              <h3 className="text-3xl font-condensed font-black uppercase leading-tight">
                ONE NETWORK. <br />
                ENDLESS POSSIBILITIES.
              </h3>
              <p className="text-xs text-white/90 leading-relaxed font-sans">
                120+ verified Mauritian artists, sound engineers, scenographers, and creators united.
              </p>
            </div>

            <div className="pt-4 relative z-10">
              <a
                href="#journeys"
                className="w-full py-3 bg-white text-black font-mono text-xs font-bold uppercase tracking-wider block text-center hover:bg-black hover:text-white transition-colors border-2 border-black"
              >
                Explore 3 Journeys →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 3. CORE MANIFESTO BANNER */}
      <section className="py-16 px-6 sm:px-8 border-y-2 border-black bg-[#FAF9F6] relative z-10">
        <div className="max-w-4xl mx-auto text-center space-y-4">
          <ConcentricEyeTarget size={36} className="mx-auto" />
          <span className="font-extended text-[11px] font-bold text-[#D1211E] tracking-widest uppercase block">
            MORE THAN EVENTS. A NETWORK OF POSSIBILITIES.
          </span>
          <h2 className="text-3xl sm:text-5xl font-condensed font-black uppercase text-black leading-tight">
            "Connecting people, ideas and energies to build what matters."
          </h2>
          <p className="text-neutral-600 font-sans text-sm sm:text-base max-w-2xl mx-auto">
            From grassroots Mauritian warehouse raves to internationally renowned festivals and creative agencies.
          </p>
        </div>
      </section>

      {/* 4. THE 3 CLIENT JOURNEYS */}
      <div id="journeys">
        <ClientJourneysTrio variant="light" className="border-b-2 border-black bg-white" />
      </div>

      {/* 5. THE 4 STRATEGIC BRAND PILLARS */}
      <div id="pillars">
        <BrandPillarsSection variant="light" className="border-b-2 border-black bg-[#F8F9FA]" />
      </div>

      {/* 6. EXPERIENCES (Patchwork Tiles) */}
      <section id="experiences" className="py-20 px-6 sm:px-8 max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-12 border-b-2 border-black pb-4 gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="w-2.5 h-2.5 rounded-full bg-[#4076E6]" />
              <span className="text-xs font-mono text-[#4076E6] uppercase font-bold">[03_EVENT_TILES]</span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-condensed font-black uppercase">Curated Event Tiles</h2>
          </div>
          <span className="font-mono text-xs text-neutral-500">EXPERIENCES ACROSS THE ISLAND</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              num: 'TILE 01',
              title: 'The DarkWoods',
              tag: 'WILDERNESS FESTIVAL',
              desc: 'Chamarel forest gathering with world-class line-array audio, organic stagecraft, and electronic music.',
              color: '#4076E6'
            },
            {
              num: 'TILE 02',
              title: 'Groovboat',
              tag: 'CATAMARAN SESSIONS',
              desc: 'Lagoon voyages across turquoise Mauritian waters with boutique bars, bespoke sound, and sunset vibes.',
              color: '#D1211E'
            },
            {
              num: 'TILE 03',
              title: 'Corporate Galas',
              tag: 'BRAND ACTIVATIONS',
              desc: 'High-end institutional events, gala dinners, and experiential brand showcases designed to impress.',
              color: '#000000'
            },
            {
              num: 'TILE 04',
              title: 'PURE Sessions',
              tag: 'CLUB RESIDENCY',
              desc: 'Audiophile underground club nights in unusual urban spaces and private garden pavilions.',
              color: '#4076E6'
            }
          ].map((exp, i) => (
            <div
              key={i}
              className="p-6 border-4 border-black hover:shadow-[6px_6px_0px_#4076E6] transition-all bg-white flex flex-col justify-between"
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
                <span style={{ color: exp.color }}>COMMISSION</span>
                <span>→</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 7. SERVICES MATRIX */}
      <section id="services" className="py-20 px-6 sm:px-8 bg-[#FAF9F6] border-y-2 border-black relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-12 border-b-2 border-black pb-4 gap-4">
            <div>
              <span className="text-xs font-mono text-[#D1211E] uppercase font-bold block mb-1">[04_SERVICES]</span>
              <h2 className="text-4xl sm:text-5xl font-condensed font-black uppercase">Creative Capabilities</h2>
            </div>
            <p className="text-xs font-mono text-neutral-600 max-w-sm">
              Modular production capabilities accessible across the Mauritian creative spectrum.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {BRAND_CONTENT.servicesCatalog.map((cat, i) => (
              <div key={i} className="p-6 bg-white border-2 border-black shadow-[4px_4px_0px_#000000] space-y-4">
                <span className="text-xs font-mono text-[#D1211E] font-bold block">CATEGORY 0{i + 1}</span>
                <h3 className="text-xl font-condensed font-black uppercase border-b border-black/10 pb-2">{cat.category}</h3>
                <ul className="space-y-2 text-xs font-mono text-neutral-700">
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

      {/* 8. SELECTED COLLAGES / ARCHIVE */}
      <section id="selected-work" className="py-20 px-6 sm:px-8 max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-12 border-b-2 border-black pb-4 gap-4">
          <div>
            <span className="text-xs font-mono text-[#4076E6] uppercase font-bold block mb-1">[05_COLLAGES]</span>
            <h2 className="text-4xl sm:text-5xl font-condensed font-black uppercase">Recent Projects</h2>
          </div>
          <span className="font-mono text-xs text-neutral-500">10-YEAR PRODUCTION ARCHIVE</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {BRAND_CONTENT.projects.slice(0, 3).map((p) => (
            <div key={p.id} className="border-4 border-black p-4 space-y-4 shadow-[6px_6px_0px_#D1211E] bg-white">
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
      <section id="contact" className="py-20 px-6 sm:px-8 bg-[#4076E6] text-white text-center relative overflow-hidden">
        {/* Background Mascot Watermark */}
        <div className="absolute -bottom-20 -left-20 pointer-events-none opacity-20">
          <OversizedMascotWatermark size={600} color="#FFFFFF" opacity={0.3} />
        </div>

        <div className="max-w-2xl mx-auto space-y-6 relative z-10">
          <RadiatingSpikesBurst size={48} className="mx-auto" />
          <span className="font-extended text-xs font-bold tracking-widest uppercase block bg-black text-white px-3 py-1 inline-block">
            ESCAPE THE ORDINARY
          </span>
          <h2 className="text-4xl sm:text-6xl font-condensed font-black uppercase">
            Say Hello & Connect
          </h2>
          <p className="text-xs sm:text-sm font-mono text-white/90">
            Whether you want to organise an event, book a service, or join our talent network.
          </p>

          <form onSubmit={(e) => { e.preventDefault(); alert("Inquiry submitted in preview mode!"); }} className="p-8 bg-white text-black border-4 border-black space-y-4 text-left font-mono shadow-[8px_8px_0px_#000000]">
            <input type="text" required placeholder="NAME / ORGANISATION" className="w-full bg-[#FAF9F6] border-2 border-black p-3 text-xs focus:outline-none focus:border-[#4076E6]" />
            <input type="email" required placeholder="EMAIL ADDRESS" className="w-full bg-[#FAF9F6] border-2 border-black p-3 text-xs focus:outline-none focus:border-[#4076E6]" />
            <textarea rows={3} placeholder="HOW DO YOU WANT TO WORK WITH NXT LVL?..." className="w-full bg-[#FAF9F6] border-2 border-black p-3 text-xs focus:outline-none focus:border-[#4076E6] resize-none" />
            <button type="submit" className="w-full py-4 bg-[#D1211E] text-white font-mono text-xs font-bold uppercase tracking-widest hover:bg-black transition-colors shadow-md">
              Send Message [→]
            </button>
          </form>
        </div>
      </section>

      {/* 10. FOOTER */}
      <footer className="py-12 px-6 sm:px-8 border-t-2 border-black bg-white text-xs font-mono text-neutral-600">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <BrandLogo size="sm" />
          <p>© 2025 NXT LVL Collage Grid • Mauritius</p>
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

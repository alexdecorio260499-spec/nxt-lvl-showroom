import React from 'react';
import { BookOpen, ArrowRight, Layers, Feather, Sparkles } from 'lucide-react';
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

export default function Concept09ContemporaryMauritian({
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
    <div className="min-h-screen bg-[#FBFBFA] text-[#000000] font-sans selection:bg-[#4076E6] selection:text-white overflow-x-hidden relative">
      {/* Background Architectural Mascot Silhouette */}
      <div className="fixed top-24 left-1/2 -translate-x-1/2 pointer-events-none z-0 opacity-10">
        <OversizedMascotWatermark size={750} color="#000000" opacity={0.12} />
      </div>

      {/* Top Magazine Gutter Marker */}
      <div className="border-b border-black/10 py-2.5 px-6 flex items-center justify-between text-[11px] font-mono uppercase text-neutral-600 bg-white sticky top-16 z-30">
        <div className="flex items-center gap-3">
          <BookOpen className="w-3.5 h-3.5 text-[#4076E6]" />
          <span className="font-bold tracking-wider">DUAL-PAGE SPREAD // FOLIO 09 & 10</span>
          <span className="hidden sm:inline text-neutral-300">|</span>
          <span className="hidden sm:inline text-[#D1211E] font-bold">CHAPTER X: MONOGRAPH</span>
        </div>
        <div className="flex items-center gap-4 text-[10px]">
          <span className="hidden md:inline">LEFT SPREAD: MANIFESTO</span>
          <span className="hidden md:inline text-neutral-300">•</span>
          <span className="hidden md:inline">RIGHT SPREAD: ARCHITECTURE</span>
          <span className="px-2 py-0.5 bg-black text-white rounded font-mono font-bold">
            FOLIO 09
          </span>
        </div>
      </div>

      {/* 1. STICKY HEADER */}
      <header className="sticky top-[106px] z-30 bg-[#FBFBFA]/95 backdrop-blur-md border-b border-black/10 px-6 sm:px-8 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <BrandLogo size="lg" />

          <nav className="hidden lg:flex items-center space-x-8 text-xs font-mono uppercase tracking-widest text-neutral-800 font-bold">
            <a href="#journeys" className="hover:text-[#4076E6] transition-colors">Folio I // Journeys</a>
            <a href="#pillars" className="hover:text-[#4076E6] transition-colors">Folio II // Pillars</a>
            <a href="#experiences" className="hover:text-[#4076E6] transition-colors">Folio III // Formats</a>
            <a href="#services" className="hover:text-[#4076E6] transition-colors">Folio IV // Services</a>
            <a href="#selected-work" className="hover:text-[#4076E6] transition-colors">Folio V // Archive</a>
          </nav>

          <div className="flex items-center gap-3">
            <EditorialStamp text="OPEN SPREAD" number="09" className="hidden sm:inline-flex" />
            <a
              href="#contact"
              className="px-6 py-2.5 rounded-full border border-black bg-white text-black hover:bg-[#D1211E] hover:text-white hover:border-[#D1211E] transition-all text-xs font-mono font-bold uppercase tracking-widest shadow-xs"
            >
              Request Folio
            </a>
          </div>
        </div>
      </header>

      {/* 2. HERO SECTION — OPEN MAGAZINE GUTTER SPREAD */}
      <section className="py-14 sm:py-20 px-4 sm:px-8 max-w-7xl mx-auto relative z-10">
        <div className="bg-white border border-black/15 rounded-3xl p-6 sm:p-14 shadow-xl relative overflow-hidden">
          {/* Center Gutter Spine Crease */}
          <div className="hidden md:block absolute top-0 bottom-0 left-1/2 w-px bg-gradient-to-b from-black/5 via-black/20 to-black/5 pointer-events-none" />

          {/* Top Folio Label */}
          <div className="flex items-center justify-between border-b border-black/10 pb-4 mb-8 font-mono text-xs text-neutral-500">
            <div className="flex items-center gap-2">
              <RadiatingSpikesBurst size={28} />
              <span className="font-bold text-[#D1211E] uppercase">EDITORIAL MONOGRAPH // CHAPTER 10</span>
            </div>
            <span className="font-bold text-black">NXT LVL MAURITIUS • 2025</span>
          </div>

          {/* Giant Headline Running Across The Gutter */}
          <div className="mb-10 text-center md:text-left">
            <h1 className="text-5xl sm:text-7xl lg:text-9xl font-condensed font-black uppercase tracking-tight leading-[0.88] text-[#000000]">
              NOT THE ICING. <br />
              <span className="text-[#4076E6] relative inline-block">
                ON THE CAKE.
                <svg className="absolute -bottom-2 left-0 w-full h-3 text-[#D1211E]" viewBox="0 0 100 12" preserveAspectRatio="none">
                  <path d="M0,7 Q25,0 50,7 T100,7" fill="none" stroke="currentColor" strokeWidth="3" />
                </svg>
              </span>
            </h1>
          </div>

          {/* Two-Page Multi-Column Magazine Layout */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 pt-6 border-t border-black/10">
            {/* Left Page Column */}
            <div className="space-y-4 md:pr-8">
              <span className="font-mono text-xs text-[#D1211E] font-bold block">PAGE 09 // THE ESSENCE</span>
              <p className="text-lg text-neutral-800 leading-relaxed font-normal">
                <span className="text-5xl font-condensed float-left mr-3 text-[#4076E6] leading-none font-black">W</span>
                e believe that behind every gathering lies a quiet intention: to create something that outlasts the night. We assemble the right people, ideas, soundscapes, and spaces to build what matters.
              </p>
              <WavyArmDivider color="#4076E6" shadowColor="#D1211E" />
              <div className="pt-2 flex items-center gap-4">
                <a
                  href="#journeys"
                  className="px-6 py-3 bg-black text-white font-mono text-xs font-bold uppercase tracking-wider hover:bg-[#D1211E] transition-colors rounded-full"
                >
                  3 Client Journeys →
                </a>
              </div>
            </div>

            {/* Right Page Column */}
            <div className="space-y-4 md:pl-8">
              <span className="font-mono text-xs text-[#4076E6] font-bold block">PAGE 10 // THE STANDARD</span>
              <p className="text-sm text-neutral-600 leading-relaxed font-sans font-normal">
                Over a decade in Mauritius, NXT LVL has evolved from underground dancefloors to large-scale open-air festivals and institutional cultural galas. We approach each project as a temporary monument to human creativity, governed by our 4-pillar production standard.
              </p>
              
              <div className="pt-4 border-t border-black/10 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <ConcentricEyeTarget size={24} />
                  <span className="text-xs font-mono font-bold text-neutral-700">ESCAPE THE ORDINARY</span>
                </div>
                <a
                  href="#pillars"
                  className="text-xs font-mono font-bold uppercase tracking-wider text-[#4076E6] hover:text-[#D1211E] flex items-center gap-1"
                >
                  <span>Explore Pillars</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. MANIFESTO CALLOUT */}
      <section className="py-20 px-6 sm:px-8 border-y border-black/10 bg-white relative z-10">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <ConcentricEyeTarget size={36} className="mx-auto" />
          <span className="font-extended text-[11px] font-bold text-[#D1211E] tracking-widest uppercase block">
            MORE THAN EVENTS. A NETWORK OF POSSIBILITIES.
          </span>
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-condensed font-black uppercase text-[#000000] leading-tight">
            "We strip away unnecessary decoration to focus on pure spatial balance, acoustic precision, and deep communal warmth."
          </h2>
          <p className="text-neutral-600 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto font-sans font-normal">
            The benchmark Mauritian creative agency and experiential production network.
          </p>
        </div>
      </section>

      {/* 4. THE 3 CLIENT JOURNEYS */}
      <div id="journeys">
        <ClientJourneysTrio variant="light" className="border-b border-black/10 bg-[#FBFBFA]" />
      </div>

      {/* 5. THE 4 STRATEGIC BRAND PILLARS */}
      <div id="pillars">
        <BrandPillarsSection variant="light" className="border-b border-black/10 bg-white" />
      </div>

      {/* 6. EXPERIENCES CATALOG */}
      <section id="experiences" className="py-20 px-6 sm:px-8 max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-12 border-b border-black/15 pb-4 gap-4">
          <div>
            <span className="text-xs font-mono text-[#D1211E] uppercase tracking-widest font-bold block mb-1">FOLIO SECTION // 03</span>
            <h2 className="text-4xl sm:text-5xl font-condensed font-black uppercase text-[#000000]">Gathering Formats</h2>
          </div>
          <span className="font-mono text-xs text-neutral-500">CURATED EXPERIENCES IN MAURITIUS</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              num: 'CHAPTER 01',
              title: 'The DarkWoods',
              loc: 'Chamarel Valley',
              desc: 'Iconic open-air electronic festival. Custom tensile architecture, deep forest acoustics, and headline international lineups.',
              color: '#4076E6'
            },
            {
              num: 'CHAPTER 02',
              title: 'Groovboat',
              loc: 'Mauritian Lagoons',
              desc: 'Sun-drenched maritime celebrations across crystalline bays with curated house music and sunset euphoric energy.',
              color: '#D1211E'
            },
            {
              num: 'CHAPTER 03',
              title: 'Corporate Galas',
              loc: 'Heritage Sugar Estates',
              desc: 'Transforming institutional corporate events, awards, and brand launches into immersive multi-sensory spectacles.',
              color: '#000000'
            },
            {
              num: 'CHAPTER 04',
              title: 'PURE Sessions',
              loc: 'Underground Venues',
              desc: 'Deep melodic gatherings with audiophile acoustic tuning and bespoke scenography for true music lovers.',
              color: '#4076E6'
            }
          ].map((exp, i) => (
            <div
              key={i}
              className="p-6 bg-white rounded-2xl border border-black/10 hover:shadow-xl transition-all flex flex-col justify-between"
              style={{ borderTop: `4px solid ${exp.color}` }}
            >
              <div>
                <div className="flex justify-between items-center mb-3">
                  <span className="font-mono text-xs font-bold" style={{ color: exp.color }}>{exp.num}</span>
                  <ConcentricEyeTarget size={16} />
                </div>
                <h3 className="text-2xl font-condensed font-black uppercase mb-1">{exp.title}</h3>
                <p className="text-xs font-mono text-[#4076E6] font-bold mb-3">{exp.loc}</p>
                <p className="text-xs text-neutral-600 leading-relaxed font-sans">{exp.desc}</p>
              </div>

              <div className="pt-4 mt-6 border-t border-black/10 flex items-center justify-between text-xs font-mono font-bold">
                <span className="text-black">READ CHAPTER</span>
                <span>→</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 7. SERVICES MATRIX */}
      <section id="services" className="py-20 px-6 sm:px-8 bg-white border-y border-black/10 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-12 border-b border-black/15 pb-4 gap-4">
            <div>
              <span className="text-xs font-mono text-[#4076E6] uppercase tracking-widest font-bold block mb-1">FOLIO SECTION // 04</span>
              <h2 className="text-4xl sm:text-5xl font-condensed font-black uppercase text-[#000000]">Creative Service Matrix</h2>
            </div>
            <p className="text-xs font-mono text-neutral-600 max-w-sm">
              Modular production capabilities accessible across the Mauritian creative spectrum.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {BRAND_CONTENT.servicesCatalog.map((cat, i) => (
              <div key={i} className="p-6 bg-[#FBFBFA] rounded-2xl border border-black/10 space-y-4 hover:border-black transition-all">
                <span className="text-xs font-mono text-[#D1211E] font-bold block">CATEGORY 0{i + 1}</span>
                <h3 className="text-xl font-condensed font-black uppercase border-b border-black/10 pb-2">{cat.category}</h3>
                <ul className="space-y-2 text-xs font-mono text-neutral-700">
                  {cat.services.map((s, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#4076E6]" />
                      <span>{s}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. SELECTED ARCHIVE */}
      <section id="selected-work" className="py-20 px-6 sm:px-8 max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-12 border-b border-black/15 pb-4 gap-4">
          <div>
            <span className="text-xs font-mono text-[#D1211E] uppercase tracking-widest font-bold block mb-1">FOLIO SECTION // 05</span>
            <h2 className="text-4xl sm:text-5xl font-condensed font-black uppercase text-[#000000]">Selected Monograph Archive</h2>
          </div>
          <span className="font-mono text-xs text-neutral-500">10 YEARS OF CURATED PRODUCTIONS</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {BRAND_CONTENT.projects.slice(0, 3).map((p) => (
            <div key={p.id} className="bg-white rounded-2xl p-4 border border-black/10 space-y-4 hover:shadow-xl transition-all">
              <div className="aspect-[4/3] rounded-xl overflow-hidden relative group">
                <img 
                  src={p.image} 
                  alt={p.title} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
                  onError={(e) => { e.target.src = p.fallbackImage; }} 
                />
                <div className="absolute top-2 right-2 bg-black text-white font-mono text-[10px] px-2 py-0.5 rounded">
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
      <section id="contact" className="py-24 px-6 sm:px-8 bg-black text-white text-center relative z-10">
        <div className="max-w-2xl mx-auto space-y-6">
          <RadiatingSpikesBurst size={48} className="mx-auto" />
          <span className="font-extended text-xs font-bold text-[#D1211E] tracking-widest uppercase block">
            ESCAPE THE ORDINARY
          </span>
          <h2 className="text-4xl sm:text-6xl font-condensed font-black uppercase">
            Order Your Custom Folio
          </h2>
          <p className="text-xs sm:text-sm font-mono text-neutral-400">
            Reach out directly to begin planning your next gathering with our executive team.
          </p>

          <form onSubmit={(e) => { e.preventDefault(); alert("Inquiry submitted in preview mode!"); }} className="p-8 bg-[#FBFBFA] text-black rounded-3xl space-y-4 text-left font-mono shadow-2xl">
            <input type="text" required placeholder="NAME / ORGANISATION" className="w-full bg-white border border-black/15 p-3 rounded-xl text-xs focus:outline-none focus:border-[#4076E6]" />
            <input type="email" required placeholder="EMAIL ADDRESS" className="w-full bg-white border border-black/15 p-3 rounded-xl text-xs focus:outline-none focus:border-[#4076E6]" />
            <textarea rows={3} placeholder="TELL US ABOUT YOUR EVENT OR PROJECT..." className="w-full bg-white border border-black/15 p-3 rounded-xl text-xs focus:outline-none focus:border-[#4076E6] resize-none" />
            <button type="submit" className="w-full py-4 rounded-xl bg-[#4076E6] text-white font-mono text-xs font-bold uppercase tracking-widest hover:bg-[#D1211E] transition-colors shadow-lg">
              Submit Folio Request [→]
            </button>
          </form>
        </div>
      </section>

      {/* 10. FOOTER */}
      <footer className="py-12 px-6 sm:px-8 border-t border-black/10 bg-white text-xs font-mono text-neutral-500 relative z-10">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <BrandLogo size="sm" />
          <p>© 2025 NXT LVL Monograph Gutter • Mauritius</p>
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

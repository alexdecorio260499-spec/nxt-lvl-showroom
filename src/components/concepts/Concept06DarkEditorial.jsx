import React from 'react';
import { ArrowRight, Sparkles, Star, CheckCircle, ShieldCheck } from 'lucide-react';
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

export default function Concept06DarkEditorial({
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
    <div className="min-h-screen bg-[#FAF7EE] text-[#1A1918] font-sans selection:bg-[#4076E6] selection:text-white overflow-x-hidden relative">
      {/* Background Architectural Mascot Silhouette */}
      <div className="fixed top-28 left-0 pointer-events-none z-0 opacity-15">
        <OversizedMascotWatermark size={650} color="#4076E6" opacity={0.12} />
      </div>

      {/* Top Studio Ribbon */}
      <div className="border-b border-black/10 py-2.5 px-6 flex items-center justify-between text-xs tracking-widest uppercase text-neutral-700 bg-[#F2EDE0] font-mono relative z-20">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#D1211E] animate-pulse" />
          <span className="font-bold">ASPECT ATELIER // NXT LVL CREATIVE DIRECTION</span>
          <span className="hidden sm:inline text-neutral-400">|</span>
          <span className="hidden sm:inline text-[#4076E6] font-bold">10-YEAR CELEBRATION</span>
        </div>
        <div className="flex items-center gap-4 text-[11px]">
          <span className="hidden md:inline">MAURITIUS (EST. 2014)</span>
          <span className="px-2 py-0.5 bg-black text-white rounded font-mono font-bold text-[10px]">
            CON 06
          </span>
        </div>
      </div>

      {/* 1. STICKY HEADER */}
      <header className="sticky top-16 z-40 bg-[#FAF7EE]/95 backdrop-blur-md border-b border-black/10 px-6 sm:px-8 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <BrandLogo size="lg" />

          <nav className="hidden lg:flex items-center space-x-10 text-xs font-mono font-bold tracking-wider uppercase text-neutral-800">
            <a href="#journeys" className="hover:text-[#4076E6] transition-colors">01 // Journeys</a>
            <a href="#pillars" className="hover:text-[#4076E6] transition-colors">02 // Pillars</a>
            <a href="#experiences" className="hover:text-[#4076E6] transition-colors">03 // Experiences</a>
            <a href="#services" className="hover:text-[#4076E6] transition-colors">04 // Services</a>
            <a href="#selected-work" className="hover:text-[#4076E6] transition-colors">05 // Selected Work</a>
          </nav>

          <div className="flex items-center gap-3">
            <EditorialStamp text="ASPECT ATELIER" number="06" className="hidden sm:inline-flex" />
            <a
              href="#contact"
              className="px-6 py-2.5 rounded-full bg-[#000000] text-white hover:bg-[#D1211E] transition-all text-xs tracking-widest uppercase font-mono font-bold shadow-[2px_2px_0px_#4076E6]"
            >
              Commission Atelier
            </a>
          </div>
        </div>
      </header>

      {/* 2. HERO SECTION — ASPECT ATELIER STUDIO COVER */}
      <section className="py-16 sm:py-24 px-6 sm:px-12 max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-black/15 text-xs font-mono font-bold text-[#D1211E] shadow-xs">
              <RadiatingSpikesBurst size={22} />
              <span>NXT LVL ATELIER // VOLUME 10</span>
            </div>

            <h1 className="text-5xl sm:text-7xl lg:text-8xl font-condensed font-black uppercase tracking-tight text-[#000000] leading-[0.92]">
              ASPECT ATELIER. <br />
              <span className="text-[#4076E6]">ESCAPING</span> THE ORDINARY.
            </h1>

            <p className="max-w-xl text-neutral-700 text-base sm:text-lg font-normal leading-relaxed font-sans">
              We design transformative events, high-fidelity soundscapes, and architectural scenography across Mauritius. Built for cultural visionaries who believe details make the legend.
            </p>

            <WavyArmDivider color="#D1211E" shadowColor="#4076E6" className="my-4" />

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <a
                href="#journeys"
                className="px-8 py-3.5 rounded-full bg-[#000000] text-white hover:bg-[#4076E6] transition-all text-xs tracking-widest uppercase font-mono font-bold flex items-center gap-2 shadow-[3px_3px_0px_#D1211E]"
              >
                <span>Select Your Journey</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
              <a
                href="#pillars"
                className="px-6 py-3.5 rounded-full bg-white border border-black/25 text-black hover:border-[#4076E6] transition-all text-xs tracking-widest uppercase font-mono font-bold"
              >
                The 4 Pillars
              </a>
            </div>

            {/* Atelier Manifesto Sub-badge */}
            <div className="pt-6 border-t border-black/10 flex items-center gap-4 text-xs font-mono text-neutral-600">
              <div className="flex -space-x-2">
                <span className="w-6 h-6 rounded-full bg-[#4076E6] border border-white flex items-center justify-center text-[10px] text-white font-bold">01</span>
                <span className="w-6 h-6 rounded-full bg-[#D1211E] border border-white flex items-center justify-center text-[10px] text-white font-bold">02</span>
                <span className="w-6 h-6 rounded-full bg-black border border-white flex items-center justify-center text-[10px] text-white font-bold">03</span>
              </div>
              <span>FOR PASSIONATE CREATORS, BY MAURITIAN PIONEERS.</span>
            </div>
          </div>

          {/* Right: Candid Atelier Photography with Circular Crescent Frame */}
          <div className="lg:col-span-5 relative">
            <div className="p-4 bg-white shadow-2xl rounded-3xl border border-black/15 relative">
              {/* Floating S-Mark Badge */}
              <div className="absolute -top-4 -left-4 z-20 bg-white p-2.5 rounded-2xl border border-black/15 shadow-md">
                <IntertwinedWavySMark size={32} />
              </div>

              {/* Inset Photo */}
              <div className="aspect-[4/5] rounded-2xl overflow-hidden relative border border-black/10">
                <img
                  src="/assets/photos/darkwoods_1.jpg"
                  alt="Aspect Studio Look"
                  className="w-full h-full object-cover filter contrast-105"
                  onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1000&q=80'; }}
                />

                {/* Signature Brand Red Crescent Arc Framing */}
                <div className="absolute -top-12 -right-12 w-48 h-48 rounded-full border-[18px] border-[#D1211E] pointer-events-none" />

                {/* Circular Constellation Eye Inset */}
                <div className="absolute bottom-4 right-4 w-20 h-20 rounded-full bg-[#4076E6] p-1 shadow-lg border-2 border-white flex items-center justify-center">
                  <ConcentricEyeTarget size={36} />
                </div>
              </div>

              <div className="mt-4 px-2 pb-2 flex items-center justify-between text-xs text-neutral-700 font-mono">
                <span>DARKWOODS SANCTUARY // CHAMAREL</span>
                <span className="text-[#D1211E] font-bold">NXT LVL 2024</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. ATELIER MANIFESTO */}
      <section className="py-20 px-6 sm:px-8 border-y border-black/10 bg-white relative z-10">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <ConcentricEyeTarget size={36} className="mx-auto" />
          <span className="font-extended text-[11px] font-bold text-[#4076E6] tracking-widest uppercase block">
            MORE THAN EVENTS. A NETWORK OF POSSIBILITIES.
          </span>
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-condensed font-black uppercase text-[#000000] leading-tight">
            "Behind every gathering is an intention to create something that outlasts the night."
          </h2>
          <p className="max-w-2xl mx-auto text-neutral-600 text-sm sm:text-base leading-relaxed font-sans font-normal">
            Founded ten years ago in Mauritius, NXT LVL exists to elevate the standard of gatherings. Operating across our 3 client journeys and 4 strategic pillars, we translate raw artistic vision into living culture.
          </p>
        </div>
      </section>

      {/* 4. THE 3 CLIENT JOURNEYS */}
      <div id="journeys">
        <ClientJourneysTrio variant="light" className="bg-[#FAF7EE] border-b border-black/10" />
      </div>

      {/* 5. THE 4 STRATEGIC BRAND PILLARS */}
      <div id="pillars">
        <BrandPillarsSection variant="light" className="bg-white border-b border-black/10" />
      </div>

      {/* 6. EXPERIENCES (Atelier Formats) */}
      <section id="experiences" className="py-20 px-6 sm:px-8 max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-12 border-b border-black/15 pb-4 gap-4">
          <div>
            <span className="text-xs font-mono text-[#D1211E] uppercase tracking-widest font-bold block mb-1">SECTION // 03</span>
            <h2 className="text-4xl sm:text-5xl font-condensed font-black uppercase text-[#000000]">Atelier Formats</h2>
          </div>
          <span className="font-mono text-xs text-neutral-500">DISTINCT SENSORY GATHERINGS</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              num: 'I',
              title: 'The DarkWoods',
              sub: 'Forest Electronic Sanctuary',
              desc: 'Our flagship wilderness festival. Tensile organic architecture, 3D spatial sound arrays, and deep international curation nestled in native Mauritian forestry.',
              tag: 'FESTIVAL',
              color: '#4076E6'
            },
            {
              num: 'II',
              title: 'Groovboat',
              sub: 'Oceanic Horizon Gatherings',
              desc: 'Sun-drenched maritime celebrations across crystalline Mauritian lagoons. Curated house music, marine scenography, and unmatched golden-hour euphoria.',
              tag: 'CATAMARAN',
              color: '#D1211E'
            },
            {
              num: 'III',
              title: 'Aspect Galas',
              sub: 'Haute Scenography Corporate',
              desc: 'Redefining corporate and luxury brand activations with architectural lighting, bespoke floral engineering, and cinematic dining environments.',
              tag: 'BRAND ACTIVATION',
              color: '#000000'
            },
            {
              num: 'IV',
              title: 'PURE Sessions',
              sub: 'Acoustic Underground Series',
              desc: 'Intimate audiophile sessions in warehouse spaces and secret garden courtyards. Handcrafted acoustics and zero compromises on sound clarity.',
              tag: 'CLUB RESIDENCY',
              color: '#4076E6'
            }
          ].map((exp, i) => (
            <div
              key={i}
              className="p-8 rounded-3xl bg-white border border-black/10 hover:border-black/30 hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
              style={{ borderTop: `4px solid ${exp.color}` }}
            >
              <div>
                <div className="flex justify-between items-center mb-4">
                  <span className="font-mono text-xs font-bold text-[#D1211E]">{exp.num}.</span>
                  <span className="font-mono text-[9px] uppercase px-2 py-0.5 rounded-full bg-black/5 text-neutral-700 font-bold">
                    {exp.tag}
                  </span>
                </div>
                <h3 className="text-2xl font-condensed font-black uppercase mb-1">{exp.title}</h3>
                <p className="text-xs font-mono text-[#4076E6] font-bold mb-3">{exp.sub}</p>
                <p className="text-xs text-neutral-600 leading-relaxed font-sans">{exp.desc}</p>
              </div>

              <div className="mt-8 pt-4 border-t border-black/10 flex items-center justify-between text-xs font-mono font-bold">
                <span className="text-[#000000]">INQUIRE FORMAT</span>
                <span className="text-lg">→</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 7. ATELIER SERVICES MATRIX */}
      <section id="services" className="py-20 px-6 sm:px-8 bg-[#F2EDE0] border-y border-black/10 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-12 border-b border-black/15 pb-4 gap-4">
            <div>
              <span className="text-xs font-mono text-[#4076E6] uppercase tracking-widest font-bold block mb-1">SECTION // 04</span>
              <h2 className="text-4xl sm:text-5xl font-condensed font-black uppercase text-[#000000]">Creative Service Matrix</h2>
            </div>
            <p className="text-xs font-mono text-neutral-600 max-w-sm">
              Modular production capabilities accessible across the Mauritian creative spectrum.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {BRAND_CONTENT.servicesCatalog.map((cat, i) => (
              <div key={i} className="p-6 bg-white rounded-2xl border border-black/10 space-y-4 hover:shadow-md transition-all">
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
            <span className="text-xs font-mono text-[#D1211E] uppercase tracking-widest font-bold block mb-1">SECTION // 05</span>
            <h2 className="text-4xl sm:text-5xl font-condensed font-black uppercase text-[#000000]">Recent Atelier Projects</h2>
          </div>
          <span className="font-mono text-xs text-neutral-500">EXEMPLARY WORK IN MAURITIUS</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {BRAND_CONTENT.projects.slice(0, 3).map((p) => (
            <div key={p.id} className="bg-white rounded-3xl p-4 border border-black/10 space-y-4 hover:shadow-xl transition-all">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden relative group">
                <img 
                  src={p.image} 
                  alt={p.title} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
                  onError={(e) => { e.target.src = p.fallbackImage; }} 
                />
                <div className="absolute top-3 right-3 bg-black/80 text-white font-mono text-[10px] px-2 py-0.5 rounded">
                  {p.year}
                </div>
              </div>
              <div className="flex justify-between items-center text-xs font-mono text-neutral-500">
                <span className="text-[#4076E6] font-bold">{p.location}</span>
                <span>{p.category}</span>
              </div>
              <h3 className="text-2xl font-condensed font-black uppercase text-black">{p.title}</h3>
              <p className="text-xs text-neutral-600 font-sans leading-relaxed">{p.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 9. COMMISSION SECTION / CONTACT */}
      <section id="contact" className="py-24 px-6 sm:px-8 bg-[#000000] text-white text-center relative z-10">
        <div className="max-w-2xl mx-auto space-y-6">
          <RadiatingSpikesBurst size={48} className="mx-auto" />
          <span className="font-extended text-xs font-bold text-[#D1211E] tracking-widest uppercase block">
            ESCAPE THE ORDINARY
          </span>
          <h2 className="text-4xl sm:text-6xl font-condensed font-black uppercase">
            Commission The Atelier
          </h2>
          <p className="text-xs sm:text-sm font-mono text-neutral-400">
            Reach out directly to begin curating your next festival, private retreat, or brand production.
          </p>

          <form onSubmit={(e) => { e.preventDefault(); alert("Inquiry submitted in preview mode!"); }} className="p-8 bg-[#FAF7EE] text-black rounded-3xl space-y-4 text-left font-mono shadow-2xl">
            <input type="text" required placeholder="NAME / COMPANY" className="w-full bg-white border border-black/15 p-3 rounded-xl text-xs focus:outline-none focus:border-[#4076E6]" />
            <input type="email" required placeholder="EMAIL ADDRESS" className="w-full bg-white border border-black/15 p-3 rounded-xl text-xs focus:outline-none focus:border-[#4076E6]" />
            <textarea rows={3} placeholder="TELL US ABOUT YOUR VISION OR PROJECT..." className="w-full bg-white border border-black/15 p-3 rounded-xl text-xs focus:outline-none focus:border-[#4076E6] resize-none" />
            <button type="submit" className="w-full py-4 rounded-xl bg-[#4076E6] text-white font-mono text-xs font-bold uppercase tracking-widest hover:bg-[#D1211E] transition-colors shadow-lg">
              Submit Atelier Inquiry [→]
            </button>
          </form>
        </div>
      </section>

      {/* 10. FOOTER */}
      <footer className="py-12 px-6 sm:px-8 border-t border-black/10 bg-white text-xs font-mono text-neutral-500 relative z-10">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <BrandLogo size="sm" />
          <p>© 2025 Aspect Atelier • NXT LVL Mauritius</p>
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

import React from 'react';
import { ArrowRight, Sparkles, Star, Zap, Volume2 } from 'lucide-react';
import BrandLogo, { BrandFullLockup } from '../brand/BrandLogo.jsx';
import { 
  WavyArmDivider, 
  RadiatingSpikesBurst, 
  ConcentricEyeTarget, 
  EditorialStamp,
  IntertwinedWavySMark,
  ConstellationNodeGraph,
  OversizedMascotWatermark,
  ClientJourneysTrio,
  BrandPillarsSection
} from '../brand/BrandMotifs.jsx';
import ConceptBottomCTA from '../common/ConceptBottomCTA.jsx';
import { BRAND_CONTENT } from '../../data/brandContent.js';

export default function Concept04InteractiveDynamic({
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
    <div className="min-h-screen bg-[#F5F7FC] text-[#000000] font-sans selection:bg-[#4076E6] selection:text-white overflow-x-hidden relative">
      {/* Top Banner */}
      <div className="bg-[#4076E6] text-white py-2 px-6 flex items-center justify-between text-xs font-mono uppercase tracking-widest font-bold">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#D1211E] animate-ping" />
          <span>BOLD • BRAVE • BRILLIANT // NXT LVL MAURITIUS • EDITION 10</span>
        </div>
        <div className="hidden sm:flex gap-4">
          <span>VOLUME X // 2016 – 2026</span>
          <span className="text-[#D1211E] bg-white px-2 py-0.5 rounded text-[10px]">ESCAPE THE ORDINARY</span>
        </div>
      </div>

      {/* 1. NAVIGATION */}
      <header className="sticky top-16 z-40 bg-white/95 backdrop-blur-md border-b-2 border-[#4076E6]/20 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <BrandLogo size="lg" />

          <nav className="hidden lg:flex items-center space-x-8 text-xs font-extended font-bold uppercase tracking-wider">
            <a href="#journeys" className="hover:text-[#4076E6]">01. Journeys</a>
            <a href="#pillars" className="hover:text-[#4076E6]">02. Pillars</a>
            <a href="#experiences" className="hover:text-[#4076E6]">03. Experiences</a>
            <a href="#services" className="hover:text-[#4076E6]">04. Services</a>
            <a href="#ecosystem" className="hover:text-[#4076E6]">05. Ecosystem</a>
          </nav>

          <a
            href="#contact"
            className="px-6 py-2.5 rounded-full bg-[#D1211E] text-white text-xs font-extended font-bold uppercase tracking-wider hover:bg-[#b01815] transition-colors shadow-md"
          >
            Launch Project
          </a>
        </div>
      </header>

      {/* 2. HERO SECTION — STACKED CONDENSED POSTER */}
      <section className="p-4 sm:p-8 max-w-7xl mx-auto relative">
        {/* Subtle Watermark */}
        <div className="absolute right-0 top-10 pointer-events-none opacity-5">
          <OversizedMascotWatermark size={550} color="#D1211E" />
        </div>

        <div className="rounded-3xl bg-white border-4 border-black p-6 sm:p-14 shadow-2xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative overflow-hidden">
          <div className="lg:col-span-8 space-y-6 relative z-10">
            <div className="flex items-center gap-2">
              <RadiatingSpikesBurst size={36} />
              <span className="font-mono text-xs text-[#4076E6] uppercase font-bold tracking-widest">
                POSTER MANIFESTO // 10 YEARS OF EXTRAORDINARY
              </span>
            </div>

            {/* Giant Stacked Typography */}
            <h1 className="text-6xl sm:text-8xl lg:text-9xl font-black font-condensed uppercase tracking-tight text-[#000000] leading-[0.84]">
              BOLD. <br />
              <span className="text-[#4076E6]">BRAVE.</span> <br />
              <span className="text-[#D1211E]">BRILLIANT.</span>
            </h1>

            <p className="max-w-xl text-neutral-700 text-base sm:text-lg font-normal leading-relaxed font-sans">
              More than events. A network of possibilities. We design monumental festivals, high-octane club sessions, and 360° creative productions that leave no doubt: this is NXT LVL.
            </p>

            <WavyArmDivider color="#4076E6" shadowColor="#D1211E" strokeWidth={3.5} withShadow={true} />

            <div className="pt-2 flex flex-wrap gap-4 items-center">
              <a
                href="#journeys"
                className="px-8 py-4 rounded-full bg-[#4076E6] hover:bg-[#2866d6] text-white font-extended font-bold text-xs uppercase tracking-wider transition-all shadow-md flex items-center gap-2"
              >
                <span>Select Your Journey</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <EditorialStamp text="FEARLESS DESIGN" number="04" />
            </div>
          </div>

          {/* Right: Floating Candid Polaroid Insets with Red Crescent Cutout */}
          <div className="lg:col-span-4 space-y-4 relative z-10">
            <div className="p-3 bg-[#FAF9F6] border-2 border-black rounded-3xl shadow-xl transform rotate-2 hover:rotate-0 transition-transform relative overflow-hidden">
              <div className="aspect-[4/5] rounded-2xl overflow-hidden bg-neutral-900 relative">
                <img
                  src="/assets/photos/darkwoods_1.jpg"
                  alt="Festival Atmosphere"
                  className="w-full h-full object-cover filter contrast-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <span className="absolute bottom-3 left-3 px-3 py-1 bg-[#D1211E] text-white font-mono text-[10px] font-bold rounded">
                  CHAMAREL // 2,500 GUESTS
                </span>
              </div>
            </div>

            <div className="p-4 bg-white border-2 border-black rounded-2xl flex items-center justify-between shadow-md">
              <div className="flex items-center gap-3">
                <ConcentricEyeTarget size={28} />
                <div>
                  <span className="font-condensed font-black text-sm uppercase block">CURATED ROSTER</span>
                  <span className="font-mono text-[10px] text-neutral-500">120+ Vetted Talents</span>
                </div>
              </div>
              <span className="w-2.5 h-2.5 rounded-full bg-[#4076E6] animate-pulse" />
            </div>
          </div>
        </div>
      </section>

      {/* 3. THREE CLIENT JOURNEYS */}
      <div id="journeys">
        <ClientJourneysTrio variant="light" />
      </div>

      {/* 4. FOUR STRATEGIC BRAND PILLARS */}
      <div id="pillars">
        <BrandPillarsSection variant="light" />
      </div>

      {/* 5. EXPERIENCES SHOWCASE */}
      <section id="experiences" className="py-20 px-6 bg-white border-y-2 border-black/10">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-[#D1211E] font-bold block mb-1">
                // PILLAR 03 — EXPERIENCES
              </span>
              <h2 className="text-4xl sm:text-6xl font-black font-condensed uppercase tracking-tight text-[#000000]">
                UNCOMPROMISING FORMATS
              </h2>
            </div>
            <span className="text-xs font-mono text-neutral-500 font-bold">2016 – 2026 ARCHIVE</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {(BRAND_CONTENT.experiencePillars || [
              { title: 'The DarkWoods Festival', capacity: '2,500 GUESTS', desc: 'Chamarel native forest open-air electronic gathering with custom organic stage architecture.' },
              { title: 'PURE Mauritius', capacity: '1,200 GUESTS', desc: 'Benchmark series of refined boutique club sessions showcasing cutting-edge international underground selectors.' },
              { title: 'Groovboat Lagoon Sessions', capacity: '350 GUESTS', desc: 'Intimate boutique catamaran voyages across turquoise Mauritian lagoons.' },
              { title: 'Corporate & Luxury Summits', capacity: '500+ GUESTS', desc: 'High-end institutional galas, luxury brand activations, and immersive milestone experiences.' }
            ]).map((p, idx) => (
              <div key={idx} className="p-6 rounded-3xl bg-[#F5F7FC] border-2 border-black/10 hover:border-[#4076E6] transition-all hover:shadow-xl flex flex-col justify-between group">
                <div>
                  <div className="flex items-center justify-between mb-4 pb-2 border-b border-black/10">
                    <span className="font-mono text-xs font-bold text-[#D1211E]">0{idx + 1}</span>
                    <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-[#4076E6] text-white font-bold">
                      {p.capacity}
                    </span>
                  </div>
                  <h3 className="text-2xl font-black font-condensed uppercase text-[#000000] mb-3 group-hover:text-[#4076E6] transition-colors">
                    {p.title}
                  </h3>
                  <p className="text-xs text-neutral-600 leading-relaxed font-sans mb-4">
                    {p.desc}
                  </p>
                </div>
                <div className="pt-4 border-t border-black/10 flex items-center justify-between text-xs font-bold font-extended text-[#4076E6]">
                  <span>DISCOVER FORMAT</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. ECOSYSTEM (THE MYCÉLIUM NETWORK) */}
      <section id="ecosystem" className="py-20 px-6 max-w-7xl mx-auto">
        <div className="rounded-3xl bg-black text-white p-8 sm:p-14 relative overflow-hidden shadow-2xl border-4 border-black">
          <div className="absolute inset-0 opacity-20 pointer-events-none">
            <ConstellationNodeGraph color="#4076E6" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            <div className="lg:col-span-8 space-y-4">
              <span className="font-mono text-xs text-[#4076E6] font-bold uppercase block">
                PILLAR 01 // THE ECOSYSTEM
              </span>
              <h2 className="text-4xl sm:text-6xl font-black font-condensed uppercase tracking-tight">
                ONE NETWORK. ENDLESS POSSIBILITIES.
              </h2>
              <p className="text-neutral-300 text-sm font-sans leading-relaxed max-w-2xl font-light">
                An interconnected guild of sound engineers, scenographers, light programmers, local artisans, mixologists, and world-class DJs collaborating on ambitious visions.
              </p>
              <div className="pt-2 flex gap-4">
                <a
                  href="#contact"
                  className="px-6 py-3 rounded-full bg-[#D1211E] hover:bg-[#b01815] text-white font-extended font-bold text-xs uppercase tracking-wider transition-all shadow-md"
                >
                  Join The Creative Network
                </a>
              </div>
            </div>

            <div className="lg:col-span-4 p-8 bg-white/5 rounded-3xl border border-white/20 text-center space-y-3 backdrop-blur-sm">
              <IntertwinedWavySMark size={36} className="mx-auto" />
              <span className="text-6xl font-black font-condensed text-white block">120+</span>
              <span className="text-xs font-mono font-bold text-[#4076E6] uppercase">CONNECTED CREATIVES</span>
            </div>
          </div>
        </div>
      </section>

      {/* 7. CONTACT / INQUIRY */}
      <section id="contact" className="py-20 px-6 bg-[#4076E6] text-white relative overflow-hidden">
        <div className="max-w-3xl mx-auto text-center space-y-6 relative z-10">
          <BrandFullLockup maxHeight="h-20" />
          <h2 className="text-4xl sm:text-6xl font-black font-condensed uppercase tracking-tight">
            ESCAPE THE ORDINARY WITH US
          </h2>
          <p className="text-white/90 text-sm max-w-lg mx-auto font-sans">
            Whether you want to curate a festival, access ecosystem services, or join our talent roster, we're ready.
          </p>

          <form onSubmit={(e) => { e.preventDefault(); alert("Inquiry submitted!"); }} className="p-8 rounded-3xl bg-white text-black space-y-4 text-left shadow-2xl border-2 border-black">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input type="text" required placeholder="Your Name" className="w-full bg-[#FAF9F6] border border-black/15 rounded-xl p-3 text-xs focus:outline-none focus:border-[#4076E6]" />
              <input type="email" required placeholder="Email Address" className="w-full bg-[#FAF9F6] border border-black/15 rounded-xl p-3 text-xs focus:outline-none focus:border-[#4076E6]" />
            </div>
            <select className="w-full bg-[#FAF9F6] border border-black/15 rounded-xl p-3 text-xs focus:outline-none focus:border-[#4076E6]">
              <option>Select Your Journey: I Want to Organise an Event</option>
              <option>Select Your Journey: I Need a Creative/Technical Service</option>
              <option>Select Your Journey: I Want to Offer My Services (Talent/Roster)</option>
            </select>
            <textarea rows={3} placeholder="Project scale, date, and goals..." className="w-full bg-[#FAF9F6] border border-black/15 rounded-xl p-3 text-xs focus:outline-none focus:border-[#4076E6] resize-none" />
            <button type="submit" className="w-full py-4 rounded-xl bg-[#D1211E] hover:bg-[#b01815] text-white font-extended font-bold text-xs uppercase tracking-wider transition-all shadow-md">
              Send Project Brief
            </button>
          </form>
        </div>
      </section>

      {/* 8. FOOTER WITH WAVY ARM PATTERN */}
      <footer className="py-12 px-6 border-t-2 border-black/10 bg-white text-xs font-mono text-neutral-600">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <BrandLogo size="md" />
          <p>© 2026 NXT LVL Mauritius • BOLD BRAVE BRILLIANT • Escape The Ordinary</p>
          <div className="flex flex-wrap justify-center gap-4 font-bold">
            <span className="text-[#4076E6]">01 ECOSYSTEM</span>
            <span className="text-[#D1211E]">02 TALENT</span>
            <span className="text-[#4076E6]">03 EXPERIENCE</span>
            <span className="text-black">04 OUR WAY</span>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-6 pt-4 border-t border-black/10 flex justify-center">
          <WavyArmDivider color="#4076E6" shadowColor="#D1211E" strokeWidth={2.5} withShadow={true} />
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
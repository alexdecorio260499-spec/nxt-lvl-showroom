import React from 'react';
import { ArrowRight, Grid as GridIcon, Compass, Sparkles, Layers } from 'lucide-react';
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

export default function Concept03TropicalLifestyle({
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
      {/* Top Gallery Header */}
      <div className="border-b-2 border-black py-2 px-6 flex items-center justify-between text-xs font-mono uppercase bg-[#FAF9F6]">
        <div className="flex items-center gap-3">
          <span className="w-2.5 h-2.5 bg-[#4076E6]" />
          <span className="font-bold">MODULAR WINDOWS // ART APERTURES • EDITION 10</span>
        </div>
        <div className="hidden sm:flex gap-6 text-neutral-600">
          <span>CURATED BY NXT LVL</span>
          <span>MAURITIUS 2016–2026</span>
          <span className="text-[#D1211E] font-bold">ESCAPE THE ORDINARY</span>
        </div>
      </div>

      {/* 1. NAVIGATION */}
      <header className="sticky top-16 z-40 bg-white/95 backdrop-blur-md border-b-2 border-black px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <BrandLogo size="lg" />

          <nav className="hidden lg:flex items-center space-x-8 text-xs font-bold uppercase tracking-wider font-mono">
            <a href="#journeys" className="hover:text-[#4076E6]">[01_JOURNEYS]</a>
            <a href="#pillars" className="hover:text-[#4076E6]">[02_PILLARS]</a>
            <a href="#experiences" className="hover:text-[#4076E6]">[03_WINDOWS]</a>
            <a href="#services" className="hover:text-[#4076E6]">[04_SERVICES]</a>
            <a href="#ecosystem" className="hover:text-[#4076E6]">[05_MYCELIUM]</a>
          </nav>

          <a
            href="#contact"
            className="px-6 py-2.5 bg-black text-white text-xs font-bold uppercase tracking-widest hover:bg-[#4076E6] transition-colors shadow-[2px_2px_0px_#D1211E]"
          >
            Commission Project
          </a>
        </div>
      </header>

      {/* 2. HERO SECTION — THE MODULAR WINDOW GRID */}
      <section className="py-16 px-6 max-w-7xl mx-auto relative">
        {/* Subtle Watermark */}
        <div className="absolute right-10 top-0 pointer-events-none opacity-5">
          <OversizedMascotWatermark size={500} color="#4076E6" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-2 border-2 border-black px-3 py-1 text-xs font-mono font-bold bg-[#FAF9F6]">
              <RadiatingSpikesBurst size={28} />
              <span>APERTURE // 01 • CURATION</span>
            </div>

            <h1 className="text-5xl sm:text-7xl font-black font-condensed uppercase tracking-tight text-[#000000] leading-[0.92]">
              FRAMING THE <br />
              <span className="text-[#4076E6]">EXTRA-</span> <br />
              <span className="text-[#D1211E]">ORDINARY.</span>
            </h1>

            <p className="text-neutral-700 text-base leading-relaxed font-normal font-sans">
              More than events. A network of possibilities. By slicing conventional formats into modular experiences of sound, light, and architecture, we transform space into living Mauritian art.
            </p>

            <WavyArmDivider color="#4076E6" shadowColor="#D1211E" strokeWidth={3} withShadow={true} />

            <div className="pt-2 flex gap-4 items-center">
              <a
                href="#journeys"
                className="px-8 py-3.5 bg-black text-white font-mono text-xs font-bold uppercase tracking-widest hover:bg-[#4076E6] transition-colors shadow-[4px_4px_0px_#D1211E]"
              >
                Explore 3 Journeys [→]
              </a>
              <EditorialStamp text="MODULAR GRID" number="03" />
            </div>
          </div>

          {/* 3x3 Modular Photo Window Frame */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-3 gap-2.5 border-4 border-black p-3 bg-black shadow-[8px_8px_0px_0px_#4076E6]">
              {[
                { img: '/assets/photos/darkwoods_1.jpg', tag: 'CHAMAREL' },
                { img: '/assets/photos/nxt_level_82038233_10221311332634836_4948017794911305728_o.jpg', tag: 'TALENT' },
                { img: '/assets/photos/darkwoods_2.jpg', tag: 'SANCTUARY' },
                { img: '/assets/photos/nxt_level_18254459_1504199362926543_1146798206_n.jpg', tag: 'MYCELIUM' },
                { img: '/assets/photos/darkwoods_3.jpg', tag: 'SCENIC' },
                { img: '/assets/photos/nxt_level_imp.jpg', tag: 'LIVE BRASS' },
              ].map((panel, idx) => (
                <div key={idx} className="aspect-square bg-neutral-900 overflow-hidden relative group border border-white/20">
                  <img
                    src={panel.img}
                    alt={panel.tag}
                    className="w-full h-full object-cover filter grayscale contrast-125 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-80" />
                  <span className="absolute bottom-2 left-2 text-[9px] font-mono font-bold text-white uppercase bg-black/60 px-1.5 py-0.5 rounded">
                    {panel.tag}
                  </span>
                </div>
              ))}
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

      {/* 5. CAPABILITIES & EXPERIENCES */}
      <section id="experiences" className="py-20 px-6 bg-[#FAF9F6] border-y-2 border-black">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-[#D1211E] font-bold block mb-1">
                // PILLAR 03 — EXPERIENTIAL FORMATS
              </span>
              <h2 className="text-4xl sm:text-6xl font-black font-condensed uppercase tracking-tight text-[#000000]">
                MODULAR EXPERIENCES
              </h2>
            </div>
            <span className="text-xs font-mono text-neutral-500 font-bold">CURATED FORMATS [01–04]</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {(BRAND_CONTENT.experiencePillars || [
              { title: 'The DarkWoods Festival', capacity: '2,500 GUESTS', desc: 'Chamarel native forest open-air electronic gathering with custom organic stage architecture.' },
              { title: 'PURE Mauritius', capacity: '1,200 GUESTS', desc: 'Benchmark series of refined boutique club sessions showcasing cutting-edge international underground selectors.' },
              { title: 'Groovboat Lagoon Sessions', capacity: '350 GUESTS', desc: 'Intimate boutique catamaran voyages across turquoise Mauritian lagoons.' },
              { title: 'Corporate & Luxury Summits', capacity: '500+ GUESTS', desc: 'High-end institutional galas, luxury brand activations, and immersive milestone experiences.' }
            ]).map((p, idx) => (
              <div key={idx} className="border-2 border-black p-6 bg-white shadow-[4px_4px_0px_#000000] flex flex-col justify-between group hover:shadow-[6px_6px_0px_#4076E6] transition-all">
                <div>
                  <div className="flex items-center justify-between mb-4 pb-2 border-b-2 border-black">
                    <span className="font-mono text-xs font-bold text-[#D1211E]">0{idx + 1}</span>
                    <span className="text-[10px] font-mono uppercase px-2 py-0.5 bg-black text-white font-bold">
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
                <div className="pt-4 border-t border-black/10 flex items-center justify-between text-xs font-mono font-bold text-[#4076E6]">
                  <span>DISCOVER WINDOW</span>
                  <span>→</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. ECOSYSTEM (THE MYCÉLIUM APERTURE) */}
      <section id="ecosystem" className="py-20 px-6 max-w-7xl mx-auto">
        <div className="border-4 border-black p-8 sm:p-14 bg-black text-white relative overflow-hidden shadow-[8px_8px_0px_#D1211E]">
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
                  className="px-6 py-3 bg-[#D1211E] hover:bg-[#b01815] text-white font-mono text-xs font-bold uppercase tracking-widest transition-colors shadow-md"
                >
                  Join The Creative Guild [→]
                </a>
              </div>
            </div>

            <div className="lg:col-span-4 border-2 border-white/20 p-6 bg-white/5 text-center space-y-2 backdrop-blur-sm">
              <IntertwinedWavySMark size={36} className="mx-auto mb-2" />
              <span className="text-6xl font-black font-condensed text-white block">120+</span>
              <span className="text-xs font-mono font-bold text-[#4076E6] uppercase">CONNECTED CREATIVES</span>
            </div>
          </div>
        </div>
      </section>

      {/* 7. CONTACT / INQUIRY */}
      <section id="contact" className="py-20 px-6 bg-[#FAF9F6] border-t-2 border-black">
        <div className="max-w-3xl mx-auto space-y-8">
          <div className="text-center space-y-3">
            <BrandFullLockup maxHeight="h-20" />
            <h2 className="text-4xl sm:text-6xl font-black font-condensed uppercase text-[#000000]">
              COMMISSION A PROJECT
            </h2>
            <p className="text-neutral-600 text-sm font-sans max-w-md mx-auto">
              Select your journey and tell Ryan and the NXT LVL team about your intended project scope.
            </p>
          </div>

          <form onSubmit={(e) => { e.preventDefault(); alert("Project inquiry registered!"); }} className="p-8 border-4 border-black bg-white shadow-[6px_6px_0px_#4076E6] space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 font-mono text-xs">
              <input type="text" required placeholder="Full Name" className="border-2 border-black p-3 focus:outline-none focus:border-[#4076E6]" />
              <input type="email" required placeholder="Email Address" className="border-2 border-black p-3 focus:outline-none focus:border-[#4076E6]" />
            </div>
            <select className="w-full border-2 border-black p-3 font-mono text-xs focus:outline-none focus:border-[#4076E6]">
              <option>Journey 01: Organise an Event (Full Production)</option>
              <option>Journey 02: Access Creative / Technical Services</option>
              <option>Journey 03: Register on Creative Roster (Talent)</option>
            </select>
            <textarea rows={3} placeholder="Project scale, proposed dates, and creative brief..." className="w-full border-2 border-black p-3 font-mono text-xs focus:outline-none focus:border-[#4076E6]" />
            <button type="submit" className="w-full py-4 bg-black text-white hover:bg-[#D1211E] font-mono text-xs font-bold uppercase tracking-widest transition-colors shadow-[2px_2px_0px_#4076E6]">
              SEND PROJECT DOSSIER [→]
            </button>
          </form>
        </div>
      </section>

      {/* 8. FOOTER WITH WAVY ARM PATTERN */}
      <footer className="py-12 px-6 border-t-2 border-black bg-white text-xs font-mono text-neutral-600">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <BrandLogo size="md" />
          <p>© 2026 NXT LVL Mauritius • MODULAR APERTURES • Escape The Ordinary</p>
          <div className="flex flex-wrap justify-center gap-4 font-bold">
            <span className="text-[#4076E6]">01 ECOSYSTEM</span>
            <span className="text-[#D1211E]">02 TALENT</span>
            <span className="text-[#4076E6]">03 EXPERIENCE</span>
            <span className="text-black">04 WAY</span>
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
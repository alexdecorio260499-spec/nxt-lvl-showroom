import React from 'react';
import { ArrowRight, Compass, BarChart3, Layers, Check } from 'lucide-react';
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

export default function Concept02MinimalElegant({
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
    <div className="min-h-screen bg-[#FAF7F2] text-[#000000] font-instrument selection:bg-[#D1211E] selection:text-white overflow-x-hidden relative">
      {/* Swiss Infographic Header */}
      <div className="border-b border-black/15 py-2 px-8 flex items-center justify-between text-[11px] font-mono tracking-widest uppercase text-neutral-600 bg-[#F4EFE6]">
        <div className="flex items-center gap-3">
          <ConcentricEyeTarget size={16} />
          <span>SWISS MONOGRAPH // EDITION X (2016 – 2026)</span>
        </div>
        <div className="hidden sm:flex gap-6">
          <span>PORT LOUIS • TAMARIN</span>
          <span>GRID: 12-COL BASELINE</span>
          <span className="text-[#4076E6] font-bold">ESCAPE THE ORDINARY</span>
        </div>
      </div>

      {/* 1. NAVIGATION */}
      <header className="sticky top-16 z-40 bg-[#FAF7F2]/95 backdrop-blur-md border-b-2 border-black/15 px-8 py-5">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <BrandLogo size="lg" />

          <nav className="hidden lg:flex items-center space-x-10 text-xs font-mono uppercase tracking-wider text-neutral-700 font-bold">
            <a href="#journeys" className="hover:text-[#4076E6] transition-colors">01.0 // JOURNEYS</a>
            <a href="#pillars" className="hover:text-[#4076E6] transition-colors">02.0 // PILLARS</a>
            <a href="#experiences" className="hover:text-[#4076E6] transition-colors">03.0 // EXPERIENCES</a>
            <a href="#services" className="hover:text-[#4076E6] transition-colors">04.0 // SERVICES</a>
            <a href="#ecosystem" className="hover:text-[#4076E6] transition-colors">05.0 // ECOSYSTEM</a>
          </nav>

          <a
            href="#contact"
            className="px-6 py-2.5 bg-[#000000] text-white text-xs font-mono uppercase tracking-widest hover:bg-[#4076E6] transition-colors shadow-[2px_2px_0px_#D1211E]"
          >
            Commission Intake [→]
          </a>
        </div>
      </header>

      {/* 2. HERO SECTION — SWISS INFOGRAPHIC SPREAD */}
      <section className="py-20 px-8 max-w-7xl mx-auto relative">
        {/* Subtle Watermark */}
        <div className="absolute right-0 top-10 pointer-events-none opacity-5">
          <OversizedMascotWatermark size={520} color="#000000" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start relative z-10">
          {/* Left Column: Giant Stat & Editorial Text */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center gap-3 border-b-2 border-black pb-3">
              <span className="font-mono text-xs text-[#D1211E] font-bold">FIG 1.0 // THE 10-YEAR REPORT</span>
              <span className="text-neutral-400">•</span>
              <span className="font-mono text-xs text-neutral-600">MAURITIUS CREATIVE SECTOR</span>
            </div>

            <div className="flex items-baseline gap-4">
              <span className="text-8xl sm:text-9xl font-black font-condensed tracking-tighter text-[#000000] leading-none">
                10<span className="text-[#4076E6] text-6xl font-mono">YRS</span>
              </span>
              <div className="border-l-4 border-[#D1211E] pl-4">
                <span className="text-xs font-mono uppercase font-bold text-neutral-800 block tracking-widest">A DECADE OF</span>
                <span className="text-base font-condensed font-black uppercase text-[#D1211E] block">ESCAPING THE ORDINARY</span>
              </div>
            </div>

            <h1 className="text-4xl sm:text-6xl font-black font-condensed tracking-tight text-[#000000] leading-[0.94] uppercase">
              MORE THAN EVENTS. A NETWORK OF POSSIBILITIES.
            </h1>

            <p className="text-neutral-700 text-base leading-relaxed max-w-xl font-normal font-sans">
              NXT LVL functions as an integrated creative and production engine. Over a decade, we have generated more than 450 cultural milestones, gathering over 85,000 attendees across our island.
            </p>

            {/* Swiss Red-Line Wavy Divider */}
            <WavyArmDivider color="#D1211E" shadowColor="#4076E6" strokeWidth={3} withShadow={true} />

            <div className="pt-2 flex flex-wrap gap-4 items-center">
              <a
                href="#journeys"
                className="px-8 py-3.5 bg-[#4076E6] text-white font-mono text-xs font-bold uppercase tracking-wider hover:bg-[#2866d6] transition-colors"
              >
                Inspect 3 Client Journeys [→]
              </a>
              <EditorialStamp text="SWISS SPECIFIED" number="2026" />
            </div>
          </div>

          {/* Right Column: High-Density Infographic Block */}
          <div className="lg:col-span-5 space-y-4">
            <div className="border-2 border-black p-6 bg-white shadow-[6px_6px_0px_#4076E6] space-y-6">
              <div className="flex items-center justify-between border-b-2 border-black/10 pb-3">
                <RadiatingSpikesBurst size={36} />
                <span className="font-mono text-xs uppercase text-neutral-500 font-bold">NXT LVL CORE METRICS</span>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="border-b border-black/10 pb-3">
                  <span className="text-5xl font-black font-condensed text-[#4076E6] block">450+</span>
                  <span className="text-[11px] font-mono text-neutral-600 uppercase">Events & Gigs Delivered</span>
                </div>
                <div className="border-b border-black/10 pb-3">
                  <span className="text-5xl font-black font-condensed text-[#D1211E] block">85K+</span>
                  <span className="text-[11px] font-mono text-neutral-600 uppercase">Community Gathered</span>
                </div>
                <div>
                  <span className="text-5xl font-black font-condensed text-[#000000] block">120+</span>
                  <span className="text-[11px] font-mono text-neutral-600 uppercase">Mycélium Creatives</span>
                </div>
                <div>
                  <span className="text-5xl font-black font-condensed text-[#4076E6] block">100%</span>
                  <span className="text-[11px] font-mono text-neutral-600 uppercase">Mauritian Roots</span>
                </div>
              </div>

              <div className="p-4 bg-[#FAF7F2] border border-black/10 text-xs font-mono space-y-1">
                <div className="flex justify-between">
                  <span className="text-neutral-500">HEADQUARTERS</span>
                  <span className="font-bold">TAMARIN / BLACK RIVER</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-500">COORDINATES</span>
                  <span className="font-bold">20.3484° S, 57.5522° E</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-500">OPERATING MODEL</span>
                  <span className="font-bold text-[#D1211E]">CURATION & PRODUCTION</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. THREE CLIENT JOURNEYS (SWISS TABLE & CARDS) */}
      <div id="journeys">
        <ClientJourneysTrio variant="paper" />
      </div>

      {/* 4. FOUR STRATEGIC BRAND PILLARS */}
      <div id="pillars">
        <BrandPillarsSection variant="light" />
      </div>

      {/* 5. CAPABILITIES TABLE & EXPERIENCES */}
      <section id="experiences" className="py-20 px-8 max-w-7xl mx-auto border-t-2 border-black/15">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
          <div>
            <span className="font-mono text-xs text-[#D1211E] uppercase font-bold block mb-1">
              DATA SECTION 03.0 // EXPERIENTIAL FORMATS
            </span>
            <h2 className="text-4xl sm:text-6xl font-black font-condensed uppercase text-[#000000]">
              FLAGSHIP PRODUCTION ARCHITECTURE
            </h2>
          </div>
          <span className="text-xs font-mono text-neutral-500 font-bold">SPEC: EVENT PROTOCOLS</span>
        </div>

        <div className="border-2 border-black bg-white overflow-hidden shadow-[6px_6px_0px_#000000]">
          <div className="divide-y-2 border-black">
            {[
              {
                code: 'EXP-01',
                title: 'DARKWOODS OPEN-AIR SANCTUARY',
                location: 'CHAMAREL NATIVE CANOPY',
                capacity: '2,500 GUESTS',
                format: 'MULTI-STAGE ELECTRONIC FESTIVAL',
                color: '#4076E6'
              },
              {
                code: 'EXP-02',
                title: 'GROOVBOAT LAGOON ODYSSEY',
                location: 'WEST COAST CATAMARANS',
                capacity: '350 GUESTS',
                format: 'BOUTIQUE FLOATING DAY SESSION',
                color: '#D1211E'
              },
              {
                code: 'EXP-03',
                title: 'BRAND & LUXURY SUMMIT IMMERSIONS',
                location: 'FIVE-STAR RESORTS & SECRET VENUES',
                capacity: '500+ VIPs',
                format: 'HIGH-IMPACT CORPORATE SPECTACLE',
                color: '#000000'
              },
              {
                code: 'EXP-04',
                title: 'PRIVATE ISLAND & ESTATE RETREATS',
                location: 'PRIVATE ISLETS & COASTAL VILLAS',
                capacity: '50–150 INVITÉS',
                format: 'BESPOKE SENSORY GATHERINGS',
                color: '#4076E6'
              }
            ].map((row, idx) => (
              <div key={idx} className="p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-[#FAF7F2] transition-colors">
                <div className="flex items-center gap-6">
                  <span className="font-mono text-xs font-bold px-2.5 py-1 bg-black text-white rounded">
                    {row.code}
                  </span>
                  <div>
                    <h3 className="text-2xl font-black font-condensed uppercase tracking-tight text-[#000000]">
                      {row.title}
                    </h3>
                    <span className="text-xs font-mono text-neutral-500 uppercase">{row.location}</span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-6 text-xs font-mono">
                  <span className="px-3 py-1 bg-black/5 font-bold">{row.capacity}</span>
                  <span className="text-neutral-600 hidden sm:inline">{row.format}</span>
                  <span className="w-3 h-3 rounded-full" style={{ backgroundColor: row.color }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. ECOSYSTEM (THE MYCÉLIUM GUILD) */}
      <section id="ecosystem" className="py-20 px-8 max-w-7xl mx-auto">
        <div className="border-4 border-black p-8 sm:p-12 bg-white relative overflow-hidden shadow-[8px_8px_0px_#4076E6]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <span className="font-mono text-xs text-[#4076E6] font-bold uppercase block">
                NETWORK MATRIX 04.0 // MYCÉLIUM ECOSYSTEM
              </span>
              <h2 className="text-4xl sm:text-6xl font-black font-condensed uppercase tracking-tight">
                120+ VERIFIED CREATIVE PRACTITIONERS
              </h2>
              <p className="text-neutral-700 text-sm font-sans leading-relaxed max-w-xl">
                We operate as a decentralized guild. Sound architects, stage engineers, light technicians, culinary masters, and visual pioneers united under one rigorous standard of delivery.
              </p>
              <div className="pt-2 flex gap-4">
                <a
                  href="#contact"
                  className="px-6 py-3 bg-black text-white font-mono text-xs font-bold uppercase tracking-widest hover:bg-[#D1211E] transition-colors"
                >
                  Apply For Guild Accreditation [→]
                </a>
              </div>
            </div>

            <div className="lg:col-span-4 border-2 border-black p-6 bg-[#FAF7F2] text-center space-y-2">
              <IntertwinedWavySMark size={36} className="mx-auto mb-2" />
              <span className="text-6xl font-black font-condensed text-[#000000] block">120+</span>
              <span className="text-xs font-mono font-bold text-[#4076E6] uppercase">VETTED TALENTS & SPACES</span>
            </div>
          </div>
        </div>
      </section>

      {/* 7. INTAKE & INQUIRY */}
      <section id="contact" className="py-20 px-8 bg-[#000000] text-white">
        <div className="max-w-4xl mx-auto space-y-8">
          <div className="border-b-2 border-white/20 pb-6 flex items-center justify-between">
            <div>
              <span className="font-mono text-xs text-[#D1211E] uppercase font-bold block mb-1">
                INTAKE FORM 05.0 // COMMISSIONS
              </span>
              <h2 className="text-4xl sm:text-6xl font-black font-condensed uppercase tracking-tight">
                INITIATE PROJECT COMMISSION
              </h2>
            </div>
            <RadiatingSpikesBurst size={44} />
          </div>

          <form onSubmit={(e) => { e.preventDefault(); alert("Commission intake submitted!"); }} className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-black font-mono text-xs">
            <div>
              <label className="text-white block mb-2 uppercase text-[10px] font-bold">01 // REPRESENTATIVE NAME</label>
              <input type="text" required placeholder="Full Name" className="w-full bg-white p-3 border-2 border-black focus:outline-none focus:border-[#4076E6]" />
            </div>
            <div>
              <label className="text-white block mb-2 uppercase text-[10px] font-bold">02 // CORPORATE / BRAND ENTITY</label>
              <input type="text" placeholder="Organization / Brand" className="w-full bg-white p-3 border-2 border-black focus:outline-none focus:border-[#4076E6]" />
            </div>
            <div className="sm:col-span-2">
              <label className="text-white block mb-2 uppercase text-[10px] font-bold">03 // INQUIRY JOURNEY TYPE</label>
              <select className="w-full bg-white p-3 border-2 border-black focus:outline-none focus:border-[#4076E6]">
                <option>Journey 01: Organise an Event (Full Production)</option>
                <option>Journey 02: Access Creative / Technical Services</option>
                <option>Journey 03: Register on Creative Roster (Talent)</option>
              </select>
            </div>
            <div className="sm:col-span-2">
              <label className="text-white block mb-2 uppercase text-[10px] font-bold">04 // SCOPE & SCALE SPECIFICATION</label>
              <textarea rows={3} placeholder="Dates, capacity, aesthetic expectations..." className="w-full bg-white p-3 border-2 border-black focus:outline-none focus:border-[#4076E6]" />
            </div>
            <button type="submit" className="sm:col-span-2 py-4 bg-[#D1211E] hover:bg-[#b01815] text-white font-bold text-xs uppercase tracking-widest transition-colors shadow-[4px_4px_0px_#4076E6]">
              SUBMIT SPECIFICATION DOSSIER [→]
            </button>
          </form>
        </div>
      </section>

      {/* 8. FOOTER WITH WAVY ARM PATTERN */}
      <footer className="py-12 px-8 border-t-2 border-black bg-[#FAF7F2] text-xs font-mono text-neutral-600">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
          <BrandLogo size="md" />
          <p>© 2026 NXT LVL • SWISS MONOGRAPH EDITION • 20.3484° S, 57.5522° E</p>
          <div className="flex gap-4 font-bold">
            <span className="text-[#4076E6]">01 ECOSYSTEM</span>
            <span className="text-[#D1211E]">02 TALENT</span>
            <span className="text-[#4076E6]">03 EXPERIENCE</span>
            <span className="text-black">04 WAY</span>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-6 pt-4 border-t border-black/10 flex justify-center">
          <WavyArmDivider color="#000000" shadowColor="#D1211E" strokeWidth={2.5} withShadow={true} />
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
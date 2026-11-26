import React from 'react';
import { Tag, Sparkles, MapPin, Calendar, CheckCircle2, ArrowRight } from 'lucide-react';
import BrandLogo, { BrandFullLockup } from '../brand/BrandLogo.jsx';
import { 
  WavyArmDivider, 
  RadiatingSpikesBurst, 
  ConcentricEyeTarget, 
  EditorialStamp,
  OversizedMascotWatermark,
  ConstellationNodeGraph,
  IntertwinedWavySMark,
  ClientJourneysTrio,
  BrandPillarsSection
} from '../brand/BrandMotifs.jsx';
import ConceptBottomCTA from '../common/ConceptBottomCTA.jsx';
import { BRAND_CONTENT } from '../../data/brandContent.js';

export default function Concept05StoryDriven({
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
    <div className="min-h-screen bg-[#F4F1EA] text-[#1A1A1A] font-sans selection:bg-[#D1211E] selection:text-white overflow-x-hidden relative">
      {/* Background Architectural Mascot Silhouette */}
      <div className="fixed top-20 right-0 pointer-events-none z-0 opacity-15">
        <OversizedMascotWatermark size={700} color="#000000" opacity={0.12} />
      </div>

      {/* Top Field Notes Tape / Metadata Bar */}
      <div className="bg-[#E5E0D3] border-b border-black/15 py-2.5 px-6 flex items-center justify-between text-[11px] font-mono uppercase text-neutral-700 relative z-20">
        <div className="flex items-center gap-3">
          <Tag className="w-3.5 h-3.5 text-[#D1211E]" />
          <span className="font-bold tracking-wider">FIELD SPEC // NXT_LVL_MONOGRAPH_10Y</span>
          <span className="hidden sm:inline text-neutral-400">|</span>
          <span className="hidden sm:inline text-[#4076E6] font-bold">EDITION N° 05: FIELD NOTES</span>
        </div>
        <div className="flex items-center gap-4 text-[10px] font-mono">
          <span className="hidden md:inline">COORDINATES: 20°20'S 57°33'E</span>
          <span className="px-2 py-0.5 bg-[#D1211E] text-white font-bold rounded text-[9px]">
            10-YEAR ARCHIVE
          </span>
        </div>
      </div>

      {/* 1. STICKY HEADER */}
      <header className="sticky top-16 z-40 bg-[#F4F1EA]/95 backdrop-blur-md border-b border-black/15 px-6 sm:px-8 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <BrandLogo size="lg" />

          <nav className="hidden lg:flex items-center space-x-8 text-xs font-mono uppercase tracking-wider text-neutral-800 font-bold">
            <a href="#journeys" className="hover:text-[#D1211E] transition-colors">01 // Journeys</a>
            <a href="#pillars" className="hover:text-[#D1211E] transition-colors">02 // Pillars</a>
            <a href="#experiences" className="hover:text-[#D1211E] transition-colors">03 // Field Tracks</a>
            <a href="#services" className="hover:text-[#D1211E] transition-colors">04 // Services</a>
            <a href="#archive" className="hover:text-[#D1211E] transition-colors">05 // Selected Work</a>
          </nav>

          <div className="flex items-center gap-3">
            <EditorialStamp text="FIELD NOTES" number="10" className="hidden sm:inline-flex" />
            <a
              href="#contact"
              className="px-5 py-2 bg-[#000000] text-white text-xs font-mono font-bold uppercase tracking-widest hover:bg-[#D1211E] transition-all shadow-[2px_2px_0px_#4076E6]"
            >
              Order Catalog
            </a>
          </div>
        </div>
      </header>

      {/* 2. HERO SECTION — THE FIELD NOTES LOOKBOOK */}
      <section className="py-16 sm:py-24 px-6 sm:px-8 max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center gap-3">
              <div className="inline-flex items-center gap-2 border border-black/20 bg-white px-3 py-1.5 text-xs font-mono font-bold shadow-xs">
                <RadiatingSpikesBurst size={24} />
                <span>FIELD DISPATCH // VOL. 10</span>
              </div>
              <span className="font-extended text-[10px] font-bold text-[#D1211E] tracking-widest uppercase">
                MAURITIUS
              </span>
            </div>

            {/* Giant Title & Numeral Watermark */}
            <div className="relative">
              <span className="text-[120px] sm:text-[190px] font-condensed font-black text-[#E3DDD0] leading-none absolute -top-16 -left-6 -z-10 select-none opacity-80 pointer-events-none">
                10Y
              </span>
              <h1 className="text-5xl sm:text-7xl lg:text-8xl font-condensed font-black uppercase tracking-tight text-[#000000] leading-[0.92]">
                A DECADE IN <br />
                <span className="text-[#4076E6] relative inline-block">
                  SOUND & SOUL.
                  <svg className="absolute -bottom-2 left-0 w-full h-3 text-[#D1211E]" viewBox="0 0 100 12" preserveAspectRatio="none">
                    <path d="M0,7 Q25,0 50,7 T100,7" fill="none" stroke="currentColor" strokeWidth="3" />
                  </svg>
                </span>
              </h1>
            </div>

            <p className="max-w-xl text-neutral-700 text-base sm:text-lg leading-relaxed font-normal">
              NXT LVL was created to curate moments that stay with you long after the music stops. An intimate field lookbook of ten years spent elevating Mauritian culture, stages, and extraordinary talents.
            </p>

            <WavyArmDivider color="#D1211E" shadowColor="#4076E6" className="my-4" />

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <a
                href="#journeys"
                className="px-8 py-3.5 bg-[#000000] text-white font-mono text-xs font-bold uppercase tracking-widest hover:bg-[#4076E6] transition-colors flex items-center gap-2 shadow-[3px_3px_0px_#D1211E]"
              >
                Inspect 3 Journeys
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#pillars"
                className="px-6 py-3.5 bg-white border border-black/30 font-mono text-xs font-bold uppercase tracking-wider hover:border-[#4076E6] transition-colors"
              >
                The 4 Pillars
              </a>
            </div>

            {/* Quick stats stamp strip */}
            <div className="grid grid-cols-3 gap-3 pt-6 border-t border-black/15 font-mono text-xs">
              <div className="bg-white/80 p-3 border border-black/10">
                <span className="text-[10px] text-neutral-500 block uppercase">EVENTS</span>
                <span className="text-xl font-bold font-condensed text-[#D1211E]">450+ PRODUCED</span>
              </div>
              <div className="bg-white/80 p-3 border border-black/10">
                <span className="text-[10px] text-neutral-500 block uppercase">COMMUNITY</span>
                <span className="text-xl font-bold font-condensed text-[#4076E6]">150K+ ATTENDEES</span>
              </div>
              <div className="bg-white/80 p-3 border border-black/10">
                <span className="text-[10px] text-neutral-500 block uppercase">ROSTER</span>
                <span className="text-xl font-bold font-condensed text-[#000000]">120+ ARTISANS</span>
              </div>
            </div>
          </div>

          {/* Right: Field Lookbook Specimen Frame */}
          <div className="lg:col-span-5 relative">
            <div className="bg-white border-2 border-black/25 p-5 shadow-2xl relative space-y-4">
              {/* Corner Stamp */}
              <div className="absolute -top-3 -right-3 z-20">
                <EditorialStamp text="ARCHIVE" number="05" />
              </div>

              {/* Photo Inset with Red Crescent Arc Framing */}
              <div className="aspect-[4/5] bg-[#EBE7DE] overflow-hidden relative border border-black/15">
                <img
                  src="/assets/photos/darkwoods_3.jpg"
                  alt="NXT LVL Creative Field Portrait"
                  className="w-full h-full object-cover filter contrast-105"
                  onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80'; }}
                />

                {/* Signature Brand Red Crescent Arc Framing (from slide 22) */}
                <div className="absolute -bottom-10 -right-10 w-44 h-44 rounded-full border-[18px] border-[#D1211E] pointer-events-none" />

                {/* Mascot Watermark Overlay */}
                <div className="absolute bottom-3 left-3 bg-black/80 backdrop-blur-xs text-white px-3 py-1 font-mono text-[10px] flex items-center gap-2">
                  <RadiatingSpikesBurst size={16} />
                  <span>NXTLVL // REF 05</span>
                </div>
              </div>

              {/* Specimen Field Metadata */}
              <div className="space-y-2 pt-2 border-t border-black/15 font-mono text-xs">
                <div className="flex justify-between text-neutral-600">
                  <span>SUBJECT:</span>
                  <span className="font-bold text-black">DARKWOODS SANCTUARY 2024</span>
                </div>
                <div className="flex justify-between text-neutral-600">
                  <span>CURATION:</span>
                  <span className="font-bold text-[#4076E6]">NXT LVL PRODUCTION UNIT</span>
                </div>
                <div className="flex justify-between text-neutral-600">
                  <span>LOCATION:</span>
                  <span className="font-bold text-black">CHAMAREL VALLEY, MAURITIUS</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. CORE MANIFESTO */}
      <section className="py-20 px-6 sm:px-8 bg-white border-y border-black/15 relative z-10">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <ConcentricEyeTarget size={36} className="mx-auto" />
          <span className="font-extended text-[11px] font-bold text-[#D1211E] tracking-widest uppercase block">
            MORE THAN EVENTS. A NETWORK OF POSSIBILITIES.
          </span>
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-condensed font-black uppercase text-[#000000] leading-tight">
            "Behind every gathering lies a quiet intention: to connect people, ideas and energies to build what matters."
          </h2>
          <p className="text-neutral-600 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto font-sans font-normal">
            We started ten years ago with warehouse dancefloors. Today, NXT LVL is Mauritius’s premier cultural production house and multidisciplinary creative ecosystem.
          </p>
        </div>
      </section>

      {/* 4. THE 3 CLIENT JOURNEYS (Paper Variant) */}
      <div id="journeys">
        <ClientJourneysTrio variant="paper" className="bg-[#EBE7DE] border-b border-black/15" />
      </div>

      {/* 5. THE 4 STRATEGIC BRAND PILLARS */}
      <div id="pillars">
        <BrandPillarsSection variant="light" className="bg-white border-b border-black/15" />
      </div>

      {/* 6. EXPERIENCES CATALOG (Field Tracks) */}
      <section id="experiences" className="py-20 px-6 sm:px-8 max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-12 border-b-2 border-black pb-4 gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="w-2.5 h-2.5 rounded-full bg-[#D1211E]" />
              <span className="text-xs font-mono text-[#D1211E] uppercase font-bold">TRACKLIST // 03</span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-condensed font-black uppercase">Field Gatherings & Formats</h2>
          </div>
          <span className="font-mono text-xs text-neutral-500">CURATED EXPERIENCES ACROSS MAURITIUS</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { 
              num: 'TRACK 01', 
              title: 'The DarkWoods', 
              loc: 'Chamarel Valley', 
              desc: 'Iconic open-air sanctuary celebration with custom bamboo scenography, immersive stage lighting, and international headliners.',
              color: '#4076E6'
            },
            { 
              num: 'TRACK 02', 
              title: 'PURE Club Sessions', 
              loc: 'Underground Venues', 
              desc: 'Deep melodic house and techno gatherings with bespoke acoustic treatment and line-array sound fidelity.',
              color: '#D1211E'
            },
            { 
              num: 'TRACK 03', 
              title: 'Corporate Galas', 
              loc: 'Heritage Sugar Estates', 
              desc: 'Transforming institutional corporate events and product launches into memorable artistic spectacles.',
              color: '#000000'
            },
            { 
              num: 'TRACK 04', 
              title: 'Private Summits', 
              loc: 'Secluded Islets', 
              desc: 'Ultra-exclusive private retreats, bespoke soundscapes, and five-star culinary pop-ups on private Mauritian islands.',
              color: '#4076E6'
            }
          ].map((exp, i) => (
            <div 
              key={i} 
              className="p-6 bg-white border border-black/20 space-y-4 shadow-xs hover:border-[#4076E6] hover:shadow-lg transition-all flex flex-col justify-between"
              style={{ borderTop: `4px solid ${exp.color}` }}
            >
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-xs font-mono font-bold" style={{ color: exp.color }}>{exp.num}</span>
                  <ConcentricEyeTarget size={16} />
                </div>
                <h3 className="text-2xl font-condensed font-black uppercase mb-2">{exp.title}</h3>
                <p className="text-xs text-neutral-600 leading-relaxed font-sans">{exp.desc}</p>
              </div>
              <div className="text-[10px] font-mono text-neutral-500 pt-3 border-t border-black/10 flex items-center justify-between">
                <span>{exp.loc}</span>
                <span className="text-[#D1211E] font-bold">EXPLORE →</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 7. FULL SERVICE MATRIX */}
      <section id="services" className="py-20 px-6 sm:px-8 bg-[#EBE7DE] border-y border-black/15 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-12 border-b border-black/20 pb-4 gap-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <IntertwinedWavySMark size={16} />
                <span className="text-xs font-mono text-[#4076E6] uppercase font-bold">TRACKLIST // 04</span>
              </div>
              <h2 className="text-4xl sm:text-5xl font-condensed font-black uppercase">Creative Service Matrix</h2>
            </div>
            <p className="text-xs font-mono text-neutral-600 max-w-sm">
              All modular production services available for independent hire or end-to-end event execution.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {BRAND_CONTENT.servicesCatalog.map((cat, i) => (
              <div key={i} className="bg-white p-6 border border-black/20 space-y-4 hover:border-black transition-all">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-mono text-[#D1211E] font-bold">SERVICE 0{i + 1}</span>
                  <span className="w-2 h-2 rounded-full bg-[#4076E6]" />
                </div>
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

      {/* 8. SELECTED ARCHIVE */}
      <section id="archive" className="py-20 px-6 sm:px-8 max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-12 border-b-2 border-black pb-4 gap-4">
          <div>
            <span className="text-xs font-mono text-[#D1211E] font-bold block mb-1">TRACKLIST // 05</span>
            <h2 className="text-4xl sm:text-5xl font-condensed font-black uppercase">Lookbook Archive</h2>
          </div>
          <span className="font-mono text-xs text-neutral-500">RECENT COMMISSIONS & PRODUCTIONS</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {BRAND_CONTENT.projects.slice(0, 3).map((p) => (
            <div key={p.id} className="bg-white border border-black/20 p-4 space-y-4 hover:shadow-xl transition-all">
              <div className="aspect-[4/3] overflow-hidden border border-black/10 relative group">
                <img 
                  src={p.image} 
                  alt={p.title} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
                  onError={(e) => { e.target.src = p.fallbackImage; }} 
                />
                <div className="absolute top-2 right-2 bg-black text-white text-[10px] font-mono px-2 py-0.5">
                  {p.year}
                </div>
              </div>
              <div className="text-[11px] font-mono text-neutral-500 flex justify-between">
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
      <section id="contact" className="py-20 px-6 sm:px-8 bg-[#000000] text-white text-center relative z-10">
        <div className="max-w-2xl mx-auto space-y-6">
          <RadiatingSpikesBurst size={48} className="mx-auto" />
          <span className="font-extended text-xs font-bold text-[#D1211E] tracking-widest uppercase block">
            ESCAPE THE ORDINARY
          </span>
          <h2 className="text-4xl sm:text-6xl font-condensed font-black uppercase">Commission Your Gathering</h2>
          <p className="text-xs font-mono text-neutral-400">
            Direct collaboration with our executive creative directors. Tell us your vision.
          </p>

          <form onSubmit={(e) => { e.preventDefault(); alert("Inquiry submitted in preview mode!"); }} className="p-8 bg-white text-black space-y-4 text-left font-mono">
            <input type="text" required placeholder="NAME / ORGANISATION" className="w-full bg-[#FAF9F6] border border-black/20 p-3 text-xs focus:outline-none focus:border-[#4076E6]" />
            <input type="email" required placeholder="EMAIL ADDRESS" className="w-full bg-[#FAF9F6] border border-black/20 p-3 text-xs focus:outline-none focus:border-[#4076E6]" />
            <textarea rows={3} placeholder="TELL US ABOUT YOUR EVENT OR COLLABORATION..." className="w-full bg-[#FAF9F6] border border-black/20 p-3 text-xs focus:outline-none focus:border-[#4076E6] resize-none" />
            <button type="submit" className="w-full py-4 bg-[#D1211E] text-white font-mono text-xs font-bold uppercase tracking-widest hover:bg-[#4076E6] transition-colors shadow-md">
              Send Field Dispatch [→]
            </button>
          </form>
        </div>
      </section>

      {/* 10. FOOTER */}
      <footer className="py-12 px-6 sm:px-8 border-t border-black/15 bg-white text-xs font-mono text-neutral-500 relative z-10">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <BrandLogo size="sm" />
          <p>© 2025 NXT LVL Field Notes • Mauritius</p>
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

import React from 'react';
import { ArrowRight, MoveRight, Sparkles, Zap, MapPin } from 'lucide-react';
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

export default function Concept07ArchitecturalMinimalism({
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
    <div className="min-h-screen bg-white text-[#000000] font-sans selection:bg-[#D1211E] selection:text-white overflow-x-hidden relative">
      {/* Dual Tone Top Bar */}
      <div className="border-b-2 border-black grid grid-cols-2 text-xs font-mono uppercase font-bold sticky top-16 z-40">
        <div className="bg-[#D1211E] text-white py-2 px-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
            <span>NXT LVL SPLIT // RED POLE</span>
          </div>
          <span>[01_KINETIC]</span>
        </div>
        <div className="bg-white text-black py-2 px-6 flex items-center justify-between border-l-2 border-black">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#4076E6]" />
            <span>ESCAPE ORDINARY // COBALT & MONO</span>
          </div>
          <span>[02_STRUCTURE]</span>
        </div>
      </div>

      {/* 1. NAVIGATION */}
      <header className="bg-white border-b-2 border-black px-6 sm:px-8 py-4 sticky top-[98px] z-30">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <BrandLogo size="lg" />

          <nav className="hidden lg:flex items-center space-x-8 text-xs font-mono font-bold uppercase tracking-wider">
            <a href="#journeys" className="hover:text-[#D1211E] transition-colors">[01_JOURNEYS]</a>
            <a href="#pillars" className="hover:text-[#D1211E] transition-colors">[02_PILLARS]</a>
            <a href="#experiences" className="hover:text-[#D1211E] transition-colors">[03_EXPERIENCES]</a>
            <a href="#services" className="hover:text-[#D1211E] transition-colors">[04_SERVICES]</a>
            <a href="#portfolio" className="hover:text-[#D1211E] transition-colors">[05_PORTFOLIO]</a>
          </nav>

          <div className="flex items-center gap-3">
            <EditorialStamp text="DUAL TONE" number="07" className="hidden sm:inline-flex" />
            <a
              href="#contact"
              className="px-6 py-2.5 bg-[#D1211E] text-white text-xs font-mono font-bold uppercase tracking-widest hover:bg-[#000000] transition-colors shadow-[3px_3px_0px_#000000]"
            >
              Enter The Split →
            </a>
          </div>
        </div>
      </header>

      {/* 2. HERO SECTION — DUAL TONE VERTICAL SPLIT */}
      <section className="border-b-2 border-black relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[82vh]">
          {/* Left Red Column (5 cols) */}
          <div className="lg:col-span-5 bg-[#D1211E] text-white p-8 sm:p-14 flex flex-col justify-between relative overflow-hidden">
            {/* Background Mascot Silhouette Watermark */}
            <div className="absolute -bottom-16 -left-16 pointer-events-none opacity-20">
              <OversizedMascotWatermark size={500} color="#FFFFFF" opacity={0.3} />
            </div>

            <div className="space-y-6 relative z-10">
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono tracking-widest uppercase bg-black text-white px-3 py-1 font-bold inline-block">
                  VOL. 10 // DUAL TONE SPLIT
                </span>
                <span className="font-mono text-xs text-white/80 font-bold">MAURITIUS</span>
              </div>

              <h1 className="text-6xl sm:text-7xl lg:text-8xl font-condensed font-black uppercase tracking-tight leading-[0.88]">
                SOME <br />
                KINDA <br />
                MOOD <br />
                <span className="text-black inline-block transform translate-x-2">→</span>
              </h1>
            </div>

            <div className="relative z-10 pt-8 space-y-4">
              <p className="text-white/95 text-base sm:text-lg font-sans font-medium leading-relaxed">
                Escaping the ordinary isn't a slogan. It is a kinetic force that reshapes Mauritian stages, festivals, and culture.
              </p>
              
              <div className="pt-2 flex items-center gap-3">
                <a
                  href="#journeys"
                  className="px-6 py-3 bg-black text-white font-mono text-xs font-bold uppercase tracking-wider hover:bg-white hover:text-black transition-colors"
                >
                  3 Client Journeys ↓
                </a>
              </div>
            </div>
          </div>

          {/* Right White Column (7 cols) with Leaping Motion Photo */}
          <div className="lg:col-span-7 bg-white p-8 sm:p-14 border-t-2 lg:border-t-0 lg:border-l-2 border-black flex flex-col justify-between relative">
            <div className="flex items-center justify-between border-b-2 border-black pb-4 mb-6">
              <div className="flex items-center gap-3">
                <RadiatingSpikesBurst size={36} />
                <span className="font-mono text-xs text-[#4076E6] font-bold uppercase">MAURITIAN CULTURAL APPARATUS</span>
              </div>
              <span className="font-mono text-xs text-neutral-500 font-bold">EST. 2014 • 10 YEARS</span>
            </div>

            {/* Visual Leaping Across Split with Bold Color Frame */}
            <div className="my-auto relative aspect-[16/10] overflow-hidden border-2 border-black shadow-[8px_8px_0px_#4076E6] bg-neutral-100">
              <img
                src="/assets/photos/darkwoods_1.jpg"
                alt="Dynamic Motion"
                className="w-full h-full object-cover filter contrast-110"
                onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=80'; }}
              />

              {/* Signature Red Crescent Arc Overlay */}
              <div className="absolute -bottom-12 -right-12 w-48 h-48 rounded-full border-[20px] border-[#D1211E] pointer-events-none" />

              <div className="absolute top-3 left-3 bg-[#D1211E] text-white px-3 py-1 text-xs font-mono font-bold uppercase shadow-sm">
                KINETIC ENERGY // NXT LVL
              </div>

              <div className="absolute bottom-3 left-3 bg-black text-white px-3 py-1 text-xs font-mono font-bold uppercase flex items-center gap-2">
                <ConcentricEyeTarget size={14} />
                <span>CHAMAREL VALLEY</span>
              </div>
            </div>

            <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <WavyArmDivider color="#4076E6" shadowColor="#D1211E" className="max-w-xs" />
              <a
                href="#experiences"
                className="px-6 py-3 bg-black text-white font-mono text-xs font-bold uppercase tracking-widest hover:bg-[#D1211E] transition-colors flex items-center justify-center gap-2"
              >
                <span>Explore Formats</span>
                <MoveRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 3. MANIFESTO BAR */}
      <section className="py-16 px-6 sm:px-8 border-b-2 border-black bg-[#FAF9F6] text-center">
        <div className="max-w-4xl mx-auto space-y-4">
          <ConcentricEyeTarget size={36} className="mx-auto" />
          <span className="font-extended text-[11px] font-bold text-[#D1211E] tracking-widest uppercase block">
            MORE THAN EVENTS. A NETWORK OF POSSIBILITIES.
          </span>
          <h2 className="text-3xl sm:text-5xl font-condensed font-black uppercase text-black leading-tight">
            "We build moments that move people. From intimate sonic spaces to landmark island festivals."
          </h2>
          <p className="text-neutral-600 font-sans text-sm sm:text-base max-w-2xl mx-auto">
            Mauritius’s benchmark event creation and multidisciplinary production network.
          </p>
        </div>
      </section>

      {/* 4. THE 3 CLIENT JOURNEYS (Split / Light Variant) */}
      <div id="journeys">
        <ClientJourneysTrio variant="light" className="border-b-2 border-black bg-white" />
      </div>

      {/* 5. THE 4 STRATEGIC BRAND PILLARS */}
      <div id="pillars">
        <BrandPillarsSection variant="light" className="border-b-2 border-black bg-[#F8F9FA]" />
      </div>

      {/* 6. EXPERIENCES FORMATS */}
      <section id="experiences" className="py-20 px-6 sm:px-8 max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-12 border-b-2 border-black pb-4 gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="w-2.5 h-2.5 rounded-full bg-[#D1211E]" />
              <span className="text-xs font-mono text-[#D1211E] uppercase font-bold">[03_EXPERIENCES]</span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-condensed font-black uppercase">Kinetic Formats</h2>
          </div>
          <span className="font-mono text-xs text-neutral-500">PRODUCTION SPECS ACROSS MAURITIUS</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              num: '01',
              title: 'The DarkWoods',
              type: 'FOREST SANCTUARY',
              desc: 'High-density wilderness gathering. Tensile architecture, organic scenography, spatial acoustics, international roster.',
              color: '#D1211E'
            },
            {
              num: '02',
              title: 'Groovboat',
              type: 'MARITIME HORIZON',
              desc: 'Iconic nautical gatherings. Navigating crystal lagoons with custom sound systems, curated DJs, and oceanic sunset vistas.',
              color: '#4076E6'
            },
            {
              num: '03',
              title: 'Corporate Galas',
              type: 'BRAND ACTIVATION',
              desc: 'Elevating corporate institutions, product reveals, and luxury galas into unforgettable multi-sensory experiences.',
              color: '#000000'
            },
            {
              num: '04',
              title: 'PURE Sessions',
              type: 'AUDIOPHILE SERIES',
              desc: 'Raw warehouse and secret garden gatherings built around uncompromising line-array acoustic engineering.',
              color: '#4076E6'
            }
          ].map((exp, i) => (
            <div
              key={i}
              className="p-6 border-2 border-black hover:shadow-[6px_6px_0px_#D1211E] transition-all flex flex-col justify-between bg-white"
              style={{ borderTop: `6px solid ${exp.color}` }}
            >
              <div>
                <div className="flex justify-between items-center mb-3">
                  <span className="font-mono text-xs font-bold" style={{ color: exp.color }}>EXP // {exp.num}</span>
                  <span className="font-mono text-[9px] uppercase px-2 py-0.5 bg-black/5 text-neutral-700 font-bold">
                    {exp.type}
                  </span>
                </div>
                <h3 className="text-2xl font-condensed font-black uppercase mb-2">{exp.title}</h3>
                <p className="text-xs text-neutral-600 leading-relaxed font-sans">{exp.desc}</p>
              </div>

              <div className="pt-4 mt-6 border-t border-black/10 flex items-center justify-between text-xs font-mono font-bold">
                <span style={{ color: exp.color }}>COMMISSION</span>
                <span>→</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 7. SERVICES MATRIX */}
      <section id="services" className="py-20 px-6 sm:px-8 bg-neutral-900 text-white border-y-2 border-black">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-12 border-b border-white/20 pb-4 gap-4">
            <div>
              <span className="text-xs font-mono text-[#D1211E] uppercase font-bold block mb-1">[04_CAPABILITIES]</span>
              <h2 className="text-4xl sm:text-5xl font-condensed font-black uppercase">Creative Service Matrix</h2>
            </div>
            <p className="text-xs font-mono text-neutral-400 max-w-sm">
              Modular production capabilities accessible across the Mauritian creative spectrum.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {BRAND_CONTENT.servicesCatalog.map((cat, i) => (
              <div key={i} className="p-6 bg-black border border-white/20 space-y-4 hover:border-[#4076E6] transition-all">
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

      {/* 8. SELECTED PORTFOLIO */}
      <section id="portfolio" className="py-20 px-6 sm:px-8 max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-12 border-b-2 border-black pb-4 gap-4">
          <div>
            <span className="text-xs font-mono text-[#D1211E] uppercase font-bold block mb-1">[05_ARCHIVE]</span>
            <h2 className="text-4xl sm:text-5xl font-condensed font-black uppercase">Selected Projects</h2>
          </div>
          <span className="font-mono text-xs text-neutral-500">10-YEAR PRODUCTION TRACK RECORD</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {BRAND_CONTENT.projects.slice(0, 3).map((p) => (
            <div key={p.id} className="border-2 border-black p-4 space-y-4 shadow-[5px_5px_0px_#000000] bg-white">
              <div className="aspect-[4/3] overflow-hidden border border-black relative group">
                <img 
                  src={p.image} 
                  alt={p.title} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
                  onError={(e) => { e.target.src = p.fallbackImage; }} 
                />
                <div className="absolute top-2 right-2 bg-[#D1211E] text-white font-mono text-[10px] px-2 py-0.5 font-bold">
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
      <section id="contact" className="py-20 px-6 sm:px-8 bg-[#D1211E] text-white text-center relative overflow-hidden">
        {/* Background Watermark */}
        <div className="absolute top-0 right-0 pointer-events-none opacity-10">
          <OversizedMascotWatermark size={600} color="#FFFFFF" opacity={0.3} />
        </div>

        <div className="max-w-2xl mx-auto space-y-6 relative z-10">
          <RadiatingSpikesBurst size={48} className="mx-auto" />
          <span className="font-extended text-xs font-bold tracking-widest uppercase block bg-black text-white px-3 py-1 inline-block">
            ESCAPE THE ORDINARY
          </span>
          <h2 className="text-4xl sm:text-6xl font-condensed font-black uppercase">
            Step Into The Split
          </h2>
          <p className="text-xs sm:text-sm font-mono text-white/90">
            Tell us about your event, festival, or service requirement.
          </p>

          <form onSubmit={(e) => { e.preventDefault(); alert("Inquiry submitted in preview mode!"); }} className="p-8 bg-white text-black border-2 border-black space-y-4 text-left font-mono shadow-[8px_8px_0px_#000000]">
            <input type="text" required placeholder="NAME / ORGANISATION" className="w-full bg-[#FAF9F6] border border-black/30 p-3 text-xs focus:outline-none focus:border-[#D1211E]" />
            <input type="email" required placeholder="EMAIL ADDRESS" className="w-full bg-[#FAF9F6] border border-black/30 p-3 text-xs focus:outline-none focus:border-[#D1211E]" />
            <textarea rows={3} placeholder="TELL US ABOUT YOUR PROJECT..." className="w-full bg-[#FAF9F6] border border-black/30 p-3 text-xs focus:outline-none focus:border-[#D1211E] resize-none" />
            <button type="submit" className="w-full py-4 bg-[#000000] text-white font-mono text-xs font-bold uppercase tracking-widest hover:bg-[#4076E6] transition-colors">
              Submit Inquiry [→]
            </button>
          </form>
        </div>
      </section>

      {/* 10. FOOTER */}
      <footer className="py-12 px-6 sm:px-8 border-t-2 border-black bg-white text-xs font-mono text-neutral-600">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <BrandLogo size="sm" />
          <p>© 2025 NXT LVL Dual Tone Split • Mauritius</p>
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

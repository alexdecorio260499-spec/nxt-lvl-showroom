import React from 'react';
import { ArrowRight, Sparkles, Star, Award, Compass, Heart, ArrowUpRight } from 'lucide-react';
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
  BrandPillarsSection,
  AnniversaryTenStamp
} from '../brand/BrandMotifs.jsx';
import ConceptBottomCTA from '../common/ConceptBottomCTA.jsx';
import { BRAND_CONTENT } from '../../data/brandContent.js';

export default function Concept01BoldCinematic({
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
      {/* Editorial Masthead Bar */}
      <div className="bg-[#000000] text-white py-2 px-6 flex items-center justify-between text-[11px] font-mono tracking-widest uppercase">
        <div className="flex items-center gap-3">
          <span className="w-2 h-2 rounded-full bg-[#D1211E] animate-ping" />
          <span>NXT LVL // EDITORIAL SHOWCASE • ISSUE N° 10</span>
        </div>
        <div className="hidden sm:flex items-center gap-6">
          <span>PORT LOUIS • TAMARIN, MAURITIUS</span>
          <span>EST. 2014</span>
          <span className="text-[#4076E6] font-bold">ESCAPE THE ORDINARY</span>
        </div>
      </div>

      {/* 1. NAVIGATION */}
      <header className="sticky top-16 z-40 bg-white/95 backdrop-blur-md border-b-2 border-black/10 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <BrandLogo size="lg" />

          <nav className="hidden lg:flex items-center space-x-8 text-xs font-extended font-bold uppercase tracking-wider text-neutral-800">
            <a href="#journeys" className="hover:text-[#4076E6] transition-colors">01. Journeys</a>
            <a href="#pillars" className="hover:text-[#4076E6] transition-colors">02. Pillars</a>
            <a href="#experiences" className="hover:text-[#4076E6] transition-colors">03. Experiences</a>
            <a href="#services" className="hover:text-[#4076E6] transition-colors">04. Services</a>
            <a href="#ecosystem" className="hover:text-[#4076E6] transition-colors">05. Ecosystem</a>
          </nav>

          <div className="flex items-center gap-3">
            <EditorialStamp text="EDITION 2025" number="10" className="hidden sm:inline-flex" />
            <a
              href="#contact"
              className="px-6 py-2.5 rounded-full bg-[#D1211E] hover:bg-[#b01815] text-white text-xs font-extended font-bold uppercase tracking-wider transition-all shadow-md"
            >
              Start Project
            </a>
          </div>
        </div>
      </header>

      {/* 2. HERO SECTION — THE ELECTRIC COBALT BLUE EDITORIAL COVER */}
      <section className="p-4 sm:p-8 max-w-7xl mx-auto relative">
        <div className="rounded-3xl bg-[#4076E6] text-white p-6 sm:p-14 relative overflow-hidden shadow-2xl border-4 border-black">
          {/* Background Mascot Watermark */}
          <div className="absolute -right-20 -bottom-20 pointer-events-none opacity-15">
            <OversizedMascotWatermark size={580} color="#FFFFFF" opacity={1} />
          </div>

          {/* Top Cover Bar */}
          <div className="flex items-center justify-between border-b border-white/20 pb-4 mb-8 font-mono text-xs uppercase tracking-widest text-white/90">
            <span>VOLUME 10 // CULTURAL ATELIER</span>
            <div className="flex items-center gap-2">
              <RadiatingSpikesBurst size={36} />
              <span className="font-bold text-[#D1211E] bg-white px-2 py-0.5 rounded text-[10px]">MAURITIUS</span>
            </div>
            <span>2016 – 2026</span>
          </div>

          {/* Main Headline Bleed */}
          <div className="text-center my-8 space-y-4 relative z-10">
            <div className="flex justify-center mb-2">
              <RadiatingSpikesBurst size={64} />
            </div>

            <h1 className="text-6xl sm:text-8xl md:text-9xl font-black font-condensed tracking-tighter uppercase leading-[0.88] drop-shadow-sm">
              ESCAPE THE <br />
              <span className="text-[#D1211E] bg-white px-4 sm:px-8 inline-block my-1 text-black shadow-2xl border-2 border-black transform -rotate-1">
                ORDINARY.
              </span>
            </h1>

            <p className="max-w-2xl mx-auto text-base sm:text-xl text-white/95 font-medium leading-relaxed pt-2 font-sans">
              More than events. A network of possibilities. We design transformative cultural gatherings, landmark festivals, and 360° creative productions rooted in Mauritius.
            </p>
          </div>

          {/* Hero Portrait with Red Crescent Framing */}
          <div className="mt-10 max-w-4xl mx-auto relative rounded-3xl overflow-hidden border-4 border-white shadow-2xl aspect-[16/9] bg-neutral-900 z-10">
            <img
              src="/assets/photos/darkwoods_1.jpg"
              alt="NXT LVL Gathering"
              className="w-full h-full object-cover filter contrast-110"
              onError={(e) => {
                e.target.src = 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1400&q=80';
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
            
            {/* Red Crescent Accent in bottom-right */}
            <div className="absolute -bottom-16 -right-16 w-48 h-48 rounded-full bg-[#D1211E]/85 pointer-events-none" />

            {/* Logo Badge Overlay at bottom of hero */}
            <div className="absolute bottom-6 left-6 right-6 flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 text-white z-10">
              <div className="flex items-center gap-4 bg-white/95 backdrop-blur-md p-3 px-5 rounded-2xl text-black shadow-xl border border-black/10">
                <img
                  src="/assets/brand/nxt-character-icon.png"
                  alt="NXT LVL"
                  className="w-12 h-12 object-contain"
                />
                <div>
                  <span className="text-xs font-mono uppercase text-[#D1211E] font-bold block">COVER PHOTOGRAPH</span>
                  <span className="font-condensed font-black text-lg uppercase">The DarkWoods Sanctuary // Chamarel</span>
                </div>
              </div>

              <a
                href="#journeys"
                className="px-6 py-3 rounded-full bg-[#D1211E] hover:bg-[#b01815] text-white font-extended font-bold text-xs uppercase tracking-wider transition-all shadow-lg flex items-center gap-2"
              >
                <span>Select Your Journey</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Wavy Arm Divider */}
          <div className="mt-10">
            <WavyArmDivider color="#FFFFFF" shadowColor="#D1211E" strokeWidth={3.5} withShadow={true} />
          </div>
        </div>
      </section>

      {/* 3. THREE CLIENT JOURNEYS SECTION */}
      <div id="journeys">
        <ClientJourneysTrio variant="light" />
      </div>

      {/* Wavy Divider */}
      <div className="max-w-7xl mx-auto px-6">
        <WavyArmDivider color="#4076E6" shadowColor="#D1211E" strokeWidth={3} withShadow={true} />
      </div>

      {/* 4. FOUR STRATEGIC BRAND PILLARS SECTION */}
      <div id="pillars">
        <BrandPillarsSection variant="light" />
      </div>

      {/* 5. EXPERIENCES SHOWCASE */}
      <section id="experiences" className="py-20 px-6 bg-[#FAF9F6] border-y-2 border-black/10 relative overflow-hidden">
        {/* Subtle Watermark */}
        <div className="absolute top-0 right-0 pointer-events-none opacity-5">
          <OversizedMascotWatermark size={450} color="#000000" />
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#D1211E]" />
                <span className="text-xs font-mono uppercase tracking-widest text-[#D1211E] font-bold">
                  // PILLAR 03 — THE EXPERIENCE
                </span>
              </div>
              <h2 className="text-4xl sm:text-6xl font-black font-condensed uppercase text-[#000000] tracking-tight">
                MOMENTS THAT STAY WITH YOU
              </h2>
            </div>
            <p className="text-sm text-neutral-600 max-w-md font-sans">
              We design and produce landmark festivals, boutique club concepts, and bespoke sensory gatherings across the Mauritian landscape.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: 'Open-Air Festivals',
                desc: 'Multi-stage flagship gatherings in native Mauritian forests like Darkwoods, featuring world-class headliners and custom scenic architecture.',
                tag: '2,500+ Capacity',
                color: '#4076E6',
                img: '/assets/photos/darkwoods_1.jpg'
              },
              {
                title: 'Groovboat Catamaran Sessions',
                desc: 'Intimate, curated sound voyages across tropical lagoons, spotlighting cutting-edge electronic and organic selectors.',
                tag: 'Lagoon Odyssey',
                color: '#D1211E',
                img: '/assets/photos/darkwoods_3.jpg'
              },
              {
                title: 'Corporate Brand Immersions',
                desc: 'Transforming corporate galas and luxury summits into sensory spectacles that elevate brand prestige and captivate press.',
                tag: 'High-Impact Brand',
                color: '#000000',
                img: '/assets/photos/nxt_level_18254459_1504199362926543_1146798206_n.jpg'
              },
              {
                title: 'Boutique Private Retreats',
                desc: 'Bespoke secret gatherings on private islands, luxury villas, and secluded coastal havens with private culinary architecture.',
                tag: 'Ultra-VIP Bespoke',
                color: '#4076E6',
                img: '/assets/photos/darkwoods_2.jpg'
              }
            ].map((exp, i) => (
              <div
                key={i}
                className="rounded-3xl bg-white border-2 border-black/10 hover:border-[#4076E6] transition-all duration-300 shadow-sm hover:shadow-xl hover:-translate-y-1 flex flex-col justify-between overflow-hidden group"
              >
                <div className="aspect-[4/3] relative overflow-hidden bg-neutral-900">
                  <img src={exp.img} alt={exp.title} className="w-full h-full object-cover filter grayscale contrast-110 group-hover:scale-105 group-hover:grayscale-0 transition-all duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  <span className="absolute top-3 left-3 font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-black/80 text-white border-l-2" style={{ borderColor: exp.color }}>
                    0{i + 1} // {exp.tag}
                  </span>
                </div>

                <div className="p-6">
                  <h3 className="text-2xl font-black font-condensed uppercase text-[#000000] group-hover:text-[#4076E6] transition-colors mb-2">
                    {exp.title}
                  </h3>
                  <p className="text-xs text-neutral-600 leading-relaxed font-sans mb-4">
                    {exp.desc}
                  </p>
                  <div className="pt-4 border-t border-black/5 flex items-center justify-between text-xs font-bold font-extended text-[#4076E6]">
                    <span>EXPLORE FORMAT</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. ECOSYSTEM & TALENT (MYCÉLIUM NETWORK) */}
      <section id="ecosystem" className="py-20 px-6 max-w-7xl mx-auto">
        <div className="rounded-3xl bg-[#000000] text-white p-8 sm:p-14 relative overflow-hidden shadow-2xl border-4 border-black">
          {/* Constellation Background */}
          <div className="absolute inset-0 opacity-20 pointer-events-none">
            <ConstellationNodeGraph color="#4076E6" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-xs font-mono text-[#4076E6]">
                <Sparkles className="w-3.5 h-3.5 text-[#D1211E]" />
                <span className="font-bold">PILLAR 01 // THE ECOSYSTEM & MYCÉLIUM</span>
              </div>
              <h2 className="text-4xl sm:text-6xl font-black font-condensed uppercase leading-tight tracking-tight">
                ONE NETWORK. ENDLESS POSSIBILITIES.
              </h2>
              <p className="text-neutral-300 text-sm leading-relaxed max-w-2xl font-light font-sans">
                NXT LVL is not a standalone agency. We are an interconnected collective of 120+ verified Mauritian creatives, sound engineers, scenographers, light programmers, local artisans, mixologists, and world-class DJs collaborating on ambitious visions.
              </p>
              <div className="pt-4 flex flex-wrap gap-4">
                <a
                  href="#contact"
                  className="px-6 py-3 rounded-full bg-[#4076E6] hover:bg-[#2866d6] text-white font-extended font-bold text-xs uppercase tracking-wider transition-all"
                >
                  Join The Creative Network
                </a>
                <EditorialStamp text="120+ CREATIVES" number="01" />
              </div>
            </div>

            <div className="lg:col-span-4 text-center p-8 bg-white/5 rounded-3xl border border-white/15 backdrop-blur-sm space-y-4">
              <img
                src="/assets/brand/nxt-character-icon.png"
                alt="Mycélium"
                className="w-20 h-20 object-contain mx-auto filter drop-shadow-[0_0_15px_rgba(64,118,230,0.5)]"
              />
              <div>
                <span className="text-5xl font-black font-condensed text-white block">120+</span>
                <span className="text-[11px] font-mono uppercase text-[#4076E6] font-bold">CONNECTED CREATORS</span>
              </div>
              <p className="text-[11px] text-neutral-400 font-sans">
                Artists · Artisans · Spaces · Makers · Dreamers
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 7. SELECTED ARCHIVE & WORK */}
      <section id="selected-work" className="py-20 px-6 bg-[#FAF9F6] border-y-2 border-black/10">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-end mb-12">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-[#D1211E] font-bold block mb-2">
                // 10-YEAR PRODUCTION ARCHIVE
              </span>
              <h2 className="text-4xl sm:text-6xl font-black font-condensed uppercase text-[#000000] tracking-tight">
                PROVEN EXECUTION
              </h2>
            </div>
            <span className="text-xs font-mono text-neutral-500 font-bold">2016 – 2026 ARCHIVE</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {BRAND_CONTENT.projects.slice(0, 3).map((p) => (
              <div key={p.id} className="rounded-3xl overflow-hidden bg-white border-2 border-black/10 shadow-sm hover:shadow-xl transition-all group">
                <div className="aspect-[4/3] relative overflow-hidden bg-neutral-100">
                  <img
                    src={p.image}
                    alt={p.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    onError={(e) => { e.target.src = p.fallbackImage; }}
                  />
                  <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-white/95 backdrop-blur-md text-[10px] font-mono text-black font-bold shadow-xs">
                    {p.location}
                  </span>
                </div>
                <div className="p-6">
                  <span className="text-[10px] font-mono text-[#D1211E] font-bold uppercase block mb-1">{p.year}</span>
                  <h3 className="text-2xl font-black font-condensed uppercase text-[#000000] mb-2">{p.title}</h3>
                  <p className="text-xs text-neutral-600 leading-relaxed mb-4 font-sans">{p.description}</p>
                  <span className="text-xs font-bold text-[#4076E6] font-mono">{p.attendance}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. OUR STORY & THE NEXT LEVEL WAY */}
      <section id="our-story" className="py-20 px-6 max-w-5xl mx-auto">
        <div className="text-center mb-16 space-y-3">
          <div className="flex justify-center mb-2">
            <IntertwinedWavySMark size={32} />
          </div>
          <span className="text-xs font-mono uppercase tracking-widest text-[#4076E6] font-bold">
            // PILLAR 04 — THE NEXT LEVEL WAY
          </span>
          <h2 className="text-4xl sm:text-6xl font-black font-condensed uppercase text-[#000000] tracking-tight">
            A DECADE OF EXTRAORDINARY
          </h2>
          <p className="text-neutral-600 text-sm max-w-xl mx-auto font-sans">
            Listen · Understand · Create · Elevate. Our four-stage methodology has powered ten years of cultural evolution across Mauritius.
          </p>
        </div>

        <div className="border-l-4 border-[#4076E6] pl-8 space-y-10 ml-4">
          {BRAND_CONTENT.storyTimeline.map((item, idx) => (
            <div key={idx} className="relative">
              <div className="absolute -left-[42px] top-1 w-5 h-5 rounded-full bg-white border-4 border-[#D1211E] shadow-sm" />
              <span className="text-xs font-mono text-[#4076E6] font-bold block mb-1">{item.year}</span>
              <h3 className="text-2xl font-black font-condensed uppercase text-[#000000] mb-1">{item.title}</h3>
              <p className="text-xs text-neutral-600 leading-relaxed font-sans">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 9. CONTACT / INQUIRY */}
      <section id="contact" className="py-20 px-6 bg-[#000000] text-white relative overflow-hidden">
        {/* Background rays */}
        <div className="absolute top-0 right-0 pointer-events-none opacity-20">
          <RadiatingSpikesBurst size={280} />
        </div>

        <div className="max-w-3xl mx-auto text-center space-y-6 relative z-10">
          <BrandFullLockup maxHeight="h-20" />
          <h2 className="text-4xl sm:text-6xl font-black font-condensed uppercase tracking-tight">
            LET’S ESCAPE THE ORDINARY TOGETHER
          </h2>
          <p className="text-neutral-300 text-sm max-w-lg mx-auto font-sans">
            Whether you want to organise an event, access a service, or offer your talents, tell us about your project.
          </p>

          <form onSubmit={(e) => { e.preventDefault(); alert("Inquiry submitted in preview mode!"); }} className="p-8 rounded-3xl bg-white text-[#000000] space-y-4 text-left shadow-2xl border-2 border-black">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input type="text" required placeholder="Your Name" className="w-full bg-[#FAF9F6] border border-black/15 rounded-xl p-3 text-xs focus:outline-none focus:border-[#4076E6]" />
              <input type="email" required placeholder="Email Address" className="w-full bg-[#FAF9F6] border border-black/15 rounded-xl p-3 text-xs focus:outline-none focus:border-[#4076E6]" />
            </div>
            <select className="w-full bg-[#FAF9F6] border border-black/15 rounded-xl p-3 text-xs focus:outline-none focus:border-[#4076E6]">
              <option>Select Your Journey: I Want to Organise an Event</option>
              <option>Select Your Journey: I Need a Creative/Technical Service</option>
              <option>Select Your Journey: I Want to Offer My Services (Talent/Roster)</option>
            </select>
            <textarea rows={3} placeholder="Tell us about the project, date, and expected scale..." className="w-full bg-[#FAF9F6] border border-black/15 rounded-xl p-3 text-xs focus:outline-none focus:border-[#4076E6] resize-none" />
            <button type="submit" className="w-full py-4 rounded-xl bg-[#D1211E] hover:bg-[#b01815] text-white font-extended font-bold text-xs uppercase tracking-wider transition-all shadow-md">
              Send Project Inquiry
            </button>
          </form>
        </div>
      </section>

      {/* 10. BRANDED FOOTER WITH WAVY ARM PATTERN */}
      <footer className="py-12 px-6 border-t-2 border-black/10 bg-white text-xs text-neutral-600 font-mono">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
          <BrandLogo size="md" />
          <p>© 2026 NXT LVL Mauritius • Escape The Ordinary</p>
          <div className="flex gap-4">
            <span className="text-[#4076E6] font-bold">01 ECOSYSTEM</span>
            <span>•</span>
            <span className="text-[#D1211E] font-bold">02 TALENT</span>
            <span>•</span>
            <span className="text-[#4076E6] font-bold">03 EXPERIENCE</span>
            <span>•</span>
            <span className="text-black font-bold">04 OUR WAY</span>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-6 pt-4 border-t border-black/5 flex justify-center">
          <WavyArmDivider color="#4076E6" shadowColor="#D1211E" strokeWidth={2} withShadow={true} />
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
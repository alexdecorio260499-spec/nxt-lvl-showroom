import React, { useState } from 'react';
import { Grid as GridIcon, Table, Sparkles, Check, ArrowRight, Award, MessageSquare, Filter, Layers, Smartphone, Zap } from 'lucide-react';
import BrandLogo, { BrandFullLockup } from '../brand/BrandLogo.jsx';
import { WavyArmDivider, RadiatingSpikesBurst, ConcentricEyeTarget, EditorialStamp } from '../brand/BrandMotifs.jsx';
import ConceptCard from './ConceptCard.jsx';
import ComparisonMatrix from './ComparisonMatrix.jsx';

export default function ShowroomHub({
  concepts,
  selectedConceptId,
  onSelectConcept,
  onExploreConcept,
  onOpenSummary,
  onOpenInstagram,
  comments
}) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [viewMode, setViewMode] = useState('grid'); // 'grid' | 'matrix'

  const categories = [
    'All',
    'Client Acquisition Engine',
    'High-Fashion Editorial',
    'Swiss Graphic Design',
    'Contemporary Art-Direction',
    'Warm Editorial Lookbook'
  ];

  const filteredConcepts = selectedCategory === 'All'
    ? concepts
    : concepts.filter(c => c.category === selectedCategory);

  const selectedConcept = concepts.find(c => c.id === selectedConceptId);

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#000000] font-sans selection:bg-[#4076E6] selection:text-white">
      {/* Top Deck Banner */}
      <div className="border-b border-black/10 bg-[#FFFFFF] px-6 py-2.5 text-xs font-mono text-neutral-600 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="w-2.5 h-2.5 rounded-full bg-[#D1211E] animate-ping" />
          <span className="text-[#000000] font-bold">NXT LVL // 10 EDITORIAL WEBSITE DIRECTIONS</span>
        </div>
        <div className="hidden sm:flex items-center gap-6">
          <span>IDENTITY PALETTE: COBALT • POPPY • OBSIDIAN</span>
          <span>CURATED PROPOSAL</span>
          <span className="text-[#4076E6] font-bold">2025 EDITION</span>
        </div>
      </div>

      {/* Main Header */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b-2 border-black/10 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <BrandLogo size="lg" />

          <div className="flex items-center gap-3">
            <button
              onClick={() => onExploreConcept('concept-acquisition')}
              className="px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 bg-[#D1211E] text-white hover:bg-[#b01815] shadow-sm animate-pulse"
            >
              <Zap className="w-3.5 h-3.5 fill-white" />
              <span>⚡ Client Acquisition Engine</span>
            </button>

            <button
              onClick={onOpenInstagram}
              className="px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 bg-[#000000] text-white hover:bg-[#D1211E] border-2 border-transparent shadow-sm"
            >
              <Smartphone className="w-3.5 h-3.5 text-[#4076E6]" />
              <span>Instagram Grids (5 Mockups)</span>
            </button>

            <button
              onClick={onOpenSummary}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 border-2 ${
                selectedConcept
                  ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm'
                  : 'bg-white hover:bg-neutral-50 text-neutral-800 border-black/10'
              }`}
            >
              {selectedConcept ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  <span>Selected: Direction {selectedConcept.number}</span>
                </>
              ) : (
                <>
                  <Award className="w-3.5 h-3.5 text-[#4076E6]" />
                  <span>Review Selections</span>
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Hero Introduction Section */}
      <section className="pt-16 pb-12 px-6 max-w-7xl mx-auto text-center space-y-6">
        {/* Character Logo Centerpiece */}
        <div className="flex flex-col items-center justify-center space-y-3">
          <BrandFullLockup maxHeight="h-28" />
          <div className="flex items-center justify-center gap-2">
            <RadiatingSpikesBurst size={36} />
            <span className="font-mono text-xs uppercase font-bold text-[#D1211E] tracking-widest">
              EDITORIAL DESIGN SHOWROOM
            </span>
            <RadiatingSpikesBurst size={36} />
          </div>
        </div>

        {/* Serpentine divider */}
        <div className="max-w-xl mx-auto">
          <WavyArmDivider color="#4076E6" strokeWidth={3} withShadow={true} />
        </div>

        <div className="space-y-4 max-w-3xl mx-auto">
          <h1 className="text-4xl sm:text-6xl font-black font-syne uppercase tracking-tight text-[#000000] leading-none">
            Website Design Directions
          </h1>
          <p className="text-xl sm:text-2xl font-light text-neutral-800 font-serif italic max-w-2xl mx-auto">
            "10 creative directions. One brand. Which one takes us to the next level?"
          </p>
          <p className="text-neutral-600 text-sm max-w-2xl mx-auto font-sans leading-relaxed">
            Welcome to the creative presentation for <strong>NXT LVL — Escape the Ordinary</strong>. 
            Below are 10 distinct homepage concepts inspired by high-fashion editorial magazine covers, Swiss monographs, and modular visual systems.
          </p>
        </div>

        {/* Selection Status Banner */}
        {selectedConcept && (
          <div className="max-w-xl mx-auto p-4 rounded-2xl bg-emerald-50 border-2 border-emerald-600/40 text-left flex items-center justify-between gap-4 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center font-mono font-bold text-sm">
                {selectedConcept.number}
              </div>
              <div>
                <div className="text-[10px] font-mono text-emerald-700 uppercase font-bold">Currently Selected Direction</div>
                <div className="text-base font-bold text-[#000000] font-syne">{selectedConcept.name}</div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => onExploreConcept(selectedConcept.id)}
                className="px-3.5 py-1.5 rounded-lg bg-neutral-100 hover:bg-neutral-200 text-xs text-black font-bold transition-colors flex items-center gap-1.5"
              >
                <span>Explore Mockup</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={onOpenSummary}
                className="px-3.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-xs text-white font-bold transition-colors"
              >
                Review Proposal
              </button>
            </div>
          </div>
        )}

        {/* Instagram Grid Mockups Spotlight Banner */}
        <div className="mt-8 p-6 rounded-3xl bg-gradient-to-r from-[#000000] via-[#1a1b24] to-[#000000] text-white border-2 border-black shadow-lg text-left relative overflow-hidden">
          <div className="absolute right-0 top-0 bottom-0 w-1/3 opacity-15 pointer-events-none flex items-center justify-end pr-8">
            <RadiatingSpikesBurst size={140} />
          </div>
          <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 bg-[#D1211E] text-white font-mono text-[10px] font-bold uppercase tracking-wider rounded">
                  NEW FOR TOMORROW'S PRESENTATION
                </span>
                <span className="text-xs font-mono text-[#4076E6] font-bold">
                  SLIDES 22 & 23 STRATEGY
                </span>
              </div>
              <h3 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-white">
                5 Instagram Grid Mockups & Feed Strategies
              </h3>
              <p className="text-xs text-gray-300 leading-relaxed">
                Presenting 5 distinct social media grid directions for the client: <strong>The Core Manifesto</strong>, <strong>The Serpentine Continuum</strong> (continuous wavy puzzle grid), <strong>The Radiating Sunburst</strong>, <strong>The Swiss Monograph Lookbook</strong>, and <strong>The Modular Duotone Matrix</strong>.
              </p>
            </div>
            <button
              onClick={onOpenInstagram}
              className="px-5 py-3 rounded-xl bg-[#D1211E] hover:bg-white hover:text-[#000000] text-white font-mono text-xs font-bold uppercase tracking-wider transition-all shadow-md flex items-center gap-2 flex-shrink-0"
            >
              <Smartphone className="w-4 h-4" />
              <span>Explore 5 Social Grids</span>
            </button>
          </div>
        </div>
      </section>

      {/* Filter and View Mode Switcher */}
      <section className="px-6 max-w-7xl mx-auto mb-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 p-3 rounded-2xl bg-white border-2 border-black/10 shadow-xs">
          {/* Category Tabs */}
          <div className="flex flex-wrap items-center gap-1.5 w-full md:w-auto">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  selectedCategory === cat
                    ? 'bg-[#4076E6] text-white shadow-xs'
                    : 'text-neutral-600 hover:text-black hover:bg-neutral-100'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* View Toggle */}
          <div className="flex items-center gap-1 bg-neutral-100 p-1 rounded-xl border border-black/5 self-end md:self-auto">
            <button
              onClick={() => setViewMode('grid')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                viewMode === 'grid'
                  ? 'bg-white text-black shadow-xs'
                  : 'text-neutral-600 hover:text-black'
              }`}
            >
              <GridIcon className="w-3.5 h-3.5 text-[#4076E6]" />
              <span>Grid View</span>
            </button>
            <button
              onClick={() => setViewMode('matrix')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                viewMode === 'matrix'
                  ? 'bg-white text-black shadow-xs'
                  : 'text-neutral-600 hover:text-black'
              }`}
            >
              <Table className="w-3.5 h-3.5 text-[#D1211E]" />
              <span>Comparison Matrix</span>
            </button>
          </div>
        </div>
      </section>

      {/* Main Concepts Display Area */}
      <section className="px-6 max-w-7xl mx-auto pb-24">
        {viewMode === 'grid' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredConcepts.map((c) => (
              <ConceptCard
                key={c.id}
                concept={c}
                isSelected={c.id === selectedConceptId}
                onSelect={(id) => onSelectConcept(id)}
                onExplore={() => onExploreConcept(c.id)}
                hasNote={Boolean(comments[c.id])}
              />
            ))}
          </div>
        ) : (
          <ComparisonMatrix
            concepts={filteredConcepts}
            selectedConceptId={selectedConceptId}
            onSelectConcept={onSelectConcept}
            onExploreConcept={onExploreConcept}
          />
        )}
      </section>

      {/* Final Summary Banner at Bottom */}
      <section className="py-20 px-6 bg-white border-t-2 border-black/10 text-center">
        <div className="max-w-3xl mx-auto space-y-6">
          <RadiatingSpikesBurst size={48} className="mx-auto" />
          <span className="text-xs font-mono uppercase tracking-widest text-[#D1211E] font-bold">
            CLIENT PROPOSAL REVIEW
          </span>
          <h2 className="text-3xl sm:text-5xl font-black font-syne uppercase text-[#000000]">
            Ready to share your decision with the creative team?
          </h2>
          <p className="text-neutral-600 text-sm max-w-xl mx-auto font-light">
            Once you have explored the 10 editorial directions, review your selection and notes. You can export or copy a consolidated summary for Ryan and the agency.
          </p>

          <button
            onClick={onOpenSummary}
            className="px-8 py-4 rounded-2xl bg-[#4076E6] hover:bg-[#2565db] text-white font-syne font-black text-xs uppercase tracking-widest transition-all shadow-md shadow-blue-500/20"
          >
            Review Selection & Comments
          </button>
        </div>
      </section>

      {/* Agency Proposal Footer */}
      <footer className="py-12 px-6 border-t border-black/10 bg-[#FAF9F6] text-xs font-mono text-neutral-500">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <BrandLogo size="sm" />
          <p>NXT LVL 2025 Editorial Design Showroom • Mauritius</p>
          <p>CONFIDENTIAL CLIENT PROPOSAL</p>
        </div>
      </footer>
    </div>
  );
}

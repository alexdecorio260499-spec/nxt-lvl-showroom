import React, { useState } from 'react';
import { Grid as GridIcon, Table, Sparkles, Check, ArrowRight, Award, MessageSquare, Filter, Layers, Smartphone, Zap, Calendar, RotateCcw, Trash2 } from 'lucide-react';
import BrandLogo, { BrandFullLockup } from '../brand/BrandLogo.jsx';
import { WavyArmDivider, RadiatingSpikesBurst, ConcentricEyeTarget, EditorialStamp } from '../brand/BrandMotifs.jsx';
import ConceptCard from './ConceptCard.jsx';
import ComparisonMatrix from './ComparisonMatrix.jsx';
import DeleteConfirmModal from '../common/DeleteConfirmModal.jsx';

export default function ShowroomHub({
  concepts,
  selectedConceptId,
  onSelectConcept,
  onExploreConcept,
  onOpenSummary,
  onOpenInstagram,
  onOpenPost01Comparison,
  onOpenStrategy,
  comments
}) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [viewMode, setViewMode] = useState('grid'); // 'grid' | 'matrix'

  // Persistent concept deletions
  const [deletedConceptIds, setDeletedConceptIds] = useState(() => {
    try {
      const saved = localStorage.getItem('nxt_lvl_deleted_concepts');
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  });
  const [conceptToDelete, setConceptToDelete] = useState(null);
  const [undoDeletedConcept, setUndoDeletedConcept] = useState(null);

  const categories = [
    'All',
    'Client Acquisition Engine',
    'High-Fashion Editorial',
    'Swiss Graphic Design',
    'Contemporary Art-Direction',
    'Warm Editorial Lookbook'
  ];

  const visibleConcepts = concepts.filter(c => !deletedConceptIds.includes(c.id));

  const filteredConcepts = selectedCategory === 'All'
    ? visibleConcepts
    : visibleConcepts.filter(c => c.category === selectedCategory);

  const selectedConcept = visibleConcepts.find(c => c.id === selectedConceptId);

  const handleDeleteConfirm = () => {
    if (!conceptToDelete) return;
    const nextDeleted = [...deletedConceptIds, conceptToDelete.id];
    setDeletedConceptIds(nextDeleted);
    localStorage.setItem('nxt_lvl_deleted_concepts', JSON.stringify(nextDeleted));
    setUndoDeletedConcept(conceptToDelete);
    setConceptToDelete(null);
    setTimeout(() => {
      setUndoDeletedConcept(prev => (prev?.id === conceptToDelete.id ? null : prev));
    }, 6000);
  };

  const handleUndoDelete = () => {
    if (!undoDeletedConcept) return;
    const nextDeleted = deletedConceptIds.filter(id => id !== undoDeletedConcept.id);
    setDeletedConceptIds(nextDeleted);
    localStorage.setItem('nxt_lvl_deleted_concepts', JSON.stringify(nextDeleted));
    setUndoDeletedConcept(null);
  };

  const handleRestoreAll = () => {
    setDeletedConceptIds([]);
    localStorage.removeItem('nxt_lvl_deleted_concepts');
  };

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

          <div className="flex items-center gap-2 sm:gap-3 flex-wrap justify-end">
            <button
              onClick={onOpenStrategy}
              className="px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 bg-[#4076E6] text-white hover:bg-[#285dc7] shadow-sm"
              title="View December-January Campaign Strategy & Content Calendar"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Dec–Jan Strategy</span>
            </button>

            <button
              onClick={() => onExploreConcept('concept-acquisition')}
              className="px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 bg-[#D1211E] text-white hover:bg-[#b01815] shadow-sm animate-pulse"
            >
              <Zap className="w-3.5 h-3.5 fill-white" />
              <span>⚡ Acquisition Engine</span>
            </button>

            <button
              onClick={onOpenInstagram}
              className="px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 bg-[#000000] text-white hover:bg-[#D1211E] border-2 border-transparent shadow-sm"
            >
              <Smartphone className="w-3.5 h-3.5 text-[#4076E6]" />
              <span>Instagram Grids</span>
            </button>

            <button
              onClick={onOpenSummary}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 border-2 ${
                selectedConcept
                  ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm'
                  : 'bg-white hover:bg-neutral-50 text-neutral-800 border-black/10'
              }`}
            >
              {selectedConcept ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  <span>Selected: {selectedConcept.number}</span>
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
          <div className="relative z-10 space-y-5">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div className="space-y-2 max-w-2xl">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="px-2.5 py-0.5 bg-[#D1211E] text-white font-mono text-[10px] font-bold uppercase tracking-wider rounded">
                    NEW POST 01 CAROUSEL MOCKUPS ADDED
                  </span>
                  <span className="text-xs font-mono text-[#4076E6] font-bold">
                    OPTION A SINGLE vs. OPTION B 15-SLIDE ARCHIVE CAROUSEL
                  </span>
                </div>
                <h3 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-white">
                  Transitional Photo-First Directions + Post 01 Comparison Suite
                </h3>
                <p className="text-xs text-gray-300 leading-relaxed">
                  Explore the 5 new <strong>Transitional Image-First Directions</strong> (<em>The Editorial Layer</em> featuring the new <strong>15-Slide Post 01 Archive Carousel</strong> vs. Single Photo comparison, plus <em>The Organic Frame</em>, <em>The Visual Signature</em>, <em>The Colour Accent</em> &amp; <em>The Documentary Story</em>).
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2.5 flex-shrink-0">
                <button
                  onClick={onOpenPost01Comparison}
                  className="px-5 py-3 rounded-xl bg-[#4076E6] hover:bg-white hover:text-[#000000] text-white font-mono text-xs font-bold uppercase tracking-wider transition-all shadow-md flex items-center gap-2"
                >
                  <Layers className="w-4 h-4" />
                  <span>Post 01: Single vs. 15 Carousel</span>
                </button>
                <button
                  onClick={onOpenInstagram}
                  className="px-5 py-3 rounded-xl bg-[#D1211E] hover:bg-white hover:text-[#000000] text-white font-mono text-xs font-bold uppercase tracking-wider transition-all shadow-md flex items-center gap-2"
                >
                  <Smartphone className="w-4 h-4" />
                  <span>Open Social Identity Suite</span>
                </button>
              </div>
            </div>

            {/* Direct Thumbnail Preview Strip of Post 01 Comparison & Carousel Slides */}
            <div
              onClick={onOpenPost01Comparison}
              className="grid grid-cols-3 sm:grid-cols-6 gap-2.5 pt-4 border-t border-white/10 cursor-pointer group"
              title="Click to inspect Post 01 Single vs. 15-Slide Carousel Comparison"
            >
              {[
                { label: 'Option A · Single', src: '/assets/instagram/transitional/editorial_layer/grid_p01.jpg' },
                { label: 'Slide 01 · Cover', src: '/assets/instagram/transitional/editorial_layer/post_01_carousel/slide_01.jpg' },
                { label: 'Slide 04 · Rooms', src: '/assets/instagram/transitional/editorial_layer/post_01_carousel/slide_04.jpg' },
                { label: 'Slide 09 · Horizons', src: '/assets/instagram/transitional/editorial_layer/post_01_carousel/slide_09.jpg' },
                { label: 'Slide 12 · Panorama', src: '/assets/instagram/transitional/editorial_layer/post_01_carousel/slide_12.jpg' },
                { label: 'Slide 15 · Finale', src: '/assets/instagram/transitional/editorial_layer/post_01_carousel/slide_15.jpg' }
              ].map((thumb) => (
                <div key={thumb.label} className="rounded-xl overflow-hidden bg-white/5 border border-white/15 group-hover:border-[#4076E6] transition-colors">
                  <div className="aspect-square overflow-hidden">
                    <img src={thumb.src} alt={thumb.label} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                  </div>
                  <div className="px-2 py-1 text-[9px] font-mono font-bold text-gray-200 truncate">
                    {thumb.label}
                  </div>
                </div>
              ))}
            </div>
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

            {deletedConceptIds.length > 0 && (
              <button
                onClick={handleRestoreAll}
                className="px-3 py-1.5 rounded-xl text-xs font-mono font-bold text-red-600 bg-red-50 hover:bg-red-100 border border-red-200 transition-all flex items-center gap-1 ml-auto md:ml-2"
                title="Restore all hidden concepts"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Restore ({deletedConceptIds.length})</span>
              </button>
            )}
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
                onDelete={setConceptToDelete}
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

      {/* Delete Confirmation Modal */}
      <DeleteConfirmModal
        isOpen={Boolean(conceptToDelete)}
        onClose={() => setConceptToDelete(null)}
        onConfirm={handleDeleteConfirm}
        itemTitle={conceptToDelete ? `${conceptToDelete.number} — ${conceptToDelete.name}` : ''}
        itemType="concept"
      />

      {/* Undo Notification Toast */}
      {undoDeletedConcept && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#000000] text-white px-5 py-3.5 rounded-2xl shadow-2xl border border-white/20 flex items-center gap-4 animate-in fade-in slide-in-from-bottom-5">
          <span className="text-xs font-mono">
            Removed <strong>{undoDeletedConcept.name}</strong> from showroom
          </span>
          <button
            type="button"
            onClick={handleUndoDelete}
            className="px-3 py-1 rounded-lg bg-[#4076E6] hover:bg-[#2565db] text-xs font-bold font-mono uppercase text-white transition-colors"
          >
            Undo
          </button>
        </div>
      )}
    </div>
  );
}

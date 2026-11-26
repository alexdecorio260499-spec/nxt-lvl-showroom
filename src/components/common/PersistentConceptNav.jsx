import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Grid, Check, Sparkles, MessageSquare, ChevronDown, Smartphone } from 'lucide-react';
import confetti from 'canvas-confetti';
import BrandLogo from './BrandLogo.jsx';
import { WavyArmDivider, ConcentricEyeTarget } from '../brand/BrandMotifs.jsx';

export default function PersistentConceptNav({
  concepts,
  currentIndex,
  onSelectConcept,
  onNavigateIndex,
  onBackToHub,
  onOpenInstagram,
  selectedConceptId,
  onToggleSelect,
  onOpenFeedback,
  notesCount = 0
}) {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const currentConcept = concepts[currentIndex];
  const isSelected = selectedConceptId === currentConcept.id;

  const handleSelectClick = () => {
    onToggleSelect(currentConcept.id);
    if (!isSelected) {
      try {
        confetti({
          particleCount: 70,
          spread: 80,
          origin: { y: 0.15 },
          colors: ['#4076E6', '#D1211E', '#000000']
        });
      } catch (e) {}
    }
  };

  const handlePrev = () => {
    const prev = (currentIndex - 1 + concepts.length) % concepts.length;
    onNavigateIndex(prev);
  };

  const handleNext = () => {
    const next = (currentIndex + 1) % concepts.length;
    onNavigateIndex(next);
  };

  return (
    <nav className="sticky top-0 z-50 bg-[#FFFFFF]/95 backdrop-blur-md border-b border-black/10 text-[#000000] shadow-sm transition-all">
      {/* Top red-and-blue wavy progress line */}
      <div className="w-full bg-neutral-100 h-1 relative overflow-hidden">
        <div 
          className="bg-gradient-to-r from-[#4076E6] via-[#D1211E] to-[#4076E6] h-full transition-all duration-300"
          style={{ width: `${((currentIndex + 1) / concepts.length) * 100}%` }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-2 sm:gap-4">
        {/* Left: Brand + Back to Showroom Hub */}
        <div className="flex items-center gap-3">
          <button
            onClick={onBackToHub}
            className="group flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-bold bg-[#FAF9F6] hover:bg-neutral-100 border border-black/10 transition-all text-[#000000]"
            title="Return to 10 Concepts Overview"
          >
            <Grid className="w-3.5 h-3.5 text-[#4076E6] group-hover:rotate-90 transition-transform" />
            <span className="hidden sm:inline">All 10 Directions</span>
            <span className="sm:hidden">All</span>
          </button>

          {/* Stepper buttons */}
          <div className="flex items-center space-x-1 border-l border-black/10 pl-3">
            <button
              onClick={handlePrev}
              className="p-1.5 rounded-lg hover:bg-neutral-100 text-neutral-600 hover:text-black transition-colors"
              title="Previous Concept (Arrow Left)"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={handleNext}
              className="p-1.5 rounded-lg hover:bg-neutral-100 text-neutral-600 hover:text-black transition-colors"
              title="Next Concept (Arrow Right)"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Center: Direction Dropdown Switcher */}
        <div className="relative">
          <button
            onClick={() => setDropdownOpen(!dropdownOpen)}
            className="flex items-center gap-2 sm:gap-3 px-3 py-1.5 rounded-xl hover:bg-neutral-100 transition-all text-left border border-transparent hover:border-black/5"
          >
            <img 
              src="/assets/brand/nxt-character-icon.png" 
              alt="Icon" 
              className="w-6 h-6 object-contain hidden sm:inline-block"
            />
            <div className="flex flex-col">
              <div className="flex items-center gap-1.5 whitespace-nowrap">
                <span className="text-[10px] sm:text-xs font-mono uppercase text-[#D1211E] font-bold tracking-wider">
                  DIRECTION {currentConcept.number}/{concepts.length}
                </span>
                {isSelected && (
                  <span className="inline-flex items-center gap-1 text-[9px] px-1.5 py-0.2 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-300 font-bold">
                    <Check className="w-2.5 h-2.5" /> Selected
                  </span>
                )}
              </div>
              <span className="text-xs sm:text-sm font-bold tracking-tight text-[#000000] truncate max-w-[140px] sm:max-w-[260px] whitespace-nowrap">
                {currentConcept.name}
              </span>
            </div>
            <ChevronDown className={`w-4 h-4 text-neutral-500 transition-transform ${dropdownOpen ? 'rotate-180' : ''}`} />
          </button>

          {/* Dropdown Menu */}
          {dropdownOpen && (
            <div className="absolute left-1/2 -translate-x-1/2 mt-2 w-72 sm:w-88 bg-white border border-black/15 rounded-2xl shadow-2xl p-2 z-50 animate-in fade-in zoom-in-95 duration-150">
              <div className="px-3 py-2 text-[10px] font-mono uppercase tracking-wider text-neutral-400 border-b border-black/5 flex items-center justify-between">
                <span>Switch Direction ({concepts.length} Concepts)</span>
                <span className="text-[#4076E6] font-bold">Editorial 2025</span>
              </div>
              <div className="max-h-84 overflow-y-auto py-1 space-y-1">
                {concepts.map((c, i) => (
                  <button
                    key={c.id}
                    onClick={() => {
                      onNavigateIndex(i);
                      setDropdownOpen(false);
                    }}
                    className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-left text-xs transition-colors ${
                      i === currentIndex 
                        ? 'bg-[#4076E6]/10 text-[#4076E6] font-bold border border-[#4076E6]/30' 
                        : 'text-neutral-700 hover:bg-neutral-50 hover:text-black'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-neutral-100 text-neutral-600 font-bold">{c.number}</span>
                      <span className="truncate">{c.name}</span>
                    </div>
                    {selectedConceptId === c.id && (
                      <span className="text-[10px] text-emerald-600 font-bold">Choice</span>
                    )}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right: Selection Action & Feedback */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Instagram Grids trigger */}
          <button
            onClick={onOpenInstagram}
            className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl text-xs font-semibold bg-[#FAF9F6] hover:bg-neutral-100 border border-black/10 text-neutral-700 hover:text-black transition-all"
            title="Switch to Instagram Grid Mockups"
          >
            <Smartphone className="w-3.5 h-3.5 text-[#D1211E]" />
            <span className="hidden lg:inline">Instagram</span>
          </button>

          {/* Notes trigger */}
          <button
            onClick={onOpenFeedback}
            className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl text-xs font-semibold bg-[#FAF9F6] hover:bg-neutral-100 border border-black/10 text-neutral-700 hover:text-black transition-all"
            title="Leave Client Notes for this concept"
          >
            <MessageSquare className="w-3.5 h-3.5 text-[#4076E6]" />
            <span className="hidden md:inline">Notes</span>
            {notesCount > 0 && (
              <span className="w-4 h-4 rounded-full bg-[#D1211E] text-white text-[9px] flex items-center justify-center font-bold">
                {notesCount}
              </span>
            )}
          </button>

          {/* Primary Select Action */}
          <button
            onClick={handleSelectClick}
            className={`flex items-center gap-1.5 px-3.5 sm:px-4 py-1.5 rounded-xl text-xs sm:text-sm font-bold transition-all shadow-sm ${
              isSelected
                ? 'bg-emerald-600 hover:bg-emerald-500 text-white border border-emerald-500 shadow-emerald-700/20'
                : 'bg-[#4076E6] hover:bg-[#2866d6] text-white border border-[#4076E6] hover:shadow-blue-500/20'
            }`}
          >
            {isSelected ? (
              <>
                <Check className="w-3.5 h-3.5" />
                <span>Selected</span>
              </>
            ) : (
              <>
                <Sparkles className="w-3.5 h-3.5 text-[#D1211E]" />
                <span>Select Concept</span>
              </>
            )}
          </button>
        </div>
      </div>
    </nav>
  );
}

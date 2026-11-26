import React, { useState } from 'react';
import { Check, Sparkles, MessageSquare, ArrowRight, ArrowLeft, Grid, Send } from 'lucide-react';
import confetti from 'canvas-confetti';
import { WavyArmDivider, RadiatingSpikesBurst } from '../brand/BrandMotifs.jsx';

export default function ConceptBottomCTA({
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
  const [localComment, setLocalComment] = useState(comment || '');
  const [savedBadge, setSavedBadge] = useState(false);

  const handleSelect = () => {
    onToggleSelect(concept.id);
    if (!isSelected) {
      try {
        confetti({
          particleCount: 80,
          spread: 80,
          origin: { y: 0.8 },
          colors: ['#4076E6', '#D1211E', '#000000']
        });
      } catch (e) {}
    }
  };

  const handleSaveNote = () => {
    onSaveComment(concept.id, localComment);
    setSavedBadge(true);
    setTimeout(() => setSavedBadge(false), 2000);
  };

  return (
    <section className="py-24 px-4 sm:px-6 bg-[#FAF9F6] border-t-2 border-black/10 text-[#000000] relative overflow-hidden">
      {/* Decorative Wavy Divider at top */}
      <div className="absolute top-0 left-0 right-0">
        <WavyArmDivider color="#4076E6" />
      </div>

      <div className="max-w-4xl mx-auto relative z-10 text-center pt-6">
        {/* Radiating spikes motif */}
        <div className="flex justify-center mb-4">
          <RadiatingSpikesBurst size={56} />
        </div>

        {/* Direction badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-black/10 text-xs font-mono tracking-wider text-neutral-600 mb-6 shadow-xs">
          <span>EDITORIAL DIRECTION {concept.number} OF 10</span>
          <span>•</span>
          <span className="text-[#4076E6] uppercase font-bold">{concept.name}</span>
        </div>

        {/* Section Heading */}
        <h2 className="text-3xl sm:text-5xl font-black font-syne tracking-tight mb-4 text-[#000000]">
          Could this be the direction for NXT LVL?
        </h2>
        <p className="text-base sm:text-lg text-neutral-600 max-w-2xl mx-auto mb-8 font-light leading-relaxed">
          Reflect on how this editorial design represents our brand identity: "Escape the Ordinary". 
          Click below to select this direction as your choice or leave feedback for Ryan and the creative team.
        </p>

        {/* Action Button */}
        <div className="flex flex-wrap items-center justify-center gap-4 mb-10">
          <button
            onClick={handleSelect}
            className={`px-8 py-4 rounded-2xl text-base sm:text-lg font-bold transition-all transform active:scale-95 shadow-md flex items-center gap-3 border-2 ${
              isSelected
                ? 'bg-emerald-600 hover:bg-emerald-500 text-white border-emerald-600 shadow-emerald-700/30'
                : 'bg-[#4076E6] hover:bg-[#2565db] text-white border-[#4076E6] shadow-blue-600/30'
            }`}
          >
            {isSelected ? (
              <>
                <Check className="w-5 h-5 text-white" />
                <span>DIRECTION {concept.number} IS SELECTED</span>
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5 text-[#D1211E]" />
                <span>SELECT THIS CONCEPT</span>
              </>
            )}
          </button>

          {isSelected && (
            <button
              onClick={onOpenSummary}
              className="px-6 py-4 rounded-2xl text-base font-bold bg-white hover:bg-neutral-50 border-2 border-black/10 text-[#000000] transition-all flex items-center gap-2 shadow-sm"
            >
              <span>Review Selection Summary</span>
              <ArrowRight className="w-4 h-4 text-[#4076E6]" />
            </button>
          )}
        </div>

        {/* Client Notes Box */}
        <div className="max-w-xl mx-auto bg-white border-2 border-black/10 rounded-2xl p-5 text-left shadow-sm mb-12">
          <div className="flex items-center justify-between mb-3">
            <label className="text-xs font-bold uppercase tracking-wider text-[#000000] flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-[#4076E6]" />
              Client Notes for Direction {concept.number}
            </label>
            {savedBadge && (
              <span className="text-xs text-emerald-600 font-bold flex items-center gap-1 animate-pulse">
                <Check className="w-3 h-3" /> Saved to browser!
              </span>
            )}
          </div>
          <p className="text-xs text-neutral-500 mb-3">
            Explain what you like about this editorial direction or what you would fine-tune:
          </p>
          <textarea
            value={localComment}
            onChange={(e) => setLocalComment(e.target.value)}
            onBlur={handleSaveNote}
            rows={3}
            placeholder="e.g. Love the blue color block and wavy line dividers, very strong editorial feel..."
            className="w-full bg-[#FAF9F6] border border-black/10 rounded-xl p-3 text-sm text-[#000000] placeholder-neutral-400 focus:outline-none focus:border-[#4076E6] transition-colors resize-none"
          />
          <div className="mt-3 flex items-center justify-between">
            <span className="text-[11px] text-neutral-400">
              Saved automatically in local browser storage.
            </span>
            <button
              onClick={handleSaveNote}
              className="px-4 py-1.5 rounded-lg text-xs font-bold bg-[#000000] text-white hover:bg-[#4076E6] transition-colors flex items-center gap-1.5"
            >
              <Send className="w-3 h-3" />
              <span>Save Note</span>
            </button>
          </div>
        </div>

        {/* Bottom Direction Navigation Footer */}
        <div className="border-t border-black/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm font-semibold text-neutral-600">
          <button
            onClick={onPrevConcept}
            className="flex items-center gap-2 hover:text-[#4076E6] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Previous Direction</span>
          </button>

          <button
            onClick={onBackToHub}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white hover:bg-neutral-100 text-[#000000] transition-colors border border-black/10 shadow-xs"
          >
            <Grid className="w-4 h-4 text-[#4076E6]" />
            <span>Back to All 10 Directions</span>
          </button>

          <button
            onClick={onNextConcept}
            className="flex items-center gap-2 hover:text-[#4076E6] transition-colors"
          >
            <span>Next Direction</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}

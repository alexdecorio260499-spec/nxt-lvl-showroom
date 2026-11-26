import React, { useState } from 'react';
import { X, Check, Copy, Download, Sparkles, MessageSquare, ArrowRight, Award } from 'lucide-react';
import BrandLogo from './BrandLogo.jsx';
import { WavyArmDivider, RadiatingSpikesBurst } from '../brand/BrandMotifs.jsx';

export default function SelectionModal({
  isOpen,
  onClose,
  concepts,
  selectedConceptId,
  onSelectConcept,
  comments,
  onSaveComment,
  onViewConcept
}) {
  if (!isOpen) return null;

  const selectedConcept = concepts.find(c => c.id === selectedConceptId);
  const [copied, setCopied] = useState(false);
  const [generalFeedback, setGeneralFeedback] = useState(comments.general || '');

  const generateSummaryText = () => {
    let text = `=========================================\n`;
    text += `NXT LVL WEBSITE CONCEPT SELECTION REPORT\n`;
    text += `Escape The Ordinary — 10 Editorial Directions\n`;
    text += `Date: ${new Date().toLocaleDateString()}\n`;
    text += `=========================================\n\n`;

    if (selectedConcept) {
      text += `SELECTED DESIGN DIRECTION:\n`;
      text += `DIRECTION ${selectedConcept.number} — ${selectedConcept.name.toUpperCase()}\n`;
      text += `Tagline: ${selectedConcept.tagline}\n`;
      text += `Typography: ${selectedConcept.typography.heading} + ${selectedConcept.typography.body}\n`;
      text += `Best For: ${selectedConcept.bestFor}\n\n`;
      
      const selNotes = comments[selectedConcept.id];
      if (selNotes) {
        text += `CLIENT NOTES FOR THIS DIRECTION:\n"${selNotes}"\n\n`;
      }
    } else {
      text += `No specific concept has been marked as final yet.\n\n`;
    }

    const otherNotes = concepts.filter(c => comments[c.id] && c.id !== selectedConceptId);
    if (otherNotes.length > 0) {
      text += `NOTES ON OTHER DIRECTIONS EXPLORED:\n`;
      otherNotes.forEach(c => {
        text += `- Direction ${c.number} (${c.name}): "${comments[c.id]}"\n`;
      });
      text += `\n`;
    }

    if (generalFeedback) {
      text += `OVERALL CLIENT FEEDBACK & NEXT STEPS:\n"${generalFeedback}"\n\n`;
    }

    text += `=========================================\n`;
    text += `NXT LVL — Editorial Design Proposal Showroom\n`;
    return text;
  };

  const handleCopy = () => {
    const text = generateSummaryText();
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleDownload = () => {
    const text = generateSummaryText();
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `nxt-lvl-concept-selection-${selectedConcept ? selectedConcept.number : 'summary'}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-3xl max-h-[90vh] bg-white border-2 border-black/15 rounded-3xl shadow-2xl overflow-hidden flex flex-col text-[#000000]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-5 border-b border-black/10 flex items-center justify-between bg-[#FAF9F6]">
          <div className="flex items-center gap-3">
            <BrandLogo size="sm" />
            <span className="text-xs font-mono uppercase tracking-widest text-neutral-500 border-l border-black/15 pl-3">
              Editorial Proposal Selection
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-neutral-200 text-neutral-500 hover:text-black transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-6">
          {selectedConcept ? (
            <div className="bg-[#FAF7F2] border-2 border-[#4076E6]/30 rounded-2xl p-6 relative overflow-hidden shadow-xs">
              <div className="absolute top-0 right-0 p-4">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold border border-emerald-300">
                  <Check className="w-3.5 h-3.5" /> Client Preferred Direction
                </span>
              </div>

              <div className="flex items-center gap-2 text-xs font-mono text-[#D1211E] uppercase tracking-wider mb-2 font-bold">
                <Award className="w-4 h-4" />
                <span>Selected Direction {selectedConcept.number} / {concepts.length}</span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-black font-syne mb-2 text-[#000000]">
                {selectedConcept.name}
              </h3>
              <p className="text-sm text-neutral-600 mb-4 italic">
                "{selectedConcept.tagline}"
              </p>
              <p className="text-sm text-neutral-700 mb-5 leading-relaxed">
                {selectedConcept.description}
              </p>

              {/* Specs Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 border-t border-black/10 text-xs">
                <div>
                  <span className="text-neutral-500 uppercase font-mono tracking-wider block mb-1">Typography Pairing:</span>
                  <span className="font-bold text-[#000000]">{selectedConcept.typography.heading}</span>
                </div>
                <div>
                  <span className="text-neutral-500 uppercase font-mono tracking-wider block mb-1">Best Suited For:</span>
                  <span className="font-bold text-[#000000]">{selectedConcept.bestFor}</span>
                </div>
              </div>

              {/* Color swatches */}
              <div className="mt-4 flex items-center gap-2">
                <span className="text-xs text-neutral-500 mr-2 font-mono">Palette:</span>
                {selectedConcept.paletteSwatches.map((col, idx) => (
                  <span 
                    key={idx} 
                    className="w-5 h-5 rounded-md border border-black/20 inline-block shadow-xs"
                    style={{ backgroundColor: col }}
                    title={col}
                  />
                ))}
              </div>

              {/* Client notes input */}
              <div className="mt-5 pt-4 border-t border-black/10">
                <label className="text-xs font-bold uppercase tracking-wider text-[#000000] block mb-2">
                  Client Notes for Direction {selectedConcept.number}:
                </label>
                <textarea
                  value={comments[selectedConcept.id] || ''}
                  onChange={(e) => onSaveComment(selectedConcept.id, e.target.value)}
                  placeholder="Add specific comments about what you love or want to refine for this direction..."
                  rows={2}
                  className="w-full bg-white border border-black/15 rounded-xl p-3 text-xs text-[#000000] placeholder-neutral-400 focus:outline-none focus:border-[#4076E6] resize-none"
                />
              </div>

              {/* View full page link */}
              <div className="mt-4 flex justify-end">
                <button
                  onClick={() => {
                    onViewConcept(selectedConcept.id);
                    onClose();
                  }}
                  className="inline-flex items-center gap-1.5 text-xs text-[#4076E6] hover:text-[#2565db] font-bold"
                >
                  <span>Explore this page in full</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ) : (
            <div className="text-center py-10 px-4 bg-[#FAF9F6] rounded-2xl border-2 border-dashed border-black/15">
              <RadiatingSpikesBurst size={48} className="mx-auto mb-3" />
              <h3 className="text-lg font-bold text-[#000000] mb-2">No Direction Selected Yet</h3>
              <p className="text-sm text-neutral-500 max-w-md mx-auto mb-6">
                Explore the 10 editorial directions and click "Select Concept" on your preferred direction to compare and compile your handover feedback.
              </p>
              <button
                onClick={onClose}
                className="px-6 py-2.5 rounded-xl bg-[#4076E6] text-white text-xs font-bold hover:bg-[#2565db] transition-colors"
              >
                Browse All 10 Directions
              </button>
            </div>
          )}

          {/* Quick concept switcher */}
          <div>
            <label className="text-xs font-mono uppercase tracking-wider text-neutral-500 block mb-3 font-bold">
              Switch or Compare with Other Directions:
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
              {concepts.map((c) => {
                const isThis = c.id === selectedConceptId;
                const hasNote = Boolean(comments[c.id]);
                return (
                  <button
                    key={c.id}
                    onClick={() => onSelectConcept(c.id)}
                    className={`p-2.5 rounded-xl text-left border-2 transition-all text-xs flex flex-col justify-between ${
                      isThis 
                        ? 'bg-[#4076E6]/10 border-[#4076E6] text-[#000000] font-bold' 
                        : 'bg-white border-black/10 text-neutral-700 hover:bg-neutral-50'
                    }`}
                  >
                    <div className="flex items-center justify-between w-full mb-1">
                      <span className="font-mono text-[10px] text-neutral-500 font-bold">{c.number}</span>
                      {hasNote && <span className="w-1.5 h-1.5 rounded-full bg-[#D1211E]" title="Has note" />}
                    </div>
                    <span className="truncate w-full font-medium">{c.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Overall feedback */}
          <div className="bg-[#FAF9F6] p-4 rounded-2xl border border-black/10">
            <label className="text-xs font-bold uppercase tracking-wider text-[#000000] flex items-center gap-2 mb-2">
              <MessageSquare className="w-4 h-4 text-[#4076E6]" />
              General Feedback for Creative Director:
            </label>
            <textarea
              value={generalFeedback}
              onChange={(e) => {
                setGeneralFeedback(e.target.value);
                onSaveComment('general', e.target.value);
              }}
              rows={3}
              placeholder="Any overall instructions for Ryan and the design team (e.g. 'We love Direction 01 typography with Direction 05 field notes stamps...')"
              className="w-full bg-white border border-black/15 rounded-xl p-3 text-xs text-[#000000] placeholder-neutral-400 focus:outline-none focus:border-[#4076E6] resize-none"
            />
          </div>
        </div>

        {/* Modal Actions Footer */}
        <div className="px-6 py-4 border-t border-black/10 bg-[#FAF9F6] flex flex-wrap items-center justify-between gap-3">
          <div className="text-xs text-neutral-500 font-mono">
            Selection & notes are saved in your local browser storage.
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handleCopy}
              className="px-4 py-2 rounded-xl text-xs font-bold bg-white hover:bg-neutral-100 text-[#000000] border border-black/20 transition-colors flex items-center gap-1.5"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied to Clipboard!' : 'Copy Summary'}</span>
            </button>
            <button
              onClick={handleDownload}
              className="px-4 py-2 rounded-xl text-xs font-bold bg-[#4076E6] hover:bg-[#2565db] text-white transition-colors flex items-center gap-1.5"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export .txt</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

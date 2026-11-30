import React from 'react';
import { ArrowRight, Check, Star, MessageSquare, Trash2 } from 'lucide-react';
import { WavyArmDivider, RadiatingSpikesBurst, ConcentricEyeTarget, EditorialStamp } from '../brand/BrandMotifs.jsx';

export default function ConceptCard({
  concept,
  isSelected,
  onSelect,
  onExplore,
  onDelete,
  hasNote
}) {
  return (
    <div
      onClick={onExplore}
      className={`group relative rounded-3xl overflow-hidden cursor-pointer transition-all duration-300 flex flex-col justify-between border-2 bg-white ${
        isSelected
          ? 'border-emerald-500 shadow-xl shadow-emerald-500/10 ring-4 ring-emerald-100'
          : 'border-black/10 hover:border-[#4076E6] hover:shadow-2xl hover:-translate-y-1'
      }`}
    >
      {/* Top Card Header */}
      <div className="p-6 pb-4">
        <div className="flex items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-neutral-100 border border-black/10 text-neutral-800">
              {concept.number}
            </span>
            <span className="text-[11px] font-mono uppercase tracking-wider text-[#4076E6] font-bold">
              {concept.category}
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            {hasNote && (
              <span className="p-1 rounded bg-[#4076E6]/10 text-[#4076E6]" title="Has client feedback notes">
                <MessageSquare className="w-3.5 h-3.5" />
              </span>
            )}
            <button
              onClick={(e) => {
                e.stopPropagation();
                onSelect(concept.id);
              }}
              className={`px-3 py-1 rounded-full text-xs font-bold transition-all flex items-center gap-1 ${
                isSelected
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : 'bg-neutral-100 hover:bg-neutral-200 text-neutral-700 hover:text-black'
              }`}
              title={isSelected ? 'Preferred Direction' : 'Mark as Preferred Direction'}
            >
              {isSelected ? (
                <>
                  <Check className="w-3 h-3" />
                  <span>Selected</span>
                </>
              ) : (
                <>
                  <Star className="w-3 h-3 text-neutral-400 group-hover:text-amber-500" />
                  <span className="hidden sm:inline">Select</span>
                </>
              )}
            </button>

            {onDelete && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onDelete(concept);
                }}
                className="p-1.5 rounded-full text-neutral-400 hover:text-red-600 hover:bg-red-50 transition-colors"
                title="Delete this concept"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        <h3 className="text-2xl font-black font-syne text-[#000000] group-hover:text-[#4076E6] transition-colors mb-1">
          {concept.name}
        </h3>
        <p className="text-xs font-medium text-neutral-500 mb-3 italic">
          "{concept.tagline}"
        </p>
      </div>

      {/* Mini Editorial Mockup Thumbnail */}
      <div className="px-6 mb-4">
        <div 
          className="w-full aspect-[16/10] rounded-2xl overflow-hidden border-2 border-black/15 relative p-4 flex flex-col justify-between shadow-inner transition-transform duration-500 group-hover:scale-[1.02]"
          style={{ backgroundColor: concept.palette.surface || '#FAF9F6' }}
        >
          {/* Subtle thumbnail header */}
          <div className="flex items-center justify-between text-[10px] font-mono font-bold text-neutral-500">
            <span className="flex items-center gap-1.5">
              <img src="/assets/brand/nxt-character-icon.png" alt="NXT" className="w-4 h-4 object-contain inline" />
              <span>NXT LVL</span>
            </span>
            <span className="text-[#D1211E]">DIR_{concept.number}</span>
          </div>

          {/* Thumbnail center visual representation */}
          <div className="text-center my-auto px-2">
            <span 
              className="text-base sm:text-lg font-black font-syne uppercase tracking-tight block truncate drop-shadow-xs"
              style={{ color: concept.palette.text || '#000000' }}
            >
              {concept.name}
            </span>
            <span 
              className="text-[9px] uppercase font-mono tracking-widest inline-block px-2.5 py-0.5 rounded-full mt-1.5 border font-bold"
              style={{ 
                color: '#FFFFFF',
                backgroundColor: concept.palette.accent || '#4076E6',
                borderColor: concept.palette.accent || '#4076E6'
              }}
            >
              Editorial Spread
            </span>
          </div>

          {/* Mini wavy arm graphic */}
          <WavyArmDivider color={concept.palette.accent || '#4076E6'} strokeWidth={2} withShadow={false} className="py-0" />
        </div>
      </div>

      {/* Concept Description & Design Metadata */}
      <div className="p-6 pt-0 space-y-4">
        <p className="text-xs text-neutral-600 leading-relaxed line-clamp-2 font-light">
          {concept.description}
        </p>

        {/* Color Palette Swatches */}
        <div className="flex items-center justify-between pt-3 border-t border-black/10 text-xs">
          <div className="flex items-center gap-1.5">
            <span className="text-[10px] font-mono text-neutral-500 mr-1">Palette:</span>
            {concept.paletteSwatches.map((color, idx) => (
              <span
                key={idx}
                className="w-4 h-4 rounded-full border border-black/20 inline-block shadow-xs"
                style={{ backgroundColor: color }}
                title={color}
              />
            ))}
          </div>

          <span className="text-[10px] font-mono font-bold text-neutral-600 truncate max-w-[130px]">
            {concept.typography.heading.split('&')[0]}
          </span>
        </div>

        {/* Explore Button Action */}
        <button
          onClick={onExplore}
          className="w-full py-3.5 rounded-xl bg-neutral-100 hover:bg-[#4076E6] text-neutral-800 hover:text-white font-syne font-black text-xs uppercase tracking-wider transition-all border border-black/10 hover:border-[#4076E6] flex items-center justify-center gap-2 group-hover:shadow-md"
        >
          <span>Explore Complete Mockup</span>
          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    </div>
  );
}

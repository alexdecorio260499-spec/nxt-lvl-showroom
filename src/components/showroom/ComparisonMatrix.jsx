import React from 'react';
import { ArrowRight, Check, Star } from 'lucide-react';

export default function ComparisonMatrix({
  concepts,
  selectedConceptId,
  onSelectConcept,
  onExploreConcept
}) {
  return (
    <div className="overflow-x-auto rounded-3xl border-2 border-black/10 bg-white shadow-md">
      <table className="w-full text-left text-xs border-collapse">
        <thead>
          <tr className="border-b-2 border-black/10 bg-[#FAF9F6] text-neutral-600 font-mono text-[11px] uppercase tracking-wider">
            <th className="py-4 px-6 font-bold text-[#000000]">Direction</th>
            <th className="py-4 px-6">Editorial Style</th>
            <th className="py-4 px-6">Color Palette</th>
            <th className="py-4 px-6">Typography</th>
            <th className="py-4 px-6">Best Suited For</th>
            <th className="py-4 px-6 text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y border-black/5 font-sans">
          {concepts.map((c) => {
            const isSelected = c.id === selectedConceptId;
            return (
              <tr
                key={c.id}
                onClick={() => onExploreConcept(c.id)}
                className={`hover:bg-neutral-50 transition-colors cursor-pointer ${
                  isSelected ? 'bg-emerald-50/60' : ''
                }`}
              >
                {/* Concept Title & Number */}
                <td className="py-4 px-6">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs px-2 py-0.5 rounded bg-neutral-100 border border-black/10 text-neutral-800 font-bold">
                      {c.number}
                    </span>
                    <div>
                      <div className="font-bold text-sm text-[#000000] font-syne">{c.name}</div>
                      <div className="text-[10px] text-[#4076E6] font-mono uppercase font-bold">{c.category}</div>
                    </div>
                  </div>
                </td>

                {/* Vibe / Tagline */}
                <td className="py-4 px-6 text-neutral-700 font-medium">
                  {c.tagline}
                </td>

                {/* Palette */}
                <td className="py-4 px-6">
                  <div className="flex items-center gap-1.5">
                    {c.paletteSwatches.map((color, idx) => (
                      <span
                        key={idx}
                        className="w-4 h-4 rounded-full border border-black/20 inline-block shadow-xs"
                        style={{ backgroundColor: color }}
                        title={color}
                      />
                    ))}
                  </div>
                </td>

                {/* Typography */}
                <td className="py-4 px-6 text-neutral-700">
                  <span className="font-bold text-[#000000] block">{c.typography.heading}</span>
                  <span className="text-[10px] text-neutral-500">{c.typography.body}</span>
                </td>

                {/* Best For */}
                <td className="py-4 px-6 text-neutral-600 max-w-xs leading-relaxed font-light">
                  {c.bestFor}
                </td>

                {/* Actions */}
                <td className="py-4 px-6 text-right" onClick={(e) => e.stopPropagation()}>
                  <div className="flex items-center justify-end gap-2">
                    <button
                      onClick={() => onSelectConcept(c.id)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1 ${
                        isSelected
                          ? 'bg-emerald-600 text-white'
                          : 'bg-neutral-100 hover:bg-neutral-200 text-neutral-700 hover:text-black'
                      }`}
                    >
                      {isSelected ? <Check className="w-3 h-3" /> : <Star className="w-3 h-3" />}
                      <span>{isSelected ? 'Selected' : 'Select'}</span>
                    </button>
                    <button
                      onClick={() => onExploreConcept(c.id)}
                      className="p-1.5 rounded-lg bg-[#4076E6]/10 hover:bg-[#4076E6] text-[#4076E6] hover:text-white transition-all"
                      title="Explore Mockup"
                    >
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

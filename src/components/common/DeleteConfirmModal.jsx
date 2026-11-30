import React from 'react';
import { Trash2, AlertTriangle, X } from 'lucide-react';

export default function DeleteConfirmModal({
  isOpen,
  onClose,
  onConfirm,
  itemTitle,
  itemType = 'concept'
}) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
      <div 
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-2xl border-2 border-red-500/20 space-y-6 relative animate-in fade-in zoom-in-95 duration-200"
      >
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-neutral-400 hover:text-black transition-colors"
          title="Cancel"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-red-50 text-red-600 flex items-center justify-center border border-red-100 flex-shrink-0">
            <Trash2 className="w-6 h-6" />
          </div>
          <div>
            <span className="text-[10px] font-mono uppercase tracking-widest text-red-600 font-bold block">
              CONFIRM REMOVAL
            </span>
            <h3 className="text-xl font-black font-syne text-[#000000] leading-tight">
              Delete {itemType === 'grid' ? 'Campaign Grid' : 'Website Concept'}?
            </h3>
          </div>
        </div>

        <div className="space-y-3 text-sm text-neutral-600 font-sans leading-relaxed">
          <p>
            You are about to remove <strong className="text-black">"{itemTitle}"</strong> from your active showroom presentation.
          </p>
          <div className="p-3.5 rounded-xl bg-neutral-50 border border-neutral-200 text-xs font-mono text-neutral-600">
            ✓ Other concepts and shared brand assets will remain untouched.<br />
            ✓ You can restore any deleted items at any time using the <strong>Restore Menu</strong>.
          </div>
        </div>

        <div className="flex items-center justify-end gap-3 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl border border-neutral-200 text-xs font-mono font-bold text-neutral-700 hover:bg-neutral-100 transition-colors"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="px-6 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-mono font-bold uppercase tracking-wider transition-colors shadow-md shadow-red-600/20 flex items-center gap-1.5"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Delete {itemType === 'grid' ? 'Campaign' : 'Concept'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}

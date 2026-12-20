import React, { useEffect, useState } from 'react';
import {
  Check,
  Copy,
  Download,
  FileArchive,
  Printer,
  Send,
  Sparkles,
  X,
  RefreshCw
} from 'lucide-react';
import {
  exportOwnerPackageZip,
  formatOwnerApprovalMessage,
  generateConfirmationBoardPng,
  openPrintableConfirmationSheet,
  triggerDownload
} from '../../utils/mockupExporter.js';

/**
 * Interactive Owner Confirmation Exporter Modal:
 * Lets the user choose Single / 8-Slide / 15-Slide mockup, tweak brief/caption,
 * preview the composite confirmation board live, and export PNG / ZIP / PDF / WhatsApp brief.
 */
export default function OwnerExportModal({
  isOpen,
  onClose,
  comparison,
  initialVariant = 'compact8', // 'compact8' | 'full15' | 'single'
  defaultCaption = ''
}) {
  const [selectedVariant, setSelectedVariant] = useState(initialVariant);
  const [preparedFor, setPreparedFor] = useState('Ryan · NXT LVL Ownership');
  const [publishWindow, setPublishWindow] = useState('Monday 21 Dec 2026 · 18:30–19:30 MUT');
  const [caption, setCaption] = useState(defaultCaption);
  const [ownerNote, setOwnerNote] = useState(
    'Recommended 8-slide narrative arc capturing humble early rooms, craft, crowd smiles, island daylight, and sunset closing CTA without fatigue.'
  );
  const [previewBoard, setPreviewBoard] = useState(null);
  const [isRendering, setIsRendering] = useState(false);
  const [isZipping, setIsZipping] = useState(false);
  const [copiedMsg, setCopiedMsg] = useState(false);
  const [statusNote, setStatusNote] = useState('');

  useEffect(() => {
    if (isOpen) {
      setSelectedVariant(initialVariant);
      setStatusNote('');
      if (defaultCaption && !caption) setCaption(defaultCaption);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, initialVariant, defaultCaption]);

  useEffect(() => {
    if (selectedVariant === 'compact8') {
      setOwnerNote(
        'Recommended 8-slide tight edit: keeps only the highest-impact frames from 2017 club rooms, craft, crowd energy, island daylight & sunset finale CTA.'
      );
    } else if (selectedVariant === 'full15') {
      setOwnerNote(
        'Extended 15-slide archive carousel featuring every uploaded photograph across the full 10-year progression.'
      );
    } else {
      setOwnerNote(
        'Single iconic frame opening (8 Feb 2017 DJ silhouette), preserving later archive photography cleanly for Posts 02–09.'
      );
    }
  }, [selectedVariant]);

  const getActiveConfig = () => {
    if (!comparison) return null;
    if (selectedVariant === 'compact8' && comparison.optionB) {
      return {
        variantKey: '8_Slides_Tight_Edit',
        optionLabel: comparison.optionB.label,
        optionTitle: comparison.optionB.title,
        slides: comparison.optionB.slides || [],
        singleImageUrl: ''
      };
    }
    if (selectedVariant === 'full15' && comparison.optionBFull) {
      return {
        variantKey: '15_Slides_Full_Archive',
        optionLabel: comparison.optionBFull.label,
        optionTitle: comparison.optionBFull.title,
        slides: comparison.optionBFull.slides || [],
        singleImageUrl: ''
      };
    }
    return {
      variantKey: 'Single_Photo_Archive',
      optionLabel: comparison.optionA.label,
      optionTitle: comparison.optionA.title,
      slides: [],
      singleImageUrl: comparison.optionA.tileImage,
      singleImages: [
        {
          src: comparison.optionA.tileImage,
          label: 'OPTION A · 1080×1080 POST',
          headline: '10 YEARS IN THE MAKING.',
          contain: false
        },
        {
          src: comparison.optionA.inFeedImage,
          label: 'IN-FEED MOCKUP PREVIEW',
          headline: 'INSTAGRAM FEED CONTEXT',
          contain: true
        }
      ]
    };
  };

  const renderBoardPreview = async () => {
    const cfg = getActiveConfig();
    if (!cfg) return;
    setIsRendering(true);
    try {
      const board = await generateConfirmationBoardPng({
        ...cfg,
        preparedFor,
        publishWindow,
        caption: caption || defaultCaption,
        ownerNote
      });
      setPreviewBoard(board);
    } finally {
      setIsRendering(false);
    }
  };

  useEffect(() => {
    if (!isOpen || !comparison) return;
    renderBoardPreview();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, selectedVariant]);

  if (!isOpen || !comparison) return null;

  const activeCfg = getActiveConfig();

  const handleDownloadPng = async () => {
    setStatusNote('');
    const cfg = getActiveConfig();
    setIsRendering(true);
    try {
      const fresh = await generateConfirmationBoardPng({
        ...cfg,
        preparedFor,
        publishWindow,
        caption: caption || defaultCaption,
        ownerNote
      });
      setPreviewBoard(fresh);
      triggerDownload(fresh.blob, fresh.filename);
      setStatusNote(`Downloaded ${fresh.filename}`);
    } finally {
      setIsRendering(false);
    }
  };

  const handleDownloadZip = async () => {
    setStatusNote('');
    const cfg = getActiveConfig();
    setIsZipping(true);
    try {
      const res = await exportOwnerPackageZip({
        ...cfg,
        preparedFor,
        publishWindow,
        caption: caption || defaultCaption,
        ownerNote
      });
      setStatusNote(`Downloaded owner approval .zip (${res.fileCount} files inside)`);
    } finally {
      setIsZipping(false);
    }
  };

  const handlePrintPdf = () => {
    const cfg = getActiveConfig();
    openPrintableConfirmationSheet({
      ...cfg,
      preparedFor,
      publishWindow,
      caption: caption || defaultCaption,
      ownerNote
    });
    setStatusNote('Opened print-ready confirmation sheet (Save as PDF)');
  };

  const handleCopyMessage = () => {
    const cfg = getActiveConfig();
    const msg = formatOwnerApprovalMessage({
      ...cfg,
      preparedFor,
      publishWindow,
      caption: caption || defaultCaption,
      ownerNote,
      slideCount: cfg.slides.length
    });
    navigator.clipboard.writeText(msg);
    setCopiedMsg(true);
    setStatusNote('Copied WhatsApp / Email approval summary to clipboard');
    setTimeout(() => setCopiedMsg(false), 2500);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-3xl max-w-6xl w-full overflow-hidden shadow-2xl border border-white/20 flex flex-col max-h-[94vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-black/10 flex flex-wrap items-center justify-between gap-3 bg-[#FAF9F6]">
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded bg-[#D1211E] text-white font-mono text-[10px] font-bold uppercase">
                EXPORT MOCKUP FOR OWNER CONFIRMATION
              </span>
              <span className="font-mono text-[10px] font-bold text-[#4076E6] uppercase">
                PRE-PUBLISH SIGN-OFF PACKAGE
              </span>
            </div>
            <h3 className="text-xl sm:text-2xl font-black uppercase text-black font-sans mt-1">
              Send Proposed Post 01 Mockup to Owner
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-full hover:bg-black/5 text-gray-500 hover:text-black transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 sm:p-6 overflow-y-auto grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Controls (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            {/* Version Switcher */}
            <div className="space-y-1.5">
              <label className="text-[10px] font-mono font-black uppercase text-gray-500 block">
                1. Version to Propose
              </label>
              <div className="grid grid-cols-1 gap-2">
                {[
                  {
                    key: 'compact8',
                    title: 'Option B · 8-Slide Tight Edit (Recommended)',
                    desc: 'Faster swipe pacing with zero repetitive booth shots'
                  },
                  {
                    key: 'full15',
                    title: 'Option B · 15-Slide Full Archive',
                    desc: 'Extended cut containing all 15 uploaded archive photos'
                  },
                  {
                    key: 'single',
                    title: 'Option A · Single Photo Archive',
                    desc: '8 Feb 2017 DJ silhouette single static frame'
                  }
                ].map((opt) => (
                  <button
                    key={opt.key}
                    type="button"
                    onClick={() => setSelectedVariant(opt.key)}
                    className={`text-left p-3 rounded-xl border transition-all ${
                      selectedVariant === opt.key
                        ? 'border-[#4076E6] bg-blue-50/70 ring-1 ring-[#4076E6]'
                        : 'border-black/15 bg-white hover:border-black/35'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-black text-black">{opt.title}</span>
                      {selectedVariant === opt.key && (
                        <span className="px-1.5 py-0.5 rounded bg-[#4076E6] text-white font-mono text-[9px] font-bold">
                          ACTIVE
                        </span>
                      )}
                    </div>
                    <p className="text-[11px] text-gray-600 mt-0.5">{opt.desc}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Recipient & Publish Window */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-[10px] font-mono font-bold uppercase text-gray-500 block mb-1">
                  Prepared For
                </label>
                <input
                  type="text"
                  value={preparedFor}
                  onChange={(e) => setPreparedFor(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-black/15 text-xs font-mono focus:outline-none focus:ring-1 focus:ring-[#4076E6]"
                />
              </div>
              <div>
                <label className="text-[10px] font-mono font-bold uppercase text-gray-500 block mb-1">
                  Proposed Schedule
                </label>
                <input
                  type="text"
                  value={publishWindow}
                  onChange={(e) => setPublishWindow(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-black/15 text-xs font-mono focus:outline-none focus:ring-1 focus:ring-[#4076E6]"
                />
              </div>
            </div>

            {/* Owner Brief Note */}
            <div>
              <label className="text-[10px] font-mono font-bold uppercase text-gray-500 block mb-1">
                Agency Note on Mockup
              </label>
              <textarea
                rows={2}
                value={ownerNote}
                onChange={(e) => setOwnerNote(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-black/15 text-xs font-sans focus:outline-none focus:ring-1 focus:ring-[#4076E6]"
              />
            </div>

            {/* Proposed Caption */}
            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="text-[10px] font-mono font-bold uppercase text-gray-500">
                  Proposed Caption Included on Sheet
                </label>
                <button
                  type="button"
                  onClick={renderBoardPreview}
                  className="inline-flex items-center gap-1 text-[10px] font-mono font-bold text-[#4076E6] hover:underline"
                >
                  <RefreshCw className="w-3 h-3" />
                  Refresh Preview
                </button>
              </div>
              <textarea
                rows={5}
                value={caption}
                onChange={(e) => setCaption(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-black/15 text-xs font-sans leading-relaxed focus:outline-none focus:ring-1 focus:ring-[#4076E6]"
              />
            </div>

            {/* Primary Export Actions */}
            <div className="space-y-2.5 pt-2 border-t border-black/10">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={handleDownloadPng}
                  disabled={isRendering}
                  className="px-4 py-3 rounded-xl bg-[#4076E6] hover:bg-[#D1211E] text-white font-mono text-xs font-bold uppercase transition-colors flex items-center justify-center gap-2 shadow-sm disabled:opacity-60"
                >
                  <Download className="w-4 h-4" />
                  <span>{isRendering ? 'Rendering PNG...' : 'Approval Sheet (.PNG)'}</span>
                </button>

                <button
                  type="button"
                  onClick={handleDownloadZip}
                  disabled={isZipping}
                  className="px-4 py-3 rounded-xl bg-black hover:bg-[#4076E6] text-white font-mono text-xs font-bold uppercase transition-colors flex items-center justify-center gap-2 shadow-sm disabled:opacity-60"
                >
                  <FileArchive className="w-4 h-4" />
                  <span>{isZipping ? 'Packaging .ZIP...' : 'Slides + Brief (.ZIP)'}</span>
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={handlePrintPdf}
                  className="px-4 py-2.5 rounded-xl bg-[#FAF9F6] hover:bg-black hover:text-white border border-black/20 text-black font-mono text-xs font-bold uppercase transition-colors flex items-center justify-center gap-2"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Print / Save as PDF</span>
                </button>

                <button
                  type="button"
                  onClick={handleCopyMessage}
                  className="px-4 py-2.5 rounded-xl bg-[#FAF9F6] hover:bg-[#4076E6] hover:text-white border border-black/20 text-black font-mono text-xs font-bold uppercase transition-colors flex items-center justify-center gap-2"
                >
                  {copiedMsg ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Send className="w-3.5 h-3.5" />}
                  <span>{copiedMsg ? 'Copied for Owner!' : 'Copy WhatsApp / Email Text'}</span>
                </button>
              </div>

              {statusNote && (
                <div className="px-3 py-2 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 text-[11px] font-mono font-bold flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 shrink-0" />
                  <span>{statusNote}</span>
                </div>
              )}
            </div>
          </div>

          {/* Right Live Preview of Confirmation Board (7 cols) */}
          <div className="lg:col-span-7 space-y-3">
            <div className="flex items-center justify-between text-[10px] font-mono font-bold uppercase text-gray-500">
              <span>LIVE OWNER CONFIRMATION SHEET PREVIEW</span>
              <span>
                {activeCfg?.slides?.length
                  ? `${activeCfg.slides.length} SLIDES (1080×1080 JPG)`
                  : '1 STATIC POST (1080×1080)'}
              </span>
            </div>

            <div className="rounded-2xl overflow-hidden border border-black/15 bg-[#FAF9F6] p-3 shadow-inner">
              {previewBoard?.dataUrl ? (
                <img
                  src={previewBoard.dataUrl}
                  alt="Owner Confirmation Sheet Preview"
                  className="w-full h-auto rounded-xl border border-black/10 shadow-md block"
                />
              ) : (
                <div className="aspect-[16/10] flex items-center justify-center text-xs font-mono text-gray-500">
                  Generating owner confirmation mockup...
                </div>
              )}
            </div>

            <p className="text-[11px] text-gray-500 leading-relaxed">
              The exported <strong>.PNG Confirmation Board</strong> combines your visual sequence, proposed Instagram caption, publish schedule, and sign-off box on one sheet for fast owner confirmation; the <strong>.ZIP bundle</strong> also includes every individual <code>1080×1080</code> JPG slide ready to post immediately upon approval.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

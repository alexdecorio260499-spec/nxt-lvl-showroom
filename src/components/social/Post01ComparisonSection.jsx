import React, { useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Columns2,
  Camera,
  Download,
  ExternalLink,
  FileArchive,
  Image as ImageIcon,
  Layers,
  Sparkles,
  Maximize2
} from 'lucide-react';
import { downloadFileFromUrl, exportPostSlidesZip } from '../../utils/mockupExporter.js';

/**
 * Interactive comparison showcase for Post 01 ('10 YEARS IN THE MAKING.'):
 * Option A (single archive photo) vs. Option B (8-Slide Recommended Tight Edit &
 * 15-Slide Extended Archive Carousel), plus one-click Owner Mockup Export.
 */
export default function Post01ComparisonSection({
  comparison,
  onInspectSlide,
  onOpenLightbox,
  onOpenOwnerExport
}) {
  const [carouselLength, setCarouselLength] = useState(comparison?.optionBV2 ? 'v2_8' : 'compact8'); // 'v2_8' | 'compact8' | 'full15'
  const [slideIdx, setSlideIdx] = useState(0);
  const [optionAView, setOptionAView] = useState('square'); // 'square' | 'infeed'
  const [galleryTab, setGalleryTab] = useState('slides'); // 'slides' | 'boards' | 'raw'
  const [isDownloadingAll, setIsDownloadingAll] = useState(false);

  if (!comparison) return null;

  const { comparisonBoard, shortBoard, v2Board, v1VsV2Board, allSlidesBoard, optionA, optionB, optionBV2, optionBFull } = comparison;
  const activeOptionB =
    carouselLength === 'v2_8' && optionBV2
      ? optionBV2
      : carouselLength === 'full15' && optionBFull
      ? optionBFull
      : optionB;
  const variantTag = carouselLength === 'v2_8' ? 'V2' : carouselLength === 'compact8' ? 'V1' : '15_Slides';
  const slides = activeOptionB?.slides || [];
  const safeIdx = slides.length ? Math.min(slideIdx, slides.length - 1) : 0;
  const activeSlide = slides[safeIdx] || slides[0];

  const handleDownloadAllSlides = async () => {
    if (!slides.length || isDownloadingAll) return;
    setIsDownloadingAll(true);
    try {
      await exportPostSlidesZip({ variantKey: variantTag, slides });
    } finally {
      setIsDownloadingAll(false);
    }
  };

  const handleLengthChange = (nextLen) => {
    setCarouselLength(nextLen);
    setSlideIdx(0);
  };

  const stepSlide = (delta) => {
    if (!slides.length) return;
    setSlideIdx((prev) => (prev + delta + slides.length) % slides.length);
  };

  return (
    <section
      id="post01-comparison-section"
      className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-[#D1211E]/25 shadow-sm space-y-6 scroll-mt-24"
    >
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-2.5 py-0.5 rounded bg-[#D1211E] text-white font-mono text-[10px] font-bold uppercase tracking-wider">
              POST 01 COMPARISON // OWNER APPROVAL SUITE
            </span>
            <span className="px-2.5 py-0.5 rounded bg-[#4076E6]/10 text-[#4076E6] font-mono text-[10px] font-bold uppercase">
              SINGLE vs. 8-SLIDE TIGHT EDIT vs. 15-SLIDE EXTENDED
            </span>
          </div>
          <h3 className="text-2xl sm:text-3xl font-black uppercase text-black font-sans tracking-tight">
            Post 01 — “10 Years in the Making.”
          </h3>
          <p className="text-xs sm:text-sm text-gray-600 max-w-3xl leading-relaxed">
            Compare the recommended <strong>8-Slide Tight Edit</strong> (leaner swipe flow, zero repeated booths) alongside the preserved <strong>15-Slide Full Archive</strong> and single-image Option A—then export an owner-ready confirmation mockup in one click.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleDownloadAllSlides}
            disabled={isDownloadingAll || !slides.length}
            className="px-4 py-2.5 rounded-xl bg-[#4076E6] hover:bg-black text-white font-mono text-xs font-bold uppercase transition-colors flex items-center gap-2 shadow-md disabled:opacity-60"
          >
            <FileArchive className="w-4 h-4" />
            <span>{isDownloadingAll ? 'Zipping Slides...' : `Download All ${slides.length} Slides (.ZIP)`}</span>
          </button>
          {onOpenOwnerExport && (
            <button
              type="button"
              onClick={() => onOpenOwnerExport(carouselLength)}
              className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-mono text-xs font-bold uppercase transition-colors flex items-center gap-2 shadow-md"
            >
              <Download className="w-4 h-4" />
              <span>Export Proposed Mockup for Owner</span>
            </button>
          )}
          {v2Board && (
            <button
              type="button"
              onClick={() =>
                onOpenLightbox?.({
                  badge: 'POST 01 // MOCKUP V2 (8 SLIDES)',
                  title: 'Post 01 Carousel Mockup V2 — 8-Slide Contact Board',
                  subtitle: 'Kept Slides 02, 03, 08 + Replaced Slides 01, 04, 05, 06, 07 (8K upscaled)',
                  image: v2Board
                })
              }
              className="px-3.5 py-2.5 rounded-xl bg-[#D1211E] hover:bg-black text-white font-mono text-[11px] font-bold uppercase transition-colors flex items-center gap-1.5 shadow-sm"
            >
              <Layers className="w-3.5 h-3.5" />
              <span>V2 Board ↗</span>
            </button>
          )}
          {v1VsV2Board && (
            <button
              type="button"
              onClick={() =>
                onOpenLightbox?.({
                  badge: 'MOCKUP V1 vs. MOCKUP V2 // 2400×1260',
                  title: 'Post 01 Carousel — Mockup V1 vs. Mockup V2',
                  subtitle: 'Compare the first approved 8-slide carousel side-by-side against Mockup V2',
                  image: v1VsV2Board
                })
              }
              className="px-3.5 py-2.5 rounded-xl bg-[#4076E6] hover:bg-black text-white font-mono text-[11px] font-bold uppercase transition-colors flex items-center gap-1.5 shadow-sm"
            >
              <Columns2 className="w-3.5 h-3.5" />
              <span>V1 vs V2 ↗</span>
            </button>
          )}
          {shortBoard && (
            <button
              type="button"
              onClick={() =>
                onOpenLightbox?.({
                  badge: 'OPTION B // MOCKUP V1 (8 SLIDES)',
                  title: 'Post 01 Carousel Mockup V1 — 8-Slide Contact Board',
                  subtitle: 'Approved 8-slide tight edit',
                  image: shortBoard
                })
              }
              className="px-3.5 py-2.5 rounded-xl bg-black hover:bg-[#4076E6] text-white font-mono text-[11px] font-bold uppercase transition-colors flex items-center gap-1.5 shadow-sm"
            >
              <Layers className="w-3.5 h-3.5" />
              <span>V1 Board ↗</span>
            </button>
          )}
        </div>
      </div>

      {/* Main Side-by-Side Interactive Comparison */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Option A: Single Photo */}
        <div className="lg:col-span-5 bg-[#FAF9F6] rounded-2xl border border-black/15 p-4 sm:p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="font-mono text-[10px] font-black uppercase text-black bg-white px-2 py-0.5 rounded border border-black/15">
                {optionA.label}
              </span>
              <h4 className="font-condensed font-black text-xl uppercase text-black mt-1.5">
                {optionA.title}
              </h4>
            </div>
            <div className="inline-flex bg-white p-1 rounded-lg border border-black/15">
              {[
                ['square', '1080×1080'],
                ['infeed', 'In-Feed']
              ].map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setOptionAView(key)}
                  className={`px-2.5 py-1 rounded text-[10px] font-mono font-bold uppercase transition-colors ${
                    optionAView === key ? 'bg-black text-white' : 'text-gray-600 hover:text-black'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div
            onClick={() =>
              onOpenLightbox?.({
                badge: 'OPTION A // SINGLE PHOTO POST',
                title: optionA.title,
                subtitle: optionA.summary,
                image: optionAView === 'infeed' ? optionA.inFeedImage : optionA.tileImage
              })
            }
            className="relative aspect-square rounded-xl overflow-hidden border border-black/15 bg-white cursor-pointer group shadow-md"
          >
            <img
              src={optionAView === 'infeed' ? optionA.inFeedImage : optionA.tileImage}
              alt={optionA.title}
              className={`w-full h-full ${optionAView === 'infeed' ? 'object-contain bg-[#FAF9F6]' : 'object-cover'} group-hover:scale-[1.02] transition-transform duration-300`}
            />
            <span className="absolute bottom-2.5 right-2.5 px-2.5 py-1 rounded-lg bg-black/80 text-white font-mono text-[10px] font-bold flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
              <Maximize2 className="w-3 h-3" /> Zoom
            </span>
          </div>

          <div className="flex items-center justify-between gap-2 flex-wrap">
            <p className="text-xs text-gray-700 leading-relaxed flex-1 min-w-[160px]">{optionA.summary}</p>
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() =>
                  downloadFileFromUrl(
                    optionAView === 'infeed' ? optionA.inFeedImage : optionA.tileImage,
                    optionAView === 'infeed'
                      ? 'NXT_LVL_Post01_OptionA_InFeed.png'
                      : 'NXT_LVL_Post01_OptionA_1080x1080.jpg'
                  )
                }
                className="px-2.5 py-1.5 rounded-lg bg-[#4076E6] hover:bg-black text-white font-mono text-[10px] font-bold uppercase flex items-center gap-1 transition-colors"
              >
                <Download className="w-3 h-3" />
                <span>Download</span>
              </button>
              {onOpenOwnerExport && (
                <button
                  type="button"
                  onClick={() => onOpenOwnerExport('single')}
                  className="px-2.5 py-1.5 rounded-lg border border-black/20 hover:bg-black hover:text-white font-mono text-[10px] font-bold uppercase transition-colors"
                >
                  Export A ↗
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Option B: Interactive Carousel Player (8-Slide Recommended OR 15-Slide Full) */}
        <div className="lg:col-span-7 bg-[#FAF9F6] rounded-2xl border-2 border-[#4076E6]/40 p-4 sm:p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-[10px] font-black uppercase text-white bg-[#4076E6] px-2.5 py-0.5 rounded">
                  {activeOptionB.label}
                </span>
                {carouselLength === 'v2_8' && (
                  <span className="font-mono text-[9px] font-black uppercase text-white bg-[#D1211E] px-2 py-0.5 rounded">
                    ★ NEW MOCKUP V2 · 8K UPSCALED
                  </span>
                )}
                {carouselLength === 'compact8' && (
                  <span className="font-mono text-[9px] font-black uppercase text-white bg-emerald-600 px-2 py-0.5 rounded">
                    ✓ V1 APPROVED · 8K UPSCALED
                  </span>
                )}
              </div>
              <h4 className="font-condensed font-black text-xl uppercase text-black">
                {activeOptionB.title}
              </h4>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex bg-white p-1 rounded-xl border border-black/15">
                {optionBV2 && (
                  <button
                    type="button"
                    onClick={() => handleLengthChange('v2_8')}
                    className={`px-2.5 py-1 rounded-lg font-mono text-[10px] font-bold uppercase transition-colors ${
                      carouselLength === 'v2_8'
                        ? 'bg-[#D1211E] text-white shadow-xs'
                        : 'text-gray-600 hover:text-black'
                    }`}
                  >
                    V2 · 8 Slides
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => handleLengthChange('compact8')}
                  className={`px-2.5 py-1 rounded-lg font-mono text-[10px] font-bold uppercase transition-colors ${
                    carouselLength === 'compact8'
                      ? 'bg-[#4076E6] text-white shadow-xs'
                      : 'text-gray-600 hover:text-black'
                  }`}
                >
                  V1 · 8 Slides
                </button>
                {optionBFull && (
                  <button
                    type="button"
                    onClick={() => handleLengthChange('full15')}
                    className={`px-2.5 py-1 rounded-lg font-mono text-[10px] font-bold uppercase transition-colors ${
                      carouselLength === 'full15'
                        ? 'bg-black text-white shadow-xs'
                        : 'text-gray-600 hover:text-black'
                    }`}
                  >
                    15 Slides
                  </button>
                )}
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => stepSlide(-1)}
                  className="p-1.5 rounded-lg bg-white border border-black/15 hover:bg-black hover:text-white transition-colors"
                  title="Previous slide"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <span className="font-mono text-xs font-black px-2.5 py-1 rounded bg-white border border-black/15">
                  {String(safeIdx + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
                </span>
                <button
                  type="button"
                  onClick={() => stepSlide(1)}
                  className="p-1.5 rounded-lg bg-white border border-black/15 hover:bg-black hover:text-white transition-colors"
                  title="Next slide"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {activeSlide && (
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
              {/* Interactive Square Slide Frame */}
              <div
                onClick={() => onInspectSlide?.(activeSlide, slides, carouselLength)}
                className="md:col-span-7 relative aspect-square rounded-xl overflow-hidden border border-black/15 bg-white cursor-pointer group shadow-lg"
              >
                <img
                  src={activeSlide.image}
                  alt={activeSlide.headline}
                  className="w-full h-full object-cover"
                />
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    stepSlide(-1);
                  }}
                  className="absolute left-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/95 border border-black/20 flex items-center justify-center shadow-md hover:bg-black hover:text-white transition-colors"
                  title="Previous Slide"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    stepSlide(1);
                  }}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/95 border border-black/20 flex items-center justify-center shadow-md hover:bg-black hover:text-white transition-colors"
                  title="Next Slide"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
                <div className="absolute bottom-2.5 inset-x-0 flex justify-center gap-1 pointer-events-none px-3 flex-wrap">
                  {slides.map((sl, i) => (
                    <span
                      key={sl.slideNumber}
                      className={`h-1.5 rounded-full transition-all ${
                        i === safeIdx ? 'w-4 bg-[#D1211E]' : 'w-1.5 bg-white/80'
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* Active Slide Metadata, Source Link & Owner Export */}
              <div className="md:col-span-5 space-y-3">
                <div className="bg-white rounded-xl p-3.5 border border-black/10 space-y-2">
                  <div className="flex items-center justify-between text-[10px] font-mono">
                    <span className="font-black text-[#D1211E]">SLIDE {String(activeSlide.slideNumber).padStart(2, '0')} / {slides.length}</span>
                    <span className="text-gray-400">{carouselLength === 'full15' ? '1080 × 1080' : '2160 × 2160 UHD (8K MASTERED)'}</span>
                  </div>
                  <div className="text-[11px] font-mono font-bold text-[#4076E6] uppercase">
                    {activeSlide.kicker}
                  </div>
                  <div className="font-condensed font-black text-xl uppercase leading-tight text-black">
                    {activeSlide.headline}
                  </div>
                  <p className="text-xs text-gray-600 leading-relaxed">{activeSlide.note}</p>
                </div>

                {/* Matching Source Archive Thumbnail */}
                <div className="bg-white rounded-xl p-3 border border-black/10 flex items-center gap-3">
                  <img
                    src={activeSlide.rawSource}
                    alt={`Raw source for slide ${activeSlide.slideNumber}`}
                    className="w-16 h-12 object-cover rounded border border-black/10 shrink-0"
                  />
                  <div className="min-w-0 flex-1">
                    <span className="text-[9px] font-mono font-bold uppercase text-gray-400 block">
                      UPLOADED ARCHIVE SOURCE
                    </span>
                    <span className="text-[11px] font-mono font-bold text-black truncate block">
                      {activeSlide.rawSource.split('/').pop()}
                    </span>
                    <a
                      href={activeSlide.image}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-[10px] font-mono font-bold text-[#4076E6] hover:underline mt-0.5"
                    >
                      <span>{carouselLength === 'full15' ? 'Open 1080×1080 JPG' : 'Open 2160×2160 JPG'}</span>
                      <ExternalLink className="w-2.5 h-2.5" />
                    </a>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      downloadFileFromUrl(
                        activeSlide.image,
                        `NXT_LVL_Post01_${variantTag}_Slide_${String(activeSlide.slideNumber).padStart(2, '0')}.jpg`
                      )
                    }
                    className="py-2.5 px-3 rounded-xl bg-[#4076E6] hover:bg-[#D1211E] text-white font-mono text-[11px] font-bold uppercase transition-colors flex items-center justify-center gap-1.5 shadow-xs"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download Slide {String(activeSlide.slideNumber).padStart(2, '0')}</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleDownloadAllSlides}
                    disabled={isDownloadingAll}
                    className="py-2.5 px-3 rounded-xl bg-black hover:bg-[#4076E6] text-white font-mono text-[11px] font-bold uppercase transition-colors flex items-center justify-center gap-1.5 shadow-xs disabled:opacity-60"
                  >
                    <FileArchive className="w-3.5 h-3.5" />
                    <span>{isDownloadingAll ? 'Zipping...' : `All ${slides.length} (.ZIP)`}</span>
                  </button>
                </div>

                {onOpenOwnerExport && (
                  <button
                    type="button"
                    onClick={() => onOpenOwnerExport(carouselLength)}
                    className="w-full py-2.5 px-3 rounded-xl bg-emerald-600 hover:bg-black text-white font-mono text-[11px] font-bold uppercase transition-colors flex items-center justify-center gap-2 shadow-xs"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Export {slides.length}-Slide Owner Mockup</span>
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Bottom Switchable Strip */}
      <div className="space-y-4 pt-2 border-t border-black/10">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex flex-wrap bg-[#FAF9F6] p-1 rounded-xl border border-black/15 gap-1">
            {[
              ['slides', `All ${slides.length} Carousel Slides (${carouselLength === 'full15' ? '1080×1080' : '2160×2160 UHD'})`],
              ['boards', 'Master Overview & Comparison Boards'],
              ['raw', `${slides.length} Enhanced Source Photos (4K)`]
            ].map(([tabKey, tabLabel]) => (
              <button
                key={tabKey}
                type="button"
                onClick={() => setGalleryTab(tabKey)}
                className={`px-3 py-1.5 rounded-lg font-mono text-[11px] font-bold uppercase transition-colors ${
                  galleryTab === tabKey ? 'bg-black text-white shadow-xs' : 'text-gray-600 hover:text-black'
                }`}
              >
                {tabLabel}
              </button>
            ))}
          </div>

          <span className="text-[11px] font-mono text-gray-500 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-[#D1211E]" />
            Showing {carouselLength === 'v2_8' ? 'Mockup V2 (8 Slides)' : carouselLength === 'compact8' ? 'Mockup V1 (8 Slides)' : '15-Slide Full Cut'} · Click any thumbnail to inspect
          </span>
        </div>

        {galleryTab === 'slides' && (
          <div className={`grid grid-cols-2 sm:grid-cols-4 ${carouselLength === 'full15' ? 'md:grid-cols-5' : 'md:grid-cols-4'} gap-3`}>
            {slides.map((sl, idx) => {
              const isActive = idx === safeIdx;
              return (
                <div
                  key={`${carouselLength}-${sl.slideNumber}`}
                  onClick={() => {
                    setSlideIdx(idx);
                    onInspectSlide?.(sl, slides, carouselLength);
                  }}
                  className={`group rounded-xl overflow-hidden border bg-[#FAF9F6] cursor-pointer transition-all ${
                    isActive
                      ? 'border-[#D1211E] ring-2 ring-[#D1211E] shadow-md'
                      : 'border-black/15 hover:border-[#4076E6] hover:shadow-sm'
                  }`}
                >
                  <div className="relative aspect-square bg-white overflow-hidden">
                    <img
                      src={sl.image}
                      alt={sl.headline}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <span
                      className={`absolute top-1.5 left-1.5 px-1.5 py-0.5 rounded font-mono text-[9px] font-black ${
                        isActive ? 'bg-[#D1211E] text-white' : 'bg-black/80 text-white'
                      }`}
                    >
                      {String(sl.slideNumber).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
                    </span>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        downloadFileFromUrl(
                          sl.image,
                          `NXT_LVL_Post01_${variantTag}_Slide_${String(sl.slideNumber).padStart(2, '0')}.jpg`
                        );
                      }}
                      title={`Download Slide ${String(sl.slideNumber).padStart(2, '0')} (.JPG)`}
                      className="absolute top-1.5 right-1.5 p-1.5 rounded-lg bg-white/95 hover:bg-[#4076E6] text-black hover:text-white border border-black/15 shadow-sm transition-colors"
                    >
                      <Download className="w-3 h-3" />
                    </button>
                  </div>
                  <div className="p-2 space-y-0.5">
                    <div className="text-[9px] font-mono font-bold text-[#4076E6] truncate">
                      {sl.kicker}
                    </div>
                    <div className="font-condensed font-black text-xs uppercase leading-tight text-black line-clamp-1">
                      {sl.headline}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {galleryTab === 'boards' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {v2Board && (
              <div
                onClick={() =>
                  onOpenLightbox?.({
                    badge: 'MOCKUP V2 // 8 SLIDES (2160×2160 + 8K)',
                    title: 'Post 01 Carousel Mockup V2 — 8-Slide Board',
                    subtitle: 'Kept Slides 02, 03, 08 + Replaced Slides 01, 04, 05, 06, 07',
                    image: v2Board
                  })
                }
                className="group rounded-2xl overflow-hidden border-2 border-[#D1211E]/35 bg-[#FAF9F6] cursor-pointer shadow-sm hover:shadow-md transition-all"
              >
                <div className="px-3.5 py-2 border-b border-black/10 flex items-center justify-between text-[10px] font-mono font-bold">
                  <span className="text-[#D1211E]">★ MOCKUP V2 (8-SLIDE BOARD)</span>
                  <span className="text-black group-hover:text-[#4076E6]">Expand ↗</span>
                </div>
                <img src={v2Board} alt="Mockup V2 8-Slide Board" className="w-full h-auto block" />
              </div>
            )}

            {v1VsV2Board && (
              <div
                onClick={() =>
                  onOpenLightbox?.({
                    badge: 'MOCKUP V1 vs. MOCKUP V2 // 2400×1260',
                    title: 'Post 01 Carousel — Mockup V1 vs. Mockup V2',
                    subtitle: 'Side-by-side comparison of Mockup V1 and Mockup V2',
                    image: v1VsV2Board
                  })
                }
                className="group rounded-2xl overflow-hidden border border-black/15 bg-[#FAF9F6] cursor-pointer shadow-sm hover:shadow-md transition-all"
              >
                <div className="px-3.5 py-2 border-b border-black/10 flex items-center justify-between text-[10px] font-mono font-bold">
                  <span className="text-[#4076E6]">MOCKUP V1 vs. MOCKUP V2</span>
                  <span className="text-black group-hover:text-[#D1211E]">Expand ↗</span>
                </div>
                <img src={v1VsV2Board} alt="Mockup V1 vs Mockup V2 Comparison Board" className="w-full h-auto block" />
              </div>
            )}

            {shortBoard && (
              <div
                onClick={() =>
                  onOpenLightbox?.({
                    badge: 'MOCKUP V1 // 8 SLIDES (APPROVED)',
                    title: 'Post 01 Carousel Mockup V1 — 8-Slide Board',
                    subtitle: 'Approved 8-slide swipe narrative',
                    image: shortBoard
                  })
                }
                className="group rounded-2xl overflow-hidden border border-black/15 bg-[#FAF9F6] cursor-pointer shadow-sm hover:shadow-md transition-all"
              >
                <div className="px-3.5 py-2 border-b border-black/10 flex items-center justify-between text-[10px] font-mono font-bold">
                  <span className="text-black">MOCKUP V1 (8-SLIDE BOARD)</span>
                  <span className="text-black group-hover:text-[#4076E6]">Expand ↗</span>
                </div>
                <img src={shortBoard} alt="Mockup V1 8-Slide Board" className="w-full h-auto block" />
              </div>
            )}

            {comparisonBoard && (
              <div
                onClick={() =>
                  onOpenLightbox?.({
                    badge: 'OPTION A vs. OPTION B // 2400×1260',
                    title: 'Post 01 Side-by-Side Comparison Board',
                    subtitle: 'Single Archive Post (Option A) alongside Extended 15-Slide Archive Carousel (Option B)',
                    image: comparisonBoard
                  })
                }
                className="group rounded-2xl overflow-hidden border border-black/15 bg-[#FAF9F6] cursor-pointer shadow-sm hover:shadow-md transition-all"
              >
                <div className="px-3.5 py-2 border-b border-black/10 flex items-center justify-between text-[10px] font-mono font-bold">
                  <span className="text-black">SINGLE vs. 15-SLIDE BOARD</span>
                  <span className="text-black group-hover:text-[#4076E6]">Expand ↗</span>
                </div>
                <img src={comparisonBoard} alt="Option A vs Option B Comparison Board" className="w-full h-auto block" />
              </div>
            )}

            {allSlidesBoard && (
              <div
                onClick={() =>
                  onOpenLightbox?.({
                    badge: 'ALL 15 CAROUSEL SLIDES // 2400×1650',
                    title: 'Post 01 Carousel — Complete 15-Slide Contact Board',
                    subtitle: 'All 15 individual 1080×1080 slides in sequence',
                    image: allSlidesBoard
                  })
                }
                className="group rounded-2xl overflow-hidden border border-black/15 bg-[#FAF9F6] cursor-pointer shadow-sm hover:shadow-md transition-all"
              >
                <div className="px-3.5 py-2 border-b border-black/10 flex items-center justify-between text-[10px] font-mono font-bold">
                  <span className="text-[#4076E6]">ALL-15 SLIDES CONTACT BOARD</span>
                  <span className="text-black group-hover:text-[#D1211E]">Expand ↗</span>
                </div>
                <img src={allSlidesBoard} alt="All 15 Carousel Slides Contact Board" className="w-full h-auto block" />
              </div>
            )}
          </div>
        )}

        {galleryTab === 'raw' && (
          <div className={`grid grid-cols-2 sm:grid-cols-4 ${carouselLength === 'full15' ? 'md:grid-cols-5' : 'md:grid-cols-4'} gap-3`}>
            {slides.map((sl) => (
              <div
                key={`raw-${carouselLength}-${sl.slideNumber}`}
                onClick={() =>
                  onOpenLightbox?.({
                    badge: `RAW UPLOAD // ${sl.rawSource.split('/').pop()}`,
                    title: `Slide ${String(sl.slideNumber).padStart(2, '0')} Source — ${sl.headline}`,
                    subtitle: sl.note,
                    image: sl.rawSource
                  })
                }
                className="group rounded-xl overflow-hidden border border-black/15 bg-[#FAF9F6] cursor-pointer hover:border-[#4076E6] transition-all"
              >
                <div className="relative aspect-[4/3] bg-black overflow-hidden">
                  <img
                    src={sl.rawSource}
                    alt={sl.note}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <span className="absolute top-1.5 left-1.5 px-1.5 py-0.5 rounded bg-black/80 text-white font-mono text-[9px] font-bold flex items-center gap-1">
                    <Camera className="w-2.5 h-2.5" />
                    {sl.rawSource.split('/').pop()}
                  </span>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      downloadFileFromUrl(sl.rawSource, sl.rawSource.split('/').pop());
                    }}
                    title={`Download raw archive ${sl.rawSource.split('/').pop()}`}
                    className="absolute top-1.5 right-1.5 p-1.5 rounded-lg bg-white/95 hover:bg-[#4076E6] text-black hover:text-white border border-black/15 shadow-sm transition-colors"
                  >
                    <Download className="w-3 h-3" />
                  </button>
                </div>
                <div className="p-2 flex items-center justify-between gap-1 text-[10px] font-mono">
                  <span className="font-bold text-black">Used on Slide {String(sl.slideNumber).padStart(2, '0')}</span>
                  <ImageIcon className="w-3 h-3 text-gray-400 shrink-0" />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

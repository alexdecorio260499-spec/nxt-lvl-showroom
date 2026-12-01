import React, { useState, useEffect } from 'react';
import { 
  INSTAGRAM_GRIDS_DATA, 
  INSTAGRAM_PROFILE_DATA 
} from '../../data/instagramGridsData.js';
import InstagramPostTile, { resolvePostArtwork } from './InstagramPostTile.jsx';
import { 
  Smartphone, 
  LayoutGrid, 
  Columns3, 
  CheckCircle2, 
  ArrowLeft, 
  Share2, 
  Copy, 
  Check, 
  Info, 
  Sparkles, 
  ChevronRight, 
  ChevronLeft,
  X,
  MessageSquare,
  Calendar,
  Anchor,
  Radio,
  Camera,
  Film,
  Compass,
  Layers,
  Image as ImageIcon,
  Trash2,
  RotateCcw
} from 'lucide-react';
import DeleteConfirmModal from '../common/DeleteConfirmModal.jsx';
import { 
  WavyArmDivider, 
  RadiatingSpikesBurst, 
  ConcentricEyeTarget,
  IntertwinedWavySMark,
  BRAND_COLORS
} from '../brand/BrandMotifs.jsx';

export default function InstagramGridShowroom({ onBackToWebsite, onOpenStrategy }) {
  const initialParams = typeof window !== 'undefined' ? new URLSearchParams(window.location.search) : null;
  const initialMode = initialParams?.get('igMode');
  const validModes = ['phone', 'grid', 'campaign-compare', 'comparison'];

  const [deletedGridIds, setDeletedGridIds] = useState(() => {
    try {
      const saved = localStorage.getItem('nxt_lvl_deleted_grids');
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  });

  const visibleGrids = INSTAGRAM_GRIDS_DATA.filter(g => !deletedGridIds.includes(g.id));

  const [activeGridIndex, setActiveGridIndex] = useState(() => {
    const paramGrid = initialParams?.get('igGrid');
    if (paramGrid) {
      const byId = visibleGrids.findIndex(g => g.id === paramGrid || g.number === paramGrid);
      if (byId >= 0) return byId;
      const numeric = parseInt(paramGrid, 10);
      if (!Number.isNaN(numeric) && numeric >= 0 && numeric < visibleGrids.length) return numeric;
    }
    return 0;
  });
  const [viewMode, setViewMode] = useState(validModes.includes(initialMode) ? initialMode : 'phone'); // 'phone' | 'grid' | 'comparison' | 'campaign-compare'
  const initFilterParam = initialParams?.get('igFilter');
  const [comparisonFilter, setComparisonFilter] = useState(
    initFilterParam === 'logo-series' || initFilterParam === 'image-led-v2' ? initFilterParam : 'all'
  ); // 'all' | 'logo-series' | 'image-led-v2'
  const [selectedPost, setSelectedPost] = useState(null);
  const [showBoardModal, setShowBoardModal] = useState(initialParams?.get('igBoard') === 'master');
  const [showPresentationModal, setShowPresentationModal] = useState(initialParams?.get('igBoard') === 'presentation');
  const [copiedCaption, setCopiedCaption] = useState(false);
  const [useExactSlideCrops, setUseExactSlideCrops] = useState(true);

  const [gridToDelete, setGridToDelete] = useState(null);
  const [undoDeletedGrid, setUndoDeletedGrid] = useState(null);

  const activeGrid = visibleGrids[activeGridIndex] || visibleGrids[0] || INSTAGRAM_GRIDS_DATA[0];

  const handleDeleteConfirm = () => {
    if (!gridToDelete) return;
    const nextDeleted = [...deletedGridIds, gridToDelete.id];
    setDeletedGridIds(nextDeleted);
    localStorage.setItem('nxt_lvl_deleted_grids', JSON.stringify(nextDeleted));
    setUndoDeletedGrid(gridToDelete);
    setGridToDelete(null);
    if (activeGridIndex >= visibleGrids.length - 1) {
      setActiveGridIndex(Math.max(0, visibleGrids.length - 2));
    }
    setTimeout(() => {
      setUndoDeletedGrid(prev => (prev?.id === gridToDelete.id ? null : prev));
    }, 6000);
  };

  const handleUndoDelete = () => {
    if (!undoDeletedGrid) return;
    const nextDeleted = deletedGridIds.filter(id => id !== undoDeletedGrid.id);
    setDeletedGridIds(nextDeleted);
    localStorage.setItem('nxt_lvl_deleted_grids', JSON.stringify(nextDeleted));
    setUndoDeletedGrid(null);
  };

  const handleRestoreAll = () => {
    setDeletedGridIds([]);
    localStorage.removeItem('nxt_lvl_deleted_grids');
  };
  
  // Client selection persistence for Instagram
  const [selectedGridId, setSelectedGridId] = useState(() => {
    return localStorage.getItem('nxt_lvl_selected_instagram_grid') || null;
  });
  const [gridComments, setGridComments] = useState(() => {
    try {
      const saved = localStorage.getItem('nxt_lvl_instagram_comments');
      return saved ? JSON.parse(saved) : {};
    } catch (e) {
      return {};
    }
  });

  // Save selection
  const handleSelectGrid = (gridId) => {
    if (selectedGridId === gridId) {
      setSelectedGridId(null);
      localStorage.removeItem('nxt_lvl_selected_instagram_grid');
    } else {
      setSelectedGridId(gridId);
      localStorage.setItem('nxt_lvl_selected_instagram_grid', gridId);
    }
  };

  // Save comment
  const handleSaveComment = (gridId, text) => {
    const updated = { ...gridComments, [gridId]: text };
    setGridComments(updated);
    localStorage.setItem('nxt_lvl_instagram_comments', JSON.stringify(updated));
  };

  const handleCopyCaption = (caption) => {
    navigator.clipboard.writeText(caption);
    setCopiedCaption(true);
    setTimeout(() => setCopiedCaption(false), 2000);
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#000000] font-sans antialiased selection:bg-[#4076E6] selection:text-white">
      {/* 1. TOP SHOWROOM BAR */}
      <header className="sticky top-0 z-40 bg-[#FAF9F6]/95 backdrop-blur-md border-b border-black/10 px-4 sm:px-6 py-3">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
          {/* Back button & Brand Lockup */}
          <div className="flex items-center gap-3">
            <button
              onClick={onBackToWebsite}
              className="flex items-center gap-2 px-3 py-1.5 bg-white border border-black/20 rounded-md text-xs font-mono font-bold hover:bg-black hover:text-white transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Showroom</span>
            </button>
            <button
              onClick={onOpenStrategy}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-[#4076E6] text-white rounded-md text-xs font-mono font-bold hover:bg-[#285dc7] transition-colors shadow-sm"
              title="View December-January Campaign Strategy & Content Calendar"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Dec–Jan Strategy</span>
            </button>
            <div className="h-5 w-px bg-black/10 hidden sm:block" />
            <div className="flex items-center gap-2">
              <img src="/assets/brand/nxt-character-icon.png" alt="NXT LVL" className="w-6 h-6 object-contain" />
              <span className="font-mono text-xs font-black tracking-widest uppercase">NXT LVL SOCIAL IDENTITY</span>
              <span className="px-2 py-0.5 bg-[#D1211E] text-white font-mono text-[10px] font-bold rounded">
                SLIDES 22 & 23 DIRECTIONS
              </span>
            </div>
          </div>

          {/* View Mode Switcher */}
          <div className="flex items-center gap-1 bg-white p-1 rounded-lg border border-black/15 shadow-sm">
            <button
              onClick={() => setViewMode('phone')}
              className={`flex items-center gap-1.5 px-3 py-1 rounded text-xs font-mono font-bold transition-all ${
                viewMode === 'phone' ? 'bg-[#000000] text-white' : 'text-gray-600 hover:text-black'
              }`}
            >
              <Smartphone className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Phone Feed</span>
            </button>
            <button
              onClick={() => setViewMode('grid')}
              className={`flex items-center gap-1.5 px-3 py-1 rounded text-xs font-mono font-bold transition-all ${
                viewMode === 'grid' ? 'bg-[#000000] text-white' : 'text-gray-600 hover:text-black'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Feed Grid</span>
            </button>
            <button
              onClick={() => setViewMode('campaign-compare')}
              className={`flex items-center gap-1.5 px-3 py-1 rounded text-xs font-mono font-bold transition-all ${
                viewMode === 'campaign-compare' ? 'bg-[#D1211E] text-white' : 'text-gray-600 hover:text-black'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Campaign 01 vs 02</span>
            </button>
            <button
              onClick={() => setViewMode('comparison')}
              className={`flex items-center gap-1.5 px-3 py-1 rounded text-xs font-mono font-bold transition-all ${
                viewMode === 'comparison' ? 'bg-[#000000] text-white' : 'text-gray-600 hover:text-black'
              }`}
            >
              <Columns3 className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">All {visibleGrids.length} Directions</span>
            </button>
          </div>
        </div>
      </header>

      {/* 2. DIRECTION SELECTOR TABS (for phone & grid modes) */}
      {viewMode !== 'comparison' && (
        <section className="bg-white border-b border-black/10 px-4 sm:px-6 py-4">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center justify-between gap-4 mb-3">
              <div>
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#D1211E]">
                  SLIDE 22 & 23 VISUAL EXPLORATION
                </span>
                <h2 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-[#000000] font-sans">
                  Select Instagram Grid Direction
                </h2>
              </div>
              
              {/* Prev / Next arrows & Restore */}
              <div className="flex items-center gap-3">
                {deletedGridIds.length > 0 && (
                  <button
                    onClick={handleRestoreAll}
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-red-50 text-red-600 border border-red-200 rounded-lg text-xs font-mono font-bold hover:bg-red-100 transition-colors"
                    title="Restore deleted campaign grids"
                  >
                    <RotateCcw className="w-3 h-3" />
                    <span>Restore ({deletedGridIds.length})</span>
                  </button>
                )}
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setActiveGridIndex((prev) => (prev - 1 + visibleGrids.length) % (visibleGrids.length || 1))}
                    className="p-1.5 rounded-full border border-black/20 hover:bg-black hover:text-white transition-colors"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <span className="font-mono text-xs font-bold">
                    {String(activeGridIndex + 1).padStart(2, '0')} / {String(visibleGrids.length).padStart(2, '0')}
                  </span>
                  <button
                    onClick={() => setActiveGridIndex((prev) => (prev + 1) % (visibleGrids.length || 1))}
                    className="p-1.5 rounded-full border border-black/20 hover:bg-black hover:text-white transition-colors"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Grid Tabs */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
              {visibleGrids.map((grid, idx) => {
                const isActive = idx === activeGridIndex;
                const isSelected = selectedGridId === grid.id;
                const isLogoSeries = Boolean(grid.isLogoSeries);
                const isImageLedV2 = Boolean(grid.isImageLedV2);
                const isAnniversary = grid.id.includes('x') || grid.id.includes('anniversary') || isImageLedV2 || isLogoSeries;
                return (
                  <div
                    key={grid.id}
                    onClick={() => setActiveGridIndex(idx)}
                    className={`group text-left p-3 rounded-xl border transition-all relative cursor-pointer ${
                      isActive
                        ? 'border-[#D1211E] bg-[#FAF9F6] shadow-md ring-1 ring-[#D1211E]'
                        : isLogoSeries
                        ? 'border-[#D1211E]/35 bg-red-50/25 hover:border-[#D1211E]'
                        : isImageLedV2
                        ? 'border-[#4076E6]/30 bg-blue-50/30 hover:border-[#4076E6]'
                        : 'border-black/10 bg-white hover:border-black/30'
                    }`}
                  >
                    {/* Delete button on tab */}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setGridToDelete(grid);
                      }}
                      className="opacity-0 group-hover:opacity-100 p-1 text-neutral-400 hover:text-red-600 hover:bg-red-50 rounded transition-all absolute top-2 right-1.5 z-20"
                      title="Delete this campaign grid"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>

                    {isSelected && (
                      <span className="absolute top-2 right-6 flex items-center gap-1 px-1.5 py-0.5 bg-[#10B981] text-white rounded text-[9px] font-mono font-bold z-10">
                        <Check className="w-2.5 h-2.5" />
                        Selected
                      </span>
                    )}
                    {isLogoSeries && !isSelected && (
                      <span className="absolute top-2 right-6 flex items-center gap-1 px-1.5 py-0.5 bg-[#D1211E] text-white rounded text-[8px] font-mono font-bold">
                        LOGO 10Y
                      </span>
                    )}
                    {isImageLedV2 && !isSelected && (
                      <span className="absolute top-2 right-6 flex items-center gap-1 px-1.5 py-0.5 bg-[#4076E6] text-white rounded text-[8px] font-mono font-bold">
                        IMG-LED 10Y
                      </span>
                    )}
                    {isAnniversary && !isImageLedV2 && !isLogoSeries && !isSelected && (
                      <span className="absolute top-2 right-6 flex items-center gap-1 px-1.5 py-0.5 bg-[#D1211E] text-white rounded text-[8px] font-mono font-bold">
                        ★ 10Y
                      </span>
                    )}
                    <span className="font-mono text-[10px] font-bold text-[#4076E6] block mb-1">
                      {isLogoSeries ? `★ ${grid.number}` : isImageLedV2 ? `★ ${grid.number}` : isAnniversary ? 'ANNIVERSARY 10Y' : `DIRECTION ${grid.number}`}
                    </span>
                    <h3 className="font-bold text-xs uppercase leading-snug line-clamp-1 text-[#000000]">
                      {grid.shortName || grid.name}
                    </h3>
                    <p className="text-[10px] text-gray-500 line-clamp-1 mt-0.5">
                      {grid.vibe}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* 3. MAIN CONTENT AREA */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {/* VIEW MODE 1: PHONE PREVIEW */}
        {viewMode === 'phone' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left: Direction Strategy & Talking Points (5 cols) */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-white p-6 rounded-2xl border border-black/10 shadow-sm space-y-4">
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-1 bg-[#4076E6]/10 text-[#4076E6] font-mono text-xs font-bold rounded">
                    DIRECTION {activeGrid.number} OF {visibleGrids.length}
                  </span>
                  <span className="text-xs font-mono text-gray-500">
                    {activeGrid.isLogoSeries ? 'Official Logo 10Y Series' : activeGrid.isImageLedV2 ? 'Image-Led 10Y Series' : 'Ref: Slides 22 & 23'}
                  </span>
                </div>

                <div>
                  <h3 className="text-2xl font-black uppercase tracking-tight text-[#000000] font-sans">
                    {activeGrid.name}
                  </h3>
                  <p className="text-xs font-mono text-[#D1211E] font-bold mt-0.5">
                    {activeGrid.subtitle}
                  </p>
                </div>

                <div className="w-full">
                  <WavyArmDivider color="#4076E6" shadowColor="#D1211E" strokeWidth={2.5} withShadow={true} />
                </div>

                <p className="text-sm text-gray-800 leading-relaxed font-sans">
                  {activeGrid.rationale}
                </p>

                {/* 10-Year Anniversary 'X' Architecture Breakdown */}
                {activeGrid.id === 'grid-anniversary-x' && (
                  <div className="p-4 bg-red-50 rounded-xl border border-[#D1211E]/30 space-y-3">
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-[#D1211E] animate-ping" />
                      <span className="text-xs font-mono font-black uppercase text-[#D1211E] tracking-wider">
                        3×3 Roman 'X' Visual Architecture
                      </span>
                    </div>
                    <div className="grid grid-cols-3 gap-1.5 p-2 bg-black/95 rounded-lg text-center font-mono text-[9px] font-bold">
                      <div className="p-1.5 bg-[#D1211E] text-white rounded">P01: X Arm ↘</div>
                      <div className="p-1.5 bg-white text-black rounded">P02: Space</div>
                      <div className="p-1.5 bg-[#D1211E] text-white rounded">P03: X Arm ↙</div>
                      <div className="p-1.5 bg-white text-black rounded">P04: Space</div>
                      <div className="p-1.5 bg-[#D1211E] text-white rounded ring-1 ring-white">P05: X CORE</div>
                      <div className="p-1.5 bg-neutral-800 text-white rounded">P06: Space</div>
                      <div className="p-1.5 bg-[#D1211E] text-white rounded">P07: X Arm ↗</div>
                      <div className="p-1.5 bg-white text-black rounded">P08: Space</div>
                      <div className="p-1.5 bg-[#D1211E] text-white rounded">P09: X Arm ↖</div>
                    </div>
                    <p className="text-[11px] text-gray-700 leading-snug">
                      <strong>Visual Rhythm:</strong> The 5 Poppy Red diagonal tiles (01, 03, 05, 07, 09) intersect through color blocking and 45° angular geometry, while the 4 supporting tiles (02, 04, 06, 08) create high-contrast negative space with B&W brand deck pillars.
                    </p>
                  </div>
                )}

                {/* Master Board & Concept Presentation Board Callout */}
                {(activeGrid.boardImage || activeGrid.presentationBoard) && (
                  <div className="p-3.5 bg-blue-50/80 rounded-xl border border-[#4076E6]/30 space-y-2.5">
                    <div>
                      <span className="text-[10px] font-mono font-black uppercase tracking-wider text-[#4076E6] block">
                        SINGLE-SOURCE 3240×3240 MASTER ASSETS
                      </span>
                      <span className="text-[11px] text-gray-700">
                        9× authoritative 1080×1080 PNG tiles · Temporary documentary placeholders flagged cleanly in metadata
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {activeGrid.boardImage && (
                        <button
                          type="button"
                          onClick={() => setShowBoardModal(true)}
                          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#4076E6] text-white font-mono text-[11px] font-bold hover:bg-[#D1211E] transition-colors shadow-sm"
                        >
                          <LayoutGrid className="w-3.5 h-3.5" />
                          <span>Full 3×3 Board</span>
                        </button>
                      )}
                      {activeGrid.presentationBoard && (
                        <button
                          type="button"
                          onClick={() => setShowPresentationModal(true)}
                          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#D1211E] text-white font-mono text-[11px] font-bold hover:bg-black transition-colors shadow-sm"
                        >
                          <Layers className="w-3.5 h-3.5" />
                          <span>Presentation Board</span>
                        </button>
                      )}
                    </div>
                  </div>
                )}

                {/* Exact Slide Crop Toggle for Direction 01 & Direction 03 */}
                {(activeGrid.number === '01' || activeGrid.number === '03') && (
                  <div className="p-3 bg-neutral-50 rounded-xl border border-black/10 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <ImageIcon className="w-4 h-4 text-[#D1211E]" />
                      <div>
                        <span className="text-xs font-bold block text-black">Exact Deck Tile Crops</span>
                        <span className="text-[10px] text-gray-500">Render 1:1 {activeGrid.number === '01' ? 'Slide 23' : 'Slide 22'} crops in phone</span>
                      </div>
                    </div>
                    <button
                      onClick={() => setUseExactSlideCrops(!useExactSlideCrops)}
                      className={`px-3 py-1 rounded-md text-xs font-mono font-bold transition-all ${
                        useExactSlideCrops ? 'bg-[#D1211E] text-white' : 'bg-gray-200 text-black hover:bg-gray-300'
                      }`}
                    >
                      {useExactSlideCrops ? 'Enabled' : 'Vector Mode'}
                    </button>
                  </div>
                )}

                {/* Typography & Accent Style */}
                <div className="p-3 bg-neutral-50 rounded-xl border border-black/5 space-y-1.5">
                  <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-gray-400">
                    TYPOGRAPHY & ACCENT SPEC
                  </div>
                  <div className="text-xs font-mono font-bold text-black flex items-center justify-between">
                    <span>{activeGrid.typographyStyle || 'MADE TOMMY CONDENSED + MONUMENT EXTENDED'}</span>
                    {activeGrid.accentColor && (
                      <span className="flex items-center gap-1 text-[10px]">
                        <span className="w-2.5 h-2.5 rounded-full border border-black/20" style={{ backgroundColor: activeGrid.accentColor }} />
                        {activeGrid.accentColor}
                      </span>
                    )}
                  </div>
                </div>

                {/* Key Signature Elements */}
                <div className="space-y-2 pt-2">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-gray-400">
                    SIGNATURE VISUAL MOTIFS
                  </span>
                  <ul className="space-y-1.5">
                    {activeGrid.keyElements.map((el, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs text-gray-800 font-sans">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#D1211E] mt-1.5 flex-shrink-0" />
                        <span>{el}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Color Palette Pill */}
                <div className="pt-2">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-gray-400 block mb-1.5">
                    OFFICIAL BRAND PALETTE
                  </span>
                  <div className="flex items-center gap-2">
                    {activeGrid.palette.map((c, i) => (
                      <div key={i} className="flex items-center gap-1.5 text-[10px] font-mono">
                        <span className="w-4 h-4 rounded-full border border-black/20" style={{ backgroundColor: c }} />
                        <span className="text-gray-500 font-bold">{c}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Selection & Feedback Block */}
                <div className="pt-4 border-t border-black/10 space-y-3">
                  <button
                    onClick={() => handleSelectGrid(activeGrid.id)}
                    className={`w-full py-3 rounded-xl font-mono text-xs font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-2 ${
                      selectedGridId === activeGrid.id
                        ? 'bg-[#10B981] text-white shadow-md'
                        : 'bg-[#000000] text-white hover:bg-[#D1211E]'
                    }`}
                  >
                    {selectedGridId === activeGrid.id ? (
                      <>
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Selected for Tomorrow's Presentation</span>
                      </>
                    ) : (
                      <>
                        <span>Select Direction {String(activeGridIndex + 1).padStart(2, '0')}</span>
                      </>
                    )}
                  </button>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-mono font-bold text-gray-500 uppercase flex items-center gap-1">
                      <MessageSquare className="w-3 h-3" />
                      Client Talking Points / Strategy Notes
                    </label>
                    <textarea
                      value={gridComments[activeGrid.id] || ''}
                      onChange={(e) => handleSaveComment(activeGrid.id, e.target.value)}
                      placeholder="Add specific client talking points or custom adjustments..."
                      rows={2}
                      className="w-full text-xs p-2.5 rounded-lg border border-black/15 bg-[#FAF9F6] focus:outline-none focus:ring-1 focus:ring-[#4076E6] resize-none"
                    />
                  </div>

                  <button
                    type="button"
                    onClick={() => setGridToDelete(activeGrid)}
                    className="w-full py-2 rounded-xl font-mono text-[11px] font-bold text-red-600 hover:bg-red-50 border border-red-200 transition-colors flex items-center justify-center gap-1.5"
                    title="Delete active grid direction"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Delete "{activeGrid.shortName || activeGrid.name}"</span>
                  </button>
                </div>
              </div>

              {/* Instructions Callout */}
              <div className="p-4 rounded-xl bg-blue-50 border border-blue-200 text-xs text-blue-900 flex items-start gap-3">
                <Info className="w-4 h-4 text-[#4076E6] flex-shrink-0 mt-0.5" />
                <p>
                  <strong>Presentation Tip:</strong> Click any post in the phone feed to view the full-resolution layout, copy the strategic caption, and see its exact pillar alignment from the client deck.
                </p>
              </div>
            </div>

            {/* Right: Realistic iPhone 16 Mockup (7 cols) */}
            <div className="lg:col-span-7 flex justify-center">
              <div className="relative w-full max-w-[420px] bg-[#000000] rounded-[52px] p-3 shadow-2xl ring-1 ring-white/20">
                {/* iPhone Outer Bezel & Dynamic Island */}
                <div className="relative bg-white rounded-[44px] overflow-hidden border border-black/10 flex flex-col">
                  {/* Status Bar */}
                  <div className="pt-3 px-6 pb-2 flex items-center justify-between text-black text-xs font-semibold select-none">
                    <span>9:41</span>
                    {/* Dynamic Island Pill */}
                    <div className="w-24 h-5 bg-black rounded-full" />
                    <div className="flex items-center gap-1.5 text-[10px]">
                      <span>5G</span>
                      <div className="w-4 h-2.5 border border-black rounded-sm p-0.5">
                        <div className="h-full bg-black rounded-xs w-full" />
                      </div>
                    </div>
                  </div>

                  {/* Instagram Top Nav */}
                  <div className="px-4 py-2 border-b border-gray-100 flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <span className="font-bold text-sm text-black tracking-tight font-sans">
                        {INSTAGRAM_PROFILE_DATA.username}
                      </span>
                      {INSTAGRAM_PROFILE_DATA.verified && (
                        <span className="w-3.5 h-3.5 rounded-full bg-[#4076E6] flex items-center justify-center text-white text-[8px] font-bold">
                          ✓
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-2">
                      <IntertwinedWavySMark size={18} />
                      <span className="font-mono text-xs font-bold text-[#D1211E]">NXT LVL</span>
                    </div>
                  </div>

                  {/* Scrollable Profile Body (Profile info + 12-post feed) */}
                  <div className="overflow-y-auto max-h-[660px] scrollbar-thin">
                    {/* Profile Header Block */}
                    <div className="p-4 space-y-3">
                      {/* Avatar & Stats */}
                      <div className="flex items-center gap-4">
                        {/* Avatar with Story Gradient Ring */}
                        <div className="relative p-0.5 rounded-full bg-gradient-to-tr from-[#D1211E] via-[#D1211E] to-[#4076E6]">
                          <div className="p-0.5 bg-white rounded-full">
                            <img
                              src={INSTAGRAM_PROFILE_DATA.avatar}
                              alt=""
                              className="w-16 h-16 rounded-full object-contain bg-white"
                            />
                          </div>
                        </div>

                        {/* Stats */}
                        <div className="flex-1 flex justify-around text-center">
                          <div>
                            <span className="block font-bold text-sm text-black">{activeGrid.posts.length}</span>
                            <span className="text-[10px] text-gray-500">posts</span>
                          </div>
                          <div>
                            <span className="block font-bold text-sm text-black">{INSTAGRAM_PROFILE_DATA.followersCount}</span>
                            <span className="text-[10px] text-gray-500">followers</span>
                          </div>
                          <div>
                            <span className="block font-bold text-sm text-black">{INSTAGRAM_PROFILE_DATA.followingCount}</span>
                            <span className="text-[10px] text-gray-500">following</span>
                          </div>
                        </div>
                      </div>

                      {/* Bio Text (Exact copy from Deck Page 18) */}
                      <div className="text-xs space-y-0.5 font-sans">
                        <div className="font-bold text-black uppercase tracking-tight">{INSTAGRAM_PROFILE_DATA.displayName}</div>
                        {INSTAGRAM_PROFILE_DATA.bio.map((line, i) => (
                          <div key={i} className="text-gray-800 text-[11px] leading-tight">
                            {line}
                          </div>
                        ))}
                        <div className="pt-0.5">
                          <a href="#website" className="text-[#4076E6] font-semibold text-[11px] hover:underline">
                            🔗 {INSTAGRAM_PROFILE_DATA.websiteUrl}
                          </a>
                        </div>
                      </div>

                      {/* Action Buttons */}
                      <div className="flex gap-1.5 pt-1">
                        <button className="flex-1 py-1.5 bg-[#000000] text-white rounded-lg text-xs font-semibold">
                          Following
                        </button>
                        <button className="flex-1 py-1.5 bg-gray-100 text-black rounded-lg text-xs font-semibold">
                          Message
                        </button>
                        <button className="px-3 py-1.5 bg-gray-100 text-black rounded-lg text-xs font-semibold">
                          Contact
                        </button>
                      </div>

                      {/* Story Highlights (Deck Page 18) */}
                      <div className="pt-2 overflow-x-auto scrollbar-none flex gap-3 pb-1">
                        {INSTAGRAM_PROFILE_DATA.storyHighlights.map((hl) => (
                          <div key={hl.id} className="flex flex-col items-center gap-1 flex-shrink-0">
                            <div className="w-13 h-13 rounded-full p-0.5 border border-gray-200">
                              <div className="w-12 h-12 rounded-full overflow-hidden bg-gray-100 flex items-center justify-center relative">
                                <img src={hl.cover} alt="" className="w-full h-full object-cover filter grayscale contrast-125" />
                                <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                                  <span className="font-mono text-[8px] font-bold text-white uppercase tracking-wider">
                                    {hl.badge}
                                  </span>
                                </div>
                              </div>
                            </div>
                            <span className="text-[9px] font-medium text-gray-700 max-w-[56px] truncate text-center">
                              {hl.title}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Feed Tab Icons */}
                    <div className="border-t border-gray-200 flex text-center text-xs">
                      <button className="flex-1 py-2.5 border-b-2 border-black flex justify-center text-black">
                        <LayoutGrid className="w-4 h-4" />
                      </button>
                      <button className="flex-1 py-2.5 flex justify-center text-gray-400">
                        <Film className="w-4 h-4" />
                      </button>
                      <button className="flex-1 py-2.5 flex justify-center text-gray-400">
                        <Camera className="w-4 h-4" />
                      </button>
                    </div>

                    {/* 4. THE INSTAGRAM FEED GRID */}
                    <div className="grid grid-cols-3 gap-0.5 bg-gray-300">
                      {activeGrid.posts.map((post) => {
                        const tileData = resolvePostArtwork(post, activeGrid, { useExactSlideCrops });
                        return (
                          <InstagramPostTile
                            key={post.id}
                            post={tileData}
                            onClick={() => setSelectedPost({ ...post, _grid: activeGrid })}
                            isSelected={selectedPost?.id === post.id}
                          />
                        );
                      })}
                    </div>
                  </div>

                  {/* Home Indicator */}
                  <div className="py-2 flex justify-center bg-white">
                    <div className="w-32 h-1 bg-black rounded-full" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* VIEW MODE 2: FLAT BOARD SPREAD (9 or 12 Posts Expanded) */}
        {viewMode === 'grid' && (
          <div className="space-y-8">
            <div className="bg-white p-6 rounded-2xl border border-black/10 flex flex-wrap items-center justify-between gap-4 shadow-sm">
              <div>
                <span className="text-xs font-mono font-bold text-[#D1211E]">
                  DIRECTION {activeGrid.number} / {visibleGrids.length} COMPLETE BOARD
                </span>
                <h3 className="text-2xl font-black uppercase text-[#000000] font-sans">
                  {activeGrid.name} — {activeGrid.posts.length}-Post Feed ({activeGrid.id === 'grid-logo-01-mosaic' || activeGrid.id === 'grid-logo-02-living' ? '3×3 Official Logo Composition' : activeGrid.isLogoSeries ? '3×3 Logo-Derived X + Eye Layout' : activeGrid.posts.length === 9 ? "3×3 Roman 'X' Layout" : '3×4 Layout'})
                </h3>
                <p className="text-xs text-gray-600 mt-1">
                  Click any post card to inspect high-resolution artwork, strategic pillar alignment, placeholder metadata, and simulated copy.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                {activeGrid.presentationBoard && (
                  <button
                    type="button"
                    onClick={() => setShowPresentationModal(true)}
                    className="flex items-center gap-1.5 px-4 py-2 rounded-lg font-mono text-xs font-bold uppercase bg-[#D1211E] text-white hover:bg-black transition-all shadow-sm"
                  >
                    <Layers className="w-3.5 h-3.5" />
                    <span>Presentation Board</span>
                  </button>
                )}
                {activeGrid.boardImage && (
                  <button
                    type="button"
                    onClick={() => setShowBoardModal(true)}
                    className="flex items-center gap-1.5 px-4 py-2 rounded-lg font-mono text-xs font-bold uppercase bg-[#4076E6] text-white hover:bg-[#D1211E] transition-all shadow-sm"
                  >
                    <LayoutGrid className="w-3.5 h-3.5" />
                    <span>View Complete 3×3 Master Board</span>
                  </button>
                )}
                <button
                  onClick={() => handleSelectGrid(activeGrid.id)}
                  className={`px-4 py-2 rounded-lg font-mono text-xs font-bold uppercase transition-all ${
                    selectedGridId === activeGrid.id
                      ? 'bg-[#10B981] text-white'
                      : 'bg-[#000000] text-white hover:bg-[#D1211E]'
                  }`}
                >
                  {selectedGridId === activeGrid.id ? '✓ Selected Direction' : 'Select This Grid'}
                </button>
              </div>
            </div>

            {/* Posts in Wide Board Spread (9 or 12 posts) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {activeGrid.posts.map((post) => {
                const tileData = resolvePostArtwork(post, activeGrid, { useExactSlideCrops });
                return (
                  <div
                    key={post.id}
                    onClick={() => setSelectedPost({ ...post, _grid: activeGrid })}
                    className="bg-white rounded-2xl overflow-hidden border border-black/10 shadow-sm hover:shadow-md transition-all cursor-pointer group"
                  >
                    <div className="aspect-square">
                      <InstagramPostTile post={tileData} />
                    </div>
                    <div className="p-4 space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-gray-100 truncate" style={{ color: post.pillarColor }}>
                          {post.pillar}
                        </span>
                        <span className="text-[10px] font-mono text-gray-400 shrink-0">
                          Post {String(post.gridPosition).padStart(2, '0')} / {activeGrid.posts.length}
                        </span>
                      </div>
                      <h4 className="font-condensed font-black text-lg uppercase text-[#000000] group-hover:text-[#4076E6] transition-colors">
                        {post.headline}
                      </h4>
                      {post.isPlaceholder && post.placeholderTag && (
                        <div className="flex items-center gap-1.5 text-[10px] font-mono text-amber-800 bg-amber-50 border border-amber-200/80 rounded px-2 py-1">
                          <Camera className="w-3 h-3 text-amber-700 shrink-0" />
                          <span className="truncate font-semibold">{post.placeholderTag}</span>
                        </div>
                      )}
                      <p className="text-xs text-gray-600 line-clamp-2">
                        {post.caption}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* VIEW MODE 3: COMPARISON MATRIX */}
        {viewMode === 'comparison' && (() => {
          const logoCount = visibleGrids.filter(g => g.isLogoSeries).length;
          const imageLedCount = visibleGrids.filter(g => g.isImageLedV2).length;
          const comparisonGrids = comparisonFilter === 'logo-series'
            ? visibleGrids.filter(g => g.isLogoSeries)
            : comparisonFilter === 'image-led-v2'
            ? visibleGrids.filter(g => g.isImageLedV2)
            : visibleGrids;
          return (
            <div className="space-y-8">
              <div className="text-center max-w-3xl mx-auto space-y-3">
                <span className="text-xs font-mono font-bold text-[#D1211E] uppercase tracking-wider">
                  EXECUTIVE SELECTION · SINGLE-SOURCE ARTWORK PARITY
                </span>
                <h3 className="text-3xl font-black uppercase text-[#000000] font-sans">
                  Compare All {visibleGrids.length} Creative Directions
                </h3>
                <p className="text-sm text-gray-700">
                  Every thumbnail renders the exact same authoritative artwork as the phone mockup, flat grid spread, and inspector modal. Click any individual tile to inspect it full-screen.
                </p>

                {/* Filter Bar */}
                <div className="inline-flex flex-wrap items-center justify-center gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setComparisonFilter('all')}
                    className={`px-4 py-2 rounded-full font-mono text-xs font-bold uppercase transition-all ${
                      comparisonFilter === 'all'
                        ? 'bg-[#000000] text-white shadow-sm'
                        : 'bg-white text-gray-700 border border-black/15 hover:border-black'
                    }`}
                  >
                    All {visibleGrids.length} Directions
                  </button>
                  <button
                    type="button"
                    onClick={() => setComparisonFilter('logo-series')}
                    className={`px-4 py-2 rounded-full font-mono text-xs font-bold uppercase transition-all flex items-center gap-1.5 ${
                      comparisonFilter === 'logo-series'
                        ? 'bg-[#D1211E] text-white shadow-sm'
                        : 'bg-red-50 text-[#D1211E] border border-[#D1211E]/30 hover:bg-[#D1211E] hover:text-white'
                    }`}
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>{logoCount} New Logo Campaigns</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setComparisonFilter('image-led-v2')}
                    className={`px-4 py-2 rounded-full font-mono text-xs font-bold uppercase transition-all flex items-center gap-1.5 ${
                      comparisonFilter === 'image-led-v2'
                        ? 'bg-[#4076E6] text-white shadow-sm'
                        : 'bg-blue-50 text-[#4076E6] border border-[#4076E6]/30 hover:bg-[#4076E6] hover:text-white'
                    }`}
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>{imageLedCount} Image-Led X Campaigns</span>
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-start">
                {comparisonGrids.map((grid, idx) => {
                  const isSelected = selectedGridId === grid.id;
                  const isLogoSeries = Boolean(grid.isLogoSeries);
                  const isImageLedV2 = Boolean(grid.isImageLedV2);
                  const isAnniversary = grid.id.includes('x') || grid.id.includes('anniversary') || isImageLedV2 || isLogoSeries;
                  const trueIdx = visibleGrids.findIndex(g => g.id === grid.id);
                  return (
                    <div
                      key={grid.id}
                      className={`group bg-white rounded-2xl p-5 border transition-all ${
                        isSelected
                          ? 'border-[#10B981] shadow-xl ring-2 ring-[#10B981]'
                          : isLogoSeries
                          ? 'border-[#D1211E]/45 shadow-md hover:border-[#D1211E]'
                          : isImageLedV2
                          ? 'border-[#4076E6]/45 shadow-md hover:border-[#4076E6]'
                          : isAnniversary
                          ? 'border-[#D1211E]/40 shadow-sm hover:border-[#D1211E]'
                          : 'border-black/10 shadow-sm hover:border-black/30'
                      }`}
                    >
                      <div className="mb-3 space-y-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className={`text-[10px] font-mono font-bold ${isLogoSeries ? 'text-[#D1211E]' : 'text-[#4076E6]'}`}>
                            {isLogoSeries ? `★ ${grid.number} // OFFICIAL LOGO` : isImageLedV2 ? `★ ${grid.number} // IMAGE-LED` : isAnniversary ? '★ 10Y SPECIAL' : `DIRECTION ${grid.number}`}
                          </span>
                          <div className="flex items-center gap-1.5">
                            {isLogoSeries && (
                              <span className="px-1.5 py-0.5 bg-[#D1211E] text-white text-[9px] font-mono font-bold rounded">
                                LOGO 1080px
                              </span>
                            )}
                            {isImageLedV2 && (
                              <span className="px-1.5 py-0.5 bg-[#4076E6] text-white text-[9px] font-mono font-bold rounded">
                                1080px MASTER
                              </span>
                            )}
                            {isAnniversary && !isImageLedV2 && !isLogoSeries && !isSelected && (
                              <span className="px-1.5 py-0.5 bg-[#D1211E] text-white text-[9px] font-mono font-bold rounded">
                                3×3 'X'
                              </span>
                            )}
                            {isSelected && (
                              <span className="w-2.5 h-2.5 rounded-full bg-[#10B981]" />
                            )}
                            <button
                              type="button"
                              onClick={() => setGridToDelete(grid)}
                              className="opacity-70 hover:opacity-100 p-1 text-neutral-400 hover:text-red-600 hover:bg-red-50 rounded transition-colors"
                              title={`Delete ${grid.shortName || grid.name}`}
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                        <h4 className="font-bold text-base uppercase text-[#000000] leading-tight">
                          {grid.shortName || grid.name}
                        </h4>
                        <p className="text-[11px] text-gray-500 line-clamp-1">{grid.vibe}</p>
                      </div>

                      {/* Spacious Interactive Comparison Grid (3x3 or 3x4) */}
                      <div className={`grid grid-cols-3 gap-0.5 bg-gray-300 rounded-xl overflow-hidden mb-3.5 ${grid.posts.length === 9 ? 'aspect-square' : 'aspect-[3/4]'}`}>
                        {grid.posts.map((p) => {
                          const tileData = resolvePostArtwork(p, grid, { useExactSlideCrops });
                          return (
                            <div key={p.id} className="aspect-square relative overflow-hidden">
                              <InstagramPostTile
                                post={tileData}
                                isMini={true}
                                onClick={() => setSelectedPost({ ...p, _grid: grid })}
                              />
                            </div>
                          );
                        })}
                      </div>

                      <p className="text-xs text-gray-600 line-clamp-3 mb-4 leading-relaxed">
                        {grid.rationale}
                      </p>

                      <div className="flex flex-wrap gap-1.5">
                        <button
                          onClick={() => {
                            setActiveGridIndex(trueIdx >= 0 ? trueIdx : idx);
                            setViewMode('phone');
                          }}
                          className="flex-1 min-w-[90px] py-2 rounded-lg border border-black/20 font-mono text-[10px] font-bold uppercase hover:bg-black hover:text-white transition-all"
                        >
                          Inspect Phone
                        </button>
                        {grid.presentationBoard && (
                          <button
                            type="button"
                            onClick={() => {
                              setActiveGridIndex(trueIdx >= 0 ? trueIdx : idx);
                              setShowPresentationModal(true);
                            }}
                            className="px-2.5 py-2 rounded-lg border border-[#D1211E]/35 text-[#D1211E] font-mono text-[10px] font-bold uppercase hover:bg-[#D1211E] hover:text-white transition-all"
                            title="Open Concept Presentation Board"
                          >
                            Deck
                          </button>
                        )}
                        {grid.boardImage && (
                          <button
                            type="button"
                            onClick={() => {
                              setActiveGridIndex(trueIdx >= 0 ? trueIdx : idx);
                              setShowBoardModal(true);
                            }}
                            className="px-2.5 py-2 rounded-lg border border-[#4076E6]/35 text-[#4076E6] font-mono text-[10px] font-bold uppercase hover:bg-[#4076E6] hover:text-white transition-all"
                            title="View 3240x3240 Master 3x3 Board"
                          >
                            Board
                          </button>
                        )}
                        <button
                          onClick={() => handleSelectGrid(grid.id)}
                          className={`flex-1 min-w-[78px] py-2 rounded-lg font-mono text-[10px] font-bold uppercase transition-all ${
                            isSelected
                              ? 'bg-[#10B981] text-white'
                              : 'bg-black text-white hover:bg-[#D1211E]'
                          }`}
                        >
                          {isSelected ? '✓ Picked' : 'Select'}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })()}

        {/* VIEW MODE 4: CAMPAIGN 01 vs CAMPAIGN 02 COMPARISON BOARD */}
        {viewMode === 'campaign-compare' && (
          <div className="space-y-10">
            {/* Header */}
            <div className="text-center max-w-3xl mx-auto space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-black text-white rounded-full text-xs font-mono font-bold">
                <Sparkles className="w-3.5 h-3.5 text-[#D1211E]" />
                <span>NXT LVL 10-YEAR ANNIVERSARY • DUAL CAMPAIGN COMPARISON</span>
              </div>
              <h3 className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-[#000000] font-sans">
                Which X Tells Our Story?
              </h3>
              <p className="text-sm sm:text-base text-gray-700 leading-relaxed font-sans">
                Comparing the original geometric Roman Numeral X against the new Living X inspired by the logo's wavy raised arms.
              </p>
            </div>

            {/* Side-by-Side Comparison Grids */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
              {/* Campaign 01: The Roman X (Geometric) */}
              {(() => {
                const c1 = INSTAGRAM_GRIDS_DATA.find(g => g.id === 'grid-anniversary-x') || INSTAGRAM_GRIDS_DATA[1];
                const isSelected = selectedGridId === c1.id;
                return (
                  <div className={`bg-white rounded-3xl p-6 border-2 transition-all shadow-lg ${
                    isSelected ? 'border-[#10B981] ring-2 ring-[#10B981]' : 'border-black/15'
                  }`}>
                    <div className="flex items-center justify-between mb-4">
                      <span className="font-mono text-xs font-bold px-2.5 py-1 bg-black text-white rounded uppercase">
                        CAMPAIGN 01 // GEOMETRIC
                      </span>
                      <button
                        onClick={() => handleSelectGrid(c1.id)}
                        className={`text-xs font-mono font-bold px-3 py-1 rounded-lg transition-colors ${
                          isSelected ? 'bg-[#10B981] text-white' : 'bg-neutral-100 hover:bg-black hover:text-white text-black'
                        }`}
                      >
                        {isSelected ? '✓ Selected' : 'Choose Direction 01'}
                      </button>
                    </div>

                    <h4 className="text-2xl font-black uppercase text-black font-sans mb-1">
                      The Roman 'X' (Monolithic)
                    </h4>
                    <p className="text-xs text-neutral-600 mb-4 leading-relaxed">
                      Straight, rigid diagonal Poppy Red bands forming a monumental architectural Roman Numeral X across 9 posts.
                    </p>

                    {/* 3x3 Grid Preview */}
                    <div className="grid grid-cols-3 gap-1 bg-black p-1.5 rounded-2xl shadow-xl aspect-square mb-4">
                      {c1.posts.map((p) => (
                        <div key={p.id} className="aspect-square relative overflow-hidden rounded">
                          <InstagramPostTile
                            post={resolvePostArtwork(p, c1, { useExactSlideCrops })}
                            onClick={() => setSelectedPost({ ...p, _grid: c1 })}
                          />
                        </div>
                      ))}
                    </div>

                    {/* Attributes */}
                    <div className="space-y-2 pt-2 border-t border-black/10 font-mono text-xs">
                      <div className="flex justify-between py-1 border-b border-black/5">
                        <span className="text-neutral-500">VISUAL LANGUAGE:</span>
                        <span className="font-bold text-black">Architectural & Monolithic</span>
                      </div>
                      <div className="flex justify-between py-1 border-b border-black/5">
                        <span className="text-neutral-500">X PATH FORM:</span>
                        <span className="font-bold text-[#D1211E]">Straight Diagonal Bands</span>
                      </div>
                      <div className="flex justify-between py-1 border-b border-black/5">
                        <span className="text-neutral-500">LOGO CONNECTION:</span>
                        <span className="font-bold text-black">Red Palette & Rays Accent</span>
                      </div>
                      <div className="flex justify-between py-1">
                        <span className="text-neutral-500">ENERGY:</span>
                        <span className="font-bold text-black">Structured & Imposing</span>
                      </div>
                    </div>
                  </div>
                );
              })()}

              {/* Campaign 02: The Living X (Organic & Flowing) */}
              {(() => {
                const c2 = INSTAGRAM_GRIDS_DATA.find(g => g.id === 'grid-anniversary-living-x') || INSTAGRAM_GRIDS_DATA[0];
                const isSelected = selectedGridId === c2.id;
                return (
                  <div className={`bg-white rounded-3xl p-6 border-2 transition-all shadow-xl relative overflow-hidden ${
                    isSelected ? 'border-[#10B981] ring-2 ring-[#10B981]' : 'border-[#4076E6]'
                  }`}>
                    {/* Recommended Pill */}
                    <div className="absolute top-0 right-0 bg-[#D1211E] text-white px-4 py-1 text-[10px] font-mono font-bold uppercase rounded-bl-xl shadow-md">
                      ★ NEW // THE LIVING X
                    </div>

                    <div className="flex items-center justify-between mb-4 mt-2 sm:mt-0">
                      <span className="font-mono text-xs font-bold px-2.5 py-1 bg-[#4076E6] text-white rounded uppercase">
                        CAMPAIGN 02 // ORGANIC & KINETIC
                      </span>
                      <button
                        onClick={() => handleSelectGrid(c2.id)}
                        className={`text-xs font-mono font-bold px-3 py-1 rounded-lg transition-colors ${
                          isSelected ? 'bg-[#10B981] text-white' : 'bg-[#D1211E] text-white hover:bg-black'
                        }`}
                      >
                        {isSelected ? '✓ Selected' : 'Choose Direction 02'}
                      </button>
                    </div>

                    <h4 className="text-2xl font-black uppercase text-black font-sans mb-1">
                      The Living 'X' (Flowing Ribbon)
                    </h4>
                    <p className="text-xs text-neutral-600 mb-4 leading-relaxed">
                      Two continuous undulating ribbons inspired directly by the wavy raised arms of the NXT LVL mascot, flowing across 9 posts with a Cobalt Blue body and Poppy Red offset contour.
                    </p>

                    {/* 3x3 Grid Preview */}
                    <div className="grid grid-cols-3 gap-1 bg-black p-1.5 rounded-2xl shadow-xl aspect-square mb-4">
                      {c2.posts.map((p) => (
                        <div key={p.id} className="aspect-square relative overflow-hidden rounded">
                          <InstagramPostTile
                            post={resolvePostArtwork(p, c2, { useExactSlideCrops })}
                            onClick={() => setSelectedPost({ ...p, _grid: c2 })}
                          />
                        </div>
                      ))}
                    </div>

                    {/* Attributes */}
                    <div className="space-y-2 pt-2 border-t border-black/10 font-mono text-xs">
                      <div className="flex justify-between py-1 border-b border-black/5">
                        <span className="text-neutral-500">VISUAL LANGUAGE:</span>
                        <span className="font-bold text-[#4076E6]">Kinetic, Fluid & Alive</span>
                      </div>
                      <div className="flex justify-between py-1 border-b border-black/5">
                        <span className="text-neutral-500">X PATH FORM:</span>
                        <span className="font-bold text-[#D1211E]">Undulating Serpentine Waves</span>
                      </div>
                      <div className="flex justify-between py-1 border-b border-black/5">
                        <span className="text-neutral-500">LOGO CONNECTION:</span>
                        <span className="font-bold text-black">Mascot Wavy Arms & Intertwined S</span>
                      </div>
                      <div className="flex justify-between py-1">
                        <span className="text-neutral-500">ENERGY:</span>
                        <span className="font-bold text-[#4076E6]">Human, Expressive & Moving</span>
                      </div>
                    </div>
                  </div>
                );
              })()}
            </div>

            {/* Strategic Comparison Matrix Table */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-black/10 shadow-sm overflow-x-auto">
              <h4 className="font-sans font-black text-xl uppercase tracking-tight text-black mb-4">
                Creative Director's Evaluation Matrix
              </h4>

              <table className="w-full text-left text-xs font-mono">
                <thead>
                  <tr className="border-b-2 border-black text-neutral-500 uppercase">
                    <th className="py-3 px-4">Evaluation Dimension</th>
                    <th className="py-3 px-4 text-black">Campaign 01: The Roman X</th>
                    <th className="py-3 px-4 text-[#4076E6] font-bold">Campaign 02: The Living X</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-black/10">
                  <tr>
                    <td className="py-3 px-4 font-bold text-black">Core Design Inspiration</td>
                    <td className="py-3 px-4 text-neutral-700">Classical Roman numeral 10 with sharp diagonal slices</td>
                    <td className="py-3 px-4 text-black font-semibold">NXT LVL mascot's wavy raised arms and intertwined S mark</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-bold text-black">Color Execution</td>
                    <td className="py-3 px-4 text-neutral-700">Solid Poppy Red diagonal blocks with white text</td>
                    <td className="py-3 px-4 text-black font-semibold">Cobalt Blue (#4076E6) body with Poppy Red (#D1211E) offset outline</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-bold text-black">Boundary Continuity</td>
                    <td className="py-3 px-4 text-neutral-700">Polygon geometric diagonal alignment</td>
                    <td className="py-3 px-4 text-black font-semibold">Smooth mathematical Bezier wave continuity across tile seams</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-bold text-black">Central Post 05</td>
                    <td className="py-3 px-4 text-neutral-700">Diagonal cross with center diamond overlay</td>
                    <td className="py-3 px-4 text-black font-semibold">Intertwined waving arms, Concentric Eye Target & Radiating Crown Spikes</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-bold text-black">Emotional Resonance</td>
                    <td className="py-3 px-4 text-neutral-700">Monumental, bold, striking, confident</td>
                    <td className="py-3 px-4 text-black font-semibold">Expressive, festive, communal, moving, deeply connected</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}
      </main>

      {/* 5. POST INSPECTOR MODAL */}
      {selectedPost && (() => {
        const modalGrid = selectedPost._grid || activeGrid;
        const resolvedModalPost = resolvePostArtwork(selectedPost, modalGrid, { useExactSlideCrops });
        return (
          <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4" onClick={() => setSelectedPost(null)}>
            <div
              className="bg-white rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl border border-white/20 flex flex-col max-h-[90vh]"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="p-4 border-b border-gray-100 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="px-2.5 py-0.5 rounded text-xs font-mono font-bold" style={{ backgroundColor: `${selectedPost.pillarColor}15`, color: selectedPost.pillarColor }}>
                    {selectedPost.pillar}
                  </span>
                  <span className="text-xs font-mono text-gray-500">
                    {modalGrid.shortName || modalGrid.name} · POSITION {String(selectedPost.gridPosition).padStart(2, '0')} / {String(modalGrid.posts.length).padStart(2, '0')}
                  </span>
                </div>
                <button
                  onClick={() => setSelectedPost(null)}
                  className="p-1 rounded-full hover:bg-gray-100 text-gray-500 hover:text-black"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Modal Body */}
              <div className="p-6 overflow-y-auto space-y-5">
                {/* Preview Box (Uses Single Source of Truth) */}
                <div className="max-w-sm w-full mx-auto rounded-xl overflow-hidden shadow-lg aspect-square border border-black/10">
                  <InstagramPostTile post={resolvedModalPost} />
                </div>

                {/* Master Asset Metadata Bar */}
                {resolvedModalPost.tileImage && (
                  <div className="p-3 rounded-xl bg-neutral-50 border border-black/10 flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                    <div>
                      <span className="text-[10px] font-bold uppercase text-gray-400 block">
                        SINGLE-SOURCE 1080×1080 MASTER ASSET
                      </span>
                      <span className="text-[11px] font-bold text-black break-all">
                        {resolvedModalPost.tileImage}
                      </span>
                    </div>
                    <a
                      href={resolvedModalPost.tileImage}
                      target="_blank"
                      rel="noreferrer"
                      className="px-3 py-1.5 rounded-lg bg-[#4076E6] text-white text-[11px] font-bold uppercase hover:bg-[#D1211E] transition-colors shrink-0"
                    >
                      Open 1080px PNG
                    </a>
                  </div>
                )}

                {/* Replaceable Placeholder Photography Flag (Metadata only — never stamped over artwork) */}
                {selectedPost.isPlaceholder && (
                  <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-300/80 text-xs text-amber-950 space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[10px] font-black uppercase tracking-wider text-amber-800 flex items-center gap-1.5">
                        <Camera className="w-3.5 h-3.5" />
                        Replaceable Placeholder Photography
                      </span>
                      {selectedPost.placeholderTag && (
                        <span className="px-2 py-0.5 rounded bg-amber-200/70 text-amber-950 font-mono text-[10px] font-bold">
                          {selectedPost.placeholderTag}
                        </span>
                      )}
                    </div>
                    {selectedPost.placeholderDesc && (
                      <p className="text-xs text-amber-900/90 leading-relaxed">
                        {selectedPost.placeholderDesc}
                      </p>
                    )}
                  </div>
                )}

                {/* Caption Section */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono font-bold uppercase tracking-wider text-gray-400">
                      SIMULATED INSTAGRAM CAPTION
                    </span>
                    <button
                      onClick={() => handleCopyCaption(selectedPost.caption)}
                      className="flex items-center gap-1 text-xs font-mono font-bold text-[#4076E6] hover:underline"
                    >
                      {copiedCaption ? <Check className="w-3.5 h-3.5 text-green-600" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copiedCaption ? 'Copied' : 'Copy Caption'}</span>
                    </button>
                  </div>
                  <div className="p-4 rounded-xl bg-[#FAF9F6] border border-black/10 font-sans text-xs text-gray-800 whitespace-pre-line leading-relaxed">
                    {selectedPost.caption}
                  </div>
                </div>

                {/* Strategic Alignment Note */}
                <div className="p-4 rounded-xl bg-blue-50 border border-blue-200 text-xs text-blue-900 space-y-1">
                  <strong>Strategic Pillar Alignment:</strong>
                  <p>
                    This post activates the <strong>{selectedPost.pillar}</strong> dimension{modalGrid.isLogoSeries ? ' inside the Official NXT LVL Logo-Derived 10-Year Anniversary campaign' : modalGrid.isImageLedV2 ? ' inside the 10-Year Anniversary Image-Led X series' : ' from Slides 22 & 23 of the brand deck'}, balancing authentic community memories with structured creative direction.
                  </p>
                </div>
              </div>

              {/* Modal Footer */}
              <div className="p-4 border-t border-gray-100 bg-gray-50 flex justify-end">
                <button
                  onClick={() => setSelectedPost(null)}
                  className="px-4 py-2 bg-black text-white rounded-lg text-xs font-mono font-bold hover:bg-[#D1211E] transition-colors"
                >
                  Close Inspector
                </button>
              </div>
            </div>
          </div>
        );
      })()}

      {/* Full 3x3 Master Board Lightbox Modal */}
      {showBoardModal && activeGrid?.boardImage && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setShowBoardModal(false)}
        >
          <div
            className="bg-white rounded-3xl max-w-3xl w-full overflow-hidden shadow-2xl border border-white/20 flex flex-col max-h-[92vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-4 border-b border-gray-100 flex items-center justify-between gap-2">
              <div>
                <span className="text-[10px] font-mono font-bold uppercase text-[#4076E6] block">
                  {activeGrid.number} // FULL 3×3 MASTER COMPOSITION
                </span>
                <h4 className="font-sans font-black text-lg uppercase text-black">
                  {activeGrid.name}
                </h4>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href={activeGrid.boardImage.replace('board_preview.png', 'board_3240.png')}
                  target="_blank"
                  rel="noreferrer"
                  className="px-3 py-1.5 rounded-lg bg-[#4076E6] text-white text-xs font-mono font-bold hover:bg-[#D1211E] transition-colors"
                >
                  Open 3240×3240 PNG
                </a>
                <button
                  type="button"
                  onClick={() => setShowBoardModal(false)}
                  className="p-1.5 rounded-full hover:bg-gray-100 text-gray-500 hover:text-black"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>
            <div className="p-4 sm:p-6 overflow-y-auto bg-[#FAF9F6] flex flex-col items-center gap-3">
              <img
                src={activeGrid.boardImage}
                alt={`${activeGrid.name} Complete 3x3 Master Board`}
                className="w-full max-w-[680px] aspect-square object-contain rounded-xl shadow-xl border border-black/15 bg-white"
              />
              <p className="text-xs font-mono text-gray-600 text-center">
                Master 3×3 composition sliced cleanly into nine 1080×1080 PNG tiles · Documentary placeholders flagged per post in Flat Board &amp; Inspector views.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Concept Presentation Board Modal */}
      {showPresentationModal && activeGrid?.presentationBoard && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setShowPresentationModal(false)}
        >
          <div
            className="bg-white rounded-3xl max-w-6xl w-full overflow-hidden shadow-2xl border border-white/20 flex flex-col max-h-[94vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-4 border-b border-gray-100 flex items-center justify-between gap-2">
              <div>
                <span className="text-[10px] font-mono font-bold uppercase text-[#D1211E] block">
                  {activeGrid.number} // CONCEPT PRESENTATION BOARD
                </span>
                <h4 className="font-sans font-black text-lg uppercase text-black">
                  {activeGrid.name}
                </h4>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href={activeGrid.presentationBoard}
                  target="_blank"
                  rel="noreferrer"
                  className="px-3 py-1.5 rounded-lg bg-[#D1211E] text-white text-xs font-mono font-bold hover:bg-black transition-colors"
                >
                  Open 2400×1440 PNG
                </a>
                <button
                  type="button"
                  onClick={() => setShowPresentationModal(false)}
                  className="p-1.5 rounded-full hover:bg-gray-100 text-gray-500 hover:text-black"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>
            <div className="p-4 sm:p-6 overflow-y-auto bg-[#FAF9F6] flex flex-col items-center gap-3">
              <img
                src={activeGrid.presentationBoard}
                alt={`${activeGrid.name} Presentation Board`}
                className="w-full max-w-[1060px] object-contain rounded-xl shadow-xl border border-black/15 bg-white"
              />
              <p className="text-xs font-mono text-gray-600 text-center">
                Concept presentation sheet pairing the NXT LVL official logo translation strategy, 9-post storytelling narrative, and full 3×3 grid preview.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal for Grids */}
      <DeleteConfirmModal
        isOpen={Boolean(gridToDelete)}
        onClose={() => setGridToDelete(null)}
        onConfirm={handleDeleteConfirm}
        itemTitle={gridToDelete ? gridToDelete.name : ''}
        itemType="grid"
      />

      {/* Undo Notification Toast */}
      {undoDeletedGrid && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#000000] text-white px-5 py-3.5 rounded-2xl shadow-2xl border border-white/20 flex items-center gap-4 animate-in fade-in slide-in-from-bottom-5">
          <span className="text-xs font-mono">
            Removed <strong>{undoDeletedGrid.shortName || undoDeletedGrid.name}</strong> from showroom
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

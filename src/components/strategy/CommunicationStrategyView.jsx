import React, { useState } from 'react';
import { 
  ArrowLeft, 
  Calendar, 
  ShieldAlert, 
  CheckCircle2, 
  XCircle, 
  Sparkles, 
  Edit3, 
  Save, 
  RotateCcw, 
  Layers, 
  MessageSquare, 
  Smartphone, 
  ExternalLink,
  ChevronRight,
  Eye,
  Zap,
  Info
} from 'lucide-react';
import BrandLogo from '../brand/BrandLogo.jsx';
import { 
  WavyArmDivider, 
  RadiatingSpikesBurst, 
  ConcentricEyeTarget, 
  IntertwinedWavySMark,
  EditorialStamp 
} from '../brand/BrandMotifs.jsx';
import { COMMUNICATION_STRATEGY } from '../../data/communicationStrategyData.js';

export default function CommunicationStrategyView({ onBackToHub, onOpenInstagram, onOpenPost01Comparison }) {
  const [activeTab, setActiveTab] = useState('december'); // 'december' | 'january' | 'rules'
  const [selectedWeek, setSelectedWeek] = useState(1);
  const [editingPostId, setEditingPostId] = useState(null);
  const [editedPosts, setEditedPosts] = useState(() => {
    try {
      const saved = localStorage.getItem('nxt_lvl_edited_calendar');
      return saved ? JSON.parse(saved) : {};
    } catch (e) {
      return {};
    }
  });

  const [editFormData, setEditFormData] = useState({ headline: '', copy: '' });

  const handleStartEdit = (post) => {
    setEditingPostId(post.id);
    const existing = editedPosts[post.id] || {};
    setEditFormData({
      headline: existing.headline || post.headline,
      copy: existing.copy || post.copy
    });
  };

  const handleSaveEdit = (postId) => {
    const updated = {
      ...editedPosts,
      [postId]: editFormData
    };
    setEditedPosts(updated);
    localStorage.setItem('nxt_lvl_edited_calendar', JSON.stringify(updated));
    setEditingPostId(null);
  };

  const handleResetCalendar = () => {
    if (confirm('Reset all custom calendar edits back to default proposed strategy?')) {
      setEditedPosts({});
      localStorage.removeItem('nxt_lvl_edited_calendar');
    }
  };

  const activeWeekData = COMMUNICATION_STRATEGY.december.weeklyPhases.find(
    (w) => w.weekNumber === selectedWeek
  ) || COMMUNICATION_STRATEGY.december.weeklyPhases[0];

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#000000] font-sans antialiased selection:bg-[#4076E6] selection:text-white pb-20">
      
      {/* 1. TOP NAVIGATION BAR */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-black/10 px-4 sm:px-6 py-3.5">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              onClick={onBackToHub}
              className="flex items-center gap-2 px-3 py-1.5 bg-white border border-black/20 rounded-lg text-xs font-mono font-bold hover:bg-black hover:text-white transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Website Hub</span>
            </button>
            <div className="h-5 w-px bg-black/10 hidden sm:block" />
            <div className="flex items-center gap-2">
              <BrandLogo size="sm" />
              <span className="font-mono text-xs font-black tracking-widest uppercase">
                STRATEGY & CALENDAR
              </span>
              <span className="px-2 py-0.5 bg-[#4076E6] text-white font-mono text-[10px] font-bold rounded">
                DEC 2025 – JAN 2026
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {onOpenPost01Comparison && (
              <button
                onClick={onOpenPost01Comparison}
                className="px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 bg-[#4076E6] text-white hover:bg-[#D1211E] shadow-sm font-mono"
              >
                <Layers className="w-3.5 h-3.5" />
                <span>Post 01: Single vs. 15 Carousel</span>
              </button>
            )}
            <button
              onClick={onOpenInstagram}
              className="px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 bg-[#000000] text-white hover:bg-[#D1211E] shadow-sm font-mono"
            >
              <Smartphone className="w-3.5 h-3.5 text-[#4076E6]" />
              <span>Preview 3 New X Grids</span>
            </button>
          </div>
        </div>
      </header>

      {/* 2. HERO STRATEGY MASTHEAD */}
      <section className="bg-white border-b border-black/10 px-6 py-10">
        <div className="max-w-7xl mx-auto space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-neutral-100 border border-black/10 text-xs font-mono font-bold text-neutral-800">
                <Calendar className="w-3.5 h-3.5 text-[#D1211E]" />
                <span>NXT LVL 10-YEAR MARKETING & REBRANDING BLUEPRINT</span>
              </div>
              <h1 className="text-4xl sm:text-6xl font-black font-syne uppercase tracking-tight text-[#000000]">
                DECEMBER – JANUARY ROADMAP
              </h1>
              <p className="text-neutral-600 text-sm sm:text-base font-sans max-w-2xl leading-relaxed">
                A two-phase strategic bridge: December celebrates a decade of organic community history (<strong className="text-[#000000]">10 Years in Motion</strong>), building anticipation for the complete January 2026 identity reveal (<strong className="text-[#000000]">A Network of Possibilities</strong>).
              </p>
            </div>

            {/* Strategy Navigation Tabs */}
            <div className="flex p-1 bg-neutral-100 rounded-2xl border border-black/10 gap-1 text-xs font-mono font-bold">
              <button
                onClick={() => setActiveTab('december')}
                className={`px-4 py-2.5 rounded-xl transition-all ${
                  activeTab === 'december'
                    ? 'bg-white text-black shadow-sm'
                    : 'text-neutral-500 hover:text-black'
                }`}
              >
                1. December Retrospective
              </button>
              <button
                onClick={() => setActiveTab('january')}
                className={`px-4 py-2.5 rounded-xl transition-all ${
                  activeTab === 'january'
                    ? 'bg-white text-black shadow-sm'
                    : 'text-neutral-500 hover:text-black'
                }`}
              >
                2. January Rebranding
              </button>
              <button
                onClick={() => setActiveTab('rules')}
                className={`px-4 py-2.5 rounded-xl transition-all ${
                  activeTab === 'rules'
                    ? 'bg-white text-black shadow-sm'
                    : 'text-neutral-500 hover:text-black'
                }`}
              >
                3. Social Media Rules
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 3. MAIN DASHBOARD CONTENT */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">

        {/* TAB 1: DECEMBER RETROSPECTIVE & CONTENT CALENDAR */}
        {activeTab === 'december' && (
          <div className="space-y-8">
            
            {/* CRITICAL POLICY CARD: PRIVATE ANNIVERSARY RAVE */}
            <div className="rounded-3xl border-2 border-red-500/30 bg-red-50/50 p-6 sm:p-8 space-y-4 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-red-600 text-white flex items-center justify-center flex-shrink-0">
                  <ShieldAlert className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-red-600 font-bold block">
                    MANDATORY CLIENT DECISION // PRIVATE CELEBRATION POLICY
                  </span>
                  <h3 className="text-xl sm:text-2xl font-black font-syne uppercase text-red-950">
                    The NYE/NYD Anniversary Techno Rave is Strictly Private
                  </h3>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-red-900 leading-relaxed font-sans">
                The owner has explicitly decided that the New Year's Eve/Day techno anniversary rave <strong>must NOT be advertised publicly on social media</strong>. The event is strictly private-invitation only. The 10-year milestone is the public story; the rave is an intimate celebration.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                <div className="p-4 rounded-2xl bg-white border border-red-200 space-y-2">
                  <div className="flex items-center gap-2 text-red-600 font-mono text-xs font-bold uppercase">
                    <XCircle className="w-4 h-4" />
                    <span>Strictly Prohibited on Social Media</span>
                  </div>
                  <ul className="text-xs text-neutral-600 space-y-1.5 font-sans">
                    <li>• No public event announcements or date countdowns.</li>
                    <li>• No DJ or artist lineup announcements.</li>
                    <li>• No ticket sales posts, pricing, or registration links.</li>
                    <li>• No venue, location coordinates, or secret map teasers.</li>
                  </ul>
                </div>

                <div className="p-4 rounded-2xl bg-white border border-emerald-200 space-y-2">
                  <div className="flex items-center gap-2 text-emerald-700 font-mono text-xs font-bold uppercase">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Approved Public 10-Year Narrative</span>
                  </div>
                  <ul className="text-xs text-neutral-600 space-y-1.5 font-sans">
                    <li>• "10 years of bringing people together."</li>
                    <li>• "A decade of unforgettable moments & memories."</li>
                    <li>• "It started with an idea. It became a community."</li>
                    <li>• "One journey. Countless connections. A new chapter ahead."</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* DECEMBER CAMPAIGN OVERVIEW BANNER */}
            <div className="rounded-3xl border-2 border-black p-6 sm:p-8 bg-white shadow-[6px_6px_0px_#4076E6] space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <span className="text-xs font-mono uppercase tracking-widest text-[#D1211E] font-bold block mb-1">
                    CAMPAIGN TITLE
                  </span>
                  <h2 className="text-3xl sm:text-5xl font-black font-condensed uppercase tracking-tight text-black">
                    10 YEARS IN MOTION.
                  </h2>
                  <p className="text-sm font-mono text-neutral-600 mt-1">
                    "One journey. Countless connections. A new chapter ahead."
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <EditorialStamp text="DECEMBER RETRO" number="10Y" />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-black/10 text-xs font-sans text-neutral-600">
                <div className="space-y-1">
                  <strong className="text-black block font-mono uppercase text-[11px]">Primary Tone</strong>
                  <span>Nostalgic, grateful, human, celebratory, and culturally grounded in Mauritius.</span>
                </div>
                <div className="space-y-1">
                  <strong className="text-black block font-mono uppercase text-[11px]">Cadence</strong>
                  <span>3 curated feed posts per week + daily community throwback stories.</span>
                </div>
                <div className="space-y-1">
                  <strong className="text-black block font-mono uppercase text-[11px]">Visual Clues</strong>
                  <span>Subtle hints of wavy arms, radiating spikes, and bright white/blue/red palette.</span>
                </div>
              </div>
            </div>

            {/* INTERACTIVE WEEK SELECTOR */}
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#4076E6]">
                    CONTENT SCHEDULE
                  </span>
                  <h3 className="text-2xl font-black font-syne uppercase text-black">
                    December Content Calendar (3 Posts / Week)
                  </h3>
                </div>

                {Object.keys(editedPosts).length > 0 && (
                  <button
                    onClick={handleResetCalendar}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-neutral-300 text-xs font-mono text-neutral-600 hover:text-black hover:bg-neutral-100 transition-colors"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Reset Edits ({Object.keys(editedPosts).length})</span>
                  </button>
                )}
              </div>

              {/* Week Pill Tabs */}
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                {COMMUNICATION_STRATEGY.december.weeklyPhases.map((w) => (
                  <button
                    key={w.weekNumber}
                    onClick={() => setSelectedWeek(w.weekNumber)}
                    className={`p-3 rounded-2xl border text-left transition-all ${
                      selectedWeek === w.weekNumber
                        ? 'border-black bg-black text-white shadow-md'
                        : 'border-black/10 bg-white hover:border-black/30 text-black'
                    }`}
                  >
                    <span className="text-[10px] font-mono uppercase font-bold block opacity-70">
                      WEEK 0{w.weekNumber}
                    </span>
                    <span className="text-xs font-black font-syne uppercase block truncate">
                      {w.dates}
                    </span>
                    <span className="text-[10px] font-mono block truncate mt-1 text-[#4076E6]">
                      {w.title}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* ACTIVE WEEK POSTS GRID */}
            <div className="space-y-6">
              <div className="p-4 rounded-2xl bg-neutral-100 border border-black/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs font-mono">
                <div>
                  <strong>{activeWeekData.dates} — {activeWeekData.title}</strong>: {activeWeekData.overview}
                </div>
                <span className="text-neutral-500">Theme: {activeWeekData.theme}</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {activeWeekData.posts.map((post) => {
                  const isEditing = editingPostId === post.id;
                  const currentHeadline = editedPosts[post.id]?.headline || post.headline;
                  const currentCopy = editedPosts[post.id]?.copy || post.copy;

                  return (
                    <div
                      key={post.id}
                      className="rounded-3xl border-2 border-black bg-white p-6 shadow-[4px_4px_0px_#000000] flex flex-col justify-between space-y-4 hover:shadow-[6px_6px_0px_#D1211E] transition-all"
                    >
                      <div className="space-y-3">
                        <div className="flex items-center justify-between border-b border-black/10 pb-2">
                          <span className="text-[10px] font-mono font-bold text-[#D1211E] uppercase">
                            {post.day}
                          </span>
                          <span className="text-[9px] font-mono uppercase px-2 py-0.5 rounded bg-neutral-100 text-neutral-800 font-bold">
                            {post.type}
                          </span>
                        </div>

                        {isEditing ? (
                          <div className="space-y-3">
                            <div>
                              <label className="text-[10px] font-mono text-neutral-500 block mb-1">Headline</label>
                              <input
                                type="text"
                                value={editFormData.headline}
                                onChange={(e) => setEditFormData({ ...editFormData, headline: e.target.value })}
                                className="w-full p-2 border-2 border-black rounded-lg text-xs font-mono font-bold"
                              />
                            </div>
                            <div>
                              <label className="text-[10px] font-mono text-neutral-500 block mb-1">Caption</label>
                              <textarea
                                rows={6}
                                value={editFormData.copy}
                                onChange={(e) => setEditFormData({ ...editFormData, copy: e.target.value })}
                                className="w-full p-2 border-2 border-black rounded-lg text-xs font-mono leading-relaxed"
                              />
                            </div>
                            <div className="flex justify-end gap-2">
                              <button
                                onClick={() => setEditingPostId(null)}
                                className="px-3 py-1 rounded-md text-xs font-mono text-neutral-500 hover:text-black"
                              >
                                Cancel
                              </button>
                              <button
                                onClick={() => handleSaveEdit(post.id)}
                                className="px-4 py-1 rounded-md bg-black text-white text-xs font-mono font-bold hover:bg-[#4076E6]"
                              >
                                Save Changes
                              </button>
                            </div>
                          </div>
                        ) : (
                          <>
                            <h4 className="text-xl font-black font-condensed uppercase tracking-tight text-black">
                              {currentHeadline}
                            </h4>

                            <div className="text-xs text-neutral-700 font-sans leading-relaxed whitespace-pre-line bg-neutral-50 p-3 rounded-xl border border-neutral-200">
                              {currentCopy}
                            </div>
                          </>
                        )}
                      </div>

                      <div className="pt-3 border-t border-black/10 flex items-center justify-between text-xs font-mono">
                        <span className="text-neutral-500 text-[10px] truncate max-w-[180px]">
                          Media: {post.mediaType}
                        </span>

                        {!isEditing && (
                          <button
                            onClick={() => handleStartEdit(post)}
                            className="flex items-center gap-1 text-[#4076E6] hover:underline font-bold"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                            <span>Edit</span>
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Stories Breakdown */}
              <div className="p-6 rounded-3xl bg-white border-2 border-black shadow-[4px_4px_0px_#4076E6] space-y-3">
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#4076E6] block">
                  RECOMMENDED STORIES & ENGAGEMENT TACTICS (WEEK 0{activeWeekData.weekNumber})
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-mono">
                  {activeWeekData.stories.map((s, idx) => (
                    <div key={idx} className="p-3 rounded-xl bg-neutral-50 border border-neutral-200 flex items-start gap-2">
                      <span className="text-[#D1211E] font-bold">0{idx + 1}.</span>
                      <span className="text-neutral-700">{s}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: JANUARY REBRANDING & POSITIONING */}
        {activeTab === 'january' && (
          <div className="space-y-8">
            <div className="rounded-3xl border-2 border-black p-6 sm:p-10 bg-white shadow-[6px_6px_0px_#D1211E] space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <span className="text-xs font-mono uppercase tracking-widest text-[#4076E6] font-bold block mb-1">
                    NEW BRAND POSITIONING // JANUARY 2026
                  </span>
                  <h2 className="text-3xl sm:text-5xl font-black font-condensed uppercase tracking-tight text-black">
                    MORE THAN EVENTS. A NETWORK OF POSSIBILITIES.
                  </h2>
                </div>
                <EditorialStamp text="OFFICIAL REVEAL" number="JAN" />
              </div>

              <p className="text-neutral-700 text-sm sm:text-base font-sans leading-relaxed max-w-3xl">
                {COMMUNICATION_STRATEGY.january.positioningStatement}
              </p>

              {/* The Two Approved Styles Synthesis */}
              <div className="pt-6 border-t border-black/10 space-y-4">
                <span className="text-xs font-mono uppercase tracking-wider text-black font-bold block">
                  THE VISUAL SYNTHESIS: COMBINING THE TWO CLIENT-APPROVED STYLES
                </span>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Style 1: Dark Editorial */}
                  <div className="p-6 rounded-2xl border-2 border-black bg-neutral-900 text-white space-y-3">
                    <span className="text-[10px] font-mono uppercase text-[#4076E6] font-bold block">
                      APPROVED DIRECTION 01
                    </span>
                    <h3 className="text-2xl font-black font-syne uppercase">Dark Editorial</h3>
                    <ul className="text-xs text-neutral-300 space-y-1.5 font-sans">
                      {COMMUNICATION_STRATEGY.january.approvedStyles.style1.attributes.map((a, idx) => (
                        <li key={idx}>✓ {a}</li>
                      ))}
                    </ul>
                  </div>

                  {/* Style 2: Modern Abstract */}
                  <div className="p-6 rounded-2xl border-2 border-black bg-[#FAF9F6] text-black space-y-3">
                    <span className="text-[10px] font-mono uppercase text-[#D1211E] font-bold block">
                      APPROVED DIRECTION 03
                    </span>
                    <h3 className="text-2xl font-black font-syne uppercase">Modern Abstract</h3>
                    <ul className="text-xs text-neutral-700 space-y-1.5 font-sans">
                      {COMMUNICATION_STRATEGY.january.approvedStyles.style2.attributes.map((a, idx) => (
                        <li key={idx}>✓ {a}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-neutral-100 border border-black/10 text-xs font-sans leading-relaxed text-neutral-700">
                  <strong>The Fusion</strong>: {COMMUNICATION_STRATEGY.january.approvedStyles.synthesis}
                </div>
              </div>
            </div>

            {/* THREE CUSTOMER JOURNEYS */}
            <div className="space-y-4">
              <h3 className="text-2xl font-black font-syne uppercase text-black">
                The 3 Customer Journeys Revealed in January
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {COMMUNICATION_STRATEGY.january.threeCustomerJourneys.map((j) => (
                  <div
                    key={j.number}
                    className="p-6 rounded-3xl border-2 border-black bg-white shadow-[4px_4px_0px_#000000] flex flex-col justify-between space-y-4"
                  >
                    <div className="space-y-2">
                      <span className="text-xs font-mono font-bold text-[#D1211E]">JOURNEY {j.number}</span>
                      <h4 className="text-xl font-black font-condensed uppercase text-black">
                        {j.title}
                      </h4>
                      <p className="text-xs text-neutral-600 font-sans leading-relaxed">
                        {j.scope}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-black/10 text-[10px] font-mono text-neutral-500">
                      Audience: {j.audience}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: SOCIAL MEDIA COLOR RULES */}
        {activeTab === 'rules' && (
          <div className="space-y-8 max-w-4xl mx-auto">
            <div className="rounded-3xl border-2 border-black p-8 bg-white shadow-[6px_6px_0px_#D1211E] space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#D1211E] text-white flex items-center justify-center font-bold font-mono">
                  !
                </div>
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-[#D1211E] font-bold block">
                    STRICT CLIENT REQUIREMENT
                  </span>
                  <h2 className="text-2xl sm:text-4xl font-black font-condensed uppercase tracking-tight text-black">
                    Black Must NOT Be the Dominant Colour in Social Media
                  </h2>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 text-center font-mono text-xs">
                <div className="p-4 rounded-2xl border-2 border-black bg-white space-y-1">
                  <div className="w-8 h-8 rounded-full bg-white border-2 border-black mx-auto mb-2" />
                  <strong className="block text-black">WHITE (#FFFFFF)</strong>
                  <span className="text-[10px] text-neutral-500">DOMINANT (60%+)</span>
                </div>
                <div className="p-4 rounded-2xl border-2 border-black bg-white space-y-1">
                  <div className="w-8 h-8 rounded-full bg-[#4076E6] mx-auto mb-2" />
                  <strong className="block text-[#4076E6]">COBALT (#4076E6)</strong>
                  <span className="text-[10px] text-neutral-500">PRIMARY ACCENT</span>
                </div>
                <div className="p-4 rounded-2xl border-2 border-black bg-white space-y-1">
                  <div className="w-8 h-8 rounded-full bg-[#D1211E] mx-auto mb-2" />
                  <strong className="block text-[#D1211E]">POPPY (#D1211E)</strong>
                  <span className="text-[10px] text-neutral-500">CONTOUR ACCENT</span>
                </div>
                <div className="p-4 rounded-2xl border-2 border-black bg-white space-y-1">
                  <div className="w-8 h-8 rounded-full bg-black mx-auto mb-2" />
                  <strong className="block text-black">BLACK (#000000)</strong>
                  <span className="text-[10px] text-neutral-500">TEXT & OUTLINES ONLY</span>
                </div>
              </div>

              <div className="space-y-3 pt-4 border-t border-black/10 text-xs font-sans text-neutral-700 leading-relaxed">
                <p>
                  <strong>How to capture "Dark Editorial" without black backgrounds?</strong><br />
                  The sophisticated editorial feel is achieved through <em>high-contrast black-and-white photography, generous white margins, Swiss typographic hierarchy, and sharp editorial framing</em>—never by painting the background solid black.
                </p>
                <p>
                  All 3 new 3×3 X Campaign concepts (The Flowing X, The Radiating X, The Connected X) follow this rule with 100% fidelity.
                </p>
              </div>

              <div className="pt-4 flex justify-center">
                <button
                  onClick={onOpenInstagram}
                  className="px-8 py-3.5 rounded-full bg-black hover:bg-[#4076E6] text-white font-mono text-xs font-bold uppercase tracking-wider transition-all shadow-md flex items-center gap-2"
                >
                  <span>Explore The 3 New X Grids</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

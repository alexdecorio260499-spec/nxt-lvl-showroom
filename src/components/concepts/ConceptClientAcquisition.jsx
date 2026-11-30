import React, { useState } from 'react';
import { 
  ArrowRight, 
  Sparkles, 
  Check, 
  Phone, 
  Mail, 
  MapPin, 
  Play, 
  Volume2, 
  VolumeX, 
  X, 
  ChevronRight, 
  Calendar, 
  Users, 
  Send, 
  MessageCircle, 
  Compass, 
  Filter, 
  ShieldCheck, 
  ExternalLink,
  Layers,
  Zap,
  Clock,
  Ticket
} from 'lucide-react';
import BrandLogo, { BrandFullLockup } from '../brand/BrandLogo.jsx';
import { 
  WavyArmDivider, 
  RadiatingSpikesBurst, 
  ConcentricEyeTarget, 
  EditorialStamp,
  IntertwinedWavySMark,
  ConstellationNodeGraph,
  OversizedMascotWatermark
} from '../brand/BrandMotifs.jsx';
import ConceptBottomCTA from '../common/ConceptBottomCTA.jsx';

export default function ConceptClientAcquisition({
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
  // 1. Configurator State (3-Step Visual Experience Builder)
  const [selectedFormat, setSelectedFormat] = useState('corporate');
  const [guestScale, setGuestScale] = useState('50-200');
  const [targetHorizon, setTargetHorizon] = useState('1-3-months');
  const [clientIntent, setClientIntent] = useState('event'); // 'event' | 'service' | 'talent'
  
  // Form input state
  const [clientName, setClientName] = useState('');
  const [clientContact, setClientContact] = useState('');
  const [clientNotes, setClientNotes] = useState('');
  const [talentDiscipline, setTalentDiscipline] = useState('DJ / Electronic Producer');
  const [talentPortfolio, setTalentPortfolio] = useState('');
  
  // Modals & Active Interactive States
  const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false);
  const [inquiryId, setInquiryId] = useState('');
  const [activeReelModal, setActiveReelModal] = useState(null); // null or reel object
  const [activeLightboxImg, setActiveLightboxImg] = useState(null);
  const [portfolioCategory, setPortfolioCategory] = useState('All');
  
  // Public Events Ticket Selector State
  const [ticketTier, setTicketTier] = useState('standard');
  const [ticketCount, setTicketCount] = useState(2);
  const [paymentMethod, setPaymentMethod] = useState('mcb-juice');
  const [isTicketSuccessOpen, setIsTicketSuccessOpen] = useState(false);

  // Formats Catalog for Step 1
  const FORMATS = [
    {
      id: 'corporate',
      title: 'Corporate Summit & Gala',
      tagline: 'High-end institutional galas, annual summits & milestone brand celebrations.',
      image: '/assets/brand/nxt-crowd-stage.png',
      badge: 'B2B & LUXURY'
    },
    {
      id: 'brand-activation',
      title: 'Sensory Brand Activation',
      tagline: 'Immersive product showcases, media launches & experiential environments.',
      image: '/assets/photos/darkwoods_3.jpg',
      badge: 'EXPERIENTIAL'
    },
    {
      id: 'private-villa',
      title: 'Private Villa & Yacht Gathering',
      tagline: 'Intimate bespoke celebrations, milestone anniversaries & coastal retreats.',
      image: '/assets/photos/nxt_level_82038233_10221311332634836_4948017794911305728_o.jpg',
      badge: 'DISCREET LUXURY'
    },
    {
      id: 'sea-lagoon',
      title: 'Catamaran Lagoon Voyage',
      tagline: 'Sunset ocean cruises, private sandbank DJ sets & bespoke marine hospitality.',
      image: '/assets/photos/nxt_level_imp.jpg',
      badge: 'SEA & SUNSET'
    },
    {
      id: 'festival-stage',
      title: 'Open-Air Festival Stage',
      tagline: 'Native forest staging, line-array spatial acoustics & 2,500+ capacity production.',
      image: '/assets/photos/darkwoods_1.jpg',
      badge: 'MONUMENTAL'
    },
    {
      id: 'creative-av',
      title: 'Full Creative & AV Scenography',
      tagline: 'Architectural lighting, 3D video mapping, staging & cinematic film capture.',
      image: '/assets/photos/darkwoods_2.jpg',
      badge: 'TECHNICAL PRODUCTION'
    }
  ];

  // Vertical Video Reels (9:16 mobile format)
  const REELS = [
    {
      id: 'reel-1',
      title: 'Golden Hour Lagoon',
      duration: '0:45',
      category: 'Sea Sessions',
      location: 'Black River Coastline',
      image: '/assets/photos/nxt_level_imp.jpg',
      desc: 'Catamaran sunset session pairing acoustic curation with turquoise waters.'
    },
    {
      id: 'reel-2',
      title: 'The DarkWoods Ritual',
      duration: '1:15',
      category: 'Native Festival',
      location: 'Chamarel Valley',
      image: '/assets/photos/darkwoods_1.jpg',
      desc: '2,500 music enthusiasts dancing in native Mauritian flora with bespoke timber architecture.'
    },
    {
      id: 'reel-3',
      title: 'PURE Underground',
      duration: '0:50',
      category: 'Boutique Club',
      location: 'Heritage Vaults',
      image: '/assets/photos/nxt_level_81514864_10221311333314853_6286808549032984576_o.jpg',
      desc: 'International selectors paired with intimate lighting architecture.'
    },
    {
      id: 'reel-4',
      title: 'VIP Brand Mastery',
      duration: '1:05',
      category: 'Corporate Luxury',
      location: 'Grand Baie Estate',
      image: '/assets/brand/nxt-crowd-stage.png',
      desc: 'Bespoke copper scenography and synchronized lighting for 350 VIP guests.'
    }
  ];

  // Portfolio Photos
  const PORTFOLIO_ITEMS = [
    { id: 1, title: 'The DarkWoods Chamarel', category: 'Festivals', image: '/assets/photos/darkwoods_1.jpg' },
    { id: 2, title: 'Lagoon Acoustic Session', category: 'Sea Sessions', image: '/assets/photos/nxt_level_imp.jpg' },
    { id: 3, title: 'Hennessy Luxury Scenography', category: 'Corporate', image: '/assets/brand/nxt-crowd-stage.png' },
    { id: 4, title: 'Secret Model Runway & Beats', category: 'Nightlife', image: '/assets/photos/nxt_level_82038233_10221311332634836_4948017794911305728_o.jpg' },
    { id: 5, title: 'Forest Canopy Lighting', category: 'Festivals', image: '/assets/photos/darkwoods_2.jpg' },
    { id: 6, title: 'PURE Crowd Energy', category: 'Nightlife', image: '/assets/photos/nxt_level_81514864_10221311333314853_6286808549032984576_o.jpg' },
    { id: 7, title: 'Acoustic Tuning & Soundcheck', category: 'Corporate', image: '/assets/photos/darkwoods_3.jpg' },
    { id: 8, title: 'Island Community Soul', category: 'Festivals', image: '/assets/photos/nxt_level_18254459_1504199362926543_1146798206_n.jpg' }
  ];

  const filteredPortfolio = portfolioCategory === 'All'
    ? PORTFOLIO_ITEMS
    : PORTFOLIO_ITEMS.filter(item => item.category === portfolioCategory);

  // Compute selected format object
  const activeFormatObj = FORMATS.find(f => f.id === selectedFormat) || FORMATS[0];

  // Generate WhatsApp Direct Pre-filled Link
  const handleGenerateWhatsAppLink = () => {
    const scaleLabel = 
      guestScale === '10-50' ? '10–50 Guests (Intimate)' :
      guestScale === '50-200' ? '50–200 Guests (Medium)' :
      guestScale === '200-500' ? '200–500 Guests (Large)' : '500–2,500+ Guests (Festival Scale)';

    const horizonLabel =
      targetHorizon === '30-days' ? 'Within the next 30 days' :
      targetHorizon === '1-3-months' ? 'In 1 to 3 months' :
      targetHorizon === '3-6-months' ? 'In 3 to 6 months' : 'Exploring concepts';

    let text = `Hello Ryan & NXT LVL team!%0A%0A`;
    if (clientIntent === 'event') {
      text += `I would like to commission an experience:%0A`;
      text += `• Format: ${encodeURIComponent(activeFormatObj.title)}%0A`;
      text += `• Scale: ${encodeURIComponent(scaleLabel)}%0A`;
      text += `• Horizon: ${encodeURIComponent(horizonLabel)}%0A`;
      if (clientName) text += `• Name: ${encodeURIComponent(clientName)}%0A`;
      if (clientContact) text += `• Contact: ${encodeURIComponent(clientContact)}%0A`;
      if (clientNotes) text += `• Vision: ${encodeURIComponent(clientNotes)}%0A`;
    } else if (clientIntent === 'service') {
      text += `I need a creative / technical service in Mauritius:%0A`;
      text += `• Scope: Scenography / Audio / Lighting / Visuals%0A`;
      if (clientName) text += `• Name: ${encodeURIComponent(clientName)}%0A`;
      if (clientContact) text += `• Contact: ${encodeURIComponent(clientContact)}%0A`;
      if (clientNotes) text += `• Details: ${encodeURIComponent(clientNotes)}%0A`;
    } else {
      text += `I would like to join the Mycélium creative roster:%0A`;
      text += `• Discipline: ${encodeURIComponent(talentDiscipline)}%0A`;
      if (clientName) text += `• Name: ${encodeURIComponent(clientName)}%0A`;
      if (talentPortfolio) text += `• Portfolio/Music: ${encodeURIComponent(talentPortfolio)}%0A`;
      if (clientContact) text += `• Contact: ${encodeURIComponent(clientContact)}%0A`;
    }
    text += `%0APlease let me know your availability for a discovery call.`;

    return `https://wa.me/23058499909?text=${text}`;
  };

  // Submit via Web Form (triggers high-converting success modal)
  const handleSubmitForm = (e) => {
    e.preventDefault();
    const id = `NXT-${Math.floor(100000 + Math.random() * 900000)}`;
    setInquiryId(id);
    setIsSuccessModalOpen(true);
  };

  const scrollToConfigurator = (formatId = null) => {
    if (formatId) setSelectedFormat(formatId);
    const el = document.getElementById('configurator');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#07080A] text-white font-sans selection:bg-[#D1211E] selection:text-white relative overflow-x-hidden">
      
      {/* 1. TOP ANNOUNCEMENT TICKER */}
      <div className="bg-[#000000] border-b border-white/10 px-6 py-2.5 text-[11px] font-mono uppercase tracking-widest text-neutral-400 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#D1211E] animate-pulse" />
          <span className="text-white font-bold tracking-wider">NXT LVL MAURITIUS</span>
          <span className="hidden sm:inline text-neutral-500">// ESCAPE THE ORDINARY • 2014–2026</span>
        </div>
        <div className="flex items-center gap-6">
          <span className="hidden md:inline text-neutral-400">Direct WhatsApp: <strong className="text-emerald-400">+230 58499909</strong></span>
          <a
            href={handleGenerateWhatsAppLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="text-emerald-400 font-bold hover:underline flex items-center gap-1.5"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            <span>Chat with Ryan (Founder)</span>
          </a>
        </div>
      </div>

      {/* 2. STICKY LUXURY NAVIGATION */}
      <header className="sticky top-0 z-40 bg-[#07080A]/90 backdrop-blur-xl border-b border-white/10 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <a href="#" className="flex items-center gap-3">
            <BrandLogo size="md" />
          </a>

          <nav className="hidden lg:flex items-center space-x-8 text-xs font-mono uppercase tracking-wider font-semibold text-neutral-300">
            <a href="#offerings" className="hover:text-white transition-colors">Services</a>
            <a href="#reels" className="hover:text-white transition-colors">9:16 Reels</a>
            <a href="#configurator" className="hover:text-[#D1211E] transition-colors">Experience Builder</a>
            <a href="#portfolio" className="hover:text-white transition-colors">Moments</a>
            <a href="#events" className="hover:text-white transition-colors">Public Events</a>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="https://wa.me/23058499909"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:flex items-center gap-2 px-3.5 py-2 rounded-full border border-emerald-500/40 bg-emerald-500/10 text-emerald-400 text-xs font-mono font-bold hover:bg-emerald-500/20 transition-all"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>WhatsApp</span>
            </a>

            <button
              onClick={() => scrollToConfigurator()}
              className="px-5 py-2.5 rounded-full bg-[#D1211E] hover:bg-[#b01815] text-white text-xs font-mono uppercase font-bold tracking-wider transition-all shadow-[0_0_20px_rgba(209,33,30,0.4)] flex items-center gap-2"
            >
              <Zap className="w-3.5 h-3.5" />
              <span>Create an Experience</span>
            </button>
          </div>
        </div>
      </header>

      {/* 3. HERO SECTION — VISUAL-FIRST LUXURY CANVAS */}
      <section className="relative min-h-[85vh] flex items-center justify-center px-6 py-20 overflow-hidden">
        {/* Background Atmospheric Media with Dark Scrim */}
        <div className="absolute inset-0 pointer-events-none">
          <img
            src="/assets/brand/nxt-crowd-stage.png"
            alt="Atmospheric Experience"
            className="w-full h-full object-cover filter brightness-[0.22] contrast-125 scale-105 transform motion-safe:animate-pulse duration-[8000ms]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#07080A] via-[#07080A]/60 to-transparent" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-900/15 via-transparent to-transparent" />
        </div>

        {/* Faint Character Watermark */}
        <div className="absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none opacity-[0.06]">
          <OversizedMascotWatermark size={650} color="#4076E6" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto text-center space-y-8">
          {/* Eyebrow Pill */}
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-white/15 bg-white/5 backdrop-blur-md text-xs font-mono text-neutral-300">
            <RadiatingSpikesBurst size={22} />
            <span className="tracking-widest uppercase font-semibold">Mauritius • Curated Experiences & Productions</span>
          </div>

          {/* Towering Visual Headline */}
          <div className="space-y-2">
            <h1 className="text-6xl sm:text-8xl lg:text-9xl font-black font-condensed uppercase tracking-tight leading-[0.88] text-white">
              ESCAPE THE <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FFFFFF] via-[#4076E6] to-[#D1211E]">
                ORDINARY.
              </span>
            </h1>
          </div>

          {/* Minimal 1-line Manifesto */}
          <p className="max-w-2xl mx-auto text-neutral-300 text-base sm:text-xl font-light leading-relaxed">
            Monumental forest festivals, bespoke corporate galas, and turquoise lagoon sessions engineered with uncompromised sound and scenography.
          </p>

          {/* 4 Instant Category Pills */}
          <div className="flex flex-wrap justify-center gap-2.5 max-w-2xl mx-auto pt-2">
            {['Corporate Summits', 'Private Island Galas', 'Brand Activations', 'Lagoon Catamarans'].map((cat, idx) => (
              <span
                key={idx}
                onClick={() => scrollToConfigurator()}
                className="px-3.5 py-1.5 rounded-full border border-white/10 bg-white/5 hover:border-[#4076E6] hover:bg-white/10 text-xs font-mono text-neutral-300 cursor-pointer transition-all"
              >
                + {cat}
              </span>
            ))}
          </div>

          {/* Direct Conversion Actions */}
          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => scrollToConfigurator()}
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-[#D1211E] hover:bg-[#b01815] text-white font-mono text-xs uppercase font-bold tracking-widest transition-all shadow-[0_0_25px_rgba(209,33,30,0.5)] flex items-center justify-center gap-2 group"
            >
              <span>Build Your Experience (30s)</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>

            <a
              href={handleGenerateWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-8 py-4 rounded-full border border-white/20 bg-white/5 hover:bg-white/10 text-white font-mono text-xs uppercase font-bold tracking-widest transition-all flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-4 h-4 text-emerald-400" />
              <span>WhatsApp Direct (+230)</span>
            </a>
          </div>
        </div>
      </section>

      {/* 4. INSTANT PROOF COUNTERS (4 Metrics Establishing Scale) */}
      <section className="py-10 border-y border-white/10 bg-[#0C0D10]/80 backdrop-blur-md px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 text-center">
          <div className="space-y-1">
            <span className="text-4xl sm:text-5xl font-black font-condensed text-white block">10+</span>
            <span className="text-[11px] font-mono uppercase tracking-wider text-[#4076E6] font-bold block">Years of Innovation</span>
            <span className="text-xs text-neutral-400">Curating Mauritius since 2014</span>
          </div>

          <div className="space-y-1">
            <span className="text-4xl sm:text-5xl font-black font-condensed text-white block">450+</span>
            <span className="text-[11px] font-mono uppercase tracking-wider text-[#D1211E] font-bold block">Turnkey Productions</span>
            <span className="text-xs text-neutral-400">Festivals, summits & private galas</span>
          </div>

          <div className="space-y-1">
            <span className="text-4xl sm:text-5xl font-black font-condensed text-white block">85,000+</span>
            <span className="text-[11px] font-mono uppercase tracking-wider text-[#4076E6] font-bold block">Attendees Moved</span>
            <span className="text-xs text-neutral-400">Authentic communal memories</span>
          </div>

          <div className="space-y-1">
            <span className="text-4xl sm:text-5xl font-black font-condensed text-white block">120+</span>
            <span className="text-[11px] font-mono uppercase tracking-wider text-emerald-400 font-bold block">Mycélium Collective</span>
            <span className="text-xs text-neutral-400">DJs, sound engineers & artisans</span>
          </div>
        </div>
      </section>

      {/* 5. VERTICAL 9:16 VIDEO REELS ("Experience The Extraordinary") */}
      <section id="reels" className="py-20 px-6 max-w-7xl mx-auto space-y-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-white/10 pb-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono uppercase text-[#4076E6] font-bold mb-1">
              <Sparkles className="w-3.5 h-3.5" />
              <span>9:16 Mobile Video Reels</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-black font-condensed uppercase tracking-tight text-white">
              EXPERIENCE THE EXTRAORDINARY
            </h2>
          </div>
          <span className="text-xs font-mono text-neutral-400">TAP REEL FOR IMMERSIVE PREVIEW</span>
        </div>

        {/* 4 Vertical Video Reel Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {REELS.map((reel) => (
            <div
              key={reel.id}
              onClick={() => setActiveReelModal(reel)}
              className="group aspect-[9/16] rounded-3xl overflow-hidden relative cursor-pointer border border-white/10 bg-neutral-900 shadow-2xl hover:border-[#4076E6] transition-all transform hover:-translate-y-1"
            >
              <img
                src={reel.image}
                alt={reel.title}
                className="w-full h-full object-cover filter brightness-[0.75] group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />

              {/* Top Badge */}
              <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                <span className="px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md text-[10px] font-mono uppercase font-bold text-white border border-white/20">
                  {reel.category}
                </span>
                <span className="px-2 py-0.5 rounded-full bg-red-600/80 text-[10px] font-mono font-bold text-white">
                  {reel.duration}
                </span>
              </div>

              {/* Center Play Button Icon */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-14 h-14 rounded-full bg-white/20 backdrop-blur-md border border-white/40 flex items-center justify-center group-hover:scale-110 group-hover:bg-[#D1211E] transition-all shadow-lg">
                  <Play className="w-6 h-6 text-white ml-1 fill-white" />
                </div>
              </div>

              {/* Bottom Information */}
              <div className="absolute bottom-4 left-4 right-4 space-y-1.5">
                <span className="text-[11px] font-mono text-neutral-400 block">{reel.location}</span>
                <h3 className="text-xl font-black font-condensed uppercase text-white leading-tight">
                  {reel.title}
                </h3>
                <p className="text-xs text-neutral-300 font-sans line-clamp-2">
                  {reel.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6. WHAT WE DO — 6 VISUAL CORE OFFERINGS */}
      <section id="offerings" className="py-20 px-6 bg-[#0B0C10] border-y border-white/10">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-mono uppercase text-[#D1211E] font-bold block mb-1">
                // WHAT WE DO
              </span>
              <h2 className="text-4xl sm:text-6xl font-black font-condensed uppercase tracking-tight text-white">
                CURATED OFFERINGS
              </h2>
            </div>
            <p className="text-xs font-mono text-neutral-400 max-w-xs">
              Turnkey event strategy, architectural scenography, and high-fidelity production across Mauritius.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {FORMATS.map((f) => (
              <div
                key={f.id}
                className="rounded-3xl border border-white/10 bg-white/5 hover:bg-white/[0.08] hover:border-[#4076E6] transition-all overflow-hidden flex flex-col justify-between group shadow-xl"
              >
                <div className="aspect-[16/10] overflow-hidden relative">
                  <img
                    src={f.image}
                    alt={f.title}
                    className="w-full h-full object-cover filter brightness-[0.7] group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B0C10] via-transparent to-transparent" />
                  <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-black/70 backdrop-blur-md text-[10px] font-mono uppercase font-bold text-white border border-white/20">
                    {f.badge}
                  </span>
                </div>

                <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                  <div className="space-y-2">
                    <h3 className="text-2xl font-black font-condensed uppercase text-white group-hover:text-[#4076E6] transition-colors">
                      {f.title}
                    </h3>
                    <p className="text-xs text-neutral-300 leading-relaxed font-sans">
                      {f.tagline}
                    </p>
                  </div>

                  <button
                    onClick={() => scrollToConfigurator(f.id)}
                    className="w-full py-3 rounded-xl border border-white/15 bg-white/5 hover:bg-[#D1211E] hover:border-transparent text-xs font-mono uppercase font-bold tracking-wider transition-all flex items-center justify-center gap-2 group-hover:shadow-[0_0_15px_rgba(209,33,30,0.3)]"
                  >
                    <span>Configure This Format</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Trusted Guild Strip */}
          <div className="pt-8 border-t border-white/10 flex flex-wrap items-center justify-between gap-6 text-neutral-400 font-mono text-xs">
            <span className="uppercase text-neutral-500 font-bold">In Collaboration With:</span>
            <div className="flex flex-wrap gap-8 font-bold text-white uppercase">
              <span>The DarkWoods Guild</span>
              <span>PURE Mauritius</span>
              <span>Mycélium Network</span>
              <span>Garden of Earth</span>
            </div>
          </div>
        </div>
      </section>

      {/* 7. THE CORE ACQUISITION ENGINE: 3-TAP VISUAL EXPERIENCE CONFIGURATOR */}
      <section id="configurator" className="py-24 px-6 max-w-5xl mx-auto space-y-12">
        <div className="text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#D1211E]/20 text-[#D1211E] border border-[#D1211E]/40 text-xs font-mono font-bold uppercase">
            <Zap className="w-3.5 h-3.5" />
            <span>Fast Client Acquisition Funnel</span>
          </div>
          <h2 className="text-4xl sm:text-6xl font-black font-condensed uppercase tracking-tight text-white">
            CREATE AN EXPERIENCE
          </h2>
          <p className="text-neutral-400 text-sm max-w-lg mx-auto font-sans">
            Select your preferences in 30 seconds. We'll instantly prepare a tailored production dossier and connect with you on WhatsApp.
          </p>
        </div>

        {/* 3-Way Intent Switcher */}
        <div className="flex justify-center">
          <div className="p-1 rounded-full bg-white/5 border border-white/10 flex gap-1 text-xs font-mono font-bold uppercase">
            <button
              onClick={() => setClientIntent('event')}
              className={`px-5 py-2.5 rounded-full transition-all ${
                clientIntent === 'event'
                  ? 'bg-[#4076E6] text-white shadow-md'
                  : 'text-neutral-400 hover:text-white'
              }`}
            >
              Organise an Event
            </button>
            <button
              onClick={() => setClientIntent('service')}
              className={`px-5 py-2.5 rounded-full transition-all ${
                clientIntent === 'service'
                  ? 'bg-[#4076E6] text-white shadow-md'
                  : 'text-neutral-400 hover:text-white'
              }`}
            >
              Need a Service
            </button>
            <button
              onClick={() => setClientIntent('talent')}
              className={`px-5 py-2.5 rounded-full transition-all ${
                clientIntent === 'talent'
                  ? 'bg-[#4076E6] text-white shadow-md'
                  : 'text-neutral-400 hover:text-white'
              }`}
            >
              Join Mycélium Roster
            </button>
          </div>
        </div>

        {/* The Interactive Builder Card */}
        <div className="rounded-3xl border-2 border-white/15 bg-[#0C0D12] p-6 sm:p-10 shadow-2xl space-y-10">
          
          {clientIntent === 'event' && (
            <>
              {/* STEP 1: CHOOSE FORMAT */}
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-white/10 pb-3">
                  <span className="text-xs font-mono font-bold text-[#4076E6] uppercase tracking-wider">
                    STEP 01 // CHOOSE YOUR FORMAT
                  </span>
                  <span className="text-xs font-mono text-neutral-400">SELECT 1 FORMAT</span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {FORMATS.map((f) => (
                    <div
                      key={f.id}
                      onClick={() => setSelectedFormat(f.id)}
                      className={`p-3.5 rounded-2xl border cursor-pointer transition-all flex flex-col justify-between ${
                        selectedFormat === f.id
                          ? 'border-[#4076E6] bg-[#4076E6]/10 shadow-[0_0_15px_rgba(64,118,230,0.3)]'
                          : 'border-white/10 bg-white/5 hover:border-white/30'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-[10px] font-mono uppercase text-neutral-400 font-bold">{f.badge}</span>
                        {selectedFormat === f.id && (
                          <div className="w-4 h-4 rounded-full bg-[#4076E6] flex items-center justify-center">
                            <Check className="w-2.5 h-2.5 text-white" />
                          </div>
                        )}
                      </div>
                      <span className="font-condensed font-black text-sm uppercase text-white leading-tight">
                        {f.title}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* STEP 2: SCALE & HORIZON */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-4 border-t border-white/10">
                {/* Guest Scale */}
                <div className="space-y-3">
                  <span className="text-xs font-mono font-bold text-[#D1211E] uppercase tracking-wider block">
                    STEP 02A // ESTIMATED ATTENDANCE
                  </span>
                  <div className="grid grid-cols-2 gap-2 text-xs font-mono">
                    {[
                      { id: '10-50', label: '10–50 Guests', sub: 'Intimate' },
                      { id: '50-200', label: '50–200 Guests', sub: 'Mid-Scale' },
                      { id: '200-500', label: '200–500 Guests', sub: 'Large Gala' },
                      { id: '500-2500', label: '500–2,500+', sub: 'Festival Scale' }
                    ].map((s) => (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => setGuestScale(s.id)}
                        className={`p-3 rounded-xl border text-left transition-all ${
                          guestScale === s.id
                            ? 'border-[#D1211E] bg-[#D1211E]/15 text-white'
                            : 'border-white/10 bg-white/5 text-neutral-400 hover:text-white'
                        }`}
                      >
                        <div className="font-bold text-white">{s.label}</div>
                        <div className="text-[10px] text-neutral-400">{s.sub}</div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Target Horizon */}
                <div className="space-y-3">
                  <span className="text-xs font-mono font-bold text-[#D1211E] uppercase tracking-wider block">
                    STEP 02B // TARGET TIMING
                  </span>
                  <div className="grid grid-cols-2 gap-2 text-xs font-mono">
                    {[
                      { id: '30-days', label: 'Next 30 Days', sub: 'Urgent Planning' },
                      { id: '1-3-months', label: '1–3 Months', sub: 'Standard Window' },
                      { id: '3-6-months', label: '3–6 Months', sub: 'Strategic Lead' },
                      { id: 'exploring', label: 'Just Exploring', sub: 'Concept Stage' }
                    ].map((h) => (
                      <button
                        key={h.id}
                        type="button"
                        onClick={() => setTargetHorizon(h.id)}
                        className={`p-3 rounded-xl border text-left transition-all ${
                          targetHorizon === h.id
                            ? 'border-[#4076E6] bg-[#4076E6]/15 text-white'
                            : 'border-white/10 bg-white/5 text-neutral-400 hover:text-white'
                        }`}
                      >
                        <div className="font-bold text-white">{h.label}</div>
                        <div className="text-[10px] text-neutral-400">{h.sub}</div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </>
          )}

          {clientIntent === 'service' && (
            <div className="space-y-6">
              <span className="text-xs font-mono font-bold text-[#4076E6] uppercase tracking-wider block">
                SPECIALIZED CREATIVE & PRODUCTION SERVICES
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-mono">
                {['Scenography & Staging', 'Line-Array Audio', 'Architectural Light', 'Cinematography & Photo'].map((srv, idx) => (
                  <div key={idx} className="p-4 rounded-2xl border border-white/20 bg-white/5 text-center font-bold text-white">
                    {srv}
                  </div>
                ))}
              </div>
            </div>
          )}

          {clientIntent === 'talent' && (
            <div className="space-y-4">
              <span className="text-xs font-mono font-bold text-emerald-400 uppercase tracking-wider block">
                JOIN THE MYCÉLIUM TALENT COLLECTIVE (120+ CREATORS)
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] font-mono text-neutral-400 uppercase block mb-1">Your Creative Discipline</label>
                  <select
                    value={talentDiscipline}
                    onChange={(e) => setTalentDiscipline(e.target.value)}
                    className="w-full bg-white/5 border border-white/20 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-[#4076E6]"
                  >
                    <option value="DJ / Electronic Producer" className="bg-black">DJ / Electronic Producer</option>
                    <option value="Sound Engineer / Audio Tech" className="bg-black">Sound Engineer / Audio Tech</option>
                    <option value="Scenographer / Decor Artisan" className="bg-black">Scenographer / Decor Artisan</option>
                    <option value="Lighting Designer / Visual Artist" className="bg-black">Lighting Designer / Visual Artist</option>
                    <option value="Event Host / Brand Coordinator" className="bg-black">Event Host / Brand Coordinator</option>
                  </select>
                </div>
                <div>
                  <label className="text-[10px] font-mono text-neutral-400 uppercase block mb-1">SoundCloud / Mixcloud / Instagram / Portfolio Link</label>
                  <input
                    type="url"
                    placeholder="https://..."
                    value={talentPortfolio}
                    onChange={(e) => setTalentPortfolio(e.target.value)}
                    className="w-full bg-white/5 border border-white/20 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-[#4076E6]"
                  />
                </div>
              </div>
            </div>
          )}

          {/* STEP 3: CONTACT & INSTANT DISPATCH */}
          <form onSubmit={handleSubmitForm} className="pt-6 border-t border-white/10 space-y-4">
            <span className="text-xs font-mono font-bold text-white uppercase tracking-wider block">
              STEP 03 // YOUR CONTACT DETAILS
            </span>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                type="text"
                required
                placeholder="Full Name / Company Name"
                value={clientName}
                onChange={(e) => setClientName(e.target.value)}
                className="bg-white/5 border border-white/20 rounded-xl p-3.5 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-[#4076E6]"
              />
              <input
                type="text"
                required
                placeholder="WhatsApp Phone Number or Email"
                value={clientContact}
                onChange={(e) => setClientContact(e.target.value)}
                className="bg-white/5 border border-white/20 rounded-xl p-3.5 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-[#4076E6]"
              />
            </div>

            <textarea
              rows={2}
              placeholder="Optional notes: venue preferences, desired aesthetic, or budget tier..."
              value={clientNotes}
              onChange={(e) => setClientNotes(e.target.value)}
              className="w-full bg-white/5 border border-white/20 rounded-xl p-3 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-[#4076E6] resize-none"
            />

            {/* HIGH-CONVERTING DUAL ACTION BUTTONS */}
            <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Primary 1-Click WhatsApp Button */}
              <a
                href={handleGenerateWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="py-4 px-6 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-mono text-xs font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-[0_0_25px_rgba(16,185,129,0.35)]"
              >
                <MessageCircle className="w-4 h-4 fill-white" />
                <span>⚡ Instant Brief via WhatsApp (+230)</span>
              </a>

              {/* Secondary Submit Direct */}
              <button
                type="submit"
                className="py-4 px-6 rounded-2xl bg-[#D1211E] hover:bg-[#b01815] text-white font-mono text-xs font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(209,33,30,0.4)]"
              >
                <Send className="w-4 h-4" />
                <span>Submit Experience Dossier</span>
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* 8. FILTERABLE PORTFOLIO GALLERY ("Moments Captured") */}
      <section id="portfolio" className="py-20 px-6 max-w-7xl mx-auto space-y-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-white/10 pb-6">
          <div>
            <span className="text-xs font-mono uppercase text-[#4076E6] font-bold block mb-1">
              // ARCHIVE & HIGHLIGHTS
            </span>
            <h2 className="text-3xl sm:text-5xl font-black font-condensed uppercase tracking-tight text-white">
              MOMENTS CAPTURED
            </h2>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-2 text-xs font-mono">
            {['All', 'Festivals', 'Sea Sessions', 'Corporate', 'Nightlife'].map((cat) => (
              <button
                key={cat}
                onClick={() => setPortfolioCategory(cat)}
                className={`px-3 py-1.5 rounded-full border transition-all ${
                  portfolioCategory === cat
                    ? 'border-[#4076E6] bg-[#4076E6] text-white'
                    : 'border-white/15 bg-white/5 text-neutral-400 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Portfolio 4-column Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {filteredPortfolio.map((item) => (
            <div
              key={item.id}
              onClick={() => setActiveLightboxImg(item)}
              className="aspect-square rounded-2xl overflow-hidden relative group cursor-pointer border border-white/10 bg-neutral-900"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover filter brightness-90 group-hover:scale-105 group-hover:brightness-100 transition-all duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-80 group-hover:opacity-100 transition-opacity" />
              <div className="absolute bottom-3 left-3 right-3">
                <span className="text-[9px] font-mono uppercase text-[#4076E6] font-bold block">{item.category}</span>
                <span className="text-xs font-bold text-white font-condensed uppercase truncate block">{item.title}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 9. PUBLIC EXPERIENCES & LOCAL MAURITIUS CHECKOUT (MCB Juice) */}
      <section id="events" className="py-20 px-6 bg-[#0B0C10] border-t border-white/10">
        <div className="max-w-5xl mx-auto space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-mono uppercase text-[#D1211E] font-bold block mb-1">
                // UPCOMING PUBLIC EXPERIENCES
              </span>
              <h2 className="text-3xl sm:text-5xl font-black font-condensed uppercase tracking-tight text-white">
                GOLDEN HOUR SUNSET SESSION
              </h2>
            </div>
            <span className="text-xs font-mono text-emerald-400 font-bold flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              <span>TICKETS OPEN • LE MORNE</span>
            </span>
          </div>

          <div className="rounded-3xl border border-white/15 bg-white/5 p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center shadow-xl">
            <div className="lg:col-span-6 space-y-4">
              <div className="aspect-[16/10] rounded-2xl overflow-hidden relative">
                <img
                  src="/assets/photos/nxt_level_imp.jpg"
                  alt="Golden Hour Sunset"
                  className="w-full h-full object-cover"
                />
                <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-black/70 backdrop-blur-md text-xs font-mono font-bold text-white">
                  SUN, 20 DEC 2026 • 17:30
                </span>
              </div>
              <p className="text-xs text-neutral-300 font-sans leading-relaxed">
                An intimate open-air twilight gathering at the foot of Le Morne Brabant. 
                Melodic deep electronic sounds, ocean breeze, curated mixology and visual art.
              </p>
            </div>

            <div className="lg:col-span-6 space-y-6">
              {/* Ticket Tier Selector */}
              <div className="space-y-3">
                <span className="text-xs font-mono text-neutral-400 uppercase font-bold block">1. Select Ticket Tier</span>
                <div className="grid grid-cols-2 gap-3 text-xs font-mono">
                  <div
                    onClick={() => setTicketTier('standard')}
                    className={`p-4 rounded-2xl border cursor-pointer transition-all ${
                      ticketTier === 'standard'
                        ? 'border-[#4076E6] bg-[#4076E6]/15'
                        : 'border-white/10 bg-white/5'
                    }`}
                  >
                    <div className="font-bold text-white">STANDARD PASS</div>
                    <div className="text-lg font-black font-condensed text-white mt-1">Rs 1,500</div>
                    <div className="text-[10px] text-neutral-400 mt-1">Full Sunset Access</div>
                  </div>

                  <div
                    onClick={() => setTicketTier('vip')}
                    className={`p-4 rounded-2xl border cursor-pointer transition-all ${
                      ticketTier === 'vip'
                        ? 'border-[#D1211E] bg-[#D1211E]/15'
                        : 'border-white/10 bg-white/5'
                    }`}
                  >
                    <div className="font-bold text-white">VIP DECK PASS</div>
                    <div className="text-lg font-black font-condensed text-white mt-1">Rs 3,500</div>
                    <div className="text-[10px] text-neutral-400 mt-1">Private Lounge & Drinks</div>
                  </div>
                </div>
              </div>

              {/* Local Payment Selection (Mauritius) */}
              <div className="space-y-3">
                <span className="text-xs font-mono text-neutral-400 uppercase font-bold block">2. Mauritius Payment Method</span>
                <div className="grid grid-cols-3 gap-2 text-[11px] font-mono">
                  {[
                    { id: 'mcb-juice', label: 'MCB Juice' },
                    { id: 'door', label: 'Pay at Entrance' },
                    { id: 'bank', label: 'Bank Transfer' }
                  ].map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setPaymentMethod(p.id)}
                      className={`p-2.5 rounded-xl border text-center transition-all ${
                        paymentMethod === p.id
                          ? 'border-emerald-400 bg-emerald-400/20 text-white font-bold'
                          : 'border-white/10 bg-white/5 text-neutral-400 hover:text-white'
                      }`}
                    >
                      {p.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Reserve CTA */}
              <button
                onClick={() => setIsTicketSuccessOpen(true)}
                className="w-full py-4 rounded-2xl bg-white text-black hover:bg-[#D1211E] hover:text-white font-mono text-xs uppercase font-bold tracking-widest transition-all shadow-xl flex items-center justify-center gap-2"
              >
                <Ticket className="w-4 h-4" />
                <span>Reserve Tickets ({ticketTier === 'standard' ? 'Rs 1,500' : 'Rs 3,500'})</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 10. FOOTER WITH BRAND MARKS & CONTACT */}
      <footer className="py-16 px-6 border-t border-white/10 bg-[#060709] text-xs font-mono text-neutral-500">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          <div className="space-y-4">
            <BrandLogo size="md" />
            <p className="text-neutral-400 text-xs font-sans leading-relaxed">
              Curating sensory environments, open-air festivals, and bespoke experiential productions in Mauritius.
            </p>
            <div className="text-[11px] text-neutral-500">
              © 2026 NEXT LEVEL ENTERTAINMENT LTD. All rights reserved.
            </div>
          </div>

          <div className="space-y-2">
            <span className="text-white font-bold uppercase tracking-wider block">Headquarters</span>
            <div className="text-neutral-400 leading-relaxed font-sans">
              HYTTE, Maharana Pratap Road,<br />
              Petit Raffray & Tamarin, Mauritius
            </div>
          </div>

          <div className="space-y-2">
            <span className="text-white font-bold uppercase tracking-wider block">Direct Contact</span>
            <div className="space-y-1 text-neutral-400 font-sans">
              <div>WhatsApp: <a href="https://wa.me/23058499909" className="text-emerald-400 hover:underline">+230 58499909</a></div>
              <div>Email: <a href="mailto:nxtlvlmru16@gmail.com" className="text-white hover:underline">nxtlvlmru16@gmail.com</a></div>
            </div>
          </div>

          <div className="space-y-2">
            <span className="text-white font-bold uppercase tracking-wider block">Social Network</span>
            <div className="space-y-1 text-neutral-400 font-sans">
              <a href="https://instagram.com/nxtlvl.escape.the.ordinary" target="_blank" rel="noopener noreferrer" className="hover:text-white flex items-center gap-1.5">
                <span>@nxtlvl.escape.the.ordinary</span>
                <ExternalLink className="w-3 h-3" />
              </a>
              <div className="text-neutral-500 text-[11px]">Curated by Ryan & Mycélium</div>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto pt-6 border-t border-white/10 flex justify-center">
          <WavyArmDivider color="#4076E6" shadowColor="#D1211E" strokeWidth={2.5} withShadow={true} />
        </div>
      </footer>

      {/* 11. PERSISTENT FLOATING QUICK CONVERSION BAR (MOBILE & DESKTOP) */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-30 max-w-md w-[92%] sm:w-auto p-1.5 rounded-full bg-[#0E1015]/90 backdrop-blur-xl border border-white/20 shadow-[0_10px_35px_rgba(0,0,0,0.8)] flex items-center justify-between gap-2">
        <button
          onClick={() => scrollToConfigurator()}
          className="px-5 py-2.5 rounded-full bg-[#D1211E] hover:bg-[#b01815] text-white text-xs font-mono font-bold uppercase tracking-wider flex items-center gap-1.5 transition-all shadow-md"
        >
          <Zap className="w-3.5 h-3.5" />
          <span>Build Brief</span>
        </button>

        <a
          href={handleGenerateWhatsAppLink()}
          target="_blank"
          rel="noopener noreferrer"
          className="px-4 py-2.5 rounded-full bg-emerald-600/20 hover:bg-emerald-600/40 border border-emerald-500/40 text-emerald-400 text-xs font-mono font-bold flex items-center gap-1.5 transition-all"
        >
          <MessageCircle className="w-3.5 h-3.5" />
          <span>WhatsApp (+230)</span>
        </a>

        <a
          href="tel:+23058499909"
          className="px-3.5 py-2.5 rounded-full bg-white/5 hover:bg-white/10 text-neutral-300 hover:text-white text-xs font-mono flex items-center gap-1 transition-all"
        >
          <Phone className="w-3.5 h-3.5" />
        </a>
      </div>

      {/* MODAL 1: SUCCESS INQUIRY CONFIRMATION */}
      {isSuccessModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-6">
          <div className="bg-[#0E1016] border-2 border-emerald-500 rounded-3xl p-8 max-w-md w-full space-y-6 text-center shadow-2xl relative">
            <button
              onClick={() => setIsSuccessModalOpen(false)}
              className="absolute top-4 right-4 text-neutral-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500 flex items-center justify-center mx-auto text-emerald-400">
              <ShieldCheck className="w-8 h-8" />
            </div>

            <div className="space-y-2">
              <span className="text-xs font-mono uppercase text-emerald-400 font-bold">DOSSIER REGISTERED // {inquiryId}</span>
              <h3 className="text-2xl font-black font-condensed uppercase text-white">EXPERIENCE BRIEF RECEIVED</h3>
              <p className="text-xs text-neutral-300 font-sans leading-relaxed">
                Ryan and the NXT LVL team will review your specifications and contact you on WhatsApp / Phone within 4 hours.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-white/5 border border-white/10 text-left font-mono text-xs space-y-1.5 text-neutral-300">
              <div>Format: <strong className="text-white">{activeFormatObj.title}</strong></div>
              <div>Scale: <strong className="text-white">{guestScale} Guests</strong></div>
              <div>Contact: <strong className="text-emerald-400">{clientContact || clientName}</strong></div>
            </div>

            <a
              href={handleGenerateWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-mono text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-4 h-4 fill-white" />
              <span>Speed up on WhatsApp (+230)</span>
            </a>
          </div>
        </div>
      )}

      {/* MODAL 2: TICKET RESERVATION SUCCESS */}
      {isTicketSuccessOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-6">
          <div className="bg-[#0E1016] border-2 border-[#4076E6] rounded-3xl p-8 max-w-md w-full space-y-6 text-center shadow-2xl relative">
            <button
              onClick={() => setIsTicketSuccessOpen(false)}
              className="absolute top-4 right-4 text-neutral-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="w-16 h-16 rounded-full bg-[#4076E6]/20 border border-[#4076E6] flex items-center justify-center mx-auto text-[#4076E6]">
              <Ticket className="w-8 h-8" />
            </div>

            <div className="space-y-2">
              <span className="text-xs font-mono uppercase text-[#4076E6] font-bold">GOLDEN HOUR RESERVATION</span>
              <h3 className="text-2xl font-black font-condensed uppercase text-white">TICKETS RESERVED</h3>
              <p className="text-xs text-neutral-300 font-sans leading-relaxed">
                Selected method: <strong className="text-emerald-400 uppercase">{paymentMethod}</strong>.<br />
                A confirmation voucher and gate pass instructions have been dispatched.
              </p>
            </div>

            <button
              onClick={() => setIsTicketSuccessOpen(false)}
              className="w-full py-3 rounded-xl bg-white text-black font-mono text-xs font-bold uppercase"
            >
              Close & View Passes
            </button>
          </div>
        </div>
      )}

      {/* MODAL 3: VIDEO REEL PLAYBACK MODAL */}
      {activeReelModal && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-xl flex items-center justify-center p-4">
          <div className="max-w-md w-full bg-[#0E1016] border border-white/20 rounded-3xl overflow-hidden shadow-2xl relative">
            <button
              onClick={() => setActiveReelModal(null)}
              className="absolute top-4 right-4 z-20 w-8 h-8 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-black"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Reel Video Simulation / Atmosphere */}
            <div className="aspect-[9/16] relative overflow-hidden bg-neutral-900">
              <img
                src={activeReelModal.image}
                alt={activeReelModal.title}
                className="w-full h-full object-cover filter contrast-110 scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/40" />

              {/* Reel Progress Bar */}
              <div className="absolute top-3 left-4 right-4 h-1 bg-white/20 rounded-full overflow-hidden">
                <div className="h-full bg-white w-2/3 animate-pulse" />
              </div>

              {/* Bottom Caption */}
              <div className="absolute bottom-6 left-6 right-6 space-y-3">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#D1211E] animate-ping" />
                  <span className="text-[10px] font-mono uppercase tracking-widest text-emerald-400 font-bold">
                    {activeReelModal.category}
                  </span>
                </div>
                <h4 className="text-2xl font-black font-condensed uppercase text-white leading-tight">
                  {activeReelModal.title}
                </h4>
                <p className="text-xs text-neutral-300 font-sans leading-relaxed">
                  {activeReelModal.desc}
                </p>

                <div className="pt-2">
                  <button
                    onClick={() => {
                      setActiveReelModal(null);
                      scrollToConfigurator();
                    }}
                    className="w-full py-3 rounded-full bg-[#D1211E] hover:bg-[#b01815] text-white font-mono text-xs uppercase font-bold tracking-wider transition-all shadow-md flex items-center justify-center gap-2"
                  >
                    <span>Plan Something Like This [→]</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 4: FULLSCREEN LIGHTBOX PREVIEW */}
      {activeLightboxImg && (
        <div className="fixed inset-0 z-50 bg-black/95 backdrop-blur-xl flex items-center justify-center p-4">
          <div className="max-w-4xl w-full space-y-4">
            <div className="flex items-center justify-between text-xs font-mono text-neutral-400">
              <span className="text-white font-bold">{activeLightboxImg.title}</span>
              <button onClick={() => setActiveLightboxImg(null)} className="hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="rounded-2xl overflow-hidden max-h-[80vh] border border-white/20">
              <img
                src={activeLightboxImg.image}
                alt={activeLightboxImg.title}
                className="w-full h-auto object-contain max-h-[75vh] mx-auto"
              />
            </div>
          </div>
        </div>
      )}

      {/* MANDATORY CLIENT SELECTION CALL TO ACTION */}
      <ConceptBottomCTA
        concept={concept}
        isSelected={isSelected}
        onToggleSelect={onToggleSelect}
        comment={comment}
        onSaveComment={onSaveComment}
        onPrevConcept={onPrevConcept}
        onNextConcept={onNextConcept}
        onBackToHub={onBackToHub}
        onOpenSummary={onOpenSummary}
      />
    </div>
  );
}

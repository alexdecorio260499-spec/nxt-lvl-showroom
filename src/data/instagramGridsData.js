// =========================================================================
// NXT LVL — INSTAGRAM BRAND IDENTITY SYSTEM (12-POST GRIDS)
// Strictly Grounded in the Approved Brand Presentation (Slides 22 & 23)
// Palette: Cobalt Blue (#4076E6), Poppy Red (#D1211E), Black (#000000), White (#FFFFFF)
// Typography: MADE TOMMY CONDENSED (Headlines), MONUMENT EXTENDED (Subhead/Caps), Suisse Int'l (Body)
// Core Deck Motifs:
// - 4 Color-Coded Pillars: 01 Ecosystem (Blue), 02 Talent (Red), 03 Experience (Blue/Red/Black), 04 Way (Black)
// - Logo Shapes: Wavy arms, radiating spikes on top of head, concentric eye target, human figure
// - Graphic Elements: Circular photo bubbles with constellation node lines (•---•---•)
// - Stacked split lettering: TAL / ENT
// - Poppy red circular crescent framing & half-moons
// =========================================================================

export const INSTAGRAM_PROFILE_DATA = {
  username: 'nxtlvl',
  displayName: 'NEXT LEVEL / ESCAPE THE ORDINARY',
  verified: true,
  postsCount: 120,
  followersCount: '28.4K',
  followingCount: 380,
  avatar: '/assets/brand/nxt-character-icon.png',
  bio: [
    'ESCAPE THE ORDINARY.',
    '01 The Ecosystem · 02 The Talent',
    '03 The Experience · 04 The Next Level Way',
    '📍 Mauritius · Events · Experiences · Culture',
    '🔗 nxtlvl.mu'
  ],
  websiteUrl: 'nxtlvl.mu',
  storyHighlights: [
    { id: 'h1', title: '01 ECOSYSTEM', icon: 'nodes', badge: 'NETWORK', color: '#4076E6', cover: '/assets/photos/darkwoods_1.jpg' },
    { id: 'h2', title: '02 TALENT', icon: 'talent', badge: 'PEOPLE', color: '#D1211E', cover: '/assets/photos/nxt_level_82038233_10221311332634836_4948017794911305728_o.jpg' },
    { id: 'h3', title: '03 EXPERIENCE', icon: 'crowd', badge: 'EVENTS', color: '#4076E6', cover: '/assets/photos/darkwoods_2.jpg' },
    { id: 'h4', title: '04 OUR WAY', icon: 'process', badge: 'DNA', color: '#000000', cover: '/assets/photos/nxt_level_18254459_1504199362926543_1146798206_n.jpg' },
    { id: 'h5', title: 'ORIGINALS', icon: 'spikes', badge: 'SERIES', color: '#D1211E', cover: '/assets/photos/nxt_level_imp.jpg' },
    { id: 'h6', title: 'GROOVBOAT', icon: 'waves', badge: 'VIBE', color: '#4076E6', cover: '/assets/photos/darkwoods_3.jpg' }
  ]
};

import { TRANSITIONAL_DIRECTIONS_DATA } from './transitionalDirectionsData.js';
import { SOCIAL_DIRECTIONS_DATA } from './socialDirectionsData.js';
import { LOGO_CAMPAIGNS_DATA } from './logoCampaignsData.js';
import { IMAGE_LED_X_CAMPAIGNS_DATA } from './imageLedXCampaignsData.js';
import { NEW_X_CAMPAIGNS_DATA } from './newXCampaignGridsData.js';

export const INSTAGRAM_GRIDS_DATA = [
  // 5 NEW TRANSITIONAL IMAGE-FIRST ART DIRECTIONS (10 YEARS IN MOTION)
  ...TRANSITIONAL_DIRECTIONS_DATA,

  // 5 SOCIAL MEDIA & COMMUNICATION ART DIRECTIONS (SUITE: GRIDS, EXAMPLES, CAROUSELS, STORIES & REELS)
  ...SOCIAL_DIRECTIONS_DATA,

  // 4 NEW LOGO-INSPIRED 10-YEAR ANNIVERSARY 3×3 CAMPAIGNS
  ...LOGO_CAMPAIGNS_DATA,

  // 3 IMAGE-LED 10-YEAR ANNIVERSARY X CAMPAIGNS (V2)
  ...IMAGE_LED_X_CAMPAIGNS_DATA,

  // PRIOR 10-YEAR ANNIVERSARY X CAMPAIGN CONCEPTS (KEPT UNTOUCHED)
  ...NEW_X_CAMPAIGNS_DATA,

  // =========================================================================
  // CAMPAIGN 02 — THE LIVING X (AN X THAT FLOWS, MOVES AND CONNECTS)
  // Inspired directly by the NXT LVL logo's blue human silhouette & wavy arms
  // Two monumental organic undulating ribbons travel diagonally across 3×3 grid
  // Crossing at Post 05 with Concentric Eye Target & Radiating Crown Spikes
  // =========================================================================
  {
    id: 'grid-anniversary-living-x',
    number: '10Y-V2',
    name: "Campaign 02 — The Living 'X' Grid",
    shortName: "10Y The Living 'X'",
    subtitle: "Campaign 02 • 'The Living X' — An X That Flows, Moves & Connects Across 9 Posts",
    vibe: "Organic, fluid, expressive, wavy arm serpentine ribbons, living energy",
    palette: ['#4076E6', '#D1211E', '#000000', '#FFFFFF'],
    accentColor: '#4076E6',
    typographyStyle: "MADE TOMMY CONDENSED (Headlines) + MONUMENT EXTENDED (Pillars)",
    slideRef: "Campaign 02 Brief • The Living X • Logo Wavy Arms & Spikes Baseline",
    campaignType: 'campaign-02',
    rationale: "Campaign 02 reimagines the 10-year anniversary milestone through 'The Living X'. Instead of straight diagonal geometry, the X is constructed from two massive organic flowing ribbons directly inspired by the wavy raised arms of the NXT LVL logo mascot. The ribbons feature an electric cobalt blue body with a poppy red offset outline, fluid curves, and variable thickness that flow seamlessly across tile boundaries and intersect at Post 05. The result is an anniversary identity that feels alive, kinetic, human, and unmistakably NXT LVL.",
    bestFor: "Anniversary profile takeover, showcasing organic brand evolution, high-impact cultural storytelling.",
    keyElements: [
      'Two continuous organic flowing ribbons forming a massive living X across a 3×3 grid',
      'Directly inspired by the wavy raised arms of the NXT LVL logo mascot',
      'Cobalt Blue (#4076E6) body with vibrant Poppy Red (#D1211E) offset contour outline',
      'Post 05 Epicenter featuring the organic ribbon crossing, Concentric Eye Target, and Radiating Crown Spikes',
      '4 high-contrast supporting tiles (02, 04, 06, 08) in Obsidian Black & Crisp White allowing the living X to pop',
      'All 4 brand pillars integrated: 01 Ecosystem, 02 Talent, 03 Experience, 04 The Next Level Way',
      'Continuous alignment: curves and offset contours align across tile boundaries'
    ],
    posts: [
      {
        id: 'glx-p01',
        gridPosition: 1,
        role: 'X PATH',
        pillar: '01 THE ECOSYSTEM',
        pillarColor: '#4076E6',
        bg: '#000000',
        textColor: '#FFFFFF',
        headline: '10 YEARS IN THE MAKING.',
        subheadline: 'THE BEGINNING // 2016 ARCHIVES',
        motif: 'living-wave-tl',
        image: '/assets/photos/darkwoods_1.jpg',
        cropShape: 'living-x-p01',
        caption: `10 YEARS IN THE MAKING.
Ten years ago, we began with a raw intention: to escape the ordinary.
From our earliest underground gatherings to building a multidisciplinary cultural network across Mauritius, every step was powered by human energy.
The Living X begins here.
#NXTLVL10 #TheLivingX #10YearsInTheMaking #TheBeginning #Mauritius #EscapeTheOrdinary`,
        likes: '7,420'
      },
      {
        id: 'glx-p02',
        gridPosition: 2,
        role: 'SUPPORT',
        pillar: '02 THE TALENT',
        pillarColor: '#D1211E',
        bg: '#FFFFFF',
        textColor: '#000000',
        headline: 'BUILT BY PEOPLE. POWERED BY CONNECTIONS.',
        subheadline: 'COMMUNITY & ARTISANS',
        motif: 'crescent-portrait',
        image: '/assets/photos/nxt_level_82038233_10221311332634836_4948017794911305728_o.jpg',
        cropShape: 'living-x-p02',
        caption: `BUILT BY PEOPLE. POWERED BY CONNECTIONS.
A brand is only as strong as the souls who pour their craft into it.
For ten years, we’ve collaborated with Mauritius' most extraordinary musicians, visual artists, stage technicians, and scenographers.
We build what matters together.
#NXTLVL #TheTalent #BuiltByPeople #PoweredByConnections #LocalRootsGlobalVision`,
        likes: '4,890'
      },
      {
        id: 'glx-p03',
        gridPosition: 3,
        role: 'X PATH',
        pillar: '03 THE EXPERIENCE',
        pillarColor: '#4076E6',
        bg: '#000000',
        textColor: '#FFFFFF',
        headline: '10 YEARS. THOUSANDS OF MOMENTS.',
        subheadline: 'THE JOURNEY // ARCHIVE FLYERS',
        motif: 'living-wave-tr',
        image: '/assets/photos/nxt_level_81514864_10221311333314853_6286808549032984576_o.jpg',
        cropShape: 'living-x-p03',
        caption: `10 YEARS. THOUSANDS OF MOMENTS.
Thousands of basslines, thousands of smiles, thousands of unrepeatable sunrises.
From hand-drawn warehouse flyers to landmark island festivals, every gathering has left an indelible mark on our collective memory.
#NXTLVL10 #TheJourney #ThousandsOfMoments #ArchiveFlyers #TheExperience #Mauritius`,
        likes: '6,950'
      },
      {
        id: 'glx-p04',
        gridPosition: 4,
        role: 'SUPPORT',
        pillar: '01 THE ECOSYSTEM',
        pillarColor: '#4076E6',
        bg: '#000000',
        textColor: '#FFFFFF',
        headline: 'STRONGER TOGETHER.',
        subheadline: 'ONE NETWORK. ENDLESS POSSIBILITIES.',
        motif: 'nodes-dark',
        image: '/assets/photos/nxt_level_18254459_1504199362926543_1146798206_n.jpg',
        cropShape: 'living-x-p04',
        caption: `STRONGER TOGETHER.
One network. Endless possibilities.
NXT LVL is more than an agency. It is an interconnected creative ecosystem of spaces, creators, sound architects, and dreamers operating in synchrony.
#NXTLVL #TheEcosystem #StrongerTogether #OneNetwork #EndlessPossibilities`,
        likes: '5,310'
      },
      {
        id: 'glx-p05',
        gridPosition: 5,
        role: 'X CENTRE',
        pillar: '★ 10 YEARS',
        pillarColor: '#D1211E',
        bg: '#000000',
        textColor: '#FFFFFF',
        headline: '10 YEARS. ONE COMMUNITY. A NEW LEVEL.',
        subheadline: 'THE LIVING X // EPICENTER',
        motif: 'living-x-center',
        image: '/assets/photos/nxt_level_imp.jpg',
        cropShape: 'living-x-p05',
        caption: `10 YEARS. ONE COMMUNITY. A NEW LEVEL.
Today we unveil the Living X: the central intersection where a decade of sound, soul, and culture meets the future.
Two organic waves crossing at the epicenter of Mauritian creativity.
Ten years behind us. The next level begins now.
#NXTLVL10 #TheLivingX #OneCommunity #ANewLevel #10YearsAnniversary #EscapeTheOrdinary`,
        likes: '18,920'
      },
      {
        id: 'glx-p06',
        gridPosition: 6,
        role: 'SUPPORT',
        pillar: '03 THE EXPERIENCE',
        pillarColor: '#4076E6',
        bg: '#FFFFFF',
        textColor: '#000000',
        headline: 'CREATING EXPERIENCES THAT CONNECT.',
        subheadline: 'ESCAPE THE ORDINARY',
        motif: 'crescent-blue',
        image: '/assets/photos/darkwoods_2.jpg',
        cropShape: 'living-x-p06',
        caption: `CREATING EXPERIENCES THAT CONNECT.
We don't just organize events. We engineer immersive sensory spaces where people find each other.
From the mystical bamboo forests of Darkwoods to the azure lagoons of Groovboat, this is experiential culture at its pinnacle.
#NXTLVL #TheExperience #ExperiencesThatConnect #EscapeTheOrdinary #Darkwoods #Groovboat`,
        likes: '6,140'
      },
      {
        id: 'glx-p07',
        gridPosition: 7,
        role: 'X PATH',
        pillar: '01 THE ECOSYSTEM',
        pillarColor: '#4076E6',
        bg: '#000000',
        textColor: '#FFFFFF',
        headline: 'FROM A COMMUNITY TO AN ECOSYSTEM.',
        subheadline: 'THE EVOLUTION // 2016 — 2026',
        motif: 'living-wave-bl',
        image: '/assets/photos/nxt_level_81594017_10221311331954819_7661128260469653504_o.jpg',
        cropShape: 'living-x-p07',
        caption: `FROM A COMMUNITY TO AN ECOSYSTEM.
What started as a close-knit circle of music lovers in 2016 has evolved into Mauritius' premier multidisciplinary creative house.
A living timeline of courage, collaboration, and continuous evolution.
#NXTLVL10 #TheEvolution #CommunityToEcosystem #Timeline #TheLivingX #Mauritius`,
        likes: '7,150'
      },
      {
        id: 'glx-p08',
        gridPosition: 8,
        role: 'SUPPORT',
        pillar: '04 THE NEXT LEVEL WAY',
        pillarColor: '#000000',
        bg: '#000000',
        textColor: '#FFFFFF',
        headline: 'THE NEXT CHAPTER STARTS NOW.',
        subheadline: 'LISTEN · UNDERSTAND · CREATE · ELEVATE',
        motif: 'process-vertical',
        image: '/assets/photos/nxt_level_18254459_1504199362926543_1146798206_n.jpg',
        cropShape: 'living-x-p08',
        caption: `THE NEXT CHAPTER STARTS NOW.
Excellence is in the details. Our proprietary four-stage methodology continues to guide every production:
01 LISTEN · 02 UNDERSTAND · 03 CREATE · 04 ELEVATE.
We are ready for the next decade.
#NXTLVL #TheNextLevelWay #TheNextChapter #ExcellenceInTheDetails #NextDecade`,
        likes: '5,670'
      },
      {
        id: 'glx-p09',
        gridPosition: 9,
        role: 'X PATH',
        pillar: '03 THE EXPERIENCE',
        pillarColor: '#D1211E',
        bg: '#000000',
        textColor: '#FFFFFF',
        headline: 'WELCOME TO THE NEXT LEVEL.',
        subheadline: 'THE CELEBRATION // ESCAPE ORDINARY',
        motif: 'living-wave-br',
        image: '/assets/photos/darkwoods_3.jpg',
        cropShape: 'living-x-p09',
        caption: `WELCOME TO THE NEXT LEVEL.
To our attendees, our artists, our crew, our partners, and the entire island of Mauritius:
Thank you for ten unforgettable years.
Step forward with us into the extraordinary.
#NXTLVL10 #WelcomeToTheNextLevel #TheCelebration #TheLivingX #EscapeTheOrdinary #Mauritius2026`,
        likes: '9,840'
      }
    ]
  },

  // =========================================================================
  // CAMPAIGN 01 — THE ROMAN 'X' GRID (GEOMETRIC & MONOLITHIC)
  // Direction 01 / Slide 23 Canon as Primary Inspiration
  // Formed by 5 Poppy Red Diagonal Path Tiles (01, 03, 05, 07, 09)
  // Contrasted by 4 Negative-Space Supporting Tiles (02, 04, 06, 08)
  // =========================================================================
  {
    id: 'grid-anniversary-x',
    number: '10Y',
    name: "10-Year Anniversary Roman 'X' Grid",
    shortName: "10Y Roman 'X'",
    subtitle: "Flagship 10-Year Anniversary Campaign • 3×3 Roman Numeral 'X' Cross-Feed Architecture",
    vibe: "Monolithic, celebratory, unmistakable Roman X, editorial boldness",
    palette: ['#D1211E', '#4076E6', '#000000', '#FFFFFF'],
    accentColor: '#D1211E',
    typographyStyle: "MADE TOMMY CONDENSED (Headlines) + MONUMENT EXTENDED (Pillars)",
    slideRef: "Flagship 10-Year Anniversary Brief • Slide 23 Canon Baseline",
    rationale: "Specially designed for NXT LVL's 10-year anniversary milestone (2016–2026). The first 9 posts (3×3) visually intersect to form a massive, immediately recognizable Poppy Red Roman Numeral 'X' across the entire Instagram profile grid. Posts 01, 03, 05, 07, and 09 form the continuous diagonal path of the X, anchored by Post 05 as the central anniversary epicenter. Posts 02, 04, 06, and 08 provide stark negative space (Obsidian Black & Crisp White) with the four core brand pillars, making the Roman 'X' pop instantly upon visiting the profile.",
    bestFor: "10-Year Anniversary announcement, viral social profile takeover, major brand milestone relaunch.",
    keyElements: [
      '3×3 grid forming a giant, immediately recognizable Roman Numeral "X"',
      '5 Poppy Red diagonal path tiles (01, 03, 05, 07, 09) creating the continuous X',
      'Post 05 central epicenter featuring intersecting diagonal bands, radiating crown spikes, concentric eye, and stacked typography',
      '4 high-contrast supporting tiles (02, 04, 06, 08) in Obsidian Black & Crisp White framing the X',
      'All 4 strategic pillars represented: 01 Ecosystem, 02 Talent, 03 Experience, 04 The Next Level Way',
      '100% authentic brand deck assets: Wavy arms, radiating spikes, constellation node networks, and mascot watermarks'
    ],
    posts: [
      {
        id: 'gx-p01',
        gridPosition: 1,
        pillar: '01 THE ECOSYSTEM',
        pillarColor: '#4076E6',
        bg: '#000000',
        textColor: '#FFFFFF',
        headline: 'A DECADE OF ENERGY.',
        subheadline: '2016 — 2026 // 10 YEARS OF ESCAPING THE ORDINARY',
        motif: 'spikes',
        image: '/assets/photos/darkwoods_1.jpg',
        cropShape: 'x-path-tl',
        caption: `A DECADE OF ENERGY.
2016 — 2026. Ten years of connecting people, ideas and energies to build what matters.
From our first underground warehouse session to Mauritius' most iconic cultural gatherings.
We escape the ordinary together.
#NXTLVL10 #ADecadeOfEnergy #TheEcosystem #MauritiusCulture #EscapeTheOrdinary`,
        likes: '5,820'
      },
      {
        id: 'gx-p02',
        gridPosition: 2,
        pillar: '01 THE ECOSYSTEM',
        pillarColor: '#4076E6',
        bg: '#FFFFFF',
        textColor: '#000000',
        headline: 'ONE NETWORK. ENDLESS POSSIBILITIES.',
        subheadline: 'Artists, artisans, spaces, makers, dreamers.',
        motif: 'concentric-eye',
        image: '/assets/photos/nxt_level_18254459_1504199362926543_1146798206_n.jpg',
        cropShape: 'x-support-p02',
        caption: `ONE NETWORK. ENDLESS POSSIBILITIES.
Ten years ago, we imagined an open creative ecosystem for Mauritius.
Today, hundreds of creators, musicians, venues, and technicians move as one heartbeat.
#NXTLVL #TheEcosystem #OneNetwork #EndlessPossibilities #CommunityFirst`,
        likes: '3,940'
      },
      {
        id: 'gx-p03',
        gridPosition: 3,
        pillar: '03 THE EXPERIENCE',
        pillarColor: '#4076E6',
        bg: '#000000',
        textColor: '#FFFFFF',
        headline: 'ESCAPE THE ORDINARY.',
        subheadline: 'Moments that stay with you forever.',
        motif: 'concentric-eye',
        image: '/assets/photos/darkwoods_2.jpg',
        cropShape: 'x-path-tr',
        caption: `ESCAPE THE ORDINARY.
Ten years of nights that turned into legends.
When sound, light, and human energy align under the Mauritian sky, ordinary disappears.
#NXTLVL10 #TheExperience #EscapeTheOrdinary #UnforgettableNights #Mauritius`,
        likes: '6,410'
      },
      {
        id: 'gx-p04',
        gridPosition: 4,
        pillar: '02 THE TALENT',
        pillarColor: '#D1211E',
        bg: '#FFFFFF',
        textColor: '#000000',
        headline: 'MEET THE MAGIC. →',
        subheadline: 'LOCAL ROOTS. GLOBAL VISION.',
        motif: 'crescent-red',
        image: '/assets/photos/nxt_level_82038233_10221311332634836_4948017794911305728_o.jpg',
        cropShape: 'x-support-p04',
        caption: `MEET THE MAGIC. →
Curating the vanguard of sonic innovators.
Every beat, every arrangement, every crescendo was crafted by people who believe in the power of music.
#NXTLVL #TheTalent #SoundArchitects #LocalRootsGlobalVision #CuratedByNXTLVL`,
        likes: '4,890'
      },
      {
        id: 'gx-p05',
        gridPosition: 5,
        pillar: '★ 10 YEARS',
        pillarColor: '#D1211E',
        bg: '#000000',
        textColor: '#FFFFFF',
        headline: 'A DECADE OF EXTRAORDINARY.',
        subheadline: '2016 — 2026 // CHAPTER ONE.',
        motif: null,
        image: '/assets/photos/nxt_level_imp.jpg',
        cropShape: 'x-path-center',
        caption: `A DECADE OF EXTRAORDINARY.
Ten years. One vision. Countless memories.
Today we celebrate the milestone that defines who we are: The Roman Numeral X.
Ten years of people, passion, sound, and culture across Mauritius.
And this is only Chapter One.
#NXTLVL10 #RomanX #Anniversary #ADecadeOfExtraordinary #NextLevelWay #Mauritius`,
        likes: '14,250'
      },
      {
        id: 'gx-p06',
        gridPosition: 6,
        pillar: '03 THE EXPERIENCE',
        pillarColor: '#4076E6',
        bg: '#000000',
        textColor: '#FFFFFF',
        headline: 'FEEL MORE.',
        subheadline: 'Events that move your core.',
        motif: 'concert-arcs',
        image: '/assets/photos/darkwoods_3.jpg',
        cropShape: 'x-support-p06',
        caption: `FEEL MORE.
We don’t measure success by ticket counts. We measure it by chills, goosebumps, and collective euphoria.
Ten years of transforming spaces into emotional sanctuaries.
#NXTLVL #TheExperience #FeelMore #CollectiveEuphoria #Darkwoods #Groovboat`,
        likes: '5,120'
      },
      {
        id: 'gx-p07',
        gridPosition: 7,
        pillar: '02 THE TALENT',
        pillarColor: '#D1211E',
        bg: '#000000',
        textColor: '#FFFFFF',
        headline: 'REAL PEOPLE. REAL PASSION.',
        subheadline: 'Local roots. Global vision.',
        motif: 'spikes',
        image: '/assets/photos/nxt_level_imp.jpg',
        cropShape: 'x-path-bl',
        caption: `REAL PEOPLE. REAL PASSION. REAL IMPACT.
From acoustic brass to electronic synthesis, the soul of NXT LVL is live, raw, and uncompromising.
Ten years of amplifying voices that deserve to be heard.
#NXTLVL10 #TheTalent #RealPassion #LiveSound #CulturalImpact`,
        likes: '6,840'
      },
      {
        id: 'gx-p08',
        gridPosition: 8,
        pillar: '04 THE NEXT LEVEL WAY',
        pillarColor: '#000000',
        bg: '#FFFFFF',
        textColor: '#000000',
        headline: 'DETAILS MAKE LEGENDS.',
        subheadline: 'Excellence is in everything we do.',
        motif: 'process-bars',
        image: '/assets/photos/nxt_level_18254459_1504199362926543_1146798206_n.jpg',
        cropShape: 'x-support-p08',
        caption: `DETAILS MAKE LEGENDS.
Listen · Understand · Create · Elevate.
Design · Plan · Collaborate · Execute.
Refine · Deliver · Evaluate · Grow.
The four-stage methodology that powered ten years of flawless production.
#NXTLVL #TheNextLevelWay #ExcellenceInTheDetails #ProductionExcellence #DNA`,
        likes: '3,780'
      },
      {
        id: 'gx-p09',
        gridPosition: 9,
        pillar: '04 THE NEXT LEVEL WAY',
        pillarColor: '#000000',
        bg: '#000000',
        textColor: '#FFFFFF',
        headline: 'THE NEXT CHAPTER. →',
        subheadline: 'The next level starts now.',
        motif: 'arrow-only',
        image: '/assets/photos/nxt_level_82038233_10221311332634836_4948017794911305728_o.jpg',
        cropShape: 'x-path-br',
        caption: `THE NEXT CHAPTER. →
Ten years behind us. The next decade ahead.
We are pushing boundaries, adopting new technologies, and curating experiences never before seen in the Indian Ocean.
Welcome to the future of NXT LVL.
#NXTLVL10 #TheNextChapter #EscapeTheOrdinary #NextLevelWay #TheFutureIsNow`,
        likes: '7,920'
      }
    ]
  },
  // =========================================================================
  // DIRECTION 01 — THE CANONICAL MASTER (Slide 23 Edition)
  // =========================================================================
  {
    id: 'grid-01',
    number: '01',
    name: 'The Canonical Master (Slide 23)',
    shortName: 'Slide 23 Canon',
    subtitle: 'Slide 23 Approved Deck Baseline • 4-Pillar Symmetrical Grid',
    vibe: 'Direct, authentic, authoritative, 100% brand deck alignment',
    palette: ['#4076E6', '#D1211E', '#000000', '#FFFFFF'],
    accentColor: '#D1211E',
    typographyStyle: 'MADE TOMMY CONDENSED (Headlines) + MONUMENT EXTENDED (Pillars)',
    slideRef: 'Approved Presentation Slide 23',
    rationale: 'The definitive representation of the client deck. Perfectly balances the four strategic pillars (The Ecosystem in Blue, The Talent in Red, The Experience in Blue/Red, and The Next Level Way in Black) with circular photo bubbles, constellation node lines, stacked TAL / ENT split lettering, and red crescent framing.',
    bestFor: 'Client presentation core baseline — the exact visual standard approved in the brand deck.',
    keyElements: [
      'Four distinct color-coded pillars (Ecosystem, Talent, Experience, Next Level Way)',
      'Constellation node lines linking circular photo bubbles on cobalt blue',
      'Giant stacked TAL / ENT split lettering slicing across artist portrait',
      'Red circular crescent framing B&W headphone portrait',
      'Radiating spikes burst behind trumpet player',
      'Subtle NXTLVL mascot watermark in corner of every tile'
    ],
    posts: [
      {
        id: 'g1-p01',
        gridPosition: 1,
        pillar: '01 THE ECOSYSTEM',
        pillarColor: '#4076E6',
        bg: '#FFFFFF',
        textColor: '#000000',
        headline: 'STRONGER TOGETHER.',
        subheadline: 'We connect people, ideas and energies to build what matters.',
        motif: 'nodes',
        image: '/assets/photos/nxt_level_18254459_1504199362926543_1146798206_n.jpg',
        tileImage: '/assets/instagram/slide23_tile_01.png',
        cropShape: 'single-node-bubble',
        caption: `STRONGER TOGETHER.
We connect people, ideas and energies to build what matters.
No silos. One collective cultural heartbeat in Mauritius.
#NXTLVL #TheEcosystem #EscapeTheOrdinary #StrongerTogether #MauritiusCulture`,
        likes: '3,420'
      },
      {
        id: 'g1-p02',
        gridPosition: 2,
        pillar: '02 THE TALENT',
        pillarColor: '#D1211E',
        bg: '#FFFFFF',
        textColor: '#D1211E',
        headline: 'MEET THE ONES WHO CREATE THE MAGIC. →',
        subheadline: 'LOCAL ROOTS. GLOBAL VISION.',
        motif: 'crescent-red',
        image: '/assets/photos/nxt_level_82038233_10221311332634836_4948017794911305728_o.jpg',
        tileImage: '/assets/instagram/slide23_tile_02.png',
        cropShape: 'crescent-portrait',
        caption: `MEET THE ONES WHO CREATE THE MAGIC. →
Curating the vanguard of Mauritian and international sound architects.
#NXTLVL #TheTalent #SoundArchitects #EscapeTheOrdinary`,
        likes: '4,150'
      },
      {
        id: 'g1-p03',
        gridPosition: 3,
        pillar: '03 THE EXPERIENCE',
        pillarColor: '#4076E6',
        bg: '#000000',
        textColor: '#FFFFFF',
        headline: 'FEEL MORE.',
        subheadline: 'Events that move you. Nights that redefine connection.',
        motif: 'concentric-eye',
        image: '/assets/photos/darkwoods_2.jpg',
        tileImage: '/assets/instagram/slide23_tile_03.png',
        cropShape: 'concert-arcs',
        caption: `FEEL MORE.
Events that move you. Escape the ordinary and step into moments crafted to be remembered.
#NXTLVL #TheExperience #FeelMore #LiveEvents #MauritiusNights`,
        likes: '5,890'
      },
      {
        id: 'g1-p04',
        gridPosition: 4,
        pillar: '04 THE NEXT LEVEL WAY',
        pillarColor: '#D1211E',
        bg: '#000000',
        textColor: '#FFFFFF',
        headline: 'PURPOSE · PROCESS · PEOPLE · IMPACT',
        subheadline: 'Our DNA. Our promise.',
        motif: 'process-bars',
        image: '/assets/photos/nxt_level_imp.jpg',
        tileImage: '/assets/instagram/slide23_tile_04.png',
        cropShape: 'process-bars',
        caption: `PURPOSE · PROCESS · PEOPLE · IMPACT.
Our DNA. Our promise. We don't just organize events; we engineer memorable cultural movements.
#NXTLVL #TheNextLevelWay #OurDNA #ProcessExcellence`,
        likes: '2,980'
      },
      {
        id: 'g1-p05',
        gridPosition: 5,
        pillar: '05 THE ECOSYSTEM',
        pillarColor: '#4076E6',
        bg: '#4076E6',
        textColor: '#FFFFFF',
        headline: 'ONE NETWORK. ENDLESS POSSIBILITIES.',
        subheadline: 'Artists, artisans, spaces, makers, dreamers.',
        motif: 'nodes',
        image: null,
        tileImage: '/assets/instagram/slide23_tile_05.png',
        cropShape: 'triple-nodes',
        caption: `ONE NETWORK. ENDLESS POSSIBILITIES.
Artists, artisans, spaces, makers, dreamers. The interconnected web of Mauritian creators.
#NXTLVL #TheEcosystem #CreatorNetwork #CommunityFirst`,
        likes: '4,670'
      },
      {
        id: 'g1-p06',
        gridPosition: 6,
        pillar: '06 THE TALENT',
        pillarColor: '#D1211E',
        bg: '#D1211E',
        textColor: '#FFFFFF',
        headline: 'LOCAL ROOTS. GLOBAL VISION. →',
        subheadline: 'TALENT: Highlighting the creators shaping our sonic landscape.',
        motif: 'stacked-talent',
        image: '/assets/photos/nxt_level_82038233_10221311332634836_4948017794911305728_o.jpg',
        tileImage: '/assets/instagram/slide23_tile_06.png',
        cropShape: 'stacked-talent',
        caption: `LOCAL ROOTS. GLOBAL VISION.
TALENT: Amplifying extraordinary voices from the Indian Ocean to the global stage.
#NXTLVL #TalentRoster #LocalRootsGlobalVision #MauritiusMusic`,
        likes: '6,230'
      },
      {
        id: 'g1-p07',
        gridPosition: 7,
        pillar: '07 THE EXPERIENCE',
        pillarColor: '#4076E6',
        bg: '#000000',
        textColor: '#FFFFFF',
        headline: 'ESCAPE THE ORDINARY.',
        subheadline: 'Step beyond the expected.',
        motif: 'concentric-eye',
        image: '/assets/photos/darkwoods_3.jpg',
        tileImage: '/assets/instagram/slide23_tile_07.png',
        cropShape: 'concert-arcs',
        caption: `ESCAPE THE ORDINARY.
When the lights dim and the sound takes over, everything else disappears.
#NXTLVL #EscapeTheOrdinary #NightlifeEvolved #EventCuration`,
        likes: '5,120'
      },
      {
        id: 'g1-p08',
        gridPosition: 8,
        pillar: '08 THE NEXT LEVEL WAY',
        pillarColor: '#000000',
        bg: '#000000',
        textColor: '#FFFFFF',
        headline: 'EXCELLENCE IS IN THE DETAILS.',
        subheadline: 'In everything we do. From table settings to stage rigging.',
        motif: 'concentric-eye',
        image: '/assets/photos/nxt_level_imp.jpg',
        tileImage: '/assets/instagram/slide23_tile_08.png',
        cropShape: 'concert-arcs',
        caption: `EXCELLENCE IS IN THE DETAILS.
In everything we do. World-class hospitality, seamless sound design, and bespoke experiences.
#NXTLVL #DetailsMakeLegends #Excellence #Hospitality`,
        likes: '3,840'
      },
      {
        id: 'g1-p09',
        gridPosition: 9,
        pillar: '09 THE ECOSYSTEM',
        pillarColor: '#4076E6',
        bg: '#FFFFFF',
        textColor: '#000000',
        headline: 'SHARED VISION. REAL IMPACT.',
        subheadline: 'Building connections that go beyond the event.',
        motif: 'nodes',
        image: '/assets/photos/darkwoods_1.jpg',
        tileImage: '/assets/instagram/slide23_tile_09.png',
        cropShape: 'photo-bottom-arc',
        caption: `SHARED VISION. REAL IMPACT.
Building connections that go beyond the event. Community-first cultural development in Mauritius.
#NXTLVL #TheEcosystem #SharedVision #RealImpact`,
        likes: '3,990'
      },
      {
        id: 'g1-p10',
        gridPosition: 10,
        pillar: '10 THE TALENT',
        pillarColor: '#D1211E',
        bg: '#FFFFFF',
        textColor: '#D1211E',
        headline: 'REAL PEOPLE. REAL PASSION. REAL IMPACT.',
        subheadline: 'Live instrumentation, raw emotion, authentic sound.',
        motif: 'spikes',
        image: '/assets/photos/nxt_level_82038233_10221311332634836_4948017794911305728_o.jpg',
        tileImage: '/assets/instagram/slide23_tile_10.png',
        cropShape: 'spikes-burst',
        caption: `REAL PEOPLE. REAL PASSION. REAL IMPACT.
The artists who pour their soul into every note. Meet our featured instrumentalists.
#NXTLVL #TheTalent #LiveMusicians #RealPassion`,
        likes: '4,890'
      },
      {
        id: 'g1-p11',
        gridPosition: 11,
        pillar: '11 THE EXPERIENCE',
        pillarColor: '#D1211E',
        bg: '#D1211E',
        textColor: '#FFFFFF',
        headline: 'MOMENTS THAT STAY WITH YOU.',
        subheadline: 'Unforgettable collective euphoria.',
        motif: 'concentric-eye',
        image: '/assets/photos/darkwoods_2.jpg',
        tileImage: '/assets/instagram/slide23_tile_11.png',
        cropShape: 'concert-arcs',
        caption: `MOMENTS THAT STAY WITH YOU.
When thousands of hands raise in unison, culture becomes tangible.
#NXTLVL #MomentsThatStay #Euphoria #MauritiusFestivals`,
        likes: '7,120'
      },
      {
        id: 'g1-p12',
        gridPosition: 12,
        pillar: '12 THE NEXT LEVEL WAY',
        pillarColor: '#000000',
        bg: '#000000',
        textColor: '#FFFFFF',
        headline: 'PLAN · CREATE · EXECUTE · ELEVATE',
        subheadline: 'We don’t just organize events. We elevate experiences.',
        motif: 'process-bars',
        image: '/assets/photos/nxt_level_18254459_1504199362926543_1146798206_n.jpg',
        tileImage: '/assets/instagram/slide23_tile_12.png',
        cropShape: 'process-bars',
        caption: `PLAN · CREATE · EXECUTE · ELEVATE.
We don’t just organize events. We elevate experiences from concept to reality.
#NXTLVL #TheNextLevelWay #Elevate #ProductionExcellence`,
        likes: '4,560'
      }
    ]
  },

  // =========================================================================
  // DIRECTION 02 — THE WAVY FLOW (Logo Wavy Arm Kinetic Edition)
  // =========================================================================
  {
    id: 'grid-02',
    number: '02',
    name: 'The Wavy Flow',
    shortName: 'Wavy Arm Current',
    subtitle: 'Mascot Wavy Arm Kinetic Edition • Continuous Serpentine Motion',
    vibe: 'Kinetic, fluid, connected, rhythmic, unmistakable logo integration',
    palette: ['#4076E6', '#D1211E', '#000000', '#FFFFFF'],
    accentColor: '#4076E6',
    typographyStyle: 'MADE TOMMY CONDENSED + MONUMENT EXTENDED',
    slideRef: 'Approved Presentation Slides 22 & 23 + Mascot Wavy Arms',
    rationale: 'Kept by client request. Mobilizes the logo’s undulating wavy arms into a continuous graphic river in Cobalt Blue and Poppy Red with 3D chromatic offset shadows, flowing across adjacent posts while maintaining the exact 4 color-coded pillars, circular photo bubbles, and deck typography.',
    bestFor: 'Music festival campaigns, Groovboat activations, and youth-oriented cultural experiences.',
    keyElements: [
      'Continuous SVG serpentine wave ribbons flowing horizontally across adjacent posts',
      'Intertwined blue and red S-curve graphics (Slide 22 brand lockup)',
      'Wave-masked photo cutouts revealing crowd energy and artists',
      'Circular photo bubbles with node networks & red crescent framing',
      'Clean all-caps condensed typographic punches'
    ],
    posts: [
      {
        id: 'g2-p01',
        gridPosition: 1,
        pillar: '01 THE FLOW',
        pillarColor: '#4076E6',
        bg: '#4076E6',
        textColor: '#FFFFFF',
        headline: 'RHYTHM IN MOTION.',
        subheadline: 'The energy begins here. Follow the wave.',
        motif: 'intertwined-s',
        image: null,
        cropShape: 'wavy-ribbon',
        caption: `RHYTHM IN MOTION.
The iconic wavy arm of NXT LVL isn’t just a silhouette — it’s the flow of energy connecting our island.
#NXTLVL #TheWavyFlow #EnergyInMotion #MauritiusSound`,
        likes: '3,890'
      },
      {
        id: 'g2-p02',
        gridPosition: 2,
        pillar: '02 THE TALENT',
        pillarColor: '#D1211E',
        bg: '#FFFFFF',
        textColor: '#000000',
        headline: 'AMPLIFY THE WAVE. →',
        subheadline: 'Artists who shift the frequency.',
        motif: 'intertwined-s',
        image: '/assets/photos/nxt_level_82038233_10221311332634836_4948017794911305728_o.jpg',
        cropShape: 'crescent-portrait',
        caption: `AMPLIFY THE WAVE.
Artists who understand that sound is a physical current. Meet the creators behind the console.
#NXTLVL #AmplifyTheWave #NextLevelTalent`,
        likes: '4,450'
      },
      {
        id: 'g2-p03',
        gridPosition: 3,
        pillar: '03 THE EXPERIENCE',
        pillarColor: '#4076E6',
        bg: '#000000',
        textColor: '#FFFFFF',
        headline: 'SURF THE SOUND.',
        subheadline: 'When the entire dancefloor moves as one.',
        motif: 'concentric-eye',
        image: '/assets/photos/darkwoods_1.jpg',
        cropShape: 'concert-arcs',
        caption: `SURF THE SOUND.
When the entire crowd locks into the same frequency, the energy becomes infinite.
#NXTLVL #SurfTheSound #Groovboat #MauritiusVibes`,
        likes: '5,670'
      },
      {
        id: 'g2-p04',
        gridPosition: 4,
        pillar: '04 THE WAY',
        pillarColor: '#D1211E',
        bg: '#000000',
        textColor: '#FFFFFF',
        headline: 'FLUID EXECUTION.',
        subheadline: 'Planning with precision. Delivering with soul.',
        motif: 'process-bars',
        image: '/assets/photos/nxt_level_imp.jpg',
        cropShape: 'process-bars',
        caption: `FLUID EXECUTION.
Behind every seamless experience is obsessive preparation. We make the complex feel effortless.
#NXTLVL #FluidExecution #TheNextLevelWay`,
        likes: '3,120'
      },
      {
        id: 'g2-p05',
        gridPosition: 5,
        pillar: '01 THE ECOSYSTEM',
        pillarColor: '#4076E6',
        bg: '#4076E6',
        textColor: '#FFFFFF',
        headline: 'CONNECTED BY VIBRATION.',
        subheadline: '50+ creators. One unified cultural wave.',
        motif: 'nodes',
        image: null,
        cropShape: 'triple-nodes',
        caption: `CONNECTED BY VIBRATION.
From sound designers to visual artists and culinary innovators: one unified wave.
#NXTLVL #ConnectedByVibration #TheEcosystem`,
        likes: '4,230'
      },
      {
        id: 'g2-p06',
        gridPosition: 6,
        pillar: '02 THE TALENT',
        pillarColor: '#D1211E',
        bg: '#D1211E',
        textColor: '#FFFFFF',
        headline: 'LOCAL ROOTS. GLOBAL WAVE. →',
        subheadline: 'TALENT: Indian Ocean talent on global frequencies.',
        motif: 'stacked-talent',
        image: '/assets/photos/nxt_level_82038233_10221311332634836_4948017794911305728_o.jpg',
        cropShape: 'stacked-talent',
        caption: `LOCAL ROOTS. GLOBAL WAVE.
Taking the pulse of Mauritius to international stages. Uncompromising talent.
#NXTLVL #GlobalWave #LocalRoots #TalentSpotlight`,
        likes: '6,780'
      },
      {
        id: 'g2-p07',
        gridPosition: 7,
        pillar: '03 THE EXPERIENCE',
        pillarColor: '#4076E6',
        bg: '#000000',
        textColor: '#FFFFFF',
        headline: 'THE PEAK FREQUENCY.',
        subheadline: 'Nights that dissolve boundaries.',
        motif: 'concentric-eye',
        image: '/assets/photos/darkwoods_2.jpg',
        cropShape: 'concert-arcs',
        caption: `THE PEAK FREQUENCY.
Where the ordinary dissolves into pure sensation. This is what we build for.
#NXTLVL #PeakFrequency #EscapeTheOrdinary`,
        likes: '6,100'
      },
      {
        id: 'g2-p08',
        gridPosition: 8,
        pillar: '04 THE WAY',
        pillarColor: '#000000',
        bg: '#000000',
        textColor: '#FFFFFF',
        headline: 'PERFECTION IN MOTION.',
        subheadline: 'Excellence is never static.',
        motif: 'intertwined-s',
        image: '/assets/photos/nxt_level_imp.jpg',
        cropShape: 'wavy-ribbon',
        caption: `PERFECTION IN MOTION.
Every detail considered. Every transition calibrated. The art of high-end event curation.
#NXTLVL #PerfectionInMotion #ProductionDesign`,
        likes: '3,950'
      },
      {
        id: 'g2-p09',
        gridPosition: 9,
        pillar: '01 THE ECOSYSTEM',
        pillarColor: '#4076E6',
        bg: '#FFFFFF',
        textColor: '#000000',
        headline: 'COLLECTIVE TIDE.',
        subheadline: 'When we move together, nothing is impossible.',
        motif: 'nodes',
        image: '/assets/photos/darkwoods_3.jpg',
        cropShape: 'photo-bottom-arc',
        caption: `COLLECTIVE TIDE.
The ecosystem is alive and constantly expanding. Join the community.
#NXTLVL #CollectiveTide #Ecosystem`,
        likes: '4,320'
      },
      {
        id: 'g2-p10',
        gridPosition: 10,
        pillar: '10 THE TALENT',
        pillarColor: '#D1211E',
        bg: '#FFFFFF',
        textColor: '#D1211E',
        headline: 'INSTRUMENTS OF CHANGE. →',
        subheadline: 'Raw passion in every live performance.',
        motif: 'spikes',
        image: '/assets/photos/nxt_level_82038233_10221311332634836_4948017794911305728_o.jpg',
        cropShape: 'spikes-burst',
        caption: `INSTRUMENTS OF CHANGE.
Live trumpets, driving basslines, acoustic brilliance. The heartbeat of live performance.
#NXTLVL #LiveInstruments #TheTalent`,
        likes: '5,410'
      },
      {
        id: 'g2-p11',
        gridPosition: 11,
        pillar: '11 THE EXPERIENCE',
        pillarColor: '#D1211E',
        bg: '#D1211E',
        textColor: '#FFFFFF',
        headline: 'UNBROKEN ENERGY.',
        subheadline: 'From dusk until the first light of dawn.',
        motif: 'concentric-eye',
        image: '/assets/photos/darkwoods_1.jpg',
        cropShape: 'concert-arcs',
        caption: `UNBROKEN ENERGY.
The vibe doesn’t pause. An unbroken wave of sound and celebration.
#NXTLVL #UnbrokenEnergy #Groovboat #NextLevelVibes`,
        likes: '7,430'
      },
      {
        id: 'g2-p12',
        gridPosition: 12,
        pillar: '12 THE WAY',
        pillarColor: '#000000',
        bg: '#000000',
        textColor: '#FFFFFF',
        headline: 'RHYTHM · RIGOR · RESULTS',
        subheadline: 'We engineer what others only imagine.',
        motif: 'process-bars',
        image: '/assets/photos/nxt_level_18254459_1504199362926543_1146798206_n.jpg',
        cropShape: 'process-bars',
        caption: `RHYTHM · RIGOR · RESULTS.
From the initial blueprint to the final encore. NXT LVL quality.
#NXTLVL #TheWay #Mastery`,
        likes: '4,780'
      }
    ]
  },

  // =========================================================================
  // DIRECTION 03 — THE S-CURVE MATRIX (Slide 22 Sister Edition)
  // =========================================================================
  {
    id: 'grid-03',
    number: '03',
    name: 'The S-Curve Matrix (Slide 22)',
    shortName: 'Slide 22 Canon',
    subtitle: 'Slide 22 Approved Deck Baseline • Authentic Sister Edition',
    vibe: 'Direct deck sister, balanced, authentic, bold color blocking',
    palette: ['#4076E6', '#D1211E', '#000000', '#FFFFFF'],
    accentColor: '#D1211E',
    typographyStyle: 'MADE TOMMY CONDENSED + MONUMENT EXTENDED',
    slideRef: 'Approved Presentation Slide 22',
    rationale: 'The official sister board from Slide 22 of the client presentation deck. Features the solid Cobalt Blue Post 01 with circular team photo and constellation node lines, Post 02 with giant Poppy Red crescent framing the headphone portrait, Post 05 with 3 circular bubbles on blue, and Post 06 with the massive white stacked TAL / ENT split lettering on Poppy Red.',
    bestFor: 'Comparing the two official presentation deck layouts side-by-side with 100% authentic deck fidelity.',
    keyElements: [
      'Authentic Slide 22 grid layout directly from client presentation deck',
      'Solid Cobalt Blue Post 01 with circular photo and constellation node lines',
      'Giant stacked TAL / ENT split lettering slicing across bearded artist portrait',
      'Crisp white Post 02 with giant Poppy Red crescent framing headphone DJ',
      'Interlocking blue & red circular arcs over euphoric festival crowds',
      'White crescent cutout cutting luxury dining scene in Post 12'
    ],
    posts: [
      {
        id: 'g3-p01',
        gridPosition: 1,
        pillar: '01 THE ECOSYSTEM',
        pillarColor: '#4076E6',
        bg: '#4076E6',
        textColor: '#FFFFFF',
        headline: 'STRONGER TOGETHER.',
        subheadline: 'We connect people, ideas and energies.',
        motif: 'nodes',
        image: '/assets/photos/nxt_level_18254459_1504199362926543_1146798206_n.jpg',
        tileImage: '/assets/instagram/slide22_tile_01.png',
        cropShape: 'single-node-bubble',
        caption: `STRONGER TOGETHER.
We connect people, ideas and energies. The foundation of the NXT LVL ecosystem.
#NXTLVL #TheEcosystem #Slide22 #StrongerTogether #Mauritius`,
        likes: '3,550'
      },
      {
        id: 'g3-p02',
        gridPosition: 2,
        pillar: '02 THE TALENT',
        pillarColor: '#D1211E',
        bg: '#FFFFFF',
        textColor: '#D1211E',
        headline: 'MEET THE ONES WHO CREATE THE MAGIC. →',
        subheadline: 'LOCAL ROOTS. GLOBAL VISION.',
        motif: 'crescent-red',
        image: '/assets/photos/nxt_level_82038233_10221311332634836_4948017794911305728_o.jpg',
        tileImage: '/assets/instagram/slide22_tile_02.png',
        cropShape: 'crescent-portrait',
        caption: `MEET THE ONES WHO CREATE THE MAGIC. →
Spotlighting the creators, producers, and musicians shaping our sonic identity.
#NXTLVL #TheTalent #MeetTheCreators #SoundDesign`,
        likes: '4,280'
      },
      {
        id: 'g3-p03',
        gridPosition: 3,
        pillar: '03 THE EXPERIENCE',
        pillarColor: '#4076E6',
        bg: '#000000',
        textColor: '#FFFFFF',
        headline: 'FEEL MORE.',
        subheadline: 'Events that move you.',
        motif: 'concentric-eye',
        image: '/assets/photos/darkwoods_2.jpg',
        tileImage: '/assets/instagram/slide22_tile_03.png',
        cropShape: 'concert-arcs',
        caption: `FEEL MORE.
Events that move you. A sensory journey designed to break monotony.
#NXTLVL #TheExperience #FeelMore #LiveEvents`,
        likes: '5,920'
      },
      {
        id: 'g3-p04',
        gridPosition: 4,
        pillar: '04 THE NEXT LEVEL WAY',
        pillarColor: '#D1211E',
        bg: '#000000',
        textColor: '#FFFFFF',
        headline: 'PURPOSE · PROCESS · PEOPLE · IMPACT',
        subheadline: 'Our DNA. Our promise.',
        motif: 'process-bars',
        image: '/assets/photos/nxt_level_imp.jpg',
        tileImage: '/assets/instagram/slide22_tile_04.png',
        cropShape: 'process-bars',
        caption: `PURPOSE · PROCESS · PEOPLE · IMPACT.
Our DNA. Our promise. Grounded in meticulous execution and authentic cultural passion.
#NXTLVL #TheNextLevelWay #BrandDNA`,
        likes: '3,110'
      },
      {
        id: 'g3-p05',
        gridPosition: 5,
        pillar: '01 THE ECOSYSTEM',
        pillarColor: '#4076E6',
        bg: '#4076E6',
        textColor: '#FFFFFF',
        headline: 'ONE NETWORK. ENDLESS POSSIBILITIES.',
        subheadline: 'Artists, artisans, spaces, makers, dreamers.',
        motif: 'nodes',
        image: null,
        tileImage: '/assets/instagram/slide22_tile_05.png',
        cropShape: 'triple-nodes',
        caption: `ONE NETWORK. ENDLESS POSSIBILITIES.
Artists, artisans, spaces, makers, dreamers. Uniting the creative ecosystem of Mauritius.
#NXTLVL #TheEcosystem #OneNetwork #EndlessPossibilities`,
        likes: '4,690'
      },
      {
        id: 'g3-p06',
        gridPosition: 6,
        pillar: '02 THE TALENT',
        pillarColor: '#D1211E',
        bg: '#D1211E',
        textColor: '#FFFFFF',
        headline: 'LOCAL ROOTS. GLOBAL VISION. →',
        subheadline: 'TALENT: Highlighting the creators shaping our sonic landscape.',
        motif: 'stacked-talent',
        image: '/assets/photos/nxt_level_82038233_10221311332634836_4948017794911305728_o.jpg',
        tileImage: '/assets/instagram/slide22_tile_06.png',
        cropShape: 'stacked-talent',
        caption: `LOCAL ROOTS. GLOBAL VISION.
TALENT: Slicing through the noise. Highlighting our headline artists and creators.
#NXTLVL #Talent #LocalRoots #GlobalVision`,
        likes: '6,450'
      },
      {
        id: 'g3-p07',
        gridPosition: 7,
        pillar: '03 THE EXPERIENCE',
        pillarColor: '#4076E6',
        bg: '#000000',
        textColor: '#FFFFFF',
        headline: 'ESCAPE THE ORDINARY.',
        subheadline: 'Step beyond the expected.',
        motif: 'concentric-eye',
        image: '/assets/photos/darkwoods_3.jpg',
        tileImage: '/assets/instagram/slide22_tile_07.png',
        cropShape: 'concert-arcs',
        caption: `ESCAPE THE ORDINARY.
Laser beams cutting through the tropical night. The signature NXT LVL atmosphere.
#NXTLVL #EscapeTheOrdinary #Nightlife`,
        likes: '5,340'
      },
      {
        id: 'g3-p08',
        gridPosition: 8,
        pillar: '04 THE NEXT LEVEL WAY',
        pillarColor: '#000000',
        bg: '#000000',
        textColor: '#FFFFFF',
        headline: 'EXCELLENCE IS IN THE DETAILS.',
        subheadline: 'In everything we do.',
        motif: 'concentric-eye',
        image: '/assets/photos/nxt_level_imp.jpg',
        tileImage: '/assets/instagram/slide22_tile_08.png',
        cropShape: 'concert-arcs',
        caption: `EXCELLENCE IS IN THE DETAILS.
Bespoke dining, precision audio rigging, and flawless guest journeys.
#NXTLVL #ExcellenceIsInTheDetails #Hospitality`,
        likes: '3,890'
      },
      {
        id: 'g3-p09',
        gridPosition: 9,
        pillar: '01 THE ECOSYSTEM',
        pillarColor: '#D1211E',
        bg: '#FFFFFF',
        textColor: '#000000',
        headline: 'BUILT ON TRUST. DRIVEN BY CONNECTION.',
        subheadline: 'Community-first cultural development.',
        motif: 'nodes',
        image: '/assets/photos/darkwoods_1.jpg',
        tileImage: '/assets/instagram/slide22_tile_09.png',
        cropShape: 'photo-bottom-arc',
        caption: `BUILT ON TRUST. DRIVEN BY CONNECTION.
Culture grows when creators feel safe to innovate together.
#NXTLVL #BuiltOnTrust #DrivenByConnection`,
        likes: '4,120'
      },
      {
        id: 'g3-p10',
        gridPosition: 10,
        pillar: '02 THE TALENT',
        pillarColor: '#D1211E',
        bg: '#D1211E',
        textColor: '#FFFFFF',
        headline: 'REAL PEOPLE. REAL PASSION.',
        subheadline: 'Authentic voices taking center stage.',
        motif: 'spikes',
        image: '/assets/photos/nxt_level_82038233_10221311332634836_4948017794911305728_o.jpg',
        tileImage: '/assets/instagram/slide22_tile_10.png',
        cropShape: 'spikes-burst',
        caption: `REAL PEOPLE. REAL PASSION.
Meet the vocalists, instrumentalists, and composers elevating our live events.
#NXTLVL #RealPeople #RealPassion #LiveMusic`,
        likes: '4,980'
      },
      {
        id: 'g3-p11',
        gridPosition: 11,
        pillar: '03 THE EXPERIENCE',
        pillarColor: '#4076E6',
        bg: '#4076E6',
        textColor: '#FFFFFF',
        headline: 'MOMENTS THAT STAY WITH YOU.',
        subheadline: 'Pure collective ecstasy.',
        motif: 'concentric-eye',
        image: '/assets/photos/darkwoods_2.jpg',
        tileImage: '/assets/instagram/slide22_tile_11.png',
        cropShape: 'concert-arcs',
        caption: `MOMENTS THAT STAY WITH YOU.
Unforgettable memories under the Indian Ocean sky.
#NXTLVL #MomentsThatStay #Groovboat #NextLevelMoments`,
        likes: '7,350'
      },
      {
        id: 'g3-p12',
        gridPosition: 12,
        pillar: '04 THE NEXT LEVEL WAY',
        pillarColor: '#000000',
        bg: '#000000',
        textColor: '#FFFFFF',
        headline: 'DETAILS MAKE LEGENDS.',
        subheadline: 'Excellence in everything.',
        motif: 'process-bars',
        image: '/assets/photos/nxt_level_imp.jpg',
        tileImage: '/assets/instagram/slide22_tile_12.png',
        cropShape: 'concert-arcs',
        caption: `DETAILS MAKE LEGENDS.
From initial spark to final standing ovation. We craft experiences to be remembered.
#NXTLVL #DetailsMakeLegends #TheNextLevelWay`,
        likes: '4,670'
      }
    ]
  },

  // =========================================================================
  // DIRECTION 04 — THE RED CRESCENT & TALENT SYSTEM
  // =========================================================================
  {
    id: 'grid-04',
    number: '04',
    name: 'The Red Crescent & Talent System',
    shortName: 'Crescent & TAL/ENT',
    subtitle: 'Red Crescent Framing & Stacked Split Lettering Focus',
    vibe: 'Bold deck baseline, geometric color blocking, high contrast',
    palette: ['#4076E6', '#D1211E', '#000000', '#FFFFFF'],
    accentColor: '#D1211E',
    typographyStyle: 'MADE TOMMY CONDENSED + MONUMENT EXTENDED',
    slideRef: 'Deck Baseline: Red Crescent Masks & Stacked TAL / ENT Typography',
    rationale: 'Shares the exact approved deck baseline and 4 color-coded pillars, but emphasizes the iconic Poppy Red circular crescent framing (Slide 23 Post 02) and stacked split lettering (TAL / ENT). Balances circular photo bubbles on cobalt blue with high-impact portraits and laser concert crowds.',
    bestFor: 'Talent announcements, headliner reveals, and bold event campaign launches.',
    keyElements: [
      'Four color-coded pillars strictly preserved (Ecosystem, Talent, Experience, Way)',
      'Multiple Red Crescent circular masks framing B&W artist portraits',
      'Stacked split typography: TAL / ENT and ESCA / PE',
      'Solid Cobalt Blue block with 3 circular photo bubbles and constellation lines',
      'Dark concert crowds under laser arcs with red directional banners',
      'Obsidian cards with vertical red/blue bars and process steps'
    ],
    posts: [
      {
        id: 'g4-p01',
        gridPosition: 1,
        pillar: '01 THE ECOSYSTEM',
        pillarColor: '#4076E6',
        bg: '#FFFFFF',
        textColor: '#000000',
        headline: 'STRONGER TOGETHER.',
        subheadline: 'Connecting people, spaces and creative minds.',
        motif: 'nodes',
        image: '/assets/photos/nxt_level_18254459_1504199362926543_1146798206_n.jpg',
        cropShape: 'single-node-bubble',
        caption: `STRONGER TOGETHER.
The collective power of Mauritian innovators working in harmony.
#NXTLVL #TheEcosystem #StrongerTogether #CreativeMauritius`,
        likes: '3,620'
      },
      {
        id: 'g4-p02',
        gridPosition: 2,
        pillar: '02 THE TALENT',
        pillarColor: '#D1211E',
        bg: '#D1211E',
        textColor: '#FFFFFF',
        headline: 'LOCAL ROOTS. GLOBAL VISION. →',
        subheadline: 'TALENT: Spotlighting our resident sound architects.',
        motif: 'stacked-talent',
        image: '/assets/photos/nxt_level_82038233_10221311332634836_4948017794911305728_o.jpg',
        cropShape: 'stacked-talent',
        caption: `LOCAL ROOTS. GLOBAL VISION. →
TALENT: Celebrating the innovators who define the NXT LVL sound.
#NXTLVL #TheTalent #LocalRootsGlobalVision #SoundDesign`,
        likes: '5,890'
      },
      {
        id: 'g4-p03',
        gridPosition: 3,
        pillar: '03 THE EXPERIENCE',
        pillarColor: '#4076E6',
        bg: '#000000',
        textColor: '#FFFFFF',
        headline: 'FEEL MORE.',
        subheadline: 'Events that move you. Nights that elevate connection.',
        motif: 'concentric-eye',
        image: '/assets/photos/darkwoods_2.jpg',
        cropShape: 'concert-arcs',
        caption: `FEEL MORE.
Step inside a world crafted to heighten every sense.
#NXTLVL #FeelMore #LiveExperiences #MauritiusNightlife`,
        likes: '6,120'
      },
      {
        id: 'g4-p04',
        gridPosition: 4,
        pillar: '04 THE NEXT LEVEL WAY',
        pillarColor: '#D1211E',
        bg: '#000000',
        textColor: '#FFFFFF',
        headline: 'PURPOSE · PROCESS · PEOPLE · IMPACT',
        subheadline: 'Our DNA. Our promise.',
        motif: 'process-bars',
        image: '/assets/photos/nxt_level_imp.jpg',
        cropShape: 'process-bars',
        caption: `PURPOSE · PROCESS · PEOPLE · IMPACT.
The operational foundation behind every sold-out edition.
#NXTLVL #OurDNA #TheNextLevelWay`,
        likes: '3,240'
      },
      {
        id: 'g4-p05',
        gridPosition: 5,
        pillar: '05 THE ECOSYSTEM',
        pillarColor: '#4076E6',
        bg: '#4076E6',
        textColor: '#FFFFFF',
        headline: 'ONE NETWORK. ENDLESS POSSIBILITIES.',
        subheadline: 'Artists, artisans, spaces, makers, dreamers.',
        motif: 'nodes',
        image: null,
        cropShape: 'triple-nodes',
        caption: `ONE NETWORK. ENDLESS POSSIBILITIES.
A decentralised web of Mauritian creative brilliance linked by shared vision.
#NXTLVL #TheEcosystem #OneNetwork #MakersAndDreamers`,
        likes: '4,450'
      },
      {
        id: 'g4-p06',
        gridPosition: 6,
        pillar: '06 THE TALENT',
        pillarColor: '#D1211E',
        bg: '#FFFFFF',
        textColor: '#D1211E',
        headline: 'MEET THE ONES WHO CREATE THE MAGIC. →',
        subheadline: 'Curating the creative vanguard.',
        motif: 'crescent-red',
        image: '/assets/photos/nxt_level_82038233_10221311332634836_4948017794911305728_o.jpg',
        cropShape: 'crescent-portrait',
        caption: `MEET THE ONES WHO CREATE THE MAGIC. →
From international headliners to local prodigies. Meet our roster.
#NXTLVL #TheTalent #MeetTheCreators #RedCrescent`,
        likes: '5,340'
      },
      {
        id: 'g4-p07',
        gridPosition: 7,
        pillar: '07 THE EXPERIENCE',
        pillarColor: '#4076E6',
        bg: '#000000',
        textColor: '#FFFFFF',
        headline: 'ESCAPE THE ORDINARY.',
        subheadline: 'When the beat drops, everything transforms.',
        motif: 'concentric-eye',
        image: '/assets/photos/darkwoods_3.jpg',
        cropShape: 'concert-arcs',
        caption: `ESCAPE THE ORDINARY.
Lighting rigs and laser arcs designed for full immersion.
#NXTLVL #EscapeTheOrdinary #NightStage`,
        likes: '5,780'
      },
      {
        id: 'g4-p08',
        gridPosition: 8,
        pillar: '08 THE NEXT LEVEL WAY',
        pillarColor: '#000000',
        bg: '#000000',
        textColor: '#FFFFFF',
        headline: 'EXCELLENCE IS IN THE DETAILS.',
        subheadline: 'In everything we do.',
        motif: 'concentric-eye',
        image: '/assets/photos/nxt_level_imp.jpg',
        cropShape: 'concert-arcs',
        caption: `EXCELLENCE IS IN THE DETAILS.
World-class hospitality standards in every setting.
#NXTLVL #Excellence #Hospitality #Details`,
        likes: '3,670'
      },
      {
        id: 'g4-p09',
        gridPosition: 9,
        pillar: '09 THE ECOSYSTEM',
        pillarColor: '#4076E6',
        bg: '#FFFFFF',
        textColor: '#000000',
        headline: 'SHARED VISION. REAL IMPACT.',
        subheadline: 'Building connections that outlast the night.',
        motif: 'nodes',
        image: '/assets/photos/darkwoods_1.jpg',
        cropShape: 'photo-bottom-arc',
        caption: `SHARED VISION. REAL IMPACT.
Our creators gathering on the shores of Mauritius.
#NXTLVL #TheEcosystem #SharedVision #RealImpact`,
        likes: '4,150'
      },
      {
        id: 'g4-p10',
        gridPosition: 10,
        pillar: '10 THE TALENT',
        pillarColor: '#D1211E',
        bg: '#FFFFFF',
        textColor: '#D1211E',
        headline: 'REAL PEOPLE. REAL PASSION. REAL IMPACT.',
        subheadline: 'Live instrumentation, raw emotion, authentic sound.',
        motif: 'spikes',
        image: '/assets/photos/nxt_level_82038233_10221311332634836_4948017794911305728_o.jpg',
        cropShape: 'spikes-burst',
        caption: `REAL PEOPLE. REAL PASSION. REAL IMPACT.
Live horns bringing acoustic warmth to electronic compositions.
#NXTLVL #TheTalent #LiveInstruments #RealPassion`,
        likes: '5,020'
      },
      {
        id: 'g4-p11',
        gridPosition: 11,
        pillar: '11 THE EXPERIENCE',
        pillarColor: '#D1211E',
        bg: '#D1211E',
        textColor: '#FFFFFF',
        headline: 'MOMENTS THAT STAY WITH YOU.',
        subheadline: 'ESCA / PE: Collective festival adrenaline.',
        motif: 'stacked-split',
        image: '/assets/photos/darkwoods_2.jpg',
        cropShape: 'stacked-split-text',
        splitTop: 'ESCA',
        splitBottom: 'PE',
        caption: `MOMENTS THAT STAY WITH YOU.
ESCAPE: Where music, ocean breeze, and human energy unite.
#NXTLVL #MomentsThatStay #Escape #FestivalAdrenaline`,
        likes: '7,450'
      },
      {
        id: 'g4-p12',
        gridPosition: 12,
        pillar: '12 THE NEXT LEVEL WAY',
        pillarColor: '#000000',
        bg: '#000000',
        textColor: '#FFFFFF',
        headline: 'PLAN · CREATE · EXECUTE · ELEVATE',
        subheadline: 'We don’t just organize events. We elevate experiences.',
        motif: 'process-bars',
        image: '/assets/photos/nxt_level_18254459_1504199362926543_1146798206_n.jpg',
        cropShape: 'process-bars',
        caption: `PLAN · CREATE · EXECUTE · ELEVATE.
The rigorous engineering that transforms ambitious creative concepts into reality.
#NXTLVL #TheNextLevelWay #Elevate #Production`,
        likes: '4,730'
      }
    ]
  },

  // =========================================================================
  // DIRECTION 05 — THE CROWN SPIKES & NODE CONSTELLATION GRID
  // =========================================================================
  {
    id: 'grid-05',
    number: '05',
    name: 'The Crown Spikes & Node Constellation',
    shortName: 'Crown Spikes & Nodes',
    subtitle: 'Logo Head Spikes & Constellation Network Baseline',
    vibe: 'High-voltage deck baseline, network web, logo-inspired symbols',
    palette: ['#4076E6', '#D1211E', '#000000', '#FFFFFF'],
    accentColor: '#4076E6',
    typographyStyle: 'MADE TOMMY CONDENSED + MONUMENT EXTENDED',
    slideRef: 'Deck Baseline: Radiating Crown Spikes & Circular Node Constellations',
    rationale: 'Shares the exact approved deck baseline and 4 color-coded pillars, but puts special emphasis on the logo’s radiating head spikes and the circular photo bubbles linked by constellation node lines. Preserves the stacked TAL / ENT split lettering on Poppy Red and the red crescent framing.',
    bestFor: 'Ecosystem announcements, multi-artist festival programs, and community milestone events.',
    keyElements: [
      'Four color-coded pillars strictly preserved (Ecosystem, Talent, Experience, Way)',
      'Multiple circular photo bubbles with constellation node lines (•---•---•)',
      'Radiating head spikes from top of logo bursting across music & talent posts',
      'Giant stacked TAL / ENT split lettering on Poppy Red',
      'Red circular crescent framing B&W headphone portrait',
      'Concentric circular orbits and clean directional arrows'
    ],
    posts: [
      {
        id: 'g5-p01',
        gridPosition: 1,
        pillar: '01 THE ECOSYSTEM',
        pillarColor: '#4076E6',
        bg: '#4076E6',
        textColor: '#FFFFFF',
        headline: 'ONE NETWORK. ENDLESS POSSIBILITIES.',
        subheadline: 'Artists, artisans, spaces, makers, dreamers.',
        motif: 'nodes',
        image: null,
        cropShape: 'triple-nodes',
        caption: `ONE NETWORK. ENDLESS POSSIBILITIES.
From coast to coast, linking every node of the Mauritian creative landscape.
#NXTLVL #TheEcosystem #OneNetwork #ConstellationWeb`,
        likes: '4,520'
      },
      {
        id: 'g5-p02',
        gridPosition: 2,
        pillar: '02 THE TALENT',
        pillarColor: '#D1211E',
        bg: '#FFFFFF',
        textColor: '#D1211E',
        headline: 'REAL PEOPLE. REAL PASSION. REAL IMPACT.',
        subheadline: 'Live instrumentation bursting with creative energy.',
        motif: 'spikes',
        image: '/assets/photos/nxt_level_82038233_10221311332634836_4948017794911305728_o.jpg',
        cropShape: 'spikes-burst',
        caption: `REAL PEOPLE. REAL PASSION. REAL IMPACT.
Radiating energy through live horns and percussion.
#NXTLVL #TheTalent #RadiatingSpikes #LiveBrass`,
        likes: '5,180'
      },
      {
        id: 'g5-p03',
        gridPosition: 3,
        pillar: '03 THE EXPERIENCE',
        pillarColor: '#4076E6',
        bg: '#000000',
        textColor: '#FFFFFF',
        headline: 'FEEL MORE.',
        subheadline: 'Events that move you. Nights that elevate connection.',
        motif: 'concentric-eye',
        image: '/assets/photos/darkwoods_2.jpg',
        cropShape: 'concert-arcs',
        caption: `FEEL MORE.
Under concentric circular lights and laser beams. Step into the arena.
#NXTLVL #FeelMore #LiveEvents #EscapeTheOrdinary`,
        likes: '6,280'
      },
      {
        id: 'g5-p04',
        gridPosition: 4,
        pillar: '04 THE NEXT LEVEL WAY',
        pillarColor: '#D1211E',
        bg: '#000000',
        textColor: '#FFFFFF',
        headline: 'PURPOSE · PROCESS · PEOPLE · IMPACT',
        subheadline: 'Our DNA. Our promise.',
        motif: 'process-bars',
        image: '/assets/photos/nxt_level_imp.jpg',
        cropShape: 'process-bars',
        caption: `PURPOSE · PROCESS · PEOPLE · IMPACT.
The disciplined standard guiding every production from stage to sound.
#NXTLVL #OurDNA #ProcessExcellence #TheNextLevelWay`,
        likes: '3,150'
      },
      {
        id: 'g5-p05',
        gridPosition: 5,
        pillar: '05 THE ECOSYSTEM',
        pillarColor: '#4076E6',
        bg: '#FFFFFF',
        textColor: '#000000',
        headline: 'STRONGER TOGETHER.',
        subheadline: 'Connecting people, ideas and energies.',
        motif: 'nodes',
        image: '/assets/photos/nxt_level_18254459_1504199362926543_1146798206_n.jpg',
        cropShape: 'single-node-bubble',
        caption: `STRONGER TOGETHER.
When creators align under one vision, the result elevates the entire community.
#NXTLVL #TheEcosystem #StrongerTogether #CommunityFirst`,
        likes: '3,890'
      },
      {
        id: 'g5-p06',
        gridPosition: 6,
        pillar: '06 THE TALENT',
        pillarColor: '#D1211E',
        bg: '#D1211E',
        textColor: '#FFFFFF',
        headline: 'LOCAL ROOTS. GLOBAL VISION. →',
        subheadline: 'TALENT: Highlighting the creators shaping our sonic landscape.',
        motif: 'stacked-talent',
        image: '/assets/photos/nxt_level_82038233_10221311332634836_4948017794911305728_o.jpg',
        cropShape: 'stacked-talent',
        caption: `LOCAL ROOTS. GLOBAL VISION. →
TALENT: Slicing through the noise with uncompromising artistic identity.
#NXTLVL #TheTalent #LocalRoots #GlobalVision`,
        likes: '6,620'
      },
      {
        id: 'g5-p07',
        gridPosition: 7,
        pillar: '07 THE EXPERIENCE',
        pillarColor: '#4076E6',
        bg: '#000000',
        textColor: '#FFFFFF',
        headline: 'ESCAPE THE ORDINARY.',
        subheadline: 'Step beyond the expected.',
        motif: 'concentric-eye',
        image: '/assets/photos/darkwoods_3.jpg',
        cropShape: 'concert-arcs',
        caption: `ESCAPE THE ORDINARY.
When thousands of hands rise as one under laser arcs.
#NXTLVL #EscapeTheOrdinary #NightlifeEvolved`,
        likes: '5,490'
      },
      {
        id: 'g5-p08',
        gridPosition: 8,
        pillar: '08 THE NEXT LEVEL WAY',
        pillarColor: '#000000',
        bg: '#000000',
        textColor: '#FFFFFF',
        headline: 'EXCELLENCE IS IN THE DETAILS.',
        subheadline: 'In everything we do.',
        motif: 'concentric-eye',
        image: '/assets/photos/nxt_level_imp.jpg',
        cropShape: 'concert-arcs',
        caption: `EXCELLENCE IS IN THE DETAILS.
From custom dining menus to acoustic optimization. No detail is overlooked.
#NXTLVL #Excellence #DetailsMakeLegends`,
        likes: '3,790'
      },
      {
        id: 'g5-p09',
        gridPosition: 9,
        pillar: '09 THE ECOSYSTEM',
        pillarColor: '#4076E6',
        bg: '#FFFFFF',
        textColor: '#000000',
        headline: 'SHARED VISION. REAL IMPACT.',
        subheadline: 'Building connections that go beyond the event.',
        motif: 'nodes',
        image: '/assets/photos/darkwoods_1.jpg',
        cropShape: 'photo-bottom-arc',
        caption: `SHARED VISION. REAL IMPACT.
Activating iconic venues and spaces across the island.
#NXTLVL #TheEcosystem #SharedVision #RealImpact`,
        likes: '4,220'
      },
      {
        id: 'g5-p10',
        gridPosition: 10,
        pillar: '10 THE TALENT',
        pillarColor: '#D1211E',
        bg: '#FFFFFF',
        textColor: '#D1211E',
        headline: 'MEET THE ONES WHO CREATE THE MAGIC. →',
        subheadline: 'The sound architects behind our productions.',
        motif: 'crescent-red',
        image: '/assets/photos/nxt_level_82038233_10221311332634836_4948017794911305728_o.jpg',
        cropShape: 'crescent-portrait',
        caption: `MEET THE ONES WHO CREATE THE MAGIC. →
Curating the sonic architects who make our productions world-class.
#NXTLVL #TheTalent #Creators #RedCrescent`,
        likes: '4,950'
      },
      {
        id: 'g5-p11',
        gridPosition: 11,
        pillar: '11 THE EXPERIENCE',
        pillarColor: '#D1211E',
        bg: '#D1211E',
        textColor: '#FFFFFF',
        headline: 'MOMENTS THAT STAY WITH YOU.',
        subheadline: 'Unforgettable collective euphoria.',
        motif: 'concentric-eye',
        image: '/assets/photos/darkwoods_2.jpg',
        cropShape: 'concert-arcs',
        caption: `MOMENTS THAT STAY WITH YOU.
Feel the collective euphoria that defines our festivals.
#NXTLVL #MomentsThatStay #Euphoria #MauritiusFestivals`,
        likes: '7,590'
      },
      {
        id: 'g5-p12',
        gridPosition: 12,
        pillar: '12 THE NEXT LEVEL WAY',
        pillarColor: '#000000',
        bg: '#000000',
        textColor: '#FFFFFF',
        headline: 'PLAN · CREATE · EXECUTE · ELEVATE',
        subheadline: 'We don’t just organize events. We elevate experiences.',
        motif: 'process-bars',
        image: '/assets/photos/nxt_level_18254459_1504199362926543_1146798206_n.jpg',
        cropShape: 'process-bars',
        caption: `PLAN · CREATE · EXECUTE · ELEVATE.
We don’t just organize events. We elevate experiences with passion and precision.
#NXTLVL #TheNextLevelWay #Elevate #ProductionExcellence`,
        likes: '4,880'
      }
    ]
  }
];

// =========================================================================
// NXT LVL — THREE NEW 3×3 INSTAGRAM 'X' CAMPAIGN CONCEPTS
// Strictly Enforces:
// 1. Dominant Background: PURE WHITE (#FFFFFF). Black is NOT dominant.
// 2. Palette: White (#FFFFFF), Cobalt Blue (#4076E6), Poppy Red (#D1211E), Black (#000000) for text/outlines.
// 3. Motif: Logo-inspired wavy arms, radiating spikes, circular eye, and rounded curves.
// 4. Standard 9-Post Storytelling Framework across all 3 concepts:
//    Post 01: THE BEGINNING ("10 YEARS IN THE MAKING.")
//    Post 02: THE FIRST MOMENTS ("IT ALL STARTED SOMEWHERE.")
//    Post 03: THE EVOLUTION ("10 YEARS. THOUSANDS OF MOMENTS.")
//    Post 04: THE PEOPLE ("BUILT BY PEOPLE. POWERED BY CONNECTIONS.")
//    Post 05: THE ANNIVERSARY ("10 YEARS IN MOTION." - Central anchor)
//    Post 06: THE EXPERIENCES ("CREATING MOMENTS THAT CONNECT.")
//    Post 07: THE CONNECTIONS ("STRONGER TOGETHER.")
//    Post 08: THE MILESTONES ("A DECADE OF MOVEMENT.")
//    Post 09: THE FUTURE ("THE STORY CONTINUES.")
// 5. Placeholder Asset Tracking: Clearly tagged in metadata as temporary archive assets.
// =========================================================================

export const NEW_X_CAMPAIGNS_DATA = [
  // =========================================================================
  // CONCEPT 01 — THE FLOWING X
  // Creative Direction: ORGANIC / EXPRESSIVE / HUMAN
  // Two enormous flowing ribbons inspired by logo wavy arms crossing at Post 05
  // =========================================================================
  {
    id: 'grid-x-flowing',
    number: 'X-01',
    name: 'Concept 01 — The Flowing X',
    shortName: 'The Flowing X',
    subtitle: 'Organic • Expressive • Human — Two Undulating Ribbons Across 9 Posts',
    vibe: 'Bright white canvas, vibrant cobalt ribbons with poppy red offset outlines, flowing curves',
    palette: ['#FFFFFF', '#4076E6', '#D1211E', '#000000'],
    dominantColor: '#FFFFFF',
    accentColor: '#4076E6',
    typographyStyle: 'MADE TOMMY CONDENSED (Headlines) + MONUMENT EXTENDED (Caps)',
    campaignType: '10y-flowing-x',
    rationale: "Constructed from two continuous, organic flowing ribbons directly inspired by the wavy raised arms of the NXT LVL human silhouette mascot. With a dominant crisp white background, the cobalt blue body and poppy red offset contour pop with clean editorial vibrancy. The ribbons curve naturally across the five X-path tiles (01, 03, 05, 07, 09), intersecting gracefully at the Post 05 central anniversary tile. The 4 supporting tiles (02, 04, 06, 08) use circular photo bubbles, radiating spike accents, and bold typography without interrupting the continuous diagonal X flow.",
    keyElements: [
      'Two enormous organic flowing ribbons crossing the 3×3 grid diagonally',
      'Dominant crisp white background (#FFFFFF) across all 9 posts',
      'Cobalt Blue (#4076E6) ribbon fill with Poppy Red (#D1211E) offset contour outline',
      'Post 05 central epicenter featuring ribbon intersection, radiating spikes, and "10 YEARS IN MOTION"',
      'All imagery tagged as [ARCHIVE PLACEHOLDER // REPLACE WITH HISTORICAL MEDIA]',
      '100% compliant with the private rave policy: public retrospective storytelling only'
    ],
    posts: [
      {
        id: 'fx-p01',
        gridPosition: 1,
        role: 'X PATH (Top-Left)',
        pillar: '01 THE BEGINNING',
        pillarColor: '#4076E6',
        bg: '#FFFFFF',
        textColor: '#000000',
        headline: '10 YEARS IN THE MAKING.',
        subheadline: 'THE BEGINNING // 2014 ORIGINS',
        motif: 'flowing-x-tl',
        cropShape: 'flowing-x-p01',
        image: '/assets/photos/darkwoods_1.jpg',
        isPlaceholder: true,
        placeholderTag: 'EARLY EVENT ARCHIVE',
        placeholderDesc: 'Temporary placeholder: Early warehouse gathering / initial sound setup',
        caption: `10 YEARS IN THE MAKING.
A decade ago, we began with a raw intention: to escape the ordinary.
From our earliest underground gatherings to building a multidisciplinary cultural network across Mauritius, every step was powered by human energy.
The Flowing X begins here.
#NXTLVL #10YearsInMotion #TheBeginning #Mauritius #EscapeTheOrdinary`,
        likes: '3,840'
      },
      {
        id: 'fx-p02',
        gridPosition: 2,
        role: 'SUPPORT',
        pillar: '02 THE FIRST MOMENTS',
        pillarColor: '#D1211E',
        bg: '#FFFFFF',
        textColor: '#000000',
        headline: 'IT ALL STARTED SOMEWHERE.',
        subheadline: 'RAW MEMORIES & EARLY VENUES',
        motif: 'flowing-x-support-bubble',
        cropShape: 'flowing-x-p02',
        image: '/assets/photos/nxt_level_18254459_1504199362926543_1146798206_n.jpg',
        isPlaceholder: true,
        placeholderTag: 'FIRST VENUES & FLYERS',
        placeholderDesc: 'Temporary placeholder: Intimate crowd / borrowed sound rig photo',
        caption: `IT ALL STARTED SOMEWHERE.
Borrowing speakers, hand-pasting posters, and gathering in raw concrete spaces until the sun came up over the reef.
Those early moments shaped our DNA forever.
#NXTLVL #FirstMoments #UndergroundCulture #10YearsInMotion`,
        likes: '2,920'
      },
      {
        id: 'fx-p03',
        gridPosition: 3,
        role: 'X PATH (Top-Right)',
        pillar: '03 THE EVOLUTION',
        pillarColor: '#4076E6',
        bg: '#FFFFFF',
        textColor: '#000000',
        headline: '10 YEARS. THOUSANDS OF MOMENTS.',
        subheadline: 'THE EVOLUTION // 2016–2024',
        motif: 'flowing-x-tr',
        cropShape: 'flowing-x-p03',
        image: '/assets/photos/darkwoods_2.jpg',
        isPlaceholder: true,
        placeholderTag: 'TIMELINE & EVOLUTION',
        placeholderDesc: 'Temporary placeholder: First forest stage construction / evolution',
        caption: `10 YEARS. THOUSANDS OF MOMENTS.
Growth was never about getting bigger. It was about diving deeper into sound, lighting architecture, and emotional resonance.
A decade of continuous movement.
#NXTLVL #TheEvolution #10YearsInMotion #SoundArchitecture`,
        likes: '4,150'
      },
      {
        id: 'fx-p04',
        gridPosition: 4,
        role: 'SUPPORT',
        pillar: '04 THE PEOPLE',
        pillarColor: '#4076E6',
        bg: '#FFFFFF',
        textColor: '#000000',
        headline: 'BUILT BY PEOPLE. POWERED BY CONNECTIONS.',
        subheadline: 'THE COLLECTIVE // ARTISANS & SELECTORS',
        motif: 'flowing-x-support-nodes',
        cropShape: 'flowing-x-p04',
        image: '/assets/photos/nxt_level_82038233_10221311332634836_4948017794911305728_o.jpg',
        isPlaceholder: true,
        placeholderTag: 'ARTIST & CREW PORTRAITS',
        placeholderDesc: 'Temporary placeholder: Portrait of Mauritian selector / artisan',
        caption: `BUILT BY PEOPLE. POWERED BY CONNECTIONS.
NXT LVL is not a company. It is a guild of creators, technicians, selectors, and beautiful souls who believe Mauritius can produce world-class culture.
#NXTLVL #ThePeople #MyceliumNetwork #MauritiusCreators`,
        likes: '3,480'
      },
      {
        id: 'fx-p05',
        gridPosition: 5,
        role: 'X PATH (Center Anchor)',
        pillar: '05 THE ANNIVERSARY',
        pillarColor: '#D1211E',
        bg: '#FFFFFF',
        textColor: '#000000',
        headline: '10 YEARS IN MOTION.',
        subheadline: 'ONE JOURNEY. COUNTLESS CONNECTIONS.',
        motif: 'flowing-x-center',
        cropShape: 'flowing-x-p05',
        image: '/assets/brand/nxt-character-logo.png',
        isPlaceholder: true,
        placeholderTag: 'CENTRAL 10Y SYMBOL',
        placeholderDesc: 'Temporary placeholder: Centered NXT LVL character logo with radiating crown',
        caption: `10 YEARS IN MOTION.
One journey. Countless connections. A new chapter ahead.
Today marks the center of our 10-year retrospective. To everyone who danced with us, built with us, and believed in this vision: this anniversary is yours.
#NXTLVL #10YearsInMotion #Anniversary #CentralAnchor #EscapeTheOrdinary`,
        likes: '9,850'
      },
      {
        id: 'fx-p06',
        gridPosition: 6,
        role: 'SUPPORT',
        pillar: '06 THE EXPERIENCES',
        pillarColor: '#4076E6',
        bg: '#FFFFFF',
        textColor: '#000000',
        headline: 'CREATING MOMENTS THAT CONNECT.',
        subheadline: 'SIGNATURE PRODUCTIONS',
        motif: 'flowing-x-support-bubble',
        cropShape: 'flowing-x-p06',
        image: '/assets/brand/nxt-crowd-stage.png',
        isPlaceholder: true,
        placeholderTag: 'SIGNATURE EVENTS',
        placeholderDesc: 'Temporary placeholder: Crowd hands raised under illuminated stage canopy',
        caption: `CREATING MOMENTS THAT CONNECT.
From the mystical trees of Chamarel to turquoise coastal catamarans, we transform spaces into sensory sanctuaries.
Moments that become indelible memories.
#NXTLVL #TheExperiences #SensoryArchitecture #Mauritius`,
        likes: '4,220'
      },
      {
        id: 'fx-p07',
        gridPosition: 7,
        role: 'X PATH (Bottom-Left)',
        pillar: '07 THE CONNECTIONS',
        pillarColor: '#D1211E',
        bg: '#FFFFFF',
        textColor: '#000000',
        headline: 'STRONGER TOGETHER.',
        subheadline: 'COMMUNITY & TRUST',
        motif: 'flowing-x-bl',
        cropShape: 'flowing-x-p07',
        image: '/assets/photos/nxt_level_imp.jpg',
        isPlaceholder: true,
        placeholderTag: 'COMMUNITY & BRASS',
        placeholderDesc: 'Temporary placeholder: Live musician / community connection',
        caption: `STRONGER TOGETHER.
Every sound system tuned, every stage erected, every beat dropped is an act of trust between people.
10 years of authentic connection.
#NXTLVL #StrongerTogether #Community #10YearsInMotion`,
        likes: '3,610'
      },
      {
        id: 'fx-p08',
        gridPosition: 8,
        role: 'SUPPORT',
        pillar: '08 THE MILESTONES',
        pillarColor: '#4076E6',
        bg: '#FFFFFF',
        textColor: '#000000',
        headline: 'A DECADE OF MOVEMENT.',
        subheadline: '450+ PRODUCTIONS • 85K+ SOULS',
        motif: 'flowing-x-support-stats',
        cropShape: 'flowing-x-p08',
        image: '/assets/photos/darkwoods_3.jpg',
        isPlaceholder: true,
        placeholderTag: 'MILESTONE STATS',
        placeholderDesc: 'Temporary placeholder: Heritage stone vault architectural setup',
        caption: `A DECADE OF MOVEMENT.
10 Years. 450+ Turnkey Events. 85,000+ Beautiful Souls Moved.
These numbers represent heartbeats, smiles, and stories that will echo for decades.
#NXTLVL #ADecadeOfMovement #Milestones #10YearsInMotion`,
        likes: '3,890'
      },
      {
        id: 'fx-p09',
        gridPosition: 9,
        role: 'X PATH (Bottom-Right)',
        pillar: '09 THE FUTURE',
        pillarColor: '#4076E6',
        bg: '#FFFFFF',
        textColor: '#000000',
        headline: 'THE STORY CONTINUES.',
        subheadline: 'A NEW CHAPTER AHEAD // JAN 2026',
        motif: 'flowing-x-br',
        cropShape: 'flowing-x-p09',
        image: '/assets/photos/nxt_level_81514864_10221311333314853_6286808549032984576_o.jpg',
        isPlaceholder: true,
        placeholderTag: 'THE FUTURE TEASER',
        placeholderDesc: 'Temporary placeholder: Emerging crowd silhouette looking toward sunrise',
        caption: `THE STORY CONTINUES.
Ten years was merely the prologue.
This January, a new chapter unfolds. More than events. A network of possibilities.
Stay close.
#NXTLVL #TheStoryContinues #January2026 #EscapeTheOrdinary`,
        likes: '6,490'
      }
    ]
  },

  // =========================================================================
  // CONCEPT 02 — THE RADIATING X
  // Creative Direction: ENERGY / MOVEMENT / IMPACT
  // Built around the circular eye and radiating crown spikes radiating diagonally
  // =========================================================================
  {
    id: 'grid-x-radiating',
    number: 'X-02',
    name: 'Concept 02 — The Radiating X',
    shortName: 'The Radiating X',
    subtitle: 'Energy • Movement • Impact — Built around the Circular Eye & Radiating Spikes',
    vibe: 'Pure white canvas, kinetic radiating spikes, concentric eye aperture, bold red energy bursts',
    palette: ['#FFFFFF', '#D1211E', '#4076E6', '#000000'],
    dominantColor: '#FFFFFF',
    accentColor: '#D1211E',
    typographyStyle: 'MADE TOMMY CONDENSED (Headlines) + MONUMENT EXTENDED (Caps)',
    campaignType: '10y-radiating-x',
    rationale: "Concept 02 builds the 3×3 anniversary X around the signature circular eye and radiating spike crown of the NXT LVL emblem. With a dominant clean white canvas, the central tile (Post 05) serves as the energetic epicenter where the iconic concentric eye target radiates dynamic diagonal red and blue spike bursts into tiles 01, 03, 07, and 09. The four diagonal arms pulse with layered rounded forms and kinetic negative space, creating an unmistakable X that feels like raw sonic frequency expanding across the feed.",
    keyElements: [
      'Circular eye and radiating crown spikes as the foundational geometric source',
      'Dominant crisp white background (#FFFFFF) with high-contrast red & blue energy pulses',
      'Dynamic diagonal waves extending outward from Post 05 into all 4 corners',
      'Central tile acts as the visual epicenter with the iconic eye target and "10 YEARS IN MOTION"',
      'All 9 posts maintain the 10-year retrospective story framework with clearly marked placeholders',
      'Zero public mentions of the private rave: purely celebrating a decade of community impact'
    ],
    posts: [
      {
        id: 'rx-p01',
        gridPosition: 1,
        role: 'X PATH (Top-Left)',
        pillar: '01 THE BEGINNING',
        pillarColor: '#D1211E',
        bg: '#FFFFFF',
        textColor: '#000000',
        headline: '10 YEARS IN THE MAKING.',
        subheadline: 'THE SPARK // 2014 ORIGINS',
        motif: 'radiating-x-tl',
        cropShape: 'radiating-x-p01',
        image: '/assets/photos/darkwoods_1.jpg',
        isPlaceholder: true,
        placeholderTag: 'EARLY EVENT ARCHIVE',
        placeholderDesc: 'Temporary placeholder: Early warehouse gathering / initial sound setup',
        caption: `10 YEARS IN THE MAKING.
Ten years ago, a spark was ignited. A commitment to build cultural moments that refuse to compromise.
The Radiating X launches here.
#NXTLVL #10YearsInMotion #TheBeginning #RadiatingEnergy #Mauritius`,
        likes: '3,920'
      },
      {
        id: 'rx-p02',
        gridPosition: 2,
        role: 'SUPPORT',
        pillar: '02 THE FIRST MOMENTS',
        pillarColor: '#4076E6',
        bg: '#FFFFFF',
        textColor: '#000000',
        headline: 'IT ALL STARTED SOMEWHERE.',
        subheadline: 'INTIMATE EARLY SESSIONS',
        motif: 'radiating-x-support-rays',
        cropShape: 'radiating-x-p02',
        image: '/assets/photos/nxt_level_18254459_1504199362926543_1146798206_n.jpg',
        isPlaceholder: true,
        placeholderTag: 'FIRST VENUES & FLYERS',
        placeholderDesc: 'Temporary placeholder: Intimate crowd / borrowed sound rig photo',
        caption: `IT ALL STARTED SOMEWHERE.
Every movement begins with a few believers in an empty room.
Looking back at our first flyers, first speakers, and the friends who never stopped dancing.
#NXTLVL #FirstMoments #10YearsInMotion #MauritiusCulture`,
        likes: '3,110'
      },
      {
        id: 'rx-p03',
        gridPosition: 3,
        role: 'X PATH (Top-Right)',
        pillar: '03 THE EVOLUTION',
        pillarColor: '#D1211E',
        bg: '#FFFFFF',
        textColor: '#000000',
        headline: '10 YEARS. THOUSANDS OF MOMENTS.',
        subheadline: 'GROWTH & SOUND ARCHITECTURE',
        motif: 'radiating-x-tr',
        cropShape: 'radiating-x-p03',
        image: '/assets/photos/darkwoods_2.jpg',
        isPlaceholder: true,
        placeholderTag: 'TIMELINE & EVOLUTION',
        placeholderDesc: 'Temporary placeholder: First forest stage construction / evolution',
        caption: `10 YEARS. THOUSANDS OF MOMENTS.
From underground sessions to monumental native forest festivals.
Each chapter radiated further into the cultural fabric of our island.
#NXTLVL #TheEvolution #SoundArchitecture #10YearsInMotion`,
        likes: '4,310'
      },
      {
        id: 'rx-p04',
        gridPosition: 4,
        role: 'SUPPORT',
        pillar: '04 THE PEOPLE',
        pillarColor: '#D1211E',
        bg: '#FFFFFF',
        textColor: '#000000',
        headline: 'BUILT BY PEOPLE. POWERED BY CONNECTIONS.',
        subheadline: 'THE ARTISANS BEHIND THE MAGIC',
        motif: 'radiating-x-support-circle',
        cropShape: 'radiating-x-p04',
        image: '/assets/photos/nxt_level_82038233_10221311332634836_4948017794911305728_o.jpg',
        isPlaceholder: true,
        placeholderTag: 'ARTIST & CREW PORTRAITS',
        placeholderDesc: 'Temporary placeholder: Portrait of Mauritian selector / artisan',
        caption: `BUILT BY PEOPLE. POWERED BY CONNECTIONS.
The heartbeat of NXT LVL is human. Our resident selectors, engineers, visual artists, and carpenters who build with passion.
#NXTLVL #ThePeople #MyceliumCollective #Mauritius`,
        likes: '3,650'
      },
      {
        id: 'rx-p05',
        gridPosition: 5,
        role: 'X PATH (Center Epicenter)',
        pillar: '05 THE ANNIVERSARY',
        pillarColor: '#D1211E',
        bg: '#FFFFFF',
        textColor: '#000000',
        headline: '10 YEARS IN MOTION.',
        subheadline: 'THE EPINCENTER // 2014–2024',
        motif: 'radiating-x-center',
        cropShape: 'radiating-x-p05',
        image: '/assets/brand/nxt-character-logo.png',
        isPlaceholder: true,
        placeholderTag: 'CENTRAL 10Y SYMBOL',
        placeholderDesc: 'Temporary placeholder: Concentric eye and radiating spikes crown',
        caption: `10 YEARS IN MOTION.
The center of our 10-year celebration.
A decade of music, creativity, and unforgettable connections across Mauritius.
The energy pulses forward.
#NXTLVL #10YearsInMotion #AnniversaryEpicenter #RadiatingX #EscapeTheOrdinary`,
        likes: '10,420'
      },
      {
        id: 'rx-p06',
        gridPosition: 6,
        role: 'SUPPORT',
        pillar: '06 THE EXPERIENCES',
        pillarColor: '#4076E6',
        bg: '#FFFFFF',
        textColor: '#000000',
        headline: 'CREATING MOMENTS THAT CONNECT.',
        subheadline: 'SENSORY IMMERSION',
        motif: 'radiating-x-support-rays',
        cropShape: 'radiating-x-p06',
        image: '/assets/brand/nxt-crowd-stage.png',
        isPlaceholder: true,
        placeholderTag: 'SIGNATURE EVENTS',
        placeholderDesc: 'Temporary placeholder: Crowd hands raised under illuminated stage canopy',
        caption: `CREATING MOMENTS THAT CONNECT.
Sensory architecture that takes your breath away.
When the music, the lighting, and the setting align into pure euphoria.
#NXTLVL #TheExperiences #SensoryArchitecture #MauritiusEvents`,
        likes: '4,480'
      },
      {
        id: 'rx-p07',
        gridPosition: 7,
        role: 'X PATH (Bottom-Left)',
        pillar: '07 THE CONNECTIONS',
        pillarColor: '#D1211E',
        bg: '#FFFFFF',
        textColor: '#000000',
        headline: 'STRONGER TOGETHER.',
        subheadline: 'TRUST & COMMUNITY BONDS',
        motif: 'radiating-x-bl',
        cropShape: 'radiating-x-p07',
        image: '/assets/photos/nxt_level_imp.jpg',
        isPlaceholder: true,
        placeholderTag: 'COMMUNITY & BRASS',
        placeholderDesc: 'Temporary placeholder: Live musician / community connection',
        caption: `STRONGER TOGETHER.
We don’t just host events. We weave communities.
Thank you to every partner and beautiful soul who helped us carry the flame.
#NXTLVL #StrongerTogether #Community #10YearsInMotion`,
        likes: '3,780'
      },
      {
        id: 'rx-p08',
        gridPosition: 8,
        role: 'SUPPORT',
        pillar: '08 THE MILESTONES',
        pillarColor: '#4076E6',
        bg: '#FFFFFF',
        textColor: '#000000',
        headline: 'A DECADE OF MOVEMENT.',
        subheadline: 'THE NUMBERS THAT MATTER',
        motif: 'radiating-x-support-stats',
        cropShape: 'radiating-x-p08',
        image: '/assets/photos/darkwoods_3.jpg',
        isPlaceholder: true,
        placeholderTag: 'MILESTONE STATS',
        placeholderDesc: 'Temporary placeholder: Heritage stone vault architectural setup',
        caption: `A DECADE OF MOVEMENT.
10 years of pioneering electronic culture and bespoke experiential production.
The pulse never stops.
#NXTLVL #ADecadeOfMovement #10YearsInMotion #Milestones`,
        likes: '4,020'
      },
      {
        id: 'rx-p09',
        gridPosition: 9,
        role: 'X PATH (Bottom-Right)',
        pillar: '09 THE FUTURE',
        pillarColor: '#D1211E',
        bg: '#FFFFFF',
        textColor: '#000000',
        headline: 'THE STORY CONTINUES.',
        subheadline: 'THE HORIZON // JAN 2026',
        motif: 'radiating-x-br',
        cropShape: 'radiating-x-p09',
        image: '/assets/photos/nxt_level_81514864_10221311333314853_6286808549032984576_o.jpg',
        isPlaceholder: true,
        placeholderTag: 'THE FUTURE TEASER',
        placeholderDesc: 'Temporary placeholder: Emerging crowd silhouette looking toward sunrise',
        caption: `THE STORY CONTINUES.
The past ten years brought us here.
What lies ahead will redefine what an experiential network can be.
January 2026. Stay ready.
#NXTLVL #TheStoryContinues #NextChapter #January2026 #EscapeTheOrdinary`,
        likes: '7,150'
      }
    ]
  },

  // =========================================================================
  // CONCEPT 03 — THE CONNECTED X
  // Creative Direction: ECOSYSTEM / CONNECTION / EVOLUTION
  // Built using interconnected organic wavy paths and circular network nodes
  // =========================================================================
  {
    id: 'grid-x-connected',
    number: 'X-03',
    name: 'Concept 03 — The Connected X',
    shortName: 'The Connected X',
    subtitle: 'Ecosystem • Connection • Evolution — Interconnected Organic Paths & Nodes',
    vibe: 'Crisp white canvas, fluid cobalt & poppy node paths, circular photo apertures, network ecosystem',
    palette: ['#FFFFFF', '#4076E6', '#D1211E', '#000000'],
    dominantColor: '#FFFFFF',
    accentColor: '#4076E6',
    typographyStyle: 'MADE TOMMY CONDENSED (Headlines) + MONUMENT EXTENDED (Caps)',
    campaignType: '10y-connected-x',
    rationale: "Concept 03 expresses the 10-year anniversary through an interconnected organic network inspired by the Mycélium creative ecosystem. Against a dominant white background, fluid blue and red pathways thread through circular photo apertures and node intersections across the five diagonal X tiles. The composition reflects how independent artists, technicians, and community members converged over 10 years to form an unstoppable cultural movement. It subtly previews the January rebranding positioning ('A Network of Possibilities') with sophistication and artistic credibility.",
    keyElements: [
      'Interconnected organic paths and circular nodes forming an editorial X',
      'Dominant crisp white background (#FFFFFF) with vibrant red and blue network lines',
      'Circular photo apertures showcasing archive moments framed by organic node lines',
      'Central Post 05 node uniting all four diagonal pathways with "10 YEARS IN MOTION"',
      'Subtle teaser of January’s "Network of Possibilities" positioning without early reveal',
      'Full compliance with the private rave rule: zero social media advertising of private NYE gathering'
    ],
    posts: [
      {
        id: 'cx-p01',
        gridPosition: 1,
        role: 'X PATH (Top-Left)',
        pillar: '01 THE BEGINNING',
        pillarColor: '#4076E6',
        bg: '#FFFFFF',
        textColor: '#000000',
        headline: '10 YEARS IN THE MAKING.',
        subheadline: 'NODE 01 // THE FIRST SPARK',
        motif: 'connected-x-tl',
        cropShape: 'connected-x-p01',
        image: '/assets/photos/darkwoods_1.jpg',
        isPlaceholder: true,
        placeholderTag: 'EARLY EVENT ARCHIVE',
        placeholderDesc: 'Temporary placeholder: Early warehouse gathering / initial sound setup',
        caption: `10 YEARS IN THE MAKING.
Ten years ago, the first node connected.
A collective of music lovers in Mauritius coming together to build something that didn’t exist yet.
The Connected X starts here.
#NXTLVL #10YearsInMotion #TheBeginning #NetworkOfCulture #Mauritius`,
        likes: '3,750'
      },
      {
        id: 'cx-p02',
        gridPosition: 2,
        role: 'SUPPORT',
        pillar: '02 THE FIRST MOMENTS',
        pillarColor: '#D1211E',
        bg: '#FFFFFF',
        textColor: '#000000',
        headline: 'IT ALL STARTED SOMEWHERE.',
        subheadline: 'NODE 02 // ARCHIVE SPACES',
        motif: 'connected-x-support',
        cropShape: 'connected-x-p02',
        image: '/assets/photos/nxt_level_18254459_1504199362926543_1146798206_n.jpg',
        isPlaceholder: true,
        placeholderTag: 'FIRST VENUES & FLYERS',
        placeholderDesc: 'Temporary placeholder: Intimate crowd / borrowed sound rig photo',
        caption: `IT ALL STARTED SOMEWHERE.
Unpolished, genuine, and overflowing with passion.
Our first venues were small, but the connection between people was monumental.
#NXTLVL #FirstMoments #CommunityRoots #10YearsInMotion`,
        likes: '3,050'
      },
      {
        id: 'cx-p03',
        gridPosition: 3,
        role: 'X PATH (Top-Right)',
        pillar: '03 THE EVOLUTION',
        pillarColor: '#4076E6',
        bg: '#FFFFFF',
        textColor: '#000000',
        headline: '10 YEARS. THOUSANDS OF MOMENTS.',
        subheadline: 'NODE 03 // SCALING THE NETWORK',
        motif: 'connected-x-tr',
        cropShape: 'connected-x-p03',
        image: '/assets/photos/darkwoods_2.jpg',
        isPlaceholder: true,
        placeholderTag: 'TIMELINE & EVOLUTION',
        placeholderDesc: 'Temporary placeholder: First forest stage construction / evolution',
        caption: `10 YEARS. THOUSANDS OF MOMENTS.
As the years moved forward, more nodes joined our frequency.
More selectors. More scenographers. More unforgettable gatherings under the stars.
#NXTLVL #TheEvolution #ExpandingNetwork #10YearsInMotion`,
        likes: '4,280'
      },
      {
        id: 'cx-p04',
        gridPosition: 4,
        role: 'SUPPORT',
        pillar: '04 THE PEOPLE',
        pillarColor: '#4076E6',
        bg: '#FFFFFF',
        textColor: '#000000',
        headline: 'BUILT BY PEOPLE. POWERED BY CONNECTIONS.',
        subheadline: 'NODE 04 // THE HUMAN GUILD',
        motif: 'connected-x-support',
        cropShape: 'connected-x-p04',
        image: '/assets/photos/nxt_level_82038233_10221311332634836_4948017794911305728_o.jpg',
        isPlaceholder: true,
        placeholderTag: 'ARTIST & CREW PORTRAITS',
        placeholderDesc: 'Temporary placeholder: Portrait of Mauritian selector / artisan',
        caption: `BUILT BY PEOPLE. POWERED BY CONNECTIONS.
A living network is only as strong as the people who breathe life into it.
Saluting the creators who bring vision, sound, and soul to every project.
#NXTLVL #ThePeople #MyceliumCollective #MauritiusCulture`,
        likes: '3,520'
      },
      {
        id: 'cx-p05',
        gridPosition: 5,
        role: 'X PATH (Center Nexus)',
        pillar: '05 THE ANNIVERSARY',
        pillarColor: '#D1211E',
        bg: '#FFFFFF',
        textColor: '#000000',
        headline: '10 YEARS IN MOTION.',
        subheadline: 'THE NEXUS // 2014–2024',
        motif: 'connected-x-center',
        cropShape: 'connected-x-p05',
        image: '/assets/brand/nxt-character-logo.png',
        isPlaceholder: true,
        placeholderTag: 'CENTRAL 10Y SYMBOL',
        placeholderDesc: 'Temporary placeholder: Central node nexus with character mark',
        caption: `10 YEARS IN MOTION.
The nexus where all paths meet.
Ten years of experiences, connections, people, and memories.
One journey. Countless connections. A new chapter ahead.
#NXTLVL #10YearsInMotion #AnniversaryNexus #ConnectedX #EscapeTheOrdinary`,
        likes: '11,200'
      },
      {
        id: 'cx-p06',
        gridPosition: 6,
        role: 'SUPPORT',
        pillar: '06 THE EXPERIENCES',
        pillarColor: '#4076E6',
        bg: '#FFFFFF',
        textColor: '#000000',
        headline: 'CREATING MOMENTS THAT CONNECT.',
        subheadline: 'NODE 06 // SHARED RESONANCE',
        motif: 'connected-x-support',
        cropShape: 'connected-x-p06',
        image: '/assets/brand/nxt-crowd-stage.png',
        isPlaceholder: true,
        placeholderTag: 'SIGNATURE EVENTS',
        placeholderDesc: 'Temporary placeholder: Crowd hands raised under illuminated stage canopy',
        caption: `CREATING MOMENTS THAT CONNECT.
The music drops. The lights swell. Thousands of eyes meet.
In that exact second, we are completely connected.
#NXTLVL #TheExperiences #SharedEnergy #EscapeTheOrdinary`,
        likes: '4,390'
      },
      {
        id: 'cx-p07',
        gridPosition: 7,
        role: 'X PATH (Bottom-Left)',
        pillar: '07 THE CONNECTIONS',
        pillarColor: '#4076E6',
        bg: '#FFFFFF',
        textColor: '#000000',
        headline: 'STRONGER TOGETHER.',
        subheadline: 'NODE 07 // THE COMMUNITY ECOSYSTEM',
        motif: 'connected-x-bl',
        cropShape: 'connected-x-p07',
        image: '/assets/photos/nxt_level_imp.jpg',
        isPlaceholder: true,
        placeholderTag: 'COMMUNITY & BRASS',
        placeholderDesc: 'Temporary placeholder: Live musician / community connection',
        caption: `STRONGER TOGETHER.
The true wealth of NXT LVL is our community.
10 years of building trust, cultivating local talent, and celebrating our island.
#NXTLVL #StrongerTogether #Community #10YearsInMotion`,
        likes: '3,810'
      },
      {
        id: 'cx-p08',
        gridPosition: 8,
        role: 'SUPPORT',
        pillar: '08 THE MILESTONES',
        pillarColor: '#D1211E',
        bg: '#FFFFFF',
        textColor: '#000000',
        headline: 'A DECADE OF MOVEMENT.',
        subheadline: 'NODE 08 // CUMULATIVE IMPACT',
        motif: 'connected-x-support',
        cropShape: 'connected-x-p08',
        image: '/assets/photos/darkwoods_3.jpg',
        isPlaceholder: true,
        placeholderTag: 'MILESTONE STATS',
        placeholderDesc: 'Temporary placeholder: Heritage stone vault architectural setup',
        caption: `A DECADE OF MOVEMENT.
10 years of milestones.
450+ productions, 85,000+ souls, 120+ collective collaborators.
A living network in perpetual motion.
#NXTLVL #ADecadeOfMovement #Milestones #10YearsInMotion`,
        likes: '4,100'
      },
      {
        id: 'cx-p09',
        gridPosition: 9,
        role: 'X PATH (Bottom-Right)',
        pillar: '09 THE FUTURE',
        pillarColor: '#4076E6',
        bg: '#FFFFFF',
        textColor: '#000000',
        headline: 'THE STORY CONTINUES.',
        subheadline: 'NODE 09 // A NEW CHAPTER AHEAD',
        motif: 'connected-x-br',
        cropShape: 'connected-x-p09',
        image: '/assets/photos/nxt_level_81514864_10221311333314853_6286808549032984576_o.jpg',
        isPlaceholder: true,
        placeholderTag: 'THE FUTURE TEASER',
        placeholderDesc: 'Temporary placeholder: Emerging crowd silhouette looking toward sunrise',
        caption: `THE STORY CONTINUES.
Ten years was only the foundation of what’s possible.
This January, the network expands.
More than events. A network of possibilities.
#NXTLVL #TheStoryContinues #January2026 #NetworkOfPossibilities`,
        likes: '7,380'
      }
    ]
  }
];

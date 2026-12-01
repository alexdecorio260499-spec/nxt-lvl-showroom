// =========================================================================
// NXT LVL — THREE NEW IMAGE-LED 3×3 'X' ANNIVERSARY CAMPAIGNS (V2)
// Addresses & Fixes Prior Constraints:
// 1. Authoritative Single Source of Truth: Every post has one pre-rendered
//    1080x1080 PNG master artwork (`tileImage`) reused identically across
//    Comparison View, Phone Preview, 3x3 Flat Board, and Expanded Modal.
// 2. Image-First Storytelling: 65-75%+ of each tile showcases authentic
//    documentary & event placeholder photography across 9 story chapters.
// 3. Strong Color & Logo Integration: Vivid Cobalt Blue (#4076E6) and
//    Poppy Red (#D1211E) along the 5 X-path tiles + logo wavy arms,
//    concentric optical eye, radiating crown spikes & Mycélium nodes.
//    Black is NEVER the dominant color in any post.
// 4. Compliance:
//    - Post 08 ("A DECADE OF MOVEMENT.") avoids invented dates/stats.
//    - Post 09 ("THE STORY CONTINUES.") avoids premature January reveal.
//    - Strictly private rave policy: zero public NYE rave promotion.
//    - Placeholder photos clearly identified in UI metadata without distracting
//      watermarks stamped over the artwork.
// =========================================================================

export const IMAGE_LED_X_CAMPAIGNS_DATA = [
  // =========================================================================
  // CONCEPT 01 — THE LIVING ARCHIVE
  // Creative Direction: DOCUMENTARY / EDITORIAL / HUMAN
  // =========================================================================
  {
    id: 'grid-v2-living-archive',
    number: 'IMG-01',
    name: 'The Living Archive',
    shortName: 'Living Archive',
    subtitle: 'Documentary • Editorial • Human — Undulating Ribbons Across 10 Years of Film Archive',
    vibe: '35mm documentary photography (~75% frame), undulating mascot-arm red & blue waves',
    palette: ['#4076E6', '#D1211E', '#FFFFFF', '#000000'],
    dominantColor: '#4076E6',
    accentColor: '#D1211E',
    typographyStyle: 'MADE TOMMY CONDENSED + MONUMENT EXTENDED',
    campaignType: 'image-led-x-v2',
    isImageLedV2: true,
    boardImage: '/assets/instagram/v2/living_archive/board_preview.png',
    rationale: "Conceived as a visual documentary of NXT LVL's 10-year journey. Large, uncrowded 35mm documentary frames fill ~75% of every tile—depicting raw setup nights, early club rooms, twilight soundchecks, backstage crew camaraderie, and open horizons. Two continuous undulating organic ribbons inspired directly by the NXT LVL mascot's raised wavy arms weave across tiles 01, 03, 05, 07, and 09 in vivid Cobalt Blue and Poppy Red, culminating in an open concentric optical eye at Post 05.",
    keyElements: [
      'Large documentary photography & contact-sheet collages dominating 70–78% of each post',
      'Two continuous wavy mascot-arm ribbons in Cobalt Blue (#4076E6) and Poppy Red (#D1211E) weaving smoothly around subjects',
      'Open Concentric Eye Centerpiece at Post 05 revealing euphoric crowd photography inside the iris',
      'Expressive supporting tiles (02, 04, 06, 08) pairing warm museum paper tones with vibrant Red/Blue crescents & vertical film reels',
      'Zero heavy black backgrounds or distracting archive watermarks inside artworks',
      'Authoritative 1080×1080 single-source-of-truth PNG assets shared across all preview modes'
    ],
    posts: [
      {
        id: 'v2-la-p01',
        gridPosition: 1,
        role: 'X PATH (Top-Left)',
        pillar: '01 THE BEGINNING',
        pillarColor: '#4076E6',
        bg: '#EDF2FC',
        textColor: '#000000',
        headline: '10 YEARS IN THE MAKING.',
        subheadline: 'FOUNDING NIGHTS • RAW ROOTS',
        tileImage: '/assets/instagram/v2/living_archive/p01.png',
        image: '/assets/placeholders/ch01_living_archive.jpg',
        isPlaceholder: true,
        placeholderTag: 'PLACEHOLDER // CHAPTER 01: FOUNDING STUDIO SETUP',
        placeholderDesc: 'Replaceable documentary placeholder: Early creators setting up analog audio gear and XLR cabling under worklight.',
        caption: `10 YEARS IN THE MAKING.

Long before festival stages and island-wide ecosystems, NXT LVL began in modest concrete spaces with coiled cables, borrowed gear, and a refusal to accept the ordinary.

Looking back at where it all started.

#NXTLVL #10YearsInMotion #10YearsInTheMaking #WhereItStarted`,
        likes: '6,840'
      },
      {
        id: 'v2-la-p02',
        gridPosition: 2,
        role: 'SUPPORT',
        pillar: '02 THE FIRST MOMENTS',
        pillarColor: '#D1211E',
        bg: '#FAF8F5',
        textColor: '#000000',
        headline: 'IT ALL STARTED SOMEWHERE.',
        subheadline: 'EARLY UNDERGROUND ROOMS & VINYL ARCHIVES',
        tileImage: '/assets/instagram/v2/living_archive/p02.png',
        image: '/assets/placeholders/ch02_living_archive.jpg',
        secondaryImage: '/assets/placeholders/extra_collage_2.jpg',
        isPlaceholder: true,
        placeholderTag: 'PLACEHOLDER // CHAPTER 02: FIRST ROOMS & VINYL CRATES',
        placeholderDesc: 'Replaceable documentary placeholder diptych: Underground room dancefloor paired with crate-digging archival frame.',
        caption: `IT ALL STARTED SOMEWHERE.

Sweaty basement walls, hand-carried records, and raw uncompromised sound systems. Every gathering taught us what brings people truly close together.

#NXTLVL #ItAllStartedSomewhere #FirstMoments #10YearsInMotion`,
        likes: '4,910'
      },
      {
        id: 'v2-la-p03',
        gridPosition: 3,
        role: 'X PATH (Top-Right)',
        pillar: '03 THE EVOLUTION',
        pillarColor: '#D1211E',
        bg: '#FFF0F0',
        textColor: '#000000',
        headline: '10 YEARS. THOUSANDS OF MOMENTS.',
        subheadline: 'SOUND ARCHITECTURE • EVOLUTION',
        tileImage: '/assets/instagram/v2/living_archive/p03.png',
        image: '/assets/placeholders/ch03_living_archive.jpg',
        secondaryImage: '/assets/placeholders/ch02_archive_room.jpg',
        isPlaceholder: true,
        placeholderTag: 'PLACEHOLDER // CHAPTER 03: THEN VS NOW STAGE EVOLUTION',
        placeholderDesc: 'Replaceable documentary placeholder: Open-air twilight pavilion canopy contrasted with an inset of an intimate early room.',
        caption: `10 YEARS. THOUSANDS OF MOMENTS.

From compact indoor gatherings to expansive twilight amphitheaters framed by trees and open skies. Growth was never just about size—it was about deepening every sensory moment.

#NXTLVL #10YearsInMotion #TheEvolution #ThousandsOfMoments`,
        likes: '7,230'
      },
      {
        id: 'v2-la-p04',
        gridPosition: 4,
        role: 'SUPPORT',
        pillar: '04 THE PEOPLE',
        pillarColor: '#D1211E',
        bg: '#FFFFFF',
        textColor: '#000000',
        headline: 'BUILT BY PEOPLE. POWERED BY CONNECTIONS.',
        subheadline: 'SELECTORS, ARTISANS & CREATORS',
        tileImage: '/assets/instagram/v2/living_archive/p04.png',
        image: '/assets/placeholders/ch04_living_archive.jpg',
        isPlaceholder: true,
        placeholderTag: 'PLACEHOLDER // CHAPTER 04: ARTIST & SELECTOR PORTRAIT',
        placeholderDesc: 'Replaceable documentary placeholder: Candid portrait of electronic music selector wearing headphones inside smoky booth.',
        caption: `BUILT BY PEOPLE. POWERED BY CONNECTIONS.

NXT LVL has always been defined by the humans inside the booth, behind the mixing desk, and across the floor. Grateful for every artist and collaborator on this road.

#NXTLVL #BuiltByPeople #PoweredByConnections #10YearsInMotion`,
        likes: '5,670'
      },
      {
        id: 'v2-la-p05',
        gridPosition: 5,
        role: 'X PATH (Centre Epicenter)',
        pillar: '05 THE ANNIVERSARY',
        pillarColor: '#4076E6',
        bg: '#FFFFFF',
        textColor: '#000000',
        headline: '10 YEARS IN MOTION.',
        subheadline: 'ONE JOURNEY. COUNTLESS CONNECTIONS.',
        tileImage: '/assets/instagram/v2/living_archive/p05.png',
        image: '/assets/placeholders/ch05_living_archive.jpg',
        isPlaceholder: true,
        placeholderTag: 'PLACEHOLDER // CHAPTER 05: COLLECTIVE CROWD EPICENTER',
        placeholderDesc: 'Replaceable documentary placeholder: View from behind booth looking over crowd with raised hands under sweeping stage light.',
        caption: `10 YEARS IN MOTION.

One journey. Countless connections. A new chapter ahead.

At the heart of these ten years stands one shared pulse—everyone who showed up, listened, created, and moved with us.

#NXTLVL #10YearsInMotion #Anniversary #OneJourney`,
        likes: '12,480'
      },
      {
        id: 'v2-la-p06',
        gridPosition: 6,
        role: 'SUPPORT',
        pillar: '06 THE EXPERIENCES',
        pillarColor: '#4076E6',
        bg: '#F3F6FC',
        textColor: '#000000',
        headline: 'CREATING MOMENTS THAT CONNECT.',
        subheadline: 'COASTAL & WILD EXPERIENCES',
        tileImage: '/assets/instagram/v2/living_archive/p06.png',
        image: '/assets/placeholders/ch06_living_archive.jpg',
        isPlaceholder: true,
        placeholderTag: 'PLACEHOLDER // CHAPTER 06: SUNSET COASTAL EXPERIENCE',
        placeholderDesc: 'Replaceable documentary placeholder: Sunlit coastal festival silhouettes gathering beneath dusk sky.',
        caption: `CREATING MOMENTS THAT CONNECT.

Creating spaces where music, atmosphere, and people align naturally—moments engineered to stay with you long after the lights fade.

#NXTLVL #CreatingMomentsThatConnect #TheExperiences #10YearsInMotion`,
        likes: '6,190'
      },
      {
        id: 'v2-la-p07',
        gridPosition: 7,
        role: 'X PATH (Bottom-Left)',
        pillar: '07 THE CONNECTIONS',
        pillarColor: '#D1211E',
        bg: '#FFF0F0',
        textColor: '#000000',
        headline: 'STRONGER TOGETHER.',
        subheadline: 'PARTNERS • ARTISTS • COLLECTIVE',
        tileImage: '/assets/instagram/v2/living_archive/p07.png',
        image: '/assets/placeholders/ch07_living_archive.jpg',
        secondaryImage: '/assets/placeholders/ch02_loft_crowd.jpg',
        isPlaceholder: true,
        placeholderTag: 'PLACEHOLDER // CHAPTER 07: ARTISTS & COMMUNITY COLLABORATION',
        placeholderDesc: 'Replaceable documentary placeholder: Musicians and collaborators rehearsing side by side, paired with intimate booth scene.',
        caption: `STRONGER TOGETHER.

Real trust, real creative exchange, and real collaboration between musicians, designers, technicians, and partners built everything we stand on today.

#NXTLVL #StrongerTogether #10YearsInMotion #Collaborations`,
        likes: '5,940'
      },
      {
        id: 'v2-la-p08',
        gridPosition: 8,
        role: 'SUPPORT',
        pillar: '08 THE MILESTONES',
        pillarColor: '#4076E6',
        bg: '#F4F5F8',
        textColor: '#000000',
        headline: 'A DECADE OF MOVEMENT.',
        subheadline: 'SPACES TRANSFORMED • LEGACIES BUILT',
        tileImage: '/assets/instagram/v2/living_archive/p08.png',
        image: '/assets/placeholders/ch08_living_archive.jpg',
        secondaryImage: '/assets/placeholders/extra_performer_bw.jpg',
        isPlaceholder: true,
        placeholderTag: 'PLACEHOLDER // CHAPTER 08: VENUE & PERFORMANCE CONTACT SHEET',
        placeholderDesc: 'Replaceable documentary placeholder sequence: Heritage warehouse venue paired with live vocalist and live tactile mixing scenes.',
        caption: `A DECADE OF MOVEMENT.

Every transformed space, every live performance, and every late-night soundcheck became part of our shared story.

#NXTLVL #ADecadeOfMovement #Milestones #10YearsInMotion`,
        likes: '5,120'
      },
      {
        id: 'v2-la-p09',
        gridPosition: 9,
        role: 'X PATH (Bottom-Right)',
        pillar: '09 THE FUTURE',
        pillarColor: '#4076E6',
        bg: '#EDF2FC',
        textColor: '#000000',
        headline: 'THE STORY CONTINUES.',
        subheadline: 'NEXT CHAPTER AHEAD',
        tileImage: '/assets/instagram/v2/living_archive/p09.png',
        image: '/assets/placeholders/ch09_living_archive.jpg',
        isPlaceholder: true,
        placeholderTag: 'PLACEHOLDER // CHAPTER 09: OPEN DAWN HORIZON',
        placeholderDesc: 'Replaceable documentary placeholder: Poetic solitary figure looking out toward open coastal sunrise.',
        caption: `THE STORY CONTINUES.

Ten years in motion. Thank you for walking this journey alongside us—what comes next builds on everything we created together.

#NXTLVL #TheStoryContinues #10YearsInMotion #NextChapter`,
        likes: '8,450'
      }
    ]
  },

  // =========================================================================
  // CONCEPT 02 — THE COLOURFUL MOVEMENT
  // Creative Direction: BOLD / ENERGETIC / EXPRESSIVE
  // =========================================================================
  {
    id: 'grid-v2-colourful-movement',
    number: 'IMG-02',
    name: 'The Colourful Movement',
    shortName: 'Colourful Movement',
    subtitle: 'Bold • Energetic • Expressive — Saturated Blue/Red Color Blocking & Dynamic Photo Masks',
    vibe: 'Vibrant cobalt & poppy color fields, massive curved photo frames, mascot crown spikes',
    palette: ['#D1211E', '#4076E6', '#FFFFFF', '#000000'],
    dominantColor: '#D1211E',
    accentColor: '#4076E6',
    typographyStyle: 'MADE TOMMY CONDENSED + MONUMENT EXTENDED',
    campaignType: 'image-led-x-v2',
    isImageLedV2: true,
    boardImage: '/assets/instagram/v2/colourful_movement/board_preview.png',
    rationale: "The most vibrant, high-energy expression of NXT LVL's 10-year identity. Inspired directly by the bold primary color blocking of Slides 22 & 23, full Cobalt Blue (#4076E6) and Poppy Red (#D1211E) chromatic frames cradle oversized documentary photographs (~74% of every post) along the five X-path positions. Wavy corner confluence strokes link seamlessly into Post 05's concentric burst of stage crowd, radiating mascot crown spikes, and kinetic motion.",
    keyElements: [
      'Unmistakable high-saturation Cobalt Blue & Poppy Red color presence along the X',
      'Zero pale white empty cards—vibrant color washes paired with bold organic photo frames across all 9 tiles',
      'Mascot Radiating Crown Spikes punctuating musical performance (P04), poster roots (P02), and center epicenter (P05)',
      'Fluid corner confluence waves pouring Red into Blue seamlessly at the 4 center corners',
      'Strict zero-black-dominance enforcement across typography plates and backdrops',
      'Authoritative 1080×1080 PNG master files guaranteeing identical cross-view fidelity'
    ],
    posts: [
      {
        id: 'v2-cm-p01',
        gridPosition: 1,
        role: 'X PATH (Top-Left)',
        pillar: '01 THE BEGINNING',
        pillarColor: '#4076E6',
        bg: '#4076E6',
        textColor: '#000000',
        headline: '10 YEARS IN THE MAKING.',
        subheadline: 'VINYL, PATCH CORDS & LATE WORKLIGHTS',
        tileImage: '/assets/instagram/v2/colourful_movement/p01.png',
        image: '/assets/placeholders/ch01_colourful_movement.jpg',
        isPlaceholder: true,
        placeholderTag: 'PLACEHOLDER // CHAPTER 01: VINTAGE TURNTABLES & TAPE',
        placeholderDesc: 'Replaceable documentary placeholder: Candid top-down studio closeup of worn turntables, black vinyl sleeves, headphones & cables.',
        caption: `10 YEARS IN THE MAKING.

Gaffer tape, worn turntables, coiled cables, and an unwavering spark. Everything began with hands-on craft and a vision to push boundaries.

#NXTLVL #10YearsInTheMaking #10YearsInMotion #OriginStory`,
        likes: '7,120'
      },
      {
        id: 'v2-cm-p02',
        gridPosition: 2,
        role: 'SUPPORT',
        pillar: '02 THE FIRST MOMENTS',
        pillarColor: '#D1211E',
        bg: '#FFFFFF',
        textColor: '#000000',
        headline: 'IT ALL STARTED SOMEWHERE.',
        subheadline: 'STREET POSTERS & GRASSROOTS ENERGY',
        tileImage: '/assets/instagram/v2/colourful_movement/p02.png',
        image: '/assets/placeholders/ch02_colourful_movement.jpg',
        isPlaceholder: true,
        placeholderTag: 'PLACEHOLDER // CHAPTER 02: WHEATPASTING GEOMETRIC POSTERS',
        placeholderDesc: 'Replaceable documentary placeholder: Artist hands wheatpasting geometric primary-color silkscreen poster onto concrete wall.',
        caption: `IT ALL STARTED SOMEWHERE.

Paste buckets, silkscreen ink on concrete walls, and inviting our friends into spaces no one else had thought to activate.

#NXTLVL #ItAllStartedSomewhere #FirstMoments #StreetRoots`,
        likes: '5,380'
      },
      {
        id: 'v2-cm-p03',
        gridPosition: 3,
        role: 'X PATH (Top-Right)',
        pillar: '03 THE EVOLUTION',
        pillarColor: '#D1211E',
        bg: '#D1211E',
        textColor: '#000000',
        headline: '10 YEARS. THOUSANDS OF MOMENTS.',
        subheadline: 'MAIN STAGE LIGHTS & COLLECTIVE SCALE',
        tileImage: '/assets/instagram/v2/colourful_movement/p03.png',
        image: '/assets/placeholders/ch03_colourful_movement.jpg',
        isPlaceholder: true,
        placeholderTag: 'PLACEHOLDER // CHAPTER 03: NIGHT MAIN STAGE ATMOSPHERE',
        placeholderDesc: 'Replaceable documentary placeholder: Large concert audience looking up toward towering stage washed in cobalt & crimson lights.',
        caption: `10 YEARS. THOUSANDS OF MOMENTS.

Thousands of moments under soaring rigs and resonant sound waves—scaling our productions while holding tight to our independent spirit.

#NXTLVL #ThousandsOfMoments #10YearsInMotion #LiveCulture`,
        likes: '8,140'
      },
      {
        id: 'v2-cm-p04',
        gridPosition: 4,
        role: 'SUPPORT',
        pillar: '04 THE PEOPLE',
        pillarColor: '#4076E6',
        bg: '#EEF4FF',
        textColor: '#000000',
        headline: 'BUILT BY PEOPLE. POWERED BY CONNECTIONS.',
        subheadline: 'LIVE INSTRUMENTALISTS & ARTISTS',
        tileImage: '/assets/instagram/v2/colourful_movement/p04.png',
        image: '/assets/placeholders/ch04_colourful_movement.jpg',
        isPlaceholder: true,
        placeholderTag: 'PLACEHOLDER // CHAPTER 04: LIVE BRASS PERFORMER ON STAGE',
        placeholderDesc: 'Replaceable documentary placeholder: Expressive close-medium live shot of brass trumpeter performing under cobalt & red stage spill.',
        caption: `BUILT BY PEOPLE. POWERED BY CONNECTIONS.

Raw breath, brass, rhythm, and human emotion—saluting every performer and creative soul who poured heart into our stages.

#NXTLVL #BuiltByPeople #ThePeople #10YearsInMotion`,
        likes: '6,050'
      },
      {
        id: 'v2-cm-p05',
        gridPosition: 5,
        role: 'X PATH (Centre Epicenter)',
        pillar: '05 THE ANNIVERSARY',
        pillarColor: '#D1211E',
        bg: '#D1211E',
        textColor: '#000000',
        headline: '10 YEARS IN MOTION.',
        subheadline: 'A DECADE UNITED • COLOR & ENERGY',
        tileImage: '/assets/instagram/v2/colourful_movement/p05.png',
        image: '/assets/placeholders/ch05_colourful_movement.jpg',
        isPlaceholder: true,
        placeholderTag: 'PLACEHOLDER // CHAPTER 05: KINETIC CROWD CELEBRATION',
        placeholderDesc: 'Replaceable documentary placeholder: Energetic night crowd motion & silhouettes framed under vibrant blue/red spotlights.',
        caption: `10 YEARS IN MOTION.

A decade of unmistakable movement, electric connection, and creative courage across our island. Here is to the pulse that unites us all.

#NXTLVL #10YearsInMotion #TheColourfulMovement #Decade`,
        likes: '13,920'
      },
      {
        id: 'v2-cm-p06',
        gridPosition: 6,
        role: 'SUPPORT',
        pillar: '06 THE EXPERIENCES',
        pillarColor: '#D1211E',
        bg: '#FFF3F2',
        textColor: '#000000',
        headline: 'CREATING MOMENTS THAT CONNECT.',
        subheadline: 'ARCHITECTURAL LIGHT & ATMOSPHERE',
        tileImage: '/assets/instagram/v2/colourful_movement/p06.png',
        image: '/assets/placeholders/ch06_colourful_movement.jpg',
        isPlaceholder: true,
        placeholderTag: 'PLACEHOLDER // CHAPTER 06: ARCHITECTURAL STAGE LIGHT BEAMS',
        placeholderDesc: 'Replaceable documentary placeholder: Volumetric geometric triangular stage spotlights shining across dense crowd silhouette.',
        caption: `CREATING MOMENTS THAT CONNECT.

Crafting immersive sensory worlds where architecture, acoustics, and lighting converge into shared awe.

#NXTLVL #CreatingMomentsThatConnect #TheExperiences #10YearsInMotion`,
        likes: '6,480'
      },
      {
        id: 'v2-cm-p07',
        gridPosition: 7,
        role: 'X PATH (Bottom-Left)',
        pillar: '07 THE CONNECTIONS',
        pillarColor: '#D1211E',
        bg: '#D1211E',
        textColor: '#000000',
        headline: 'STRONGER TOGETHER.',
        subheadline: 'PRODUCTION RACKS & BACKSTAGE TRUST',
        tileImage: '/assets/instagram/v2/colourful_movement/p07.png',
        image: '/assets/placeholders/ch07_colourful_movement.jpg',
        isPlaceholder: true,
        placeholderTag: 'PLACEHOLDER // CHAPTER 07: BACKSTAGE ARENA PRODUCTION TECH',
        placeholderDesc: 'Replaceable documentary placeholder: Backstage audio technician nestled beside wired patch racks facing open arena.',
        caption: `STRONGER TOGETHER.

From pre-dawn technical cabling to live show callouts—every experience stands on the shoulders of tireless teamwork.

#NXTLVL #StrongerTogether #ProductionCrew #10YearsInMotion`,
        likes: '5,790'
      },
      {
        id: 'v2-cm-p08',
        gridPosition: 8,
        role: 'SUPPORT',
        pillar: '08 THE MILESTONES',
        pillarColor: '#4076E6',
        bg: '#EFF3FD',
        textColor: '#000000',
        headline: 'A DECADE OF MOVEMENT.',
        subheadline: 'SOUND, LIGHT & COLLECTIVE RHYTHM',
        tileImage: '/assets/instagram/v2/colourful_movement/p08.png',
        image: '/assets/placeholders/extra_collage_1.jpg',
        isPlaceholder: true,
        placeholderTag: 'PLACEHOLDER // CHAPTER 08: MIRRORBALL & BLUE BEAM CLIMAX',
        placeholderDesc: 'Replaceable documentary placeholder: Cobalt blue light beams radiating beneath suspended mirrorballs over dancing crowd.',
        caption: `A DECADE OF MOVEMENT.

Step by step, milestone after milestone—ten years defined by curiosity, boldness, and perpetual motion.

#NXTLVL #ADecadeOfMovement #Milestones #10YearsInMotion`,
        likes: '6,310'
      },
      {
        id: 'v2-cm-p09',
        gridPosition: 9,
        role: 'X PATH (Bottom-Right)',
        pillar: '09 THE FUTURE',
        pillarColor: '#4076E6',
        bg: '#4076E6',
        textColor: '#000000',
        headline: 'THE STORY CONTINUES.',
        subheadline: 'STEPPING TOWARD NEW FREQUENCIES',
        tileImage: '/assets/instagram/v2/colourful_movement/p09.png',
        image: '/assets/placeholders/ch09_colourful_movement.jpg',
        isPlaceholder: true,
        placeholderTag: 'PLACEHOLDER // CHAPTER 09: COBALT LIGHT INSTALLATION SILHOUETTE',
        placeholderDesc: 'Replaceable documentary placeholder: Contemporary silhouette framed before radiant cobalt blue architectural light installation.',
        caption: `THE STORY CONTINUES.

A new door opens soon. Forward with color, sound, and the creative collective that shaped ten unforgettable years.

#NXTLVL #TheStoryContinues #NextChapter #10YearsInMotion`,
        likes: '8,890'
      }
    ]
  },

  // =========================================================================
  // CONCEPT 03 — THE CONNECTED STORIES
  // Creative Direction: SOPHISTICATED / CONTEMPORARY / INTERCONNECTED
  // =========================================================================
  {
    id: 'grid-v2-connected-stories',
    number: 'IMG-03',
    name: 'The Connected Stories',
    shortName: 'Connected Stories',
    subtitle: 'Sophisticated • Contemporary • Interconnected — Paired Editorial Lenses & Braided X Nodes',
    vibe: 'Editorial arch windows paired with circular detail lenses & refined Blue/Red Mycelium paths',
    palette: ['#4076E6', '#D1211E', '#FFFFFF', '#000000'],
    dominantColor: '#FFFFFF',
    accentColor: '#4076E6',
    typographyStyle: 'MADE TOMMY CONDENSED + MONUMENT EXTENDED',
    campaignType: 'image-led-x-v2',
    isImageLedV2: true,
    boardImage: '/assets/instagram/v2/connected_stories/board_preview.png',
    rationale: "Presents NXT LVL's 10-year anniversary as an interconnected human story (previewing our Mycélium creative spirit without revealing January positioning). Arch-cropped documentary photos (~68-74% area) pair with linked circular vignette lenses, connected around clean margins by dual braided Cobalt Blue and Poppy Red pathways that weave harmoniously into the 800px circular crowd nexus at Post 05.",
    keyElements: [
      'Large architectural photo windows paired with linked circular detail lenses telling dual visual stories',
      'Braided Cobalt Blue (#4076E6) & Poppy Red (#D1211E) curved pathways gliding seamlessly along diagonal arches (zero face crossings)',
      'Post 05 Circular Communal Crowd Nexus framed inside logo-inspired Concentric Optical Eye rings',
      'Clean contemporary editorial gallery palette pairing saturated X anchors with warm stone/mist supporting cards',
      'Strict compliance: zero invented dates/achievements in P08 & zero premature January rebrand disclosure in P09',
      'Definitive 1080×1080 PNG master files used verbatim across Comparison View, Phone Mockup & Board Spread'
    ],
    posts: [
      {
        id: 'v2-cs-p01',
        gridPosition: 1,
        role: 'X PATH (Top-Left)',
        pillar: '01 THE BEGINNING',
        pillarColor: '#4076E6',
        bg: '#F7F8FC',
        textColor: '#000000',
        headline: '10 YEARS IN THE MAKING.',
        subheadline: 'NODE: ORIGINS // LOFT RIGGING',
        tileImage: '/assets/instagram/v2/connected_stories/p01.png',
        image: '/assets/placeholders/ch01_connected_stories.jpg',
        secondaryImage: '/assets/placeholders/ch02_loft_crowd.jpg',
        isPlaceholder: true,
        placeholderTag: 'PLACEHOLDER // CHAPTER 01: LOFT ORIGINS & FIRST GATHERING',
        placeholderDesc: 'Replaceable documentary placeholder: Wide industrial loft setup paired with circular early booth crowd lens.',
        caption: `10 YEARS IN THE MAKING.

Three friends, an open loft room, two speakers, and a shared curiosity about what creative nightlife in Mauritius could become.

#NXTLVL #10YearsInTheMaking #ConnectedStories #10YearsInMotion`,
        likes: '6,540'
      },
      {
        id: 'v2-cs-p02',
        gridPosition: 2,
        role: 'SUPPORT',
        pillar: '02 THE FIRST MOMENTS',
        pillarColor: '#D1211E',
        bg: '#FAF9F6',
        textColor: '#000000',
        headline: 'IT ALL STARTED SOMEWHERE.',
        subheadline: 'GRASSROOTS DANCEFLOORS WITHOUT BARRIERS',
        tileImage: '/assets/instagram/v2/connected_stories/p02.png',
        image: '/assets/placeholders/ch02_connected_stories.jpg',
        secondaryImage: '/assets/placeholders/ch02_archive_room.jpg',
        isPlaceholder: true,
        placeholderTag: 'PLACEHOLDER // CHAPTER 02: INTIMATE GRASSROOTS BOOTH',
        placeholderDesc: 'Replaceable documentary placeholder: Floor-level view from behind wooden booth onto close smiling crowd + linked cellar room.',
        caption: `IT ALL STARTED SOMEWHERE.

Before stages rose above the crowd, the booth sat eye-level in the center of the floor—where DJs, crew, and dancers moved as one room.

#NXTLVL #ItAllStartedSomewhere #FirstMoments #10YearsInMotion`,
        likes: '5,210'
      },
      {
        id: 'v2-cs-p03',
        gridPosition: 3,
        role: 'X PATH (Top-Right)',
        pillar: '03 THE EVOLUTION',
        pillarColor: '#D1211E',
        bg: '#FDF3F3',
        textColor: '#000000',
        headline: '10 YEARS. THOUSANDS OF MOMENTS.',
        subheadline: 'NODE: EVOLUTION // CRAFT & SCALE',
        tileImage: '/assets/instagram/v2/connected_stories/p03.png',
        image: '/assets/placeholders/ch03_connected_stories.jpg',
        secondaryImage: '/assets/placeholders/extra_studio_monitor.jpg',
        isPlaceholder: true,
        placeholderTag: 'PLACEHOLDER // CHAPTER 03: FOH SOUNDCHECK & STUDIO MONITORS',
        placeholderDesc: 'Replaceable documentary placeholder: Audio and lighting engineers tuning outdoor festival rig from FOH console.',
        caption: `10 YEARS. THOUSANDS OF MOMENTS.

Every leap forward came from mastering our craft behind the faders and lighting desks—scaling wonder without ever losing human warmth.

#NXTLVL #ThousandsOfMoments #ConnectedStories #10YearsInMotion`,
        likes: '6,890'
      },
      {
        id: 'v2-cs-p04',
        gridPosition: 4,
        role: 'SUPPORT',
        pillar: '04 THE PEOPLE',
        pillarColor: '#4076E6',
        bg: '#F3F5FA',
        textColor: '#000000',
        headline: 'BUILT BY PEOPLE. POWERED BY CONNECTIONS.',
        subheadline: 'PRODUCERS, DESIGNERS & ARTISTS BACKSTAGE',
        tileImage: '/assets/instagram/v2/connected_stories/p04.png',
        image: '/assets/placeholders/ch04_connected_stories.jpg',
        secondaryImage: '/assets/placeholders/extra_dj_hands.jpg',
        isPlaceholder: true,
        placeholderTag: 'PLACEHOLDER // CHAPTER 04: CANDID CREATIVE CREW PORTRAIT',
        placeholderDesc: 'Replaceable documentary placeholder: Unposed creative crew conversing candidly indoors beside linked closeup DJ console hands.',
        caption: `BUILT BY PEOPLE. POWERED BY CONNECTIONS.

Creative producers, cinematographers, audio technicians, visual artists, and selectors—one network of talent supporting one shared dream.

#NXTLVL #BuiltByPeople #ThePeople #10YearsInMotion`,
        likes: '5,870'
      },
      {
        id: 'v2-cs-p05',
        gridPosition: 5,
        role: 'X PATH (Centre Nexus)',
        pillar: '05 THE ANNIVERSARY',
        pillarColor: '#4076E6',
        bg: '#FFFFFF',
        textColor: '#000000',
        headline: '10 YEARS IN MOTION.',
        subheadline: 'THE NEXUS // ALL PATHS MEET HERE',
        tileImage: '/assets/instagram/v2/connected_stories/p05.png',
        image: '/assets/placeholders/ch05_connected_stories.jpg',
        isPlaceholder: true,
        placeholderTag: 'PLACEHOLDER // CHAPTER 05: COMMUNAL CIRCLE CROWD NEXUS',
        placeholderDesc: 'Replaceable documentary placeholder: Communal crowd surrounding DJ in close unifying circle.',
        caption: `10 YEARS IN MOTION.

Every collaboration, late night, and unforgettable gathering connects right here at our ten-year crossroads.

#NXTLVL #10YearsInMotion #ConnectedStories #TheNexus`,
        likes: '14,150'
      },
      {
        id: 'v2-cs-p06',
        gridPosition: 6,
        role: 'SUPPORT',
        pillar: '06 THE EXPERIENCES',
        pillarColor: '#D1211E',
        bg: '#FAF8F5',
        textColor: '#000000',
        headline: 'CREATING MOMENTS THAT CONNECT.',
        subheadline: 'CURATED GATHERINGS & IMMERSIVE SPACES',
        tileImage: '/assets/instagram/v2/connected_stories/p06.png',
        image: '/assets/placeholders/ch06_connected_stories.jpg',
        secondaryImage: '/assets/placeholders/ch08_truss_1.jpg',
        isPlaceholder: true,
        placeholderTag: 'PLACEHOLDER // CHAPTER 06: CANDLELIT DINING & LIVE STAGE ARCH',
        placeholderDesc: 'Replaceable documentary placeholder: Intimate candlelit evening gathering paired with red stage live performance lens.',
        caption: `CREATING MOMENTS THAT CONNECT.

From candlelit intimate long tables to high-intensity stage performances—every setting is crafted for authentic human connection.

#NXTLVL #CreatingMomentsThatConnect #TheExperiences #10YearsInMotion`,
        likes: '6,340'
      },
      {
        id: 'v2-cs-p07',
        gridPosition: 7,
        role: 'X PATH (Bottom-Left)',
        pillar: '07 THE CONNECTIONS',
        pillarColor: '#D1211E',
        bg: '#FDF3F3',
        textColor: '#000000',
        headline: 'STRONGER TOGETHER.',
        subheadline: 'NODE: COLLABORATIONS // SHARED BLUEPRINTS',
        tileImage: '/assets/instagram/v2/connected_stories/p07.png',
        image: '/assets/placeholders/ch07_connected_stories.jpg',
        secondaryImage: '/assets/placeholders/extra_performer_bw.jpg',
        isPlaceholder: true,
        placeholderTag: 'PLACEHOLDER // CHAPTER 07: ARCHITECTURAL TABLE BLUEPRINTS & SKETCHES',
        placeholderDesc: 'Replaceable documentary placeholder: Overhead creative worktable with spatial floorplans, markers & hand-drawn stage sketches.',
        caption: `STRONGER TOGETHER.

Every stage begins as lines drawn across a shared table—sketching possibilities together with scenographers, musicians, and trusted partners.

#NXTLVL #StrongerTogether #ConnectedStories #10YearsInMotion`,
        likes: '6,020'
      },
      {
        id: 'v2-cs-p08',
        gridPosition: 8,
        role: 'SUPPORT',
        pillar: '08 THE MILESTONES',
        pillarColor: '#4076E6',
        bg: '#F2F4F8',
        textColor: '#000000',
        headline: 'A DECADE OF MOVEMENT.',
        subheadline: 'STAGES BUILT TO REMEMBER',
        tileImage: '/assets/instagram/v2/connected_stories/p08.png',
        image: '/assets/placeholders/ch08_connected_stories.jpg',
        isPlaceholder: true,
        placeholderTag: 'PLACEHOLDER // CHAPTER 08: RIGGED AMPHITHEATER PRODUCTION',
        placeholderDesc: 'Replaceable documentary placeholder: Monumental black-and-white overhead view of rigged stage spotlights cutting through crowd haze.',
        caption: `A DECADE OF MOVEMENT.

Ten years measured not in static trophies, but in live bridges built between culture, architecture, music, and community.

#NXTLVL #ADecadeOfMovement #Milestones #10YearsInMotion`,
        likes: '5,490'
      },
      {
        id: 'v2-cs-p09',
        gridPosition: 9,
        role: 'X PATH (Bottom-Right)',
        pillar: '09 THE FUTURE',
        pillarColor: '#4076E6',
        bg: '#F7F8FC',
        textColor: '#000000',
        headline: 'THE STORY CONTINUES.',
        subheadline: 'NODE: HORIZON // NEW LIGHT AHEAD',
        tileImage: '/assets/instagram/v2/connected_stories/p09.png',
        image: '/assets/placeholders/ch09_connected_stories.jpg',
        secondaryImage: '/assets/placeholders/ch09_living_archive.jpg',
        isPlaceholder: true,
        placeholderTag: 'PLACEHOLDER // CHAPTER 09: ARCHITECTURAL DOORWAY LIGHT & HORIZON',
        placeholderDesc: 'Replaceable documentary placeholder: Poetic golden-hour shadow through minimalist doorway paired with coastal dawn lens.',
        caption: `THE STORY CONTINUES.

Thank you for ten extraordinary years. Keep watching—the next chapter of our shared story is right around the corner.

#NXTLVL #TheStoryContinues #NextChapter #10YearsInMotion`,
        likes: '9,120'
      }
    ]
  }
];

// =========================================================================
// NXT LVL — 5 SOCIAL MEDIA & COMMUNICATION ART DIRECTIONS (SUITE EDITION)
// Not a website redesign — 5 complete Instagram & Facebook identity systems
// uniting bright editorial colour harmony (White, #4076E6, #D1211E, #000000),
// official logo geometry (Wavy Arms, Eye, Radiating Spikes), and documentary storytelling.
//
// Single-Source Asset Guarantee:
//   Every preview (Phone Feed, Flat Grid, Suite & Formats Explorer, Comparison
//   Matrix, and Post Inspector Modal) reads the exact same pre-rendered master files
//   under /public/assets/instagram/art_directions/<slug>/.
//   All documentary scenes use temporary editorial placeholders clearly flagged
//   as replaceable until the client archive is supplied.
// =========================================================================

const PLACEHOLDER_BANK = [
  {
    key: 'p01',
    photo: '/assets/placeholders/ed_creative_hands.jpg',
    tag: 'PLACEHOLDER // EARLY STUDIO CRAFT',
    desc: 'Replaceable editorial photo: collaborators reviewing spatial layouts and Cobalt/Red swatches (non-historical).'
  },
  {
    key: 'p02',
    photo: '/assets/placeholders/ch02_loft_crowd.jpg',
    tag: 'PLACEHOLDER // INTIMATE ROOM',
    desc: 'Replaceable documentary photo: early community gathering inside an intimate brick venue (non-historical).'
  },
  {
    key: 'p03',
    photo: '/assets/placeholders/ch03_connected_stories.jpg',
    tag: 'PLACEHOLDER // TECHNICAL EVOLUTION',
    desc: 'Replaceable editorial photo: production engineers overlooking a daylight outdoor festival stage (non-historical).'
  },
  {
    key: 'p04',
    photo: '/assets/placeholders/ed_courtyard_talent.jpg',
    tag: 'PLACEHOLDER // COLLECTIVE PORTRAIT',
    desc: 'Replaceable lifestyle portrait: musicians and creators collaborating in a sunlit tropical courtyard (non-historical).'
  },
  {
    key: 'p05',
    photo: '/assets/photos/nxt_level_82038233_10221311332634836_4948017794911305728_o.jpg',
    tag: 'PLACEHOLDER // COMMUNITY MOTION',
    desc: 'Replaceable atmosphere archive photo representing collective energy and connection across ten years.'
  },
  {
    key: 'p06',
    photo: '/assets/placeholders/ed_pavilion_build.jpg',
    tag: 'PLACEHOLDER // SPATIAL PRODUCTION',
    desc: 'Replaceable editorial photo: scenic builders assembling white architectural arches in a sunlit warehouse (non-historical).'
  },
  {
    key: 'p07',
    photo: '/assets/placeholders/ch07_collab_1.jpg',
    tag: 'PLACEHOLDER // CREATIVE COLLABORATION',
    desc: 'Replaceable documentary photo: creative studio session joining musicians, planners and hosts (non-historical).'
  },
  {
    key: 'p08',
    photo: '/assets/placeholders/ch08_living_archive.jpg',
    tag: 'PLACEHOLDER // ARCHITECTURAL MILESTONE',
    desc: 'Replaceable spatial archive photo: industrial hall ready for transformation and collective movement (non-historical).'
  },
  {
    key: 'p09',
    photo: '/assets/placeholders/ch09_living_archive.jpg',
    tag: 'PLACEHOLDER // OPEN HORIZON',
    desc: 'Replaceable atmospheric photo: forward-looking coastal light symbolising the next chapter (non-historical).'
  }
];

const buildSuiteGridPosts = (prefix, slug, roleLabels, headlinesOverride = {}) => {
  const themes = [
    {
      pos: 1,
      pillar: '01 THE BEGINNING',
      color: '#4076E6',
      bg: '#F4F7FE',
      headline: '10 YEARS IN THE MAKING.',
      sub: 'ORIGINS & EARLY STEPS.',
      caption: `10 YEARS IN THE MAKING.\n\nEvery lasting creative ecosystem starts with curiosity, late conversations around a table, and the conviction that experiences can bring people closer.\n\nChapter 01 of our 10-year visual retrospective.\n\n#NXTLVL #EscapeTheOrdinary #10YearsInMotion`
    },
    {
      pos: 2,
      pillar: '02 THE FIRST MOMENTS',
      color: '#D1211E',
      bg: '#FFF6F5',
      headline: 'IT ALL STARTED SOMEWHERE.',
      sub: 'EARLY MEMORIES & SPACES.',
      caption: `IT ALL STARTED SOMEWHERE.\n\nSmall rooms, honest energy, and first projects built from scratch alongside early believers. Before scale came trust.\n\n#NXTLVL #ItAllStartedSomewhere #10YearsInMotion`
    },
    {
      pos: 3,
      pillar: '03 THE EVOLUTION',
      color: '#4076E6',
      bg: '#FAF9F6',
      headline: '10 YEARS. THOUSANDS OF MOMENTS.',
      sub: 'CRAFTING EXPERIENCES OVER A DECADE.',
      caption: `10 YEARS. THOUSANDS OF MOMENTS.\n\nFrom intimate rooms to open-air stages and cross-disciplinary collaborations, our language kept evolving with every encounter.\n\n#NXTLVL #TheEvolution #10YearsInMotion`
    },
    {
      pos: 4,
      pillar: '04 THE PEOPLE',
      color: '#4076E6',
      bg: '#FAF8F4',
      headline: 'BUILT BY PEOPLE. POWERED BY CONNECTIONS.',
      sub: 'ARTISTS, CREATORS & COLLABORATORS.',
      caption: `BUILT BY PEOPLE. POWERED BY CONNECTIONS.\n\nNXT LVL has always been shaped by human energy—musicians, producers, scenographers, partners, and everyday dreamers.\n\n#NXTLVL #BuiltByPeople #TheTalent`
    },
    {
      pos: 5,
      pillar: '05 THE ANNIVERSARY',
      color: '#D1211E',
      bg: '#FFFFFF',
      headline: '10 YEARS IN MOTION.',
      sub: 'ONE JOURNEY. COUNTLESS CONNECTIONS.',
      caption: `10 YEARS IN MOTION.\n\nOne journey. Countless connections. A new chapter ahead.\n\nCelebrating a decade of shared moments, creative trust, and collective momentum.\n\n#NXTLVL #10YearsInMotion #EscapeTheOrdinary`
    },
    {
      pos: 6,
      pillar: '06 THE EXPERIENCES',
      color: '#D1211E',
      bg: '#FFF6F5',
      headline: 'CREATING MOMENTS THAT CONNECT.',
      sub: 'EXPERIENCES, CURATION & ATMOSPHERE.',
      caption: `CREATING MOMENTS THAT CONNECT.\n\nDesigned spaces, live performances, and carefully held atmospheres where strangers leave as collaborators.\n\n#NXTLVL #TheExperience #EscapeTheOrdinary`
    },
    {
      pos: 7,
      pillar: '07 THE CONNECTIONS',
      color: '#4076E6',
      bg: '#F4F7FE',
      headline: 'STRONGER TOGETHER.',
      sub: 'PARTNERSHIPS & SHARED POSSIBILITIES.',
      caption: `STRONGER TOGETHER.\n\nBehind every memorable project stands an open network of trust between hosts, technical teams, and creative voices.\n\n#NXTLVL #StrongerTogether #TheEcosystem`
    },
    {
      pos: 8,
      pillar: '08 THE MILESTONES',
      color: '#D1211E',
      bg: '#FAF9F6',
      headline: 'A DECADE OF MOVEMENT.',
      sub: 'LANDMARK WORK & COLLECTIVE MOMENTUM.',
      caption: `A DECADE OF MOVEMENT.\n\nMeasured through shared spaces transformed and ideas brought into motion together over ten years.\n\n#NXTLVL #ADecadeOfMovement #10YearsInMotion`
    },
    {
      pos: 9,
      pillar: '09 THE FUTURE',
      color: '#4076E6',
      bg: '#FFFFFF',
      headline: 'THE STORY CONTINUES.',
      sub: 'THE NEXT CHAPTER AHEAD.',
      caption: `THE STORY CONTINUES.\n\nLooking forward with openness and ambition. New ways to imagine, collaborate, and build what comes next.\n\n#NXTLVL #TheStoryContinues #NextChapter`
    }
  ];

  return themes.map((th) => {
    const num = `p0${th.pos}`;
    const ph = PLACEHOLDER_BANK[th.pos - 1];
    return {
      id: `${prefix}-grid-${num}`,
      gridPosition: th.pos,
      role: roleLabels[th.pos - 1],
      pillar: th.pillar,
      pillarColor: th.color,
      bg: th.bg,
      textColor: '#000000',
      headline: headlinesOverride[th.pos] || th.headline,
      subheadline: th.sub,
      tileImage: `/assets/instagram/art_directions/${slug}/grid_${num}.jpg`,
      image: ph.photo,
      isPlaceholder: true,
      placeholderTag: ph.tag,
      placeholderDesc: ph.desc,
      caption: th.caption,
      likes: ['5,840', '4,910', '6,420', '7,380', '10,450', '6,890', '6,120', '5,970', '8,310'][th.pos - 1]
    };
  });
};

const buildFormatSuite = (slug, prefix, titles) => ({
  feedExamples: [
    {
      id: `${prefix}-ex-photo`,
      formatType: 'Editorial Photograph-Led',
      badge: '01 PHOTO-LED POST',
      aspect: '1:1 (1080×1080)',
      headline: titles.photoHeadline,
      pillar: '04 THE NEXT LEVEL WAY',
      tileImage: `/assets/instagram/art_directions/${slug}/ex_editorial_photo.jpg`,
      description: 'Leads directly with large atmospheric documentary photography framed inside the direction’s unmistakable border grammar.',
      isPlaceholder: true,
      placeholderNotice: 'Temporary editorial placeholder photography — ready for real archive replacement.'
    },
    {
      id: `${prefix}-ex-type`,
      formatType: 'Typography-Led Manifesto',
      badge: '02 TYPOGRAPHY-LED',
      aspect: '1:1 (1080×1080)',
      headline: titles.typeHeadline,
      pillar: '02 THE TALENT',
      tileImage: `/assets/instagram/art_directions/${slug}/ex_typography_led.jpg`,
      description: 'Expressive Made Tommy Condensed typography paired with Monument Extended uppercase metadata and concise wavy brand punctuation.',
      isPlaceholder: true,
      placeholderNotice: 'Temporary editorial accent portrait where included — ready for real archive replacement.'
    },
    {
      id: `${prefix}-ex-graphic`,
      formatType: 'Graphic-Led Identity System',
      badge: '03 GRAPHIC-LED',
      aspect: '1:1 (1080×1080)',
      headline: titles.graphicHeadline,
      pillar: '01 THE ECOSYSTEM',
      tileImage: `/assets/instagram/art_directions/${slug}/ex_graphic_led.jpg`,
      description: 'Reinterprets the official NXT LVL Eye, Crown Spikes and wavy silhouette contours into a scannable brand storytelling canvas.',
      isPlaceholder: true,
      placeholderNotice: 'Temporary studio production inset photography — replaceable placeholder asset.'
    },
    {
      id: `${prefix}-ex-carousel`,
      formatType: 'Carousel Publication (Cover + 2 Slides)',
      badge: '04 INTERACTIVE CAROUSEL',
      aspect: '3 × 1:1 (1080×1080)',
      headline: titles.carouselHeadline,
      pillar: 'ALL 3 JOURNEYS · ECOSYSTEM',
      tileImage: `/assets/instagram/art_directions/${slug}/carousel_01_cover.jpg`,
      slides: [
        `/assets/instagram/art_directions/${slug}/carousel_01_cover.jpg`,
        `/assets/instagram/art_directions/${slug}/carousel_02_slide.jpg`,
        `/assets/instagram/art_directions/${slug}/carousel_03_slide.jpg`
      ],
      description: 'Interactive 3-slide carousel architecture transitioning from an eye-catching hook cover through structured customer journeys (Organise an Event / Need a Service / Offer Services) to a bright closing invitation.',
      isPlaceholder: true,
      placeholderNotice: 'Temporary collective and workshop photography across slides 1–3 — replace cleanly without layout edits.'
    },
    {
      id: `${prefix}-ex-people`,
      formatType: 'People & Artist Spotlight',
      badge: '05 PEOPLE SPOTLIGHT',
      aspect: '1:1 (1080×1080)',
      headline: titles.peopleHeadline,
      pillar: '02 THE TALENT',
      tileImage: `/assets/instagram/art_directions/${slug}/ex_people_spotlight.jpg`,
      description: 'Warm portrait-led spotlight template giving creators, musicians, partners and crew human presence and visual credibility.',
      isPlaceholder: true,
      placeholderNotice: 'Temporary talent portrait placeholder — swap in actual NXT LVL artist/partner portraits.'
    },
    {
      id: `${prefix}-ex-experience`,
      formatType: 'Event & Experience Highlight',
      badge: '06 EXPERIENCE HIGHLIGHT',
      aspect: '1:1 (1080×1080)',
      headline: titles.experienceHeadline,
      pillar: '03 THE EXPERIENCE',
      tileImage: `/assets/instagram/art_directions/${slug}/ex_experience_highlight.jpg`,
      description: 'High-impact daylight and atmospheric event frame highlighting atmosphere, spatial craft and human energy.',
      isPlaceholder: true,
      placeholderNotice: 'Temporary event atmosphere placeholder photo — replaceable with documented project archive.'
    }
  ],
  stories: [
    {
      id: `${prefix}-story-01`,
      title: 'Community Interactive Poll',
      category: 'STORY 01 // COMMUNITY POLL',
      format: '1080 × 1920 (9:16)',
      pillar: '02 THE TALENT',
      image: `/assets/instagram/art_directions/${slug}/story_01_poll.jpg`,
      purpose: 'Drives high-retention taps and conversation through branded question and poll stickers on bright daylight photography.',
      isPlaceholder: true
    },
    {
      id: `${prefix}-story-02`,
      title: 'Editorial Announcement / Teaser',
      category: 'STORY 02 // EDITORIAL TEASER',
      format: '1080 × 1920 (9:16)',
      pillar: '04 THE NEXT LEVEL WAY',
      image: `/assets/instagram/art_directions/${slug}/story_02_announcement.jpg`,
      purpose: 'Maintains vertical rhythm for launches, manifesto statements and direct conversion link stickers.',
      isPlaceholder: true
    },
    {
      id: `${prefix}-story-03`,
      title: 'Collaborator / Project Spotlight',
      category: 'STORY 03 // SPOTLIGHT',
      format: '1080 × 1920 (9:16)',
      pillar: '01 THE ECOSYSTEM',
      image: `/assets/instagram/art_directions/${slug}/story_03_spotlight.jpg`,
      purpose: 'Introduces artists, creative studios and project collaborators cleanly without generic social templates.',
      isPlaceholder: true
    }
  ],
  reels: [
    {
      id: `${prefix}-reel-01`,
      title: '10-Year Retrospective Reel',
      category: 'REEL 01 // RETROSPECTIVE',
      format: '1080 × 1920 (1:1 Grid Safe Crop)',
      pillar: '03 THE EXPERIENCE',
      image: `/assets/instagram/art_directions/${slug}/reel_01_retrospective.jpg`,
      headline: titles.reel1Headline,
      purpose: 'All headline typography, play indicator and central image crop sit cleanly inside the 1080×1080 Instagram profile grid window.',
      isPlaceholder: true
    },
    {
      id: `${prefix}-reel-02`,
      title: 'Behind-The-Scenes Build Reel',
      category: 'REEL 02 // BEHIND THE SCENES',
      format: '1080 × 1920 (1:1 Grid Safe Crop)',
      pillar: '04 THE NEXT LEVEL WAY',
      image: `/assets/instagram/art_directions/${slug}/reel_02_bts.jpg`,
      headline: titles.reel2Headline,
      purpose: 'Documents craft, technical direction and preparation inside a balanced vertical cover frame.',
      isPlaceholder: true
    },
    {
      id: `${prefix}-reel-03`,
      title: 'People & Collaborations Reel',
      category: 'REEL 03 // PEOPLE & NETWORK',
      format: '1080 × 1920 (1:1 Grid Safe Crop)',
      pillar: '02 THE TALENT',
      image: `/assets/instagram/art_directions/${slug}/reel_03_people.jpg`,
      headline: titles.reel3Headline,
      purpose: 'Celebrates creators, partners and community voices while keeping the 3×3 grid rhythm crisp and legible.',
      isPlaceholder: true
    }
  ]
});

export const SOCIAL_DIRECTIONS_DATA = [
  // =========================================================================
  // DIRECTION 01 — THE CREATIVE JOURNAL
  // =========================================================================
  {
    id: 'dir-social-01-creative-journal',
    number: 'ART-01',
    name: 'Concept 01 — The Creative Journal',
    shortName: '01 Creative Journal',
    subtitle: 'Independent Editorial Design, Art & Culture Magazine',
    creativeTerritory: 'Independent Editorial Magazine',
    vibe: 'Swiss editorial asymmetry, oversized section numerals, warm paper breath & disciplined Red/Blue accents',
    palette: ['#FFFFFF', '#FAF9F6', '#4076E6', '#D1211E', '#000000'],
    dominantColor: '#4076E6',
    accentColor: '#D1211E',
    colourBalanceSpec: 'Light White (#FFFFFF) & Ivory (#FAF9F6) foundation (>60%), Cobalt #4076E6 structural ink, Poppy #D1211E editorial indices, Black #000000 type only.',
    typographyStyle: 'MADE TOMMY CONDENSED + MONUMENT EXTENDED + SUISSE INT’L',
    graphicLanguage: 'Fine 2px Swiss rules, corner Optical Eye seals, compact Crown Spike headers, and delicate wavy divider strokes.',
    photographyTreatment: '65% asymmetric magazine frames pairing candid production craft, collaborator portraits and diptych archives.',
    campaignType: 'social-art-direction',
    isSocialSuite: true,
    boardImage: '/assets/instagram/art_directions/creative_journal/board_preview.jpg',
    overviewBoard: '/assets/instagram/art_directions/creative_journal/overview_board.jpg',
    presentationBoard: '/assets/instagram/art_directions/creative_journal/overview_board.jpg',
    rationale:
      'Translates NXT LVL into the pages of an independent contemporary art and culture publication. Asymmetric Swiss grids, oversized chapter numbers (01–09), editorial captions, and disciplined Cobalt/Poppy rules frame real human stories without feeling cold, corporate or nightclub-driven.',
    bestFor: 'Instant cultural authority & agency/brand trust—reads like a curated international periodical.',
    keyElements: [
      'Asymmetric editorial magazine grids with oversized Barlow Condensed titles & Monument Extended folio tags',
      'Generous White (#FFFFFF) & Warm Ivory (#FAF9F6) margins elevating photographic storytelling',
      'Complete format family: 9-post 3×3 grid, 6 bespoke examples incl. 3-slide carousel, 3 Stories & 3 safe-cropped Reels',
      'Subtle NXT LVL wavy-line punctuation, Optical Eye colophon marks and compact Crown Spikes',
      'Flexibly maps all 4 editorial pillars & 3 conversion journeys (Event Organiser, Service Seeker, Network Talent)'
    ],
    pillarsCoverage: [
      { code: '01 ECOSYSTEM', detail: 'Structured multi-card spreads mapping events, services and partner pathways' },
      { code: '02 TALENT', detail: 'Split-column creator interviews & clean portrait magazine profiles' },
      { code: '03 EXPERIENCE', detail: 'Large landscape scenography spreads with disciplined red/blue border offset' },
      { code: '04 THE WAY', detail: 'Manifesto spreads with generous white space and clear editorial hierarchy' }
    ],
    posts: buildSuiteGridPosts('sd01', 'creative_journal', [
      'P01 FOLIO SPREAD · Issue No. 10',
      'P02 ARCHIVE DIPTYCH · Folio 02',
      'P03 STAGE EVOLUTION · Folio 03',
      'P04 COLLECTIVE FEATURE · People',
      'P05 ANNIVERSARY COVER · Circular Eye',
      'P06 EXPERIENCE ESSAY · Arch Build',
      'P07 LAYERED STUDIO NOTES · Connections',
      'P08 BLUE SPINE TIMELINE · Milestones',
      'P09 HORIZON CLOSING · Next Issue'
    ]),
    ...buildFormatSuite('creative_journal', 'sd01', {
      photoHeadline: 'BEHIND EVERY EXPERIENCE, THERE’S A STORY.',
      typeHeadline: 'PEOPLE MAKE THINGS HAPPEN.',
      graphicHeadline: '10 YEARS IN MOTION.',
      carouselHeadline: 'MEET THE PEOPLE MOVING THINGS FORWARD.',
      peopleHeadline: 'VOICES OF THE COLLECTIVE.',
      experienceHeadline: 'CURATED ATMOSPHERES. HUMAN ENERGY.',
      reel1Headline: '10 YEARS IN MOTION.',
      reel2Headline: 'HOW WE BUILD MOMENTS.',
      reel3Headline: 'PEOPLE BEHIND THE IDEAS.'
    })
  },

  // =========================================================================
  // DIRECTION 02 — COLOUR IN MOTION
  // =========================================================================
  {
    id: 'dir-social-02-colour-in-motion',
    number: 'ART-02',
    name: 'Concept 02 — Colour in Motion',
    shortName: '02 Colour in Motion',
    subtitle: 'Modern Abstract Meets Joyful Creative Expression',
    creativeTerritory: 'Modern Abstract · Colourful Expression',
    vibe: 'Vibrant Cobalt & Poppy colour fields, organic masked curves, undulating mascot waves & joyful human focus',
    palette: ['#4076E6', '#D1211E', '#FFFFFF', '#FAF9F6', '#000000'],
    dominantColor: '#4076E6',
    accentColor: '#D1211E',
    colourBalanceSpec: 'Alternating Cobalt #4076E6 & Poppy #D1211E saturation tiles balanced against luminous White/Sky light cards; Black strictly in borders & headlines.',
    typographyStyle: 'MADE TOMMY CONDENSED (PILL HEADLINES) + MONUMENT EXTENDED',
    graphicLanguage: 'Bold mascot wavy arms, organic quarter-arches, overlapping circle masks, concentric Eye centerpiece & Crown Spikes.',
    photographyTreatment: '65% high-energy, sunlit collective & stage photography nested cleanly inside rounded organic contours.',
    campaignType: 'social-art-direction',
    isSocialSuite: true,
    boardImage: '/assets/instagram/art_directions/colour_in_motion/board_preview.jpg',
    overviewBoard: '/assets/instagram/art_directions/colour_in_motion/overview_board.jpg',
    presentationBoard: '/assets/instagram/art_directions/colour_in_motion/overview_board.jpg',
    rationale:
      'Brings out the boldest, happiest side of Direction 3 (Modern Abstract). Saturated Cobalt Blue (#4076E6) and Poppy Red (#D1211E) blocks alternate cleanly across a bright checker rhythm, cradling joyful photography inside sweeping organic curves directly echoing the raised arms of the NXT LVL figure.',
    bestFor: 'High scroll-stopping feed impact—instantly vibrant, youthful, joyful and unmistakably NXT LVL.',
    keyElements: [
      'Dynamic Cobalt (#4076E6) & Poppy (#D1211E) colour-blocked canvases balanced by bright white pill headline bars',
      'Sweeping organic window masks inspired directly by the logo’s flowing human silhouette curves',
      'Complete 3×3 anchor in P05 pairing Concentric Eye crowd centerpiece with undulating Blue/Red arms & spikes',
      'Joyful Stories, safe-cropped 9:16 Reels, and interactive stacked-pill typography examples',
      'Zero dark backgrounds or harsh nightclub aesthetic—high-daylight colour optimism throughout'
    ],
    pillarsCoverage: [
      { code: '01 ECOSYSTEM', detail: 'Intersecting Red & Blue Venn diagrams framing collaborative studio craft' },
      { code: '02 TALENT', detail: 'Circular portrait bubbles & dynamic duo masks on crisp Cobalt/Red planes' },
      { code: '03 EXPERIENCE', detail: 'Vibrant organic frame windows highlighting crowd energy & sunset unity' },
      { code: '04 THE WAY', detail: 'Stacked capsule typography slogans (“MORE IDEAS. MORE CONNECTIONS.”)' }
    ],
    posts: buildSuiteGridPosts('sd02', 'colour_in_motion', [
      'P01 COBALT CANVAS · Organic Curve',
      'P02 ARCHIVAL POSTER · Poppy Sweep',
      'P03 POPPY FIELD · Wide Stage Curve',
      'P04 TALENT BUBBLES · Light Sky Tile',
      'P05 CENTRAL EYE HUB · Wavy Arms & Spikes',
      'P06 EXPERIENCE ORBS · Sunset Crowd',
      'P07 RED FIELD · Studio Blueprints',
      'P08 PAVILION BUILD · Blue Arch Curve',
      'P09 COBALT HORIZON · Organic Basin'
    ]),
    ...buildFormatSuite('colour_in_motion', 'sd02', {
      photoHeadline: 'CREATIVITY HAS NO LIMITS.',
      typeHeadline: 'MORE IDEAS. MORE CONNECTIONS.',
      graphicHeadline: 'WE MAKE THINGS MOVE.',
      carouselHeadline: 'ESCAPE THE ORDINARY.',
      peopleHeadline: 'MEET OUR CREATORS IN MOTION.',
      experienceHeadline: 'SHARED SUNSETS & LIVE ENERGY.',
      reel1Headline: 'COLOUR IN MOTION.',
      reel2Headline: 'HOW IDEAS COME TO LIFE.',
      reel3Headline: 'CREATORS & COLLECTIVE.'
    })
  },

  // =========================================================================
  // DIRECTION 03 — THE CULTURE EDIT
  // =========================================================================
  {
    id: 'dir-social-03-culture-edit',
    number: 'ART-03',
    name: 'Concept 03 — The Culture Edit',
    shortName: '03 Culture Edit',
    subtitle: 'Contemporary Independent Cultural Publication',
    creativeTerritory: 'Cultural Publication · Photo-First Dispatch',
    vibe: '70–75% crisp museum-mat documentary photography, razor-clean metadata banners & restrained Red/Blue punctuation',
    palette: ['#FAF9F6', '#FFFFFF', '#4076E6', '#D1211E', '#000000'],
    dominantColor: '#4076E6',
    accentColor: '#D1211E',
    colourBalanceSpec: 'Generous museum white/ivory matting (>75% bright surface + imagery) punctuated cleanly by Cobalt rules and Poppy dispatch stamps.',
    typographyStyle: 'MADE TOMMY CONDENSED (COMPACT HEADERS) + MONUMENT EXTENDED LABELS',
    graphicLanguage: 'Museum border frames, subtle Eye watermarks, crisp divider dots & micro Crown Spike stamps.',
    photographyTreatment: '70–75% unposed, story-first documentary imagery carrying emotional weight before reading a word.',
    campaignType: 'social-art-direction',
    isSocialSuite: true,
    boardImage: '/assets/instagram/art_directions/culture_edit/board_preview.jpg',
    overviewBoard: '/assets/instagram/art_directions/culture_edit/overview_board.jpg',
    presentationBoard: '/assets/instagram/art_directions/culture_edit/overview_board.jpg',
    rationale:
      'Positions NXT LVL alongside global independent cultural journals (Apartmento, System, It’s Nice That). Over 70% of every tile belongs to expressive, unposed documentary photography framed in crisp light museum paper with surgical Cobalt & Poppy typographic cues.',
    bestFor: 'Long-term cultural prestige, high-net-worth sponsors & hospitality/cultural partners.',
    keyElements: [
      'Highest photographic clarity (~72–75% surface area) telling the 10-year arc purely through visual storytelling',
      'Clean museum-grade ivory mats (#FAF9F6 / #FFFFFF) alternating full-bleed borders and white-mat frames',
      'Disciplined Blue/Red pill dispatch tags + subtle NXT LVL watermark seals without graphic clutter',
      'Refined typography-led & pillar-matrix examples tailored for thoughtful cultural dispatches',
      'Seamlessly structured carousel walkthroughs & 9:16 Reels safe-framed around candid human scenes'
    ],
    pillarsCoverage: [
      { code: '01 ECOSYSTEM', detail: 'Four-quadrant editorial index card mapping Ecosystem, Talent, Experience & Way' },
      { code: '02 TALENT', detail: 'Clean gallery portrait dispatch with vertical Cobalt framing strip' },
      { code: '03 EXPERIENCE', detail: 'Full-bleed architectural lighting & human crowd reportage' },
      { code: '04 THE WAY', detail: 'Quiet minimalist typographic statement led by the Optical Eye badge' }
    ],
    posts: buildSuiteGridPosts('sd03', 'culture_edit', [
      'P01 FIELD REPORT 01 · Brick Loft Setup',
      'P02 ARCHIVE NOTE 02 · Early Night',
      'P03 DISPATCH 03 · Daylight Stage',
      'P04 PEOPLE REPORT 04 · Courtyard Trio',
      'P05 EDITION 10 · Cultural Archive',
      'P06 ESSAY 06 · Scenography Build',
      'P07 CRAFT 07 · Swatches & Blueprints',
      'P08 ARCHITECTURE 08 · Open Hall',
      'P09 HORIZON 09 · Coastal Closing'
    ]),
    ...buildFormatSuite('culture_edit', 'sd03', {
      photoHeadline: 'THE EXPERIENCE IS ONLY THE BEGINNING.',
      typeHeadline: 'A DIFFERENT WAY TO CONNECT.',
      graphicHeadline: 'INSIDE THE NXT LVL UNIVERSE.',
      carouselHeadline: 'THE PEOPLE BEHIND THE MOMENTS.',
      peopleHeadline: 'PORTRAITS OF THE COLLECTIVE.',
      experienceHeadline: 'SPACES SHAPED BY DETAIL.',
      reel1Headline: 'TEN YEARS IN CULTURE.',
      reel2Headline: 'CURATING THE DETAIL.',
      reel3Headline: 'THE CREATORS BEHIND IT ALL.'
    })
  },

  // =========================================================================
  // DIRECTION 04 — THE PLAYGROUND
  // =========================================================================
  {
    id: 'dir-social-04-the-playground',
    number: 'ART-04',
    name: 'Concept 04 — The Playground',
    shortName: '04 The Playground',
    subtitle: 'Experimental Creative Studio & Visual Playground',
    creativeTerritory: 'Experimental Studio · Kinetic Canvas',
    vibe: 'Hard Red/Blue offset shadows, Venn photo masks, tilted sticker labels & fearless studio energy',
    palette: ['#FFFFFF', '#F4F7FE', '#4076E6', '#D1211E', '#000000'],
    dominantColor: '#D1211E',
    accentColor: '#4076E6',
    colourBalanceSpec: 'Crisp drafting white (#FFFFFF) & faint sky/rose paper with punchy Red/Blue hard offsets and crisp 4px Black comic keylines.',
    typographyStyle: 'OVERSIZED MADE TOMMY CONDENSED + TILTED MONUMENT EXTENDED STICKERS',
    graphicLanguage: 'Asymmetric cutout portals, dual-offset Blue/Red shadows, oversized floating Crown Spikes & Venn masks.',
    photographyTreatment: '65% bold asymmetrical documentary crops—arches, overlapping circles, tilted frames & cutout stickers.',
    campaignType: 'social-art-direction',
    isSocialSuite: true,
    boardImage: '/assets/instagram/art_directions/the_playground/board_preview.jpg',
    overviewBoard: '/assets/instagram/art_directions/the_playground/overview_board.jpg',
    presentationBoard: '/assets/instagram/art_directions/the_playground/overview_board.jpg',
    rationale:
      'Treats Instagram as an inventive kinetic studio table. No two consecutive posts share the same crop geometry—switching playfully between Venn circles, architectural arches, hard Red/Blue offset shadows, and rotated sticker captions while holding strict readability.',
    bestFor: 'Experimental drops, pop-up cultural labs, youth-facing partnerships & creative studio pitches.',
    keyElements: [
      'Nine distinctly shaped photo portals across the 3×3 grid so every tile surprises without losing unity',
      'Signature hard-edged Cobalt #4076E6 and Poppy #D1211E drop shadows framed by sharp Black keylines',
      'Rotating sticker tags and kinetic wavy ribbons connecting Center Eye P05 to adjacent experimental tiles',
      'Typographic Manifesto & Venn-Orbit graphic formats built to stand alone in Instagram feeds',
      'Safe-cropped 9:16 Stories & Reels with bold hard-offset sticker typography'
    ],
    pillarsCoverage: [
      { code: '01 ECOSYSTEM', detail: 'Connected multi-bubble playground map showing how studio ideas circulate' },
      { code: '02 TALENT', detail: 'Venn-diagram intersecting circles pairing gallery portraits with musician trios' },
      { code: '03 EXPERIENCE', detail: 'Portal arch cutout with vertical running metadata sticker & sunset silhouette' },
      { code: '04 THE WAY', detail: 'Two-tone kinetic manifesto typography (“THINK BIGGER.”) anchored by Eye seal' }
    ],
    posts: buildSuiteGridPosts('sd04', 'the_playground', [
      'P01 STUDIO ORIGIN · Leaf Portal',
      'P02 FIRST MOMENTS · Big Circle',
      'P03 EVOLUTION LAB · Tilted Frame + Circle',
      'P04 PEOPLE PLAYGROUND · Venn Circles',
      'P05 CENTRAL EYE HUB · Spikes & Wavy Line',
      'P06 EXPERIMENT ARCH · Vertical Running Label',
      'P07 CO-CREATION · Corner Orbit Accent',
      'P08 MILESTONES · Superellipse & Eye Seal',
      'P09 FUTURE DROP · Asymmetric Pill Arrow'
    ]),
    ...buildFormatSuite('the_playground', 'sd04', {
      photoHeadline: 'NOT HERE TO FOLLOW THE ORDINARY.',
      typeHeadline: 'THINK BIGGER.',
      graphicHeadline: 'IDEAS ARE BETTER WHEN THEY MOVE.',
      carouselHeadline: 'LET’S MAKE SOMETHING HAPPEN.',
      peopleHeadline: 'MINDS THAT BREAK THE MOULD.',
      experienceHeadline: 'EXPERIENCE ARCHIVE IN MOTION.',
      reel1Headline: 'IDEAS IN MOTION.',
      reel2Headline: 'INSIDE THE LAB.',
      reel3Headline: 'NOT HERE TO BE ORDINARY.'
    })
  },

  // =========================================================================
  // DIRECTION 05 — HUMAN CONNECTIONS
  // =========================================================================
  {
    id: 'dir-social-05-human-connections',
    number: 'ART-05',
    name: 'Concept 05 — Human Connections',
    shortName: '05 Human Connections',
    subtitle: 'Human-Centred Editorial Collective Identity',
    creativeTerritory: 'Human Editorial Collective · Relationships',
    vibe: 'Warm ivory paper, candid multi-person moments, companion portrait bubbles & flowing Red/Blue thread connectors',
    palette: ['#FAF8F4', '#F4F7FE', '#4076E6', '#D1211E', '#FFFFFF'],
    dominantColor: '#4076E6',
    accentColor: '#D1211E',
    colourBalanceSpec: 'Welcoming light Ivory (#FAF8F4) & Sky (#F4F7FE) surfaces with soft Cobalt/Poppy portrait rings and rounded pill typography.',
    typographyStyle: 'MADE TOMMY CONDENSED (WARM PILL BARS) + SUISSE INT’L HUMAN NOTES',
    graphicLanguage: 'Undulating Red/Blue connection threads, central Optical Eye hub ringed by 4 community bubbles & paired satellite portraits.',
    photographyTreatment: '70%+ candid human smiles, collaborative hands, backstage bonds & group portraits—zero corporate stock.',
    campaignType: 'social-art-direction',
    isSocialSuite: true,
    boardImage: '/assets/instagram/art_directions/human_connections/board_preview.jpg',
    overviewBoard: '/assets/instagram/art_directions/human_connections/overview_board.jpg',
    presentationBoard: '/assets/instagram/art_directions/human_connections/overview_board.jpg',
    rationale:
      'Puts real faces, hands, collaborations and warm community energy at the centre of the brand. Every layout pairs primary documentary moments with human detail bubbles and gentle Red/Blue undulating threads derived from the open wavy arms of the NXT LVL emblem.',
    bestFor: 'Artist onboarding, community storytelling, brand humanity & partner testimonials—warm and zero corporate clichés.',
    keyElements: [
      'Varied human-led compositions across all 9 tiles (split studio, twin connected circles, arch trio, central Eye hub, diptych)',
      'Signature Companion Portrait Bubbles connecting different perspectives of every project with wavy brand threads',
      'Centre P05 Human Heart anchors 4 surrounding portrait orbits into a luminous triple-ringed NXT LVL Optical Eye',
      'Friendly cultural manifesto & ecosystem orbit diagram highlighting people instead of cold flowcharts',
      'Warm poll Stories & safe-cropped Reels celebrating makers building side by side'
    ],
    pillarsCoverage: [
      { code: '01 ECOSYSTEM', detail: 'Four circular portrait teams linked by undulating Blue/Red arcs to the Optical Eye' },
      { code: '02 TALENT', detail: 'Arch-framed collective trio paired with studio portrait bubble & candid smiles' },
      { code: '03 EXPERIENCE', detail: 'Dancefloor closeness & musician satellite circles celebrating shared atmosphere' },
      { code: '04 THE WAY', detail: 'Human Manifesto spotlight (“MEET THE PEOPLE BEHIND THE IDEAS.”)' }
    ],
    posts: buildSuiteGridPosts('sd05', 'human_connections', [
      'P01 STUDIO PAIR · Brick Loft + Vinyl',
      'P02 CONNECTED CIRCLES · Wave Connector',
      'P03 STAGE EVOLUTION · Twin Reaction Bubbles',
      'P04 ARCH TRIO · Courtyard & Artist Portrait',
      'P05 HUMAN EYE HUB · 4 Orbiting Portraits',
      'P06 SOLAR EXPERIENCE · Crowd & Musician',
      'P07 CO-CREATION DIPTYCH · Hands & Studio',
      'P08 MILESTONES · Pavilion Crew & Crew Bubble',
      'P09 OPEN HORIZON · Forward Portrait Node'
    ]),
    ...buildFormatSuite('human_connections', 'sd05', {
      photoHeadline: 'GOOD THINGS HAPPEN WHEN PEOPLE CONNECT.',
      typeHeadline: 'MEET THE PEOPLE BEHIND THE IDEAS.',
      graphicHeadline: 'BUILT BY PEOPLE. POWERED BY CONNECTIONS.',
      carouselHeadline: 'STRONGER TOGETHER.',
      peopleHeadline: 'STORIES FROM THE ARTISTS & CREW.',
      experienceHeadline: 'MOMENTS SHARED SIDE BY SIDE.',
      reel1Headline: '10 YEARS OF PEOPLE.',
      reel2Headline: 'BUILDING SIDE BY SIDE.',
      reel3Headline: 'MEET THE MAKERS.'
    })
  }
];

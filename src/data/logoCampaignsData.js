// =========================================================================
// NXT LVL — 10 YEARS IN MOTION (LOGO-DERIVED 3×3 CAMPAIGN SERIES)
// Four New Independent Concepts Inspired Directly by the Official NXT LVL Logo:
//   1. LOGO-01 // The Logo Mosaic       (Exact architectural logo across 9 tiles)
//   2. LOGO-02 // The Living Logo       (Organic layered collage inside the logo)
//   3. LOGO-03 // The Wave X            (Wavy raised arms X + Central Circular Eye)
//   4. LOGO-04 // The Eye of Connection (Cultural ecosystem radiating from Eye)
//
// Single-Source Architecture:
//   Every post references one 1080x1080 PNG master (`tileImage`) sliced
//   from its 3240x3240 master board, reused identically across Comparison,
//   Phone Preview, Flat Grid Spread, and Post Inspector Modal.
//   Black (#000000) is strictly limited to typography, outlines, and pupil accents.
// =========================================================================

const buildPosts = (prefix, slug, roleLabels, photoRefs, captionsOverride = {}) => {
  const chapters = [
    {
      pos: 1,
      pillar: '01 THE BEGINNING',
      color: '#4076E6',
      bg: '#F3F6FD',
      headline: '10 YEARS IN THE MAKING.',
      sub: 'WHERE THE STORY STARTED.',
      defaultCaption: `10 YEARS IN THE MAKING.\n\nBefore large-scale productions and shared stages, it all started with a small room, borrowed cables, and an unwavering conviction that moments should feel extraordinary.\n\nLooking back at Chapter 01 of our decade together.\n\n#NXTLVL #10YearsInMotion #10YearsInTheMaking`
    },
    {
      pos: 2,
      pillar: '02 THE FIRST MOMENTS',
      color: '#D1211E',
      bg: '#FFF5F5',
      headline: 'IT ALL STARTED SOMEWHERE.',
      sub: 'EARLY EXPERIENCES & MEMORIES.',
      defaultCaption: `IT ALL STARTED SOMEWHERE.\n\nIntimate walls, late nights of preparation, and rooms filled with people drawn together by curiosity and music. Those first moments shaped everything that followed.\n\n#NXTLVL #ItAllStartedSomewhere #FirstMoments #10YearsInMotion`
    },
    {
      pos: 3,
      pillar: '03 THE EVOLUTION',
      color: '#D1211E',
      bg: '#FFF4F3',
      headline: '10 YEARS. THOUSANDS OF MOMENTS.',
      sub: 'THE JOURNEY OVER A DECADE.',
      defaultCaption: `10 YEARS. THOUSANDS OF MOMENTS.\n\nYear after year, every space grew richer in ambition and craft—moving from humble beginnings to open-air horizons filled with thousands of shared memories.\n\n#NXTLVL #TheEvolution #10YearsInMotion`
    },
    {
      pos: 4,
      pillar: '04 THE PEOPLE',
      color: '#4076E6',
      bg: '#EEF3FE',
      headline: 'BUILT BY PEOPLE. POWERED BY CONNECTIONS.',
      sub: 'ARTISTS, PARTNERS & COMMUNITY.',
      defaultCaption: `BUILT BY PEOPLE. POWERED BY CONNECTIONS.\n\nNo milestone exists without the artists, sound pioneers, visual designers, crew members, and community who brought every gathering to life.\n\n#NXTLVL #BuiltByPeople #TheTalent #10YearsInMotion`
    },
    {
      pos: 5,
      pillar: '05 THE ANNIVERSARY',
      color: '#D1211E',
      bg: '#FAF9F6',
      headline: '10 YEARS IN MOTION.',
      sub: 'ONE JOURNEY. COUNTLESS CONNECTIONS.',
      defaultCaption: `10 YEARS IN MOTION.\n\nOne journey. Countless connections. A new chapter ahead.\n\nCelebrating ten years of shaping experiences together.\n\n#NXTLVL #10YearsInMotion #EscapeTheOrdinary #10thAnniversary`
    },
    {
      pos: 6,
      pillar: '06 THE EXPERIENCES',
      color: '#D1211E',
      bg: '#FFF1F1',
      headline: 'CREATING MOMENTS THAT CONNECT.',
      sub: 'EXPERIENCES & PROJECTS CREATED.',
      defaultCaption: `CREATING MOMENTS THAT CONNECT.\n\nWhen atmosphere, sound, and hospitality align, strangers become part of one collective pulse. Every project was built to leave a lasting impression.\n\n#NXTLVL #TheExperience #CreatingMomentsThatConnect #10YearsInMotion`
    },
    {
      pos: 7,
      pillar: '07 THE CONNECTIONS',
      color: '#4076E6',
      bg: '#EEF3FE',
      headline: 'STRONGER TOGETHER.',
      sub: 'RELATIONSHIPS & COLLABORATIONS BUILT.',
      defaultCaption: `STRONGER TOGETHER.\n\nBehind every stage sits a circle of trust—collaborators, creative studios, and partners who pushed boundaries alongside us for a full decade.\n\n#NXTLVL #StrongerTogether #Ecosystem #10YearsInMotion`
    },
    {
      pos: 8,
      pillar: '08 THE MILESTONES',
      color: '#D1211E',
      bg: '#FFFFFF',
      headline: 'A DECADE OF MOVEMENT.',
      sub: 'COLLECTIVE MOMENTUM ACROSS PROJECTS.',
      defaultCaption: `A DECADE OF MOVEMENT.\n\nTen years measured not by statistics alone, but by the enduring energy carried forward from one creative chapter to the next.\n\n#NXTLVL #ADecadeOfMovement #10YearsInMotion`
    },
    {
      pos: 9,
      pillar: '09 THE FUTURE',
      color: '#4076E6',
      bg: '#FFF4F3',
      headline: 'THE STORY CONTINUES.',
      sub: 'A SUBTLE HINT OF WHAT COMES NEXT.',
      defaultCaption: `THE STORY CONTINUES.\n\nTen years behind us—and an open horizon ahead. Thank you to everyone who has walked this path with us.\n\n#NXTLVL #TheStoryContinues #10YearsInMotion`
    }
  ];

  return chapters.map((ch) => {
    const pKey = `p0${ch.pos}`;
    const phInfo = photoRefs[ch.pos - 1];
    return {
      id: `${prefix}-${pKey}`,
      gridPosition: ch.pos,
      role: roleLabels[ch.pos - 1],
      pillar: ch.pillar,
      pillarColor: ch.color,
      bg: ch.bg,
      textColor: '#000000',
      headline: ch.headline,
      subheadline: ch.sub,
      tileImage: `/assets/instagram/logo_concepts/${slug}/${pKey}.png`,
      image: phInfo.path,
      isPlaceholder: true,
      placeholderTag: phInfo.tag,
      placeholderDesc: phInfo.desc,
      caption: captionsOverride[ch.pos] || ch.defaultCaption,
      likes: ['7,420', '5,680', '8,150', '6,930', '11,240', '8,410', '6,520', '7,890', '9,310'][ch.pos - 1]
    };
  });
};

export const LOGO_CAMPAIGNS_DATA = [
  // =========================================================================
  // CONCEPT 01 — THE LOGO MOSAIC
  // =========================================================================
  {
    id: 'grid-logo-01-mosaic',
    number: 'LOGO-01',
    name: 'Concept 01 — The Logo Mosaic',
    shortName: '01 Logo Mosaic',
    subtitle: 'Exact Official NXT LVL Logo Recreated Across All 9 Instagram Tiles',
    vibe: 'Faithful 1:1 logo reconstruction, Cobalt Blue body, Poppy Red offset shadow, 7 spikes & eye',
    palette: ['#4076E6', '#D1211E', '#FFFFFF', '#000000'],
    dominantColor: '#4076E6',
    accentColor: '#D1211E',
    typographyStyle: 'MADE TOMMY CONDENSED + MONUMENT EXTENDED',
    campaignType: 'logo-concept-series',
    isLogoSeries: true,
    boardImage: '/assets/instagram/logo_concepts/logo_mosaic/board_preview.png',
    presentationBoard: '/assets/instagram/logo_concepts/logo_mosaic/presentation_board.png',
    rationale:
      'Forget the X entirely: the entire 3×3 Instagram grid becomes a faithful architectural enlargement of the official NXT LVL mascot logo. Row 1 houses the 7 alternating radiating crown spikes crossing documentary archive frames; Row 2 locks the concentric circular eye cleanly in Post 05 while extending both wavy raised arms and 5-fingered hands into Posts 04 and 06; Row 3 anchors the wide-stance legs across Posts 07, 08, and 09.',
    bestFor: 'Maximum logo recognisability on profile overview—instantly unmistakable as NXT LVL.',
    keyElements: [
      'Direct 1:1 vector geometry traced from the official NXT LVL mascot emblem without distortion',
      'Row 1 (P01–P03): All 7 alternating Red and Charcoal radiating crown spikes fanning above P05',
      'Row 2 (P04–P06): Central optical eye with crowd-pupil centerpiece + stretched wavy Cobalt/Red arms',
      'Row 3 (P07–P09): Wide-stance squatting pillar legs framing lower editorial photography (~65% area)',
      'Documentary textures subtly glazed inside the Cobalt Blue figure preserving crisp silhouette contrast',
      'Presentation Board + nine 1080×1080 single-source master assets shared identically across all views'
    ],
    posts: buildPosts(
      'lc01',
      'logo_mosaic',
      [
        'CROWN HALO TL · Spike Edge',
        'CROWN CENTER · All 7 Spikes',
        'CROWN HALO TR · Spike Edge',
        'LEFT WAVY ARM & 5 FINGERS',
        'CENTRAL EYE & CHEST PLATEAU',
        'RIGHT WAVY ARM & 5 FINGERS',
        'LEFT HIP & PILLAR LEG',
        'SQUATTING ARCH FOUNDATION',
        'RIGHT HIP & PILLAR LEG'
      ],
      [
        { path: '/assets/placeholders/ch01_connected_stories.jpg', tag: 'PLACEHOLDER // P01: LOFT SOUND SETUP', desc: 'Replaceable documentary placeholder: Early studio loft gear preparation.' },
        { path: '/assets/placeholders/ch02_connected_stories.jpg', tag: 'PLACEHOLDER // P02: INTIMATE ROOM FLOOR', desc: 'Replaceable documentary placeholder: Early club audience gathered close to the decks.' },
        { path: '/assets/placeholders/ch03_connected_stories.jpg', tag: 'PLACEHOLDER // P03: STAGE EVOLUTION', desc: 'Replaceable documentary placeholder: Front-of-house sound engineers facing twilight amphitheater.' },
        { path: '/assets/photos/nxt_level_81594017_10221311331954819_7661128260469653504_o.jpg', tag: 'PLACEHOLDER // P04: COLLECTIVE GATHERING', desc: 'Replaceable documentary placeholder: Community surrounding an intimate daytime booth.' },
        { path: '/assets/placeholders/ch05_colourful_movement.jpg', tag: 'PLACEHOLDER // P05: OPTICAL EYE CROWD IRIS', desc: 'Replaceable documentary placeholder: Raised hands seen through the central circular eye.' },
        { path: '/assets/placeholders/ch06_living_archive.jpg', tag: 'PLACEHOLDER // P06: GOLDEN SILHOUETTE CROWD', desc: 'Replaceable documentary placeholder: Sunset celebration silhouettes above the right wavy arm.' },
        { path: '/assets/placeholders/ch07_collab_1.jpg', tag: 'PLACEHOLDER // P07: STUDIO COLLABORATION', desc: 'Replaceable documentary placeholder: Musician and production space rehearsals.' },
        { path: '/assets/placeholders/ch08_truss_1.jpg', tag: 'PLACEHOLDER // P08: STAGE LIGHTING RIG', desc: 'Replaceable documentary placeholder: Wide stage lighting canopy framed under the squatting arch.' },
        { path: '/assets/placeholders/ch09_living_archive.jpg', tag: 'PLACEHOLDER // P09: OPEN DAWN HORIZON', desc: 'Replaceable documentary placeholder: Lone silhouette looking across morning waves toward the horizon.' }
      ]
    )
  },

  // =========================================================================
  // CONCEPT 02 — THE LIVING LOGO
  // =========================================================================
  {
    id: 'grid-logo-02-living',
    number: 'LOGO-02',
    name: 'Concept 02 — The Living Logo',
    shortName: '02 Living Logo',
    subtitle: 'Organic, Layered & Photographic Reinterpretation in Motion',
    vibe: 'Artistic circular portals, overlapping echo ribbons & archival photography flowing inside the Cobalt/Red logo',
    palette: ['#4076E6', '#D1211E', '#FFFFFF', '#000000'],
    dominantColor: '#4076E6',
    accentColor: '#D1211E',
    typographyStyle: 'MADE TOMMY CONDENSED + MONUMENT EXTENDED',
    campaignType: 'logo-concept-series',
    isLogoSeries: true,
    boardImage: '/assets/instagram/logo_concepts/living_logo/board_preview.png',
    presentationBoard: '/assets/instagram/logo_concepts/living_logo/presentation_board.png',
    rationale:
      'Preserving the unmistakable proportions and complete 9-tile presence of the official NXT LVL logo while transforming its interior and surroundings into a vibrant, layered visual archive. Documentary photography fills the wavy raised arms, torso, legs, and circular iris directly—surrounded by fluid Cobalt/Red echo curves and organic circular photo portals.',
    bestFor: 'Balancing unmistakable brand-mark silhouette recognition with expressive magazine collage photography.',
    keyElements: [
      'Complete official silhouette preserved across all 9 tiles—alive with bright clipped documentary imagery inside the figure',
      'Sweeping Red and Cobalt organic contour waves echoing out from the wavy arms across seam lines',
      'Circular & pill-shaped documentary portals framing artists, early vinyl setups, backstage prep, and open spaces (~70% imagery)',
      'Secondary B&W satellite bubbles anchoring archival nostalgia along Row 1 transitions',
      'Clean layered Poppy Red shadow + bold Cobalt stroke preserving immediate logo readability',
      'Zero heavy black backgrounds; bright pastel cream/sky grounds elevate vibrant red and blue contrast'
    ],
    posts: buildPosts(
      'lc02',
      'living_logo',
      [
        'LIVING ARCH TOP-LEFT',
        'CROWN & LOFT PORTAL',
        'LIVING ARCH TOP-RIGHT',
        'LIVING LEFT ARM GALLERY',
        'LIVING EYE CENTERPIECE',
        'LIVING RIGHT ARM GALLERY',
        'LOWER PORTAL & LEFT LEG',
        'HIP BRIDGE ARCH',
        'FUTURE PORTAL & RIGHT LEG'
      ],
      [
        { path: '/assets/placeholders/ch01_colourful_movement.jpg', tag: 'PLACEHOLDER // P01: ANALOG TURNTABLES', desc: 'Replaceable documentary placeholder: Vintage turntables, gaffer tape, and headphones overhead.' },
        { path: '/assets/placeholders/ch02_loft_crowd.jpg', tag: 'PLACEHOLDER // P02: INTIMATE LOFT SESSION', desc: 'Replaceable documentary placeholder: Close friends gathered behind early turntables under string lights.' },
        { path: '/assets/placeholders/ch03_colourful_movement.jpg', tag: 'PLACEHOLDER // P03: NIGHT MAIN STAGE', desc: 'Replaceable documentary placeholder: Vibrant cobalt/magenta festival stage rigging at night.' },
        { path: '/assets/photos/nxt_level_81514864_10221311333314853_6286808549032984576_o.jpg', tag: 'PLACEHOLDER // P04: COLLECTIVE ARTISTS', desc: 'Replaceable documentary placeholder: Performers and crew gathered closely around outdoor booth.' },
        { path: '/assets/photos/nxt_level_82038233_10221311332634836_4948017794911305728_o.jpg', tag: 'PLACEHOLDER // P05: COMMUNITY IRIS', desc: 'Replaceable documentary placeholder: Artists and friends framed inside the living optical eye.' },
        { path: '/assets/placeholders/ch08_connected_stories.jpg', tag: 'PLACEHOLDER // P06: STAGE BEAMS', desc: 'Replaceable documentary placeholder: Overhead stage spotlights slicing through atmospheric haze.' },
        { path: '/assets/placeholders/ch07_connected_stories.jpg', tag: 'PLACEHOLDER // P07: DESIGN SKETCHBOOK', desc: 'Replaceable documentary placeholder: Hand-drawn floorplans and creative color markers on wooden table.' },
        { path: '/assets/placeholders/ch08_living_archive.jpg', tag: 'PLACEHOLDER // P08: INDUSTRIAL WAREHOUSE', desc: 'Replaceable documentary placeholder: Sunlit raw architectural hall awaiting production buildout.' },
        { path: '/assets/placeholders/ch09_connected_stories.jpg', tag: 'PLACEHOLDER // P09: WARM HORIZON LIGHT', desc: 'Replaceable documentary placeholder: Golden-hour window shadow hinting toward future chapters.' }
      ]
    )
  },

  // =========================================================================
  // CONCEPT 03 — THE WAVE X
  // =========================================================================
  {
    id: 'grid-logo-03-wave-x',
    number: 'LOGO-03',
    name: 'Concept 03 — The Wave X',
    shortName: '03 The Wave X',
    subtitle: 'Two Enlarged Wavy Logo Arms Crossing at the Circular Eye Center',
    vibe: 'Enormous undulating Cobalt & Poppy X ribbons carried by the logo arms + soaring 7-spike Crown Eye',
    palette: ['#4076E6', '#D1211E', '#FFFFFF', '#000000'],
    dominantColor: '#4076E6',
    accentColor: '#D1211E',
    typographyStyle: 'MADE TOMMY CONDENSED + MONUMENT EXTENDED',
    campaignType: 'logo-concept-series',
    isLogoSeries: true,
    boardImage: '/assets/instagram/logo_concepts/wave_x/board_preview.png',
    presentationBoard: '/assets/instagram/logo_concepts/wave_x/presentation_board.png',
    rationale:
      'Constructs a dynamic anniversary X using two enlarged, undulating organic ribbons modelled directly after the NXT LVL logo’s raised wavy arms. Both multi-crest diagonal channels house documentary storytelling inside Cobalt Blue and Poppy Red borders—intersecting cleanly beneath the monumental Central Circular Eye topped by all 7 radiating crown spikes soaring into Post 02.',
    bestFor: 'High-impact diagonal X takeover uniting logo fidelity, movement, and full photographic storytelling.',
    keyElements: [
      'Two 3-crest sinusoidal wavy ribbons inspired directly by the logo arms (zero stiff straight diagonal sticks)',
      'Full documentary photography flowing seamlessly inside both diagonal X ribbons across Posts 01, 03, 05, 07, and 09',
      'Monumental Concentric Circular Eye anchored at Post 05 intersection with 7 Crown Spikes soaring into Post 02',
      'Signature Cobalt Blue & Poppy Red offset ribbon casing with crisp black contour outlines',
      'Four rounded archival photography panels filling supporting Posts 02, 04, 06, and 08 (~68% photography overall)',
      'Each tile stands alone as a balanced poster while locking mathematically across 1080px grid boundaries'
    ],
    posts: buildPosts(
      'lc03',
      'wave_x',
      [
        'X WAVE ARM TL -> SE',
        'SUPPORT + 7-SPIKE CROWN',
        'X WAVE ARM TR -> SW',
        'SUPPORT CREW PORTRAIT',
        'CENTER EYE INTERSECTION',
        'SUPPORT CROWD EUPHORIA',
        'X WAVE ARM BL -> NE',
        'SUPPORT PRODUCTION ARCH',
        'X WAVE ARM BR -> NW'
      ],
      [
        { path: '/assets/placeholders/ch01_colourful_movement.jpg', tag: 'PLACEHOLDER // P01: VINTAGE DECKS IN WAVE ARM', desc: 'Replaceable documentary placeholder: Analog turntables inside top-left diagonal wavy arm.' },
        { path: '/assets/placeholders/ch02_living_archive.jpg', tag: 'PLACEHOLDER // P02: EARLY FLOOR BELOW SPIKES', desc: 'Replaceable documentary placeholder: Intimate dancefloor crowned by radiating logo spikes.' },
        { path: '/assets/placeholders/ch03_colourful_movement.jpg', tag: 'PLACEHOLDER // P03: STAGE EVOLUTION WAVE', desc: 'Replaceable documentary placeholder: Main stage evolution inside upper-right Poppy Red wave arm.' },
        { path: '/assets/placeholders/ch04_connected_stories.jpg', tag: 'PLACEHOLDER // P04: FILM & PRODUCTION CREW', desc: 'Replaceable documentary placeholder: Behind-the-scenes creative production team on set.' },
        { path: '/assets/placeholders/ch05_colourful_movement.jpg', tag: 'PLACEHOLDER // P05: OPTICAL EYE CORE', desc: 'Replaceable documentary placeholder: Euphoric crowd inside the central intersecting circular eye.' },
        { path: '/assets/placeholders/ch06_living_archive.jpg', tag: 'PLACEHOLDER // P06: GOLDEN SILHOUETTES', desc: 'Replaceable documentary placeholder: Sunset celebration silhouettes filling right supporting tile.' },
        { path: '/assets/placeholders/ch07_connected_stories.jpg', tag: 'PLACEHOLDER // P07: STUDIO SKETCHES IN WAVE', desc: 'Replaceable documentary placeholder: Concept sketches inside bottom-left red wavy arm.' },
        { path: '/assets/placeholders/ch08_truss_1.jpg', tag: 'PLACEHOLDER // P08: STAGE ARCHITECTURE', desc: 'Replaceable documentary placeholder: Concert lighting truss and crowd below central intersection.' },
        { path: '/assets/placeholders/ch09_living_archive.jpg', tag: 'PLACEHOLDER // P09: DAWN WAVE HORIZON', desc: 'Replaceable documentary placeholder: Sunrise ocean horizon framed cleanly inside bottom-right wave arm.' }
      ]
    )
  },

  // =========================================================================
  // CONCEPT 04 — THE EYE OF CONNECTION
  // =========================================================================
  {
    id: 'grid-logo-04-eye-ecosystem',
    number: 'LOGO-04',
    name: 'Concept 04 — The Eye of Connection',
    shortName: '04 Eye of Connection',
    subtitle: 'The Circular Eye as Cultural Ecosystem Center With Four Radial Wavy Arms',
    vibe: 'Editorial concentric orbits, central optical eye & 4 outward-sprouting wavy arms into Story Portals',
    palette: ['#4076E6', '#D1211E', '#FFFFFF', '#000000'],
    dominantColor: '#4076E6',
    accentColor: '#D1211E',
    typographyStyle: 'MADE TOMMY CONDENSED + MONUMENT EXTENDED',
    campaignType: 'logo-concept-series',
    isLogoSeries: true,
    boardImage: '/assets/instagram/logo_concepts/eye_of_connection/board_preview.png',
    presentationBoard: '/assets/instagram/logo_concepts/eye_of_connection/presentation_board.png',
    rationale:
      'Positions the NXT LVL Circular Eye at Post 05 as an expressive cultural center rather than a passive crossing point. Four distinct wavy arms sprout outward radially along the diagonals toward large circular corner Story Portals—while concentric Red and Blue orbital tracks link supporting people, stages, and creative partnerships into a living ecosystem.',
    bestFor: 'Sophisticated editorial storytelling connecting heritage, people, experiences, and future evolution around one unmistakable focal eye.',
    keyElements: [
      'Central layered Optical Eye anchor (Cobalt, Dark Charcoal, White Sclera, Poppy Red iris ring & DJ lens pupil)',
      'Four independent organic wavy arm extensions branching radially from the Eye perimeter into 4 corner portals (forming an expansive X)',
      'Concentric cultural orbit rings linking satellite crew/soundcheck photography without cold corporate tech graphics',
      '7 official alternating Crown Spikes rising out of Post 05 into Post 02 orbital arch',
      'Vibrant bright ground tones ensuring Black remains strictly typographic & keyline accent only',
      'Single-source 1080×1080 master artwork + dedicated Concept Presentation Board'
    ],
    posts: buildPosts(
      'lc04',
      'eye_of_connection',
      [
        'ORBIT NODE TL · BEGINNINGS',
        'UPPER ORBIT + CROWN SPIKES',
        'ORBIT NODE TR · EVOLUTION',
        'CARDINAL ORBIT · PEOPLE',
        'CENTRAL OPTICAL EYE ANCHOR',
        'CARDINAL ORBIT · EXPERIENCES',
        'ORBIT NODE BL · CONNECTIONS',
        'LOWER ORBIT · MILESTONES',
        'ORBIT NODE BR · THE FUTURE'
      ],
      [
        { path: '/assets/placeholders/ch01_connected_stories.jpg', tag: 'PLACEHOLDER // P01: LOFT PORTAL', desc: 'Replaceable documentary placeholder: Brick loft creative setup framed inside top-left orbit portal.' },
        { path: '/assets/placeholders/ch02_colourful_movement.jpg', tag: 'PLACEHOLDER // P02: POSTER ARTIFACT', desc: 'Replaceable documentary placeholder: Hand-pasting geometric brand poster along early city walls.' },
        { path: '/assets/placeholders/ch03_connected_stories.jpg', tag: 'PLACEHOLDER // P03: FOH PORTAL', desc: 'Replaceable documentary placeholder: Soundcheck engineers overlooking main stage inside top-right portal.' },
        { path: '/assets/photos/nxt_level_81514864_10221311333314853_6286808549032984576_o.jpg', tag: 'PLACEHOLDER // P04: COLLECTIVE CIRCLE', desc: 'Replaceable documentary placeholder: Performers and friends gathered around an open-air canopy booth.' },
        { path: '/assets/placeholders/ch05_connected_stories.jpg', tag: 'PLACEHOLDER // P05: CONSOLE HANDS IN EYE', desc: 'Replaceable documentary placeholder: Mixing console close-up centered inside concentric optical eye.' },
        { path: '/assets/placeholders/ch06_living_archive.jpg', tag: 'PLACEHOLDER // P06: GOLDEN HANDS CIRCLE', desc: 'Replaceable documentary placeholder: Sunset celebration silhouettes inside cardinal right orbit portal.' },
        { path: '/assets/placeholders/ch07_collab_1.jpg', tag: 'PLACEHOLDER // P07: STUDIO SESSION', desc: 'Replaceable documentary placeholder: Studio rehearsal space framed inside bottom-left orbit portal.' },
        { path: '/assets/placeholders/ch08_colourful_movement.jpg', tag: 'PLACEHOLDER // P08: FESTIVAL STAGE NIGHT', desc: 'Replaceable documentary placeholder: Luminous cobalt festival main stage inside lower orbital arch.' },
        { path: '/assets/placeholders/ch09_living_archive.jpg', tag: 'PLACEHOLDER // P09: SUNRISE HORIZON PORTAL', desc: 'Replaceable documentary placeholder: Dawn ocean silhouette expanding toward bottom-right corner portal.' }
      ]
    )
  }
];

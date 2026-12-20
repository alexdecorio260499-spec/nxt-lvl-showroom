#!/usr/bin/env python3
"""
Single Source of Truth for the NXT LVL — 10 YEARS IN MOTION (December 2026)
Marketing Strategy & Social Media Communication Deck (17 Slides).

Strict Content Guardrails:
  - Campaign window: 21 December 2026 – 31 December 2026 (11-day retrospective)
  - Public anniversary storytelling ONLY — ZERO promotion or hints of any private NYE/NYD celebration
  - ZERO fabricated dates, names, venues, historical stats, or invented KPI numerical targets
  - Official palette: Blue #4076E6, Red #D1211E, White #FFFFFF, Black #000000
  - Photography-first transitional art direction (~75–85% photo coverage) preserving January 2027 reveal
"""

import os

ROOT = "/Users/alex/.gemini/antigravity/scratch/nxt-lvl-showroom"
BRAND_ASSETS = os.path.join(ROOT, "deliverables/deck-source/brand_assets")
PH_DIR = os.path.join(ROOT, "public/assets/placeholders")
PHOTO_DIR = os.path.join(ROOT, "public/assets/photos")
TRANS_DIR = os.path.join(ROOT, "public/assets/instagram/transitional/editorial_layer")
TRANS_DIR_ORG = os.path.join(ROOT, "public/assets/instagram/transitional/organic_frame")
TRANS_DIR_SIG = os.path.join(ROOT, "public/assets/instagram/transitional/visual_signature")

BLUE = "#4076E6"
RED = "#D1211E"
WHITE = "#FFFFFF"
BLACK = "#000000"
IVORY = "#FAF9F6"
SKY_TINT = "#F1F5FE"
BLUSH_TINT = "#FFF4F3"
BORDER = "#E5E7EB"


def ph(name):
    p = os.path.join(PH_DIR, name)
    assert os.path.exists(p), f"Missing placeholder photo: {p}"
    return p


def pht(name):
    p = os.path.join(PHOTO_DIR, name)
    assert os.path.exists(p), f"Missing photo: {p}"
    return p


def art(slug_dir, fname):
    p = os.path.join(slug_dir, fname)
    assert os.path.exists(p), f"Missing rendered artwork: {p}"
    return p


DECK_META = {
    "brand": "NXT LVL — Escape The Ordinary",
    "campaign_title": "10 YEARS IN MOTION.",
    "supporting_line": "One journey. Countless connections. A new chapter ahead.",
    "subtitle": "December 2026 — Anniversary Communication Strategy",
    "window": "21–31 December 2026 (11 Days)",
    "rebrand_launch": "January 2027",
    "cover_photo": ph("tr_beach_celebration.jpg"),
    "concept_photo": ph("tr_catamaran_party.jpg"),
    "audit_photo": pht("nxt_level_82038233_10221311332634836_4948017794911305728_o.jpg"),
}

PILLARS = [
    {
        "num": "01",
        "name": "THE ECOSYSTEM",
        "color": BLUE,
        "bg": SKY_TINT,
        "purpose": "Honour partners, collaborators, hospitality hosts, technical teams and extended creative networks.",
        "message": "Nothing lasting is built alone—NXT LVL thrives through collective trust and shared ambition.",
        "examples": "Backstage collaboration snapshots, technical production teamwork, partner shout-outs & co-authored stories.",
        "photo_dir": "Candid multi-person interactions outdoors, sound crew cabling, courtyard table brainstorming (Placeholders: tr_crew_rigging.jpg).",
        "photo": ph("tr_crew_rigging.jpg"),
    },
    {
        "num": "02",
        "name": "THE TALENT",
        "color": RED,
        "bg": BLUSH_TINT,
        "purpose": "Celebrate DJs, live musicians, visual artists, MCs and makers who shaped every room and deck.",
        "message": "Artists and creative personalities sit at the living heart of our sound and atmosphere.",
        "examples": "Backstage artist portraits, catamaran booth energy, tag-your-favourite-selector Stories & creator spotlights.",
        "photo_dir": "Unposed sunlit backstage portraits & live decks surrounded closely by smiling community (Placeholder: tr_backstage_collective.jpg).",
        "photo": ph("tr_backstage_collective.jpg"),
    },
    {
        "num": "03",
        "name": "THE EXPERIENCE",
        "color": BLUE,
        "bg": SKY_TINT,
        "purpose": "Capture unforgettable island gatherings, boat sessions, outdoor stages and sunlight-to-twilight moments.",
        "message": "Music, scenery and open-air energy designed cleanly to connect strangers into one community.",
        "examples": "Catamaran deck moments, coastal sunset pavilions, sugarcane-valley outdoor stages & nostalgic early nights.",
        "photo_dir": "Expansive golden-hour Mauritian beaches, ocean horizons, boats & lively crowd reactions (Placeholder: tr_catamaran_party.jpg).",
        "photo": ph("tr_catamaran_party.jpg"),
    },
    {
        "num": "04",
        "name": "THE NEXT LEVEL WAY",
        "color": BLACK,
        "bg": IVORY,
        "purpose": "Communicate NXT LVL's creative mindset, ambition, curiosity and quiet poise ahead of January 2027.",
        "message": "Escape the ordinary through intention, craft, human warmth and constant movement forward.",
        "examples": "Origin manifesto (Post 01), architectural milestone reflection (Post 08) & forward-looking New Year opener (Post 09).",
        "photo_dir": "Early notebook sketches, daylight pavilion scenography builds & quiet horizon dusk frames (Placeholder: tr_collective_planning.jpg).",
        "photo": ph("tr_collective_planning.jpg"),
    },
]

PHASES = [
    {
        "phase": "PHASE 1",
        "title": "REMEMBER WHERE IT STARTED",
        "dates": "21–23 December 2026",
        "posts": "Posts 01, 02 & 03",
        "color": BLUE,
        "emotional_arc": "Nostalgia, grounded honesty & pride in humble roots.",
        "summary": "Opens the retrospective around the original conviction, first intimate sound systems, and steady progression toward larger open-air experiences across the island.",
    },
    {
        "phase": "PHASE 2",
        "title": "CELEBRATE WHAT WE BUILT",
        "dates": "24–28 December 2026",
        "posts": "Posts 04, 05, 06 & 07",
        "color": RED,
        "emotional_arc": "Warmth, gratitude, peak celebration & human closeness.",
        "summary": "Places artists, partners and friends centre stage ahead of Boxing Day (26 Dec) emotional flagship reel '10 YEARS IN MOTION.', followed by coastal moments and collaborative bonds.",
    },
    {
        "phase": "PHASE 3",
        "title": "LOOK TOWARDS WHAT'S NEXT",
        "dates": "30–31 December 2026",
        "posts": "Posts 08 & 09",
        "color": BLACK,
        "emotional_arc": "Confidence, reflection & serene anticipation without spoiling January.",
        "summary": "Steps back to honour a decade of continuous creative movement before thanking everyone on 31 December and pointing quietly toward an exciting new chapter.",
    },
]

PUBLICATIONS = [
    {
        "pos": 1,
        "date": "Monday 21 December 2026",
        "time": "18:00 MUT (Rec.)",
        "theme": "The Beginning",
        "pillar": "The Next Level Way",
        "pillar_color": BLUE,
        "phase": "Phase 1 · Roots",
        "post_idea_goal": "Open the 11-day retrospective on an intimate, grounded note—showing how NXT LVL began as a few friends with sketchbooks, cables and bold ideas rather than a corporate agency, inviting early community nostalgia.",
        "objective": "Establish emotional campaign entry point and announce '10 Years In Motion' without revealing January rebrand architecture.",
        "main_message": "Great communities start small—curiosity, sketches around a table, and a desire to escape the ordinary.",
        "format": "Static Photo Post",
        "visual_concept": "Full-bleed daylight documentary frame of young organisers reviewing blueprints, vinyl and light gels; delicate top-right Blue wave trace + lower Optical Eye seal.",
        "photo_req": "Authentic non-corporate planning moment outdoors or in a creative workshop. Do NOT use office conference room photos.",
        "real_image_brief": "USE REAL ARCHIVE IMAGE: An authentic early-day behind-the-scenes photo of the founders or early crew gathered around a table with notebooks, laptops, cables, vinyl records or sketches before an early project. Daylight or warm indoor loft feel. NEVER use sterile boardroom/office stock photos.",
        "headline": "10 YEARS IN THE MAKING.",
        "subtext": "Early rooms, borrowed cables & genuine curiosity.",
        "typo_spec": "Made Tommy Condensed (White 72px drop headline) · Monument Extended top pill · Suisse Int'l subcopy.",
        "graphics_spec": "Thin Cobalt Blue wavy edge stroke top-right; small 48px Circular Eye seal bottom-right; zero obstructing central graphics.",
        "colour_usage": "Natural steel-blue archive atmosphere + #4076E6 Cobalt badge & wavy stroke + #D1211E secondary contour line.",
        "artwork": art(TRANS_DIR, "grid_p01.jpg"),
        "raw_photo": os.path.join(ROOT, "public/assets/archive/fb_2017_02_impossible_dj_silhouette.jpg"),
        "is_placeholder": False,
        "placeholder_note": "REAL ARCHIVE ASSET // fb_2017_02_impossible_dj_silhouette.jpg — Sourced from NXT LVL 'IMPOSSIBLE IS NOTHING' album (8 Feb 2017).",
        "caption": (
            "10 YEARS IN THE MAKING.\n\n"
            "Every lasting story begins long before the first crowd arrives. Ten years ago, NXT LVL started with hand-sketched ideas, borrowed cables, late conversations and one stubborn conviction: moments should never feel ordinary.\n\n"
            "Over the next eleven days, we're taking a moment to look back at the experiences, the music, and above all the people who shaped a full decade together.\n\n"
            "One journey. Countless connections. A new chapter ahead.\n\n"
            "Tell us in the comments: what was your very first NXT LVL moment?"
        ),
        "hashtags": "#NXTLVL #EscapeTheOrdinary #10YearsInMotion #10YearsInTheMaking #Mauritius #CreativeCollective",
        "cta": "Drop your earliest NXT LVL memory in the comments.",
        "fb_adapt": "Identical 1:1 visual & copy; add nostalgic opening question line above the fold to trigger longer thread replies on Facebook.",
        "story_amp": "3 frames: Repost Post 01 with 'Where did it start for you?' Poll sticker + throwback studio detail shot.",
    },
    {
        "pos": 2,
        "date": "Tuesday 22 December 2026",
        "time": "18:30 MUT (Rec.)",
        "theme": "The First Moments",
        "pillar": "The Experience",
        "pillar_color": RED,
        "phase": "Phase 1 · Roots",
        "post_idea_goal": "Take followers back to the earliest intimate rooms and raw first events—reminding longtime supporters where the trust started before larger festivals emerged.",
        "objective": "Spark warm nostalgia among longtime followers by celebrating early, intimate rooms and humble setups.",
        "main_message": "Before open horizons and festival rigs, trust was forged inches from the decks in packed intimate rooms.",
        "format": "Static Photo Post",
        "visual_concept": "Pure full-bleed warm brick-room DJ booth photograph with restraint at peak: tiny corner 'NXTLVL' badge + slender Red wave along the bottom margin.",
        "photo_req": "Intimate early vinyl booth or small room gathering showing real smiles and closeness without harsh dark club aesthetics.",
        "real_image_brief": "USE REAL ARCHIVE IMAGE: A genuine early NXT LVL archive photograph from one of the very first events—a close-up DJ booth, warm small room crowd smiling together, or first setup shot. Warm grain and real emotion; avoid pitch-black laser-heavy nightclub visuals.",
        "headline": "IT ALL STARTED SOMEWHERE.",
        "subtext": "02 // Intimate rooms & honest energy.",
        "typo_spec": "Whisper-quiet Monument Extended top micro header; zero heavy display headline on artwork so photo breathes 96%.",
        "graphics_spec": "Slender horizontal Red & Blue double wavy line running quietly across bottom footer edge + micro logo signature.",
        "colour_usage": "Warm ambient brick-and-tungsten tones (96% image) lifted subtly by Poppy Red #D1211E wave accent.",
        "artwork": art(TRANS_DIR, "grid_p02.jpg"),
        "raw_photo": ph("ch02_loft_crowd.jpg"),
        "placeholder_note": "PLACEHOLDER // ch02_loft_crowd.jpg — Swap with authentic early-year NXT LVL event archive photo.",
        "caption": (
            "IT ALL STARTED SOMEWHERE.\n\n"
            "Small rooms. Warm lights. Two turntables close enough to read every expression on the floor.\n\n"
            "There were no giant stage rigs in those early chapters—just pure curiosity, shared playlists and friends showing up early to build the vibe from scratch. Those intimate beginnings laid the blueprint for every experience that came after."
        ),
        "hashtags": "#NXTLVL #ItAllStartedSomewhere #FirstMoments #10YearsInMotion #GoodEnergy #CommunityRoots",
        "cta": "Tag someone who was there in those early rooms.",
        "fb_adapt": "Publish native photo + invite longtime attendees to share old photos directly in the Facebook comment thread.",
        "story_amp": "2 frames: Early memory Poll ('Indoor Intimate Rooms' vs 'Open-Air Sunlight') + tagged friend prompt.",
    },
    {
        "pos": 3,
        "date": "Wednesday 23 December 2026",
        "time": "17:30 MUT (Rec.)",
        "theme": "The Evolution",
        "pillar": "The Experience",
        "pillar_color": BLUE,
        "phase": "Phase 1 · Growth",
        "post_idea_goal": "Visually prove ten years of growth through a multi-slide swipe journey comparing small early setups with wide Mauritian outdoor landscapes and ambitious productions.",
        "objective": "Demonstrate how ambition, scale and creative environments grew organically across the decade.",
        "main_message": "From indoor beginnings to open island landscapes, evolution never diluted the human warmth.",
        "format": "Carousel (4 Slides)",
        "visual_concept": "Cover: vibrant Mauritius sugarcane-valley outdoor festival crowd in sunlit haze; delicate top-left Red pill + Crown Spikes corner signature.",
        "photo_req": "Slide 1 outdoor valley stage crowd; Slides 2–4 pairing early gear setups transitioning toward open-air daylight scenes (no repeated photos).",
        "real_image_brief": "USE REAL ARCHIVE CAROUSEL (4 PHOTOS): Lead Cover with a dramatic sunlit outdoor landscape event crowd (mountains/trees/open sky), followed by 3 chronological photos showing early setups progressing to larger outdoor production scenes across different Mauritius locations.",
        "headline": "10 YEARS. THOUSANDS OF MOMENTS.",
        "subtext": "03 // THE EVOLUTION",
        "typo_spec": "Made Tommy Condensed 58px white upper headline anchored cleanly under sky; Monument Extended Red badge.",
        "graphics_spec": "Clean Cobalt/Poppy double wave sweeping quietly top-left above hills + compact White/Red Crown Spikes top-right.",
        "colour_usage": "Crisp tropical greens & sunlight sky (~86%) punctuated with Poppy #D1211E pill & Cobalt #4076E6 contour.",
        "artwork": art(TRANS_DIR, "grid_p03.jpg"),
        "raw_photo": ph("tr_festival_valley_stage.jpg"),
        "placeholder_note": "PLACEHOLDER // tr_festival_valley_stage.jpg — Replace Cover & Slides 2–4 with multi-year evolution photos.",
        "caption": (
            "10 YEARS. THOUSANDS OF MOMENTS.\n\n"
            "Slide left to trace how the spaces evolved.\n\n"
            "Year by year, intimate gatherings opened out towards wide skies, lush valleys, coastal waters and more ambitious creative productions. What grew alongside the scenery was our craft—always pushing the experience a little further while holding on to the closeness that started it all."
        ),
        "hashtags": "#NXTLVL #10YearsThousandsOfMoments #TheEvolution #MauritiusEvents #EscapeTheOrdinary #10YearsInMotion",
        "cta": "Swipe through the evolution and tell us which setting felt most unforgettable.",
        "fb_adapt": "Upload as native multi-photo Facebook album/grid with crisp caption inviting longtime followers to drop memories.",
        "story_amp": "3 frames: BTS time-lapse clip teaser + Carousel share link + 'Which era did you join NXT LVL?' Quiz slider.",
    },
    {
        "pos": 4,
        "date": "Thursday 24 December 2026",
        "time": "12:30 MUT (Rec.)",
        "theme": "The People",
        "pillar": "The Talent & The Ecosystem",
        "pillar_color": RED,
        "phase": "Phase 2 · Celebration",
        "post_idea_goal": "Shift the spotlight off the logo onto the real humans—DJs, musicians, sound engineers, hosts and friends—who built NXT LVL's spirit across ten years, prompting organic tags and shares.",
        "objective": "Humanise the milestone ahead of the holiday weekend by spotlighting artists, DJs, crew and community.",
        "main_message": "Platforms, decks and stages mean nothing without the extraordinary people bringing warmth and talent to them.",
        "format": "Carousel (4–5 Portraits)",
        "visual_concept": "Cover: natural unposed backstage portrait of diverse Mauritian musicians & DJ laughing by festival tent; restrained white pill footer + corner Eye.",
        "photo_req": "Authentic backstage laughter, artists holding vinyl/instruments, crew socializing naturally—avoid posed corporate group lineups.",
        "real_image_brief": "USE REAL ARCHIVE PORTRAITS (4–5 SLIDES): Unposed, natural backstage portraits and candid moments of real NXT LVL DJs, local & guest artists, lighting/sound crew and hosts laughing together. Golden-hour natural skin tones; no stiff posed corporate team photos.",
        "headline": "BUILT BY PEOPLE. POWERED BY CONNECTIONS.",
        "subtext": "04 // BUILT BY PEOPLE.",
        "typo_spec": "Restrained clean rounded White tag bottom-left; zero oversized text crossing smiling faces.",
        "graphics_spec": "Delicate Poppy Red wavy line tracing left image perimeter + crisp 40px Optical Eye stamp bottom-right.",
        "colour_usage": "Golden late-afternoon tropical tones balanced against crisp #FFFFFF pill badge and #D1211E thread accent.",
        "artwork": art(TRANS_DIR, "grid_p04.jpg"),
        "raw_photo": ph("tr_backstage_collective.jpg"),
        "placeholder_note": "PLACEHOLDER // tr_backstage_collective.jpg — Replace with real portraits of NXT LVL artists, DJs, crew & founders.",
        "caption": (
            "BUILT BY PEOPLE. POWERED BY CONNECTIONS.\n\n"
            "NXT LVL has never been just an organiser or an events calendar. At its heart, it is a living constellation of artists, selectors, musicians, lighting designers, sound engineers, hosts and dreamers who share a common pulse.\n\n"
            "Today we celebrate everyone who stepped up to the decks, tuned a stage at sunrise, hosted an unforgettable room or danced alongside us.\n\n"
            "Tag an artist or friend who defined this decade for you."
        ),
        "hashtags": "#NXTLVL #BuiltByPeople #TheTalent #TheEcosystem #10YearsInMotion #MauritiusTalent",
        "cta": "Tag someone who shaped the soundtrack or spirit of these ten years.",
        "fb_adapt": "Publish Carousel as native square gallery tagging collaborators directly in photo tags (with prior consent).",
        "story_amp": "4 frames: 'Who shaped your best NXT LVL memory?' Question Sticker + spotlight re-shares of tagged creators.",
    },
    {
        "pos": 5,
        "date": "Saturday 26 December 2026",
        "time": "17:00 MUT (Rec.)",
        "theme": "The Anniversary (Centrepiece)",
        "pillar": "All Four Editorial Pillars",
        "pillar_color": RED,
        "phase": "Phase 2 · Peak Centrepiece",
        "post_idea_goal": "Deliver the emotional centrepiece of the entire campaign on 26 December—uniting 10 years of music, nature and community hugs into one high-impact Reel without promoting the private NYE celebration.",
        "objective": "Deliver the emotional heart of the campaign: celebrate the full ten-year arc publicly while seeding subtle future identity hints.",
        "main_message": "Ten years in motion: one journey, countless connections, a new chapter ahead.",
        "format": "Instagram Reel #1 (20–30s Montage) + Safe-Crop Cover",
        "visual_concept": "Joyful beach sunset celebration under filao trees beside bamboo DJ booth, gently encircled by concentric Blue/Red dashed rings + top Crown Spikes.",
        "photo_req": "Energetic sunlit outdoor celebration capturing hugs, raised hands & music together across golden hour.",
        "real_image_brief": "USE REAL ARCHIVE VIDEO + COVER FRAME: Sun-drenched 20–30s vertical montage blending iconic real NXT LVL highlights (crowd embraces under trees, DJs at sunset, boat energy, smiling faces), paired with a warm golden-hour beachfront group celebration shot as the 1:1 cover.",
        "headline": "10 YEARS IN MOTION.",
        "subtext": "One journey. Countless connections. A new chapter ahead.",
        "typo_spec": "Made Tommy Condensed 94px centered white statement + Monument Extended support pill anchored inside safe square window.",
        "graphics_spec": "Concentric dashed #4076E6/#D1211E circular Eye geometry framing crowd + clean Crown Spikes atop '10 YEARS IN MOTION.'",
        "colour_usage": "Warm twilight coral & ocean horizon anchored cleanly with Official White, Cobalt #4076E6 & Poppy #D1211E accents.",
        "artwork": art(TRANS_DIR, "grid_p05.jpg"),
        "raw_photo": ph("tr_beach_celebration.jpg"),
        "placeholder_note": "PLACEHOLDER // tr_beach_celebration.jpg & reel_01_10years.jpg — Replace with real multi-year anniversary highlight footage.",
        "caption": (
            "10 YEARS IN MOTION.\n\n"
            "One journey. Countless connections. A new chapter ahead.\n\n"
            "For ten years, NXT LVL has lived through every room transformed, every beat carried across water and mountain air, and every conversation that turned strangers into lifelong collaborators.\n\n"
            "We aren't slowing down—we're stepping forward together. Thank you for being part of the movement.\n\n"
            "Save this reel & share your favourite memory with us."
        ),
        "hashtags": "#NXTLVL #10YearsInMotion #EscapeTheOrdinary #10thAnniversary #OneJourneyCountlessConnections",
        "cta": "Share the Reel to your Story and tag @nxtlvl with your favourite memory.",
        "fb_adapt": "Native vertical video upload on Facebook Page + pin post to top of page through 30 December.",
        "story_amp": "4 frames: Share Reel #1 live preview + 'Tap to watch full 10-year story' + thank-you selfie clip from founder/team.",
    },
    {
        "pos": 6,
        "date": "Sunday 27 December 2026",
        "time": "16:30 MUT (Rec.)",
        "theme": "The Experiences",
        "pillar": "The Experience",
        "pillar_color": BLUE,
        "phase": "Phase 2 · Experiences",
        "post_idea_goal": "Capture NXT LVL's unmistakable Mauritian lifestyle DNA—ocean breezes, catamaran decks, open-air daylight music and carefree community joy.",
        "objective": "Showcase the unmistakable lifestyle character of NXT LVL gatherings—boats, daylight ocean, music and pure joy.",
        "main_message": "Curating atmospheres where scenery, music and people lock naturally into one unforgettable moment.",
        "format": "Instagram Reel #2 (People & Experiences · 15–20s)",
        "visual_concept": "Catamaran deck party sailing past Le Morne mountain; signature Cobalt Blue bottom-left wave gliding softly beside white linen crowd + concise lower-right headline.",
        "photo_req": "Authentic daylight catamaran boat experience, sunset lagoon beach energy & carefree outdoor joy in Mauritius.",
        "real_image_brief": "USE REAL ARCHIVE VIDEO + BOAT/BEACH FRAME: Bright, dynamic real footage from catamaran boat sessions, coastal pop-ups and lagoon beach gatherings (turquoise water, linen outfits, sunset dancing). Zero indoor dark room clips.",
        "headline": "CREATING MOMENTS THAT CONNECT.",
        "subtext": "06 // THE EXPERIENCES",
        "typo_spec": "Made Tommy Condensed 56px white drop headline right-aligned; tiny Monument Extended '06 // THE EXPERIENCES' overhead.",
        "graphics_spec": "Smooth flowing Cobalt/Poppy wavy edge line along lower-left hull + compact white corner NXTLVL pill.",
        "colour_usage": "Turquoise Indian Ocean & crisp linen whites (~90%) kissed gently by Cobalt #4076E6 wave motif.",
        "artwork": art(TRANS_DIR, "grid_p06.jpg"),
        "raw_photo": ph("tr_catamaran_party.jpg"),
        "placeholder_note": "PLACEHOLDER // tr_catamaran_party.jpg — Replace with archival GroovBoat / outdoor event footage & deck photos.",
        "caption": (
            "CREATING MOMENTS THAT CONNECT.\n\n"
            "From sunlit decks moving across calm lagoons to barefoot sunset sets beneath coastal trees, every gathering was always built around one simple feeling: being completely present together.\n\n"
            "When atmosphere, sound and openness line up, moments stop feeling like events—they become shared chapters you carry long after the sun sets."
        ),
        "hashtags": "#NXTLVL #CreatingMomentsThatConnect #TheExperience #Mauritius #BoatSession #OpenAir",
        "cta": "Vote in today's Story poll: catamaran waves or sunset beach session?",
        "fb_adapt": "Native vertical Reel cross-post targeting Mauritius music, lifestyle and outdoor community interests.",
        "story_amp": "3 frames: 'At Sea vs Sunset Beach' interactive Poll Story + teaser frame pointing directly to Reel #2.",
    },
    {
        "pos": 7,
        "date": "Monday 28 December 2026",
        "time": "18:00 MUT (Rec.)",
        "theme": "The Connections",
        "pillar": "The Ecosystem",
        "pillar_color": BLUE,
        "phase": "Phase 2 · Ecosystem",
        "post_idea_goal": "Recognise the collaborative ecosystem—sound technicians, stage riggers, venue hosts and creative partners—positioning NXT LVL subtly as a connected network before January's full repositioning.",
        "objective": "Highlight the collaborative ecosystem—sound, production, artists and partners working hand-in-hand behind every moment.",
        "main_message": "We go further together than any single creator or organiser ever could alone.",
        "format": "Carousel (3 Collaborative Stories)",
        "visual_concept": "Open-air rigging moment: two Mauritian crew collaborators smiling while coiling stage cables overlooking sugarcane hills and ocean; subtle dual-wave underline.",
        "photo_req": "Authentic side-by-side collaboration, shared laughter during prep, equipment setup or design discussion.",
        "real_image_brief": "USE REAL ARCHIVE CAROUSEL (3 PHOTOS): Candid shots of partners, production technicians, hospitality teams and DJs working side-by-side (coiling audio cables outdoors, testing lights together, sharing laughs pre-doors) showing real human trust.",
        "headline": "STRONGER TOGETHER.",
        "subtext": "07 // CONNECTIONS",
        "typo_spec": "Made Tommy Condensed 58px clean lower-left title underlined by subtle Red/Blue wave; Poppy corner pill badge.",
        "graphics_spec": "190px Cobalt/Red wavy underline anchored directly beneath headline + discreet corner pill.",
        "colour_usage": "Lush coastal green lawn & natural sunlight (~92%) accented cleanly with #4076E6 & #D1211E accents.",
        "artwork": art(TRANS_DIR, "grid_p07.jpg"),
        "raw_photo": ph("tr_crew_rigging.jpg"),
        "placeholder_note": "PLACEHOLDER // tr_crew_rigging.jpg — Replace with real collaborator/technical team & host partnership photos.",
        "caption": (
            "STRONGER TOGETHER.\n\n"
            "Behind every effortless sunset transition sits hours of teamwork you rarely see: audio cables taped cleanly before guests step in, creative teams sketching spaces together, and partners trusting a shared vision.\n\n"
            "Ten years taught us the simplest truth—our biggest strength has always been the ecosystem of people willing to build together."
        ),
        "hashtags": "#NXTLVL #StrongerTogether #TheEcosystem #10YearsInMotion #CreativeCommunity #Mauritius",
        "cta": "Shout out a collaborator or partner you love creating with.",
        "fb_adapt": "Multi-photo carousel highlighting team & partner roles; invite creative collaborators to connect.",
        "story_amp": "3 frames: Collaborator spotlight Story + quick behind-the-scenes check frame + Community shoutout re-share.",
    },
    {
        "pos": 8,
        "date": "Wednesday 30 December 2026",
        "time": "17:30 MUT (Rec.)",
        "theme": "The Milestones",
        "pillar": "The Next Level Way",
        "pillar_color": BLACK,
        "phase": "Phase 3 · Looking Ahead",
        "post_idea_goal": "Pull back the curtain on the ambition, architectural spaces and production craft behind the scenes—proving NXT LVL builds meaningful physical environments, not just playlists.",
        "objective": "Reflect honestly on the craft, spatial creativity and resilience built over ten years without inventing numbers.",
        "main_message": "A decade measured not just in dates, but in momentum carried cleanly from project to project.",
        "format": "Instagram Reel #3 (Behind The Scenes · 15–20s)",
        "visual_concept": "Wide sunlit industrial build showing white architectural arches rising in daylight; super-restrained upper White pill + micro corner Optical Eye.",
        "photo_req": "Production build, spatial design, stage rigging or distinctive venue transformation showing creative ambition.",
        "real_image_brief": "USE REAL ARCHIVE BTS VIDEO + WIDE SHOT: Fast daylight time-lapse or raw handheld footage showing empty venues/fields transformed—crew raising arches, rigging lighting trusses, setting up sound systems or building custom scenic structures.",
        "headline": "A DECADE OF MOVEMENT.",
        "subtext": "08 // Production & craft.",
        "typo_spec": "Compact upper-left frosted white pill badge keeping central warehouse build 95% clear & monumental.",
        "graphics_spec": "Minimal corner 40px Optical Eye seal top-right + subtle clean spatial composition.",
        "colour_usage": "Sunlit steel-blue warehouse light & warm wood accents framed gently by clean White pill & Black/Red Eye.",
        "artwork": art(TRANS_DIR, "grid_p08.jpg"),
        "raw_photo": ph("ed_pavilion_build.jpg"),
        "placeholder_note": "PLACEHOLDER // ed_pavilion_build.jpg & reel_02_bts.jpg — Swap with documented NXT LVL production & setup footage.",
        "caption": (
            "A DECADE OF MOVEMENT.\n\n"
            "Taking empty rooms, open fields and quiet decks and turning them into living spaces takes patience, late nights and relentless attention to detail.\n\n"
            "Looking back across ten years, every milestone reminds us not to stand still—because momentum is built by always asking what a moment could feel like next."
        ),
        "hashtags": "#NXTLVL #ADecadeOfMovement #TheNextLevelWay #BehindTheScenes #EventCraft #10YearsInMotion",
        "cta": "Save this Reel if you appreciate the craft behind the scenes.",
        "fb_adapt": "Native short Reel paired with short BTS reflection highlighting attention to detail and teamwork.",
        "story_amp": "3 frames: Raw behind-the-scenes build clip + 'What goes into setup day' Question box + Reel #3 preview sticker.",
    },
    {
        "pos": 9,
        "date": "Thursday 31 December 2026",
        "time": "16:00 MUT (Rec.)",
        "theme": "The Future",
        "pillar": "The Next Level Way",
        "pillar_color": BLUE,
        "phase": "Phase 3 · Next Chapter",
        "post_idea_goal": "Close 2026 on 31 December with genuine thank-you gratitude and quiet anticipation for January 2027—leaving the audience curious for what comes next while protecting private NYE celebration discretion.",
        "objective": "Close the 10-year retrospective gracefully with deep community gratitude and curiosity for January's reveal—zero NYE private rave promotion.",
        "main_message": "One decade down. A new chapter ahead. Stay close for what unfolds in January.",
        "format": "Static Photo / Short Atmospheric Loop",
        "visual_concept": "Serene Mauritian volcanic rock headland looking toward a golden-blue horizon at dusk; discreet upper-right Red/Blue wave + clear white headline.",
        "photo_req": "Expansive sunset horizon over water communicating calm gratitude, optimism and openness—never nightclub party flyers.",
        "real_image_brief": "USE REAL ATMOSPHERIC HORIZON SHOT: A calm, wide twilight photograph or subtle slow-motion loop looking out toward the Mauritian coast or open horizon at sunset—evoking openness, optimism and a fresh January horizon (never party flyers or DJ posters).",
        "headline": "THE STORY CONTINUES.",
        "subtext": "One decade down. A new chapter ahead.",
        "typo_spec": "Made Tommy Condensed 70px clean headline at upper sky corner + Monument Extended label & crisp double wave underline.",
        "graphics_spec": "Subtle Poppy Red & Cobalt Blue sweeping curve along top-right sky horizon hinting cleanly at what comes next.",
        "colour_usage": "Natural warm twilight coral & Cobalt-blue sea horizon harmonizing directly with official brand tones.",
        "artwork": art(TRANS_DIR, "grid_p09.jpg"),
        "raw_photo": ph("tr_twilight_horizon.jpg"),
        "placeholder_note": "PLACEHOLDER // tr_twilight_horizon.jpg — Replace with calm twilight/horizon visual from Mauritius coastline.",
        "caption": (
            "THE STORY CONTINUES.\n\n"
            "One decade down. A new chapter ahead.\n\n"
            "As the year draws to a close, all we feel is gratitude—for every person who trusted us, created alongside us, shared music under open skies and made ten years feel unforgettable.\n\n"
            "Everything we've learned over this decade has been leading toward what comes next. Wishing you brightness, connection and fresh energy ahead.\n\n"
            "Stay close. The next chapter starts in January."
        ),
        "hashtags": "#NXTLVL #TheStoryContinues #EscapeTheOrdinary #NewChapter #10YearsInMotion #Mauritius",
        "cta": "Turn on notifications—we begin unveiling the next chapter in January.",
        "fb_adapt": "Matching end-of-year gratitude graphic & warm community thank-you note anchored on January curiosity.",
        "story_amp": "3 frames: Team year-end thank-you message + subtle graphic teaser ('January 2027') + community highlights roundup.",
    },
]

TYPOGRAPHY_SYSTEM = [
    {
        "font_name": "MADE TOMMY CONDENSED",
        "specimen": "10 YEARS IN MOTION.",
        "role": "Primary Headlines & Bold Statements",
        "color": BLUE,
        "why": "Narrow tall letterforms pack bold editorial authority into compact horizontal width—leaving 75–85%+ of the photo unobstructed on mobile screens instead of covering faces or scenery.",
    },
    {
        "font_name": "MONUMENT EXTENDED",
        "specimen": "01 // ESCAPE THE ORDINARY",
        "role": "Uppercase Eyebrows, Pills & Metadata",
        "color": RED,
        "why": "Ultra-wide architectural stance creates striking contrast against condensed titles—signalling an independent cultural & creative studio aesthetic rather than generic nightclub or SaaS templates.",
    },
    {
        "font_name": "SUISSE INT'L REGULAR",
        "specimen": "One journey. Countless connections. Real stories told clearly.",
        "role": "Captions, Copy & Narrative Context",
        "color": BLACK,
        "why": "Clean Swiss neo-grotesk geometry guarantees effortless mobile reading across multi-paragraph captions while staying visually quiet next to expressive display headers and brand shapes.",
    },
]

REELS_DETAIL = [
    {
        "num": "REEL 01",
        "post_ref": "Post 05 · Sat 26 Dec (Anniversary Centrepiece)",
        "title": "10 YEARS OF NXT LVL — '10 YEARS IN MOTION.'",
        "duration": "22–28 Seconds",
        "hook": "0–2s: Full-frame sunlit beach sunset crowd hug & music swell + clean white '10 YEARS IN MOTION.' statement.",
        "sequence": "Early brick-room vinyl spins -> soundcheck hands -> Mauritius sugarcane outdoor stage -> boat deck dancing -> twilight beach celebration.",
        "onscreen_text": "'10 YEARS IN MOTION.' (0–3s) · 'ONE JOURNEY.' (8s) · 'COUNTLESS CONNECTIONS.' (15s) · 'A NEW CHAPTER AHEAD.' (22s).",
        "music": "Uplifting warm melodic organic house / Balearic sunset groove starting sparse and opening cleanly at 0:07.",
        "rhythm": "Conversational heartbeat pacing: 1.5s–2.0s shots early, accelerating to 0.7s–1.0s celebratory cuts in final 8 seconds.",
        "closing": "Official subtle NXT LVL emblem + clean White typography lockup '10 YEARS IN MOTION · JAN 2027 AHEAD.'",
        "cover_img": art(TRANS_DIR, "reel_01_10years.jpg"),
    },
    {
        "num": "REEL 02",
        "post_ref": "Post 06 · Sun 27 Dec (The Experiences)",
        "title": "PEOPLE & EXPERIENCES — 'CREATING MOMENTS THAT CONNECT.'",
        "duration": "15–20 Seconds",
        "hook": "0–2s: Turquoise ocean spray on catamaran bow tilting smoothly to smiling friends dancing in linen.",
        "sequence": "Catamaran deck close-ups -> DJ adjusting sunset mixer -> barefoot coastal pavilion grooving -> golden twilight cheers.",
        "onscreen_text": "'IT WAS NEVER JUST ABOUT EVENTS.' (0–4s) · 'IT WAS ABOUT FEELING PRESENT.' (9s) · 'CREATING MOMENTS THAT CONNECT.' (14s).",
        "music": "Sun-drenched Afro-melodic / warm coastal tempo synced gently to ocean motion and smiling crowd cheers.",
        "rhythm": "Smooth cross-cutting & natural motion matches (glasses clinking, waves, DJ hand sweeps).",
        "closing": "Clean subtle Cobalt wave underline + Optical Eye corner mark over twilight ocean horizon.",
        "cover_img": art(TRANS_DIR, "reel_03_people.jpg"),
    },
    {
        "num": "REEL 03",
        "post_ref": "Post 08 · Wed 30 Dec (The Milestones)",
        "title": "BEHIND THE SCENES — 'A DECADE OF MOVEMENT.'",
        "duration": "15–18 Seconds",
        "hook": "0–2s: Hands rolling gaffer tape & blueprint plans shifting straight into daylight hall rigging time-lapse.",
        "sequence": "Table sketches & fabric swatches -> routing sound cables across green lawn -> lifting white scenic arches -> testing warm sunset lights.",
        "onscreen_text": "'BEFORE EVERY DOOR OPENS...' (0–4s) · 'HOURS OF CRAFT & TRUST.' (8s) · 'A DECADE OF MOVEMENT.' (13s).",
        "music": "Crisp understated percussive groove letting subtle ambient audio cues (cable snap, laughter, soundcheck bass) shine.",
        "rhythm": "Rhythmic action cuts matching physical craft actions—human, grounded and zero over-polished agency gloss.",
        "closing": "Slim white card strip at centre safe-zone: 'BEHIND EVERY MOMENT · NXT LVL.'",
        "cover_img": art(TRANS_DIR, "reel_02_bts.jpg"),
    },
]

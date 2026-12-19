#!/usr/bin/env python3
"""
Builds the 19-page 16:9 Editorial PDF Strategy Deck for NXT LVL — 10 YEARS IN MOTION
from deck_data.py via headless Google Chrome (--print-to-pdf) with selectable vector text
and Google Fonts (Barlow Condensed, Syncopate, Plus Jakarta Sans).
"""

import math
import os
import json
import subprocess
from deck_data import (
    ROOT, BRAND_ASSETS, PH_DIR, PHOTO_DIR, TRANS_DIR, TRANS_DIR_ORG, TRANS_DIR_SIG,
    BLUE, RED, BLACK, WHITE, IVORY, SKY_TINT, BLUSH_TINT, BORDER,
    DECK_META, PILLARS, PHASES, PUBLICATIONS, TYPOGRAPHY_SYSTEM, REELS_DETAIL,
    ph, pht, art
)

SCRATCH = "/Users/alex/.gemini/antigravity/brain/24fb05d5-8060-40dc-8377-120657c8fbca/scratch"
CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
OUT_PDF = os.path.join(ROOT, "deliverables/NXT_LVL_10_Years_In_Motion_Strategy_Deck.pdf")

with open(os.path.join(SCRATCH, "logo_vectors.json")) as f:
    LOGO = json.load(f)
BODY_D, EYE_VEC, SPIKES_VEC = LOGO["bodyPath"], LOGO["eye"], LOGO["spikes"]


def uri(path):
    return f"file://{path}"


def esc(text):
    return (
        str(text)
        .replace("&", "&amp;")
        .replace("<", "&lt;")
        .replace(">", "&gt;")
    )


def nl2br(text):
    return esc(text).replace("\n", "<br/>")


def svg_logo(w=52):
    h = round(w * 0.84)
    spikes = "".join(f'<path d="{s["d"]}" fill="{RED if s["is_red"] else BLACK}"/>' for s in SPIKES_VEC)
    return f'''<svg width="{w}" height="{h}" viewBox="0 0 1000 840" fill="none" style="display:block;flex-shrink:0;">
      {spikes}
      <circle cx="{EYE_VEC["cx"]}" cy="{EYE_VEC["cy"]}" r="{EYE_VEC["outerR"]}" fill="#FFFFFF" stroke="#000000" stroke-width="15"/>
      <circle cx="{EYE_VEC["cx"]}" cy="{EYE_VEC["cy"]}" r="{EYE_VEC["irisR"]}" fill="none" stroke="{RED}" stroke-width="11"/>
      <circle cx="{EYE_VEC["cx"]}" cy="{EYE_VEC["cy"]}" r="{EYE_VEC["pupilR"]}" fill="#000000"/>
      <g transform="translate(14,4)"><path d="{BODY_D}" fill="{RED}"/></g>
      <path d="{BODY_D}" fill="{BLUE}" stroke="#000000" stroke-width="11" stroke-linejoin="round"/>
    </svg>'''


def svg_eye(size=44):
    return f'''<svg width="{size}" height="{size}" viewBox="0 0 100 100" fill="none" style="display:block;flex-shrink:0;">
      <circle cx="50" cy="50" r="45" fill="#FFFFFF" stroke="#000000" stroke-width="6"/>
      <circle cx="50" cy="50" r="33" fill="none" stroke="{RED}" stroke-width="5"/>
      <circle cx="50" cy="50" r="23" fill="none" stroke="{BLUE}" stroke-width="4.5"/>
      <circle cx="50" cy="50" r="13" fill="#000000"/>
    </svg>'''


def svg_spikes(w=90):
    h = round(w * 0.42)
    spikes = "".join(f'<path d="{s["d"]}" fill="{RED if s["is_red"] else BLACK}"/>' for s in SPIKES_VEC)
    return f'<svg width="{w}" height="{h}" viewBox="240 0 520 390" fill="none" style="display:block;">{spikes}</svg>'


def svg_wave(w=420, h=22, amp=5, cyc=5, sw=3.5):
    pts = []
    for i in range(101):
        t = i / 100
        x = 6 + t * (w - 12)
        y = (h / 2) + math.sin(2 * math.pi * cyc * t) * amp
        pts.append(f"{x:.1f},{y:.1f}")
    d = "M " + " L ".join(pts)
    return f'''<svg width="{w}" height="{h}" viewBox="0 0 {w} {h}" fill="none" style="display:block;">
      <path d="{d}" stroke="{RED}" stroke-width="{sw}" stroke-linecap="round" transform="translate(2,2)" opacity="0.9"/>
      <path d="{d}" stroke="{BLUE}" stroke-width="{sw}" stroke-linecap="round"/>
    </svg>'''


def slide_header(num_str, eyebrow, title, subtitle="", accent=BLUE):
    return f'''
    <div style="display:flex;justify-content:space-between;align-items:flex-end;padding-bottom:14px;border-bottom:2px solid #E5E7EB;margin-bottom:22px;">
      <div>
        <div style="display:flex;align-items:center;gap:12px;margin-bottom:6px;">
          <span class="badge" style="background:{accent};color:#FFFFFF;">SLIDE {num_str}</span>
          <span class="h-ext" style="font-size:12px;color:{RED};letter-spacing:0.14em;">{esc(eyebrow)}</span>
        </div>
        <h1 class="h-cond" style="font-size:56px;color:#000000;line-height:0.90;">{esc(title)}</h1>
        {f'<div style="font-size:16px;color:#525252;margin-top:6px;font-weight:500;">{esc(subtitle)}</div>' if subtitle else ''}
      </div>
      <div style="display:flex;align-items:center;gap:12px;">
        {svg_logo(46)}
        <div style="text-align:right;">
          <div class="h-ext" style="font-size:11px;color:#000000;">NXT LVL</div>
          <div style="font-size:10px;font-weight:700;color:{RED};letter-spacing:0.10em;">10 YEARS IN MOTION</div>
        </div>
      </div>
    </div>'''


def slide_footer(num_str, right_note="CONFIDENTIAL · OWNER & TEAM APPROVAL DECK · DEC 2026"):
    return f'''
    <div style="position:absolute;left:56px;right:56px;bottom:24px;display:flex;justify-content:space-between;align-items:center;border-top:1px solid #E5E7EB;padding-top:10px;font-size:11px;color:#6B7280;font-weight:600;letter-spacing:0.06em;">
      <span>NXT LVL — ESCAPE THE ORDINARY · DECEMBER 2026 COMMUNICATION STRATEGY</span>
      <span>{esc(right_note)} &nbsp;|&nbsp; {num_str} / 19</span>
    </div>'''


def wrap_slide(inner, bg=WHITE):
    return f'<section class="slide" style="background:{bg};">{inner}</section>'


def build_slides():
    slides = []

    # -------------------------------------------------------------------------
    # SLIDE 01 — COVER
    # -------------------------------------------------------------------------
    s01 = f'''
    <div style="display:grid;grid-template-columns:1.05fr 1fr;gap:44px;height:100%;padding:56px 60px;align-items:center;">
      <div style="display:flex;flex-direction:column;justify-content:space-between;height:100%;padding:12px 0;">
        <div style="display:flex;align-items:center;gap:16px;">
          {svg_logo(68)}
          <div>
            <div class="h-ext" style="font-size:16px;color:#000000;">NXT LVL</div>
            <div style="font-size:12px;font-weight:700;color:{RED};letter-spacing:0.16em;">ESCAPE THE ORDINARY</div>
          </div>
        </div>

        <div>
          <div style="display:inline-flex;align-items:center;gap:10px;margin-bottom:20px;">
            <span class="badge" style="background:{BLUE};color:#FFFFFF;">21–31 DECEMBER 2026 · MAURITIUS</span>
            <span class="badge" style="background:{RED};color:#FFFFFF;">CLIENT STRATEGY DECK</span>
          </div>
          <h1 class="h-cond" style="font-size:108px;line-height:0.86;color:#000000;margin-bottom:18px;">
            NXT LVL —<br/><span style="color:{BLUE};">10 YEARS</span> <span style="color:{RED};">IN MOTION.</span>
          </h1>
          <div style="margin-bottom:22px;">{svg_wave(460, 26, 6, 5, 4.5)}</div>
          <p style="font-size:24px;font-weight:600;color:#111111;line-height:1.35;max-width:680px;">
            December 2026 — Anniversary Communication Strategy
          </p>
          <p style="font-size:18px;color:#4B5563;line-height:1.5;max-width:680px;margin-top:12px;">
            “One journey. Countless connections. A new chapter ahead.”
          </p>
        </div>

        <div style="background:{SKY_TINT};border:1.5px solid #D1DFFA;border-radius:16px;padding:18px 24px;display:flex;justify-content:space-between;align-items:center;">
          <div>
            <div class="h-ext" style="font-size:10px;color:{BLUE};margin-bottom:4px;">APPROVAL DOCUMENT // 11-DAY EXECUTION SPRINT</div>
            <div style="font-size:14px;font-weight:700;color:#111;">9 Feed Publications · 3 Hero Reels · Art &amp; Typography System · Jan 2027 Bridge</div>
          </div>
          {svg_eye(44)}
        </div>
      </div>

      <div style="height:100%;min-height:0;display:grid;grid-template-rows:1fr 168px;gap:18px;">
        <div style="min-height:0;border-radius:28px;overflow:hidden;border:4px solid {BLUE};box-shadow:14px 14px 0 {RED};position:relative;">
          <img src="{uri(DECK_META['cover_photo'])}" style="width:100%;height:100%;object-fit:cover;object-position:center 35%;display:block;"/>
          <div style="position:absolute;top:22px;right:22px;background:rgba(255,255,255,0.92);padding:8px 16px;border-radius:99px;font-size:11px;font-weight:800;letter-spacing:0.10em;color:#000;">
            PLACEHOLDER LIFESTYLE IMAGE
          </div>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:16px;min-height:0;">
          <div style="border-radius:16px;overflow:hidden;border:2px solid #E5E7EB;min-height:0;"><img src="{uri(ph('tr_catamaran_party.jpg'))}" style="width:100%;height:100%;object-fit:cover;display:block;"/></div>
          <div style="border-radius:16px;overflow:hidden;border:2px solid #E5E7EB;min-height:0;"><img src="{uri(ph('tr_collective_planning.jpg'))}" style="width:100%;height:100%;object-fit:cover;object-position:center 30%;display:block;"/></div>
          <div style="border-radius:16px;overflow:hidden;border:2px solid #E5E7EB;min-height:0;"><img src="{uri(ph('tr_backstage_collective.jpg'))}" style="width:100%;height:100%;object-fit:cover;object-position:center 28%;display:block;"/></div>
        </div>
      </div>
    </div>'''
    slides.append(wrap_slide(s01, IVORY))

    # -------------------------------------------------------------------------
    # SLIDE 02 — EXECUTIVE SUMMARY
    # -------------------------------------------------------------------------
    cards_02 = [
        ("CAMPAIGN WINDOW", "11 DAYS RAPID SPRINT", "21 December – 31 December 2026 across Instagram & Facebook, structured for immediate batch approval & fast publishing.", BLUE),
        ("NINE PUBLICATIONS", "3-ACT STORYTELLING", "Monday 21 Dec through Thursday 31 Dec (skipping Fri 25 & Tue 29 Dec to pace the retrospective cleanly).", RED),
        ("FOUR PILLARS", "UNIFIED BRAND VOICE", "The Ecosystem · The Talent · The Experience · The Next Level Way woven cleanly into one human milestone story.", BLUE),
        ("TRANSITIONAL ART", "75–85% PHOTO FIRST", "Keep NXT LVL's raw, sunlit boat/beach/music photography as hero while seeding subtle Wave, Eye & Spike hints ahead of Jan 2027.", RED),
    ]
    grid_02 = "".join(
        f'''<div class="card" style="padding:24px;border-top:6px solid {col};background:#FFFFFF;">
          <div class="h-ext" style="font-size:11px;color:{col};margin-bottom:8px;">{ey}</div>
          <div class="h-cond" style="font-size:40px;color:#000000;margin-bottom:10px;">{hd}</div>
          <p style="font-size:16px;color:#374151;line-height:1.48;">{bd}</p>
        </div>'''
        for ey, hd, bd, col in cards_02
    )
    s02 = f'''<div class="pad-slide">
      {slide_header("02", "EXECUTIVE OVERVIEW", "CAMPAIGN SNAPSHOT & STRATEGIC DIRECTION", "Public retrospective building genuine community momentum ahead of the January 2027 rebrand reveal.")}
      <div style="display:grid;grid-template-columns:1.2fr 0.8fr;gap:28px;height:755px;">
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:20px;align-content:start;">
          {grid_02}
          <div style="grid-column:span 2;background:{SKY_TINT};border:1.5px solid #D1DFFA;border-radius:18px;padding:22px 26px;display:flex;gap:22px;align-items:center;">
            {svg_eye(52)}
            <div>
              <div class="h-ext" style="font-size:11px;color:{BLUE};margin-bottom:6px;">EXPECTED AUDIENCE EXPERIENCE &amp; BOUNDARY</div>
              <p style="font-size:16px;color:#111;line-height:1.45;">
                Followers feel warmth, pride and belonging—not a cold corporate rebrand or promotional flyer blast.
                <strong>Strict Private Event Rule:</strong> No venue, lineup, DJ names, pricing, public invitations or countdowns for the private New Year celebration appear publicly.
              </p>
            </div>
          </div>
        </div>
        <div style="border-radius:24px;overflow:hidden;border:2px solid #E5E7EB;background:#FFFFFF;padding:18px;display:flex;flex-direction:column;justify-content:space-between;">
          <div>
            <div class="h-ext" style="font-size:11px;color:{RED};margin-bottom:10px;">RECOMMENDED FEED PREVIEW (EDITORIAL LAYER)</div>
            <img src="{uri(art(TRANS_DIR, 'board_preview.jpg'))}" style="width:100%;aspect-ratio:1/1;object-fit:cover;border-radius:14px;border:1px solid #D1D5DB;"/>
          </div>
          <div style="padding-top:12px;font-size:13px;color:#4B5563;font-weight:600;">
            All 9 transitional mockups keep real Mauritian &amp; event moments foregrounded (~88% photography).
          </div>
        </div>
      </div>
      {slide_footer("02")}
    </div>'''
    slides.append(wrap_slide(s02, IVORY))

    # -------------------------------------------------------------------------
    # SLIDE 03 — WHERE WE ARE TODAY
    # -------------------------------------------------------------------------
    s03 = f'''<div class="pad-slide">
      {slide_header("03", "BRAND AUDIT & TRANSITION RATIONALE", "WHERE WE ARE TODAY", "Honouring what already works on NXT LVL's Instagram while building unmistakable visual recognition.")}
      <div style="display:grid;grid-template-columns:1fr 1fr 0.9fr;gap:24px;height:755px;align-items:stretch;">
        <div class="card" style="padding:28px;background:#FFFFFF;border-top:6px solid {BLUE};display:flex;flex-direction:column;justify-content:space-between;">
          <div>
            <span class="badge" style="background:{BLUE};color:#FFF;margin-bottom:14px;">EXISTING STRENGTHS TO PROTECT</span>
            <h2 class="h-cond" style="font-size:44px;margin-bottom:16px;">AUTHENTIC, HUMAN &amp; SPONTANEOUS.</h2>
            <ul class="clean-list">
              <li><strong>Real People &amp; Community Energy:</strong> Genuine smiles, dancing crowds, artists and warm interactions build instant authenticity.</li>
              <li><strong>Unmistakable Island Lifestyle:</strong> Catamarans, beaches, sunlight and outdoor Mauritius settings naturally set NXT LVL apart from dark venues.</li>
              <li><strong>Spontaneous Visual Pulse:</strong> Unstaged DJ booth frames, rehearsals and behind-the-scenes clips feel alive and unforced.</li>
            </ul>
          </div>
          <div style="background:{SKY_TINT};padding:16px;border-radius:14px;font-size:15px;font-weight:600;color:#1E3A8A;">
            Core principle: Never replace warm living photography with stiff agency graphics or stock imagery.
          </div>
        </div>

        <div class="card" style="padding:28px;background:#FFFFFF;border-top:6px solid {RED};display:flex;flex-direction:column;justify-content:space-between;">
          <div>
            <span class="badge" style="background:{RED};color:#FFF;margin-bottom:14px;">CURRENT GAP &amp; STRATEGIC OPPORTUNITY</span>
            <h2 class="h-cond" style="font-size:44px;margin-bottom:16px;">WHY NOT REVEAL EVERYTHING NOW?</h2>
            <ul class="clean-list">
              <li><strong>Missing Visual Signature:</strong> Currently, posts could belong to any energetic lifestyle account without checking the handle name.</li>
              <li><strong>Premature Rebrand Risk:</strong> Dropping an abrupt January identity overnight breaks trust and creates visual whiplash mid-holiday season.</li>
              <li><strong>Smart Transitional Bridge:</strong> Introducing gentle #4076E6/#D1211E waves, tiny Eye marks and Spike details trains recognition ahead of January 2027.</li>
            </ul>
          </div>
          <div style="background:{BLUSH_TINT};padding:16px;border-radius:14px;font-size:15px;font-weight:600;color:#7F1D1D;">
            Outcome: Keep the heart of the current feed—evolve the visual signature step by step.
          </div>
        </div>

        <div class="card" style="padding:20px;background:#FFFFFF;display:flex;flex-direction:column;justify-content:space-between;">
          <div>
            <div class="h-ext" style="font-size:11px;color:#6B7280;margin-bottom:10px;">PHOTOGRAPHIC DNA BENCHMARK</div>
            <img src="{uri(DECK_META['audit_photo'])}" style="width:100%;height:340px;object-fit:cover;object-position:center 25%;border-radius:14px;margin-bottom:14px;"/>
            <div class="h-cond" style="font-size:32px;color:#000;margin-bottom:8px;">KEEP THE SOUL. ADD THE THREAD.</div>
            <p style="font-size:15px;color:#4B5563;line-height:1.45;">
              Outdoor crowds, sunlight and real closeness stay front-and-centre while delicate NXT LVL visual cues anchor the scroll.
            </p>
          </div>
          <div style="font-size:11px;font-family:'Space Grotesk',sans-serif;color:#92400E;background:#FEF3C7;padding:8px 12px;border-radius:8px;font-weight:700;">
            PLACEHOLDER PHOTO AUDIT REFERENCE
          </div>
        </div>
      </div>
      {slide_footer("03")}
    </div>'''
    slides.append(wrap_slide(s03, IVORY))

    # -------------------------------------------------------------------------
    # SLIDE 04 — CAMPAIGN OBJECTIVES
    # -------------------------------------------------------------------------
    objs = [
        ("01", "CELEBRATE TEN YEARS", "Honour a decade of movement with warmth, humility and pride without invented claims.", BLUE),
        ("02", "RECONNECT COMMUNITY", "Prompt longtime followers, artists and first-time guests to share memories and stories.", RED),
        ("03", "SPOTLIGHT TALENT", "Place DJs, musicians, production teams and collaborators visibly at the heart of the story.", BLUE),
        ("04", "SHOWCASE EXPERIENCES", "Celebrate outdoor island gatherings, boat sessions, sound systems and music atmosphere.", RED),
        ("05", "EXPRESS NXT LVL WAY", "Communicate creativity, high craft, openness and people-first philosophy consistently.", BLACK),
        ("06", "BUILD JAN ANTICIPATION", "Seed subtle wavy lines, Crown Spikes & Eye motifs so January 2027 feels earned and inevitable.", BLUE),
    ]
    obj_html = "".join(
        f'''<div class="card" style="padding:26px;background:#FFFFFF;border-left:10px solid {c};display:flex;gap:18px;align-items:flex-start;">
          <div class="h-cond" style="font-size:52px;color:{c};line-height:0.85;">{num}</div>
          <div>
            <h3 class="h-cond" style="font-size:34px;color:#000000;margin-bottom:8px;">{t}</h3>
            <p style="font-size:16px;color:#374151;line-height:1.45;">{desc}</p>
          </div>
        </div>'''
        for num, t, desc, c in objs
    )
    s04 = f'''<div class="pad-slide">
      {slide_header("04", "STRATEGIC GOALS", "SIX CAMPAIGN OBJECTIVES", "What 11 days of focused transitional storytelling will achieve before 1 January 2027.")}
      <div style="display:grid;grid-template-columns:repeat(3, 1fr);grid-template-rows:repeat(2, 1fr);gap:22px;height:665px;">
        {obj_html}
      </div>
      <div style="margin-top:20px;background:#FFFFFF;border:2px solid #000000;border-radius:16px;padding:16px 24px;display:flex;justify-content:space-between;align-items:center;">
        <span style="font-size:15px;font-weight:700;color:#000;">STRATEGIC FILTER FOR EVERY POST: Does this celebrate 10 years, honour real people, and keep January's full identity under wraps?</span>
        {svg_spikes(76)}
      </div>
      {slide_footer("04")}
    </div>'''
    slides.append(wrap_slide(s04, IVORY))

    # -------------------------------------------------------------------------
    # SLIDE 05 — THE CAMPAIGN CONCEPT
    # -------------------------------------------------------------------------
    s05 = f'''<div class="pad-slide">
      {slide_header("05", "CREATIVE THESIS", "THE CAMPAIGN CONCEPT", "Movement over nostalgia: celebrating ten years as living momentum toward what comes next.")}
      <div style="display:grid;grid-template-columns:1.1fr 0.9fr;gap:34px;height:755px;align-items:center;">
        <div style="display:flex;flex-direction:column;justify-content:space-between;height:100%;padding:8px 0;">
          <div style="background:#FFFFFF;border:2px solid {BLUE};border-radius:26px;padding:38px;box-shadow:10px 10px 0 {RED};">
            <div class="h-ext" style="font-size:12px;color:{RED};margin-bottom:12px;">OFFICIAL CAMPAIGN LINE</div>
            <div class="h-cond" style="font-size:94px;line-height:0.86;color:#000000;">10 YEARS<br/><span style="color:{BLUE};">IN MOTION.</span></div>
            <div style="margin:18px 0;">{svg_wave(360, 22, 5, 5, 4)}</div>
            <p style="font-size:24px;font-weight:700;color:#111111;line-height:1.35;">
              “One journey. Countless connections. A new chapter ahead.”
            </p>
          </div>

          <div style="display:grid;grid-template-columns:1fr 1fr;gap:18px;">
            <div class="card" style="padding:22px;background:#FFFFFF;">
              <div class="h-ext" style="font-size:11px;color:{BLUE};margin-bottom:8px;">STORYTELLING PHILOSOPHY</div>
              <p style="font-size:15px;color:#374151;line-height:1.48;">
                Rather than treating 10 years like a static museum archive, <strong>“In Motion”</strong> frames the brand as active energy—flowing across boats, valleys, sound stages and friendships.
              </p>
            </div>
            <div class="card" style="padding:22px;background:#FFFFFF;">
              <div class="h-ext" style="font-size:11px;color:{RED};margin-bottom:8px;">EMOTIONAL PROGRESSION</div>
              <p style="font-size:15px;color:#374151;line-height:1.48;">
                Moves deliberately from <strong>Intimate Roots</strong> (21–23 Dec) to <strong>Peak Human Celebration</strong> (24–28 Dec) and finally <strong>Calm Horizon Optimism</strong> (30–31 Dec).
              </p>
            </div>
          </div>
        </div>

        <div style="height:100%;border-radius:26px;overflow:hidden;border:4px solid #000000;position:relative;box-shadow:0 18px 44px rgba(0,0,0,0.12);">
          <img src="{uri(DECK_META['concept_photo'])}" style="width:100%;height:100%;object-fit:cover;object-position:center 32%;"/>
          <div style="position:absolute;bottom:24px;left:24px;right:24px;background:rgba(255,255,255,0.94);padding:18px 22px;border-radius:16px;border-left:8px solid {BLUE};display:flex;justify-content:space-between;align-items:center;">
            <div>
              <div class="h-ext" style="font-size:10px;color:{BLUE};">VISUAL ESSENCE · PLACEHOLDER SCENE</div>
              <div style="font-size:16px;font-weight:700;color:#000;margin-top:2px;">Sunlight, open water, collective energy &amp; constant movement</div>
            </div>
            {svg_eye(40)}
          </div>
        </div>
      </div>
      {slide_footer("05")}
    </div>'''
    slides.append(wrap_slide(s05, IVORY))

    # -------------------------------------------------------------------------
    # SLIDE 06 — THE FOUR EDITORIAL PILLARS
    # -------------------------------------------------------------------------
    pillars_html = "".join(
        f'''<div class="card" style="background:#FFFFFF;overflow:hidden;display:flex;flex-direction:column;border-top:7px solid {pl['color']};">
          <div style="height:215px;position:relative;overflow:hidden;">
            <img src="{uri(pl['photo'])}" style="width:100%;height:100%;object-fit:cover;object-position:center 30%;"/>
            <div style="position:absolute;top:14px;left:14px;background:{pl['color']};color:#FFF;padding:5px 12px;border-radius:99px;font-family:'Space Grotesk',sans-serif;font-weight:800;font-size:11px;">PILLAR {pl['num']}</div>
          </div>
          <div style="padding:20px;display:flex;flex-direction:column;gap:10px;flex:1;">
            <h3 class="h-cond" style="font-size:34px;color:#000000;">{esc(pl['name'])}</h3>
            <div style="background:{pl['bg']};padding:10px 12px;border-radius:10px;">
              <span class="h-ext" style="font-size:9px;color:{pl['color']};display:block;margin-bottom:3px;">PURPOSE</span>
              <div style="font-size:13.5px;color:#1F2937;line-height:1.38;">{esc(pl['purpose'])}</div>
            </div>
            <div>
              <span class="h-ext" style="font-size:9px;color:#6B7280;display:block;margin-bottom:2px;">MAIN MESSAGE</span>
              <div style="font-size:13.5px;color:#111;font-weight:600;line-height:1.38;">{esc(pl['message'])}</div>
            </div>
            <div>
              <span class="h-ext" style="font-size:9px;color:#6B7280;display:block;margin-bottom:2px;">EXAMPLE CONTENT</span>
              <div style="font-size:13px;color:#4B5563;line-height:1.36;">{esc(pl['examples'])}</div>
            </div>
            <div style="margin-top:auto;padding-top:8px;border-top:1px solid #E5E7EB;font-size:12px;color:#6B7280;">
              <strong>Photo Dir:</strong> {esc(pl['photo_dir'])}
            </div>
          </div>
        </div>'''
        for pl in PILLARS
    )
    s06 = f'''<div class="pad-slide">
      {slide_header("06", "CONTENT ARCHITECTURE", "THE FOUR EDITORIAL PILLARS", "Every December post activates one or more core pillars so the 10-year retrospective builds one coherent narrative.")}
      <div style="display:grid;grid-template-columns:repeat(4, 1fr);gap:20px;height:755px;">
        {pillars_html}
      </div>
      {slide_footer("06")}
    </div>'''
    slides.append(wrap_slide(s06, IVORY))

    # -------------------------------------------------------------------------
    # SLIDE 07 — STORYTELLING STRUCTURE (3 PHASES)
    # -------------------------------------------------------------------------
    phases_html = "".join(
        f'''<div class="card" style="padding:28px;background:#FFFFFF;border-top:8px solid {ph_item['color']};display:flex;flex-direction:column;justify-content:space-between;">
          <div>
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;">
              <span class="badge" style="background:{ph_item['color']};color:#FFF;">{esc(ph_item['phase'])}</span>
              <span class="h-ext" style="font-size:12px;color:#374151;">{esc(ph_item['dates'])}</span>
            </div>
            <h2 class="h-cond" style="font-size:48px;color:#000000;line-height:0.92;margin-bottom:14px;">{esc(ph_item['title'])}</h2>
            <div style="background:{IVORY};border:1px solid #E5E7EB;border-radius:12px;padding:12px 16px;margin-bottom:16px;">
              <span class="h-ext" style="font-size:10px;color:{ph_item['color']};display:block;margin-bottom:4px;">INCLUDED PUBLICATIONS</span>
              <span style="font-size:17px;font-weight:800;color:#000;">{esc(ph_item['posts'])}</span>
            </div>
            <p style="font-size:16px;color:#374151;line-height:1.5;">{esc(ph_item['summary'])}</p>
          </div>
          <div style="padding:14px 16px;border-radius:12px;background:{SKY_TINT if ph_item['color']==BLUE else (BLUSH_TINT if ph_item['color']==RED else '#F3F4F6')};border-left:5px solid {ph_item['color']};">
            <span class="h-ext" style="font-size:9px;color:{ph_item['color']};display:block;margin-bottom:4px;">EMOTIONAL TONE</span>
            <div style="font-size:14.5px;font-weight:700;color:#111;">{esc(ph_item['emotional_arc'])}</div>
          </div>
        </div>'''
        for ph_item in PHASES
    )
    timeline_dots = "".join(
        f'''<div style="text-align:center;">
          <div style="font-family:'Space Grotesk',sans-serif;font-weight:800;font-size:11px;color:{pub['pillar_color']};">P0{pub['pos']}</div>
          <div style="font-size:11px;font-weight:700;color:#000;margin-top:2px;">{esc(pub['date'].split()[1])} Dec</div>
          <div style="font-size:11px;color:#4B5563;">{esc(pub['theme'].replace(' (Centrepiece)', ''))}</div>
        </div>'''
        for pub in PUBLICATIONS
    )
    s07 = f'''<div class="pad-slide">
      {slide_header("07", "THREE-ACT CAMPAIGN ARC", "STORYTELLING STRUCTURE (21–31 DECEMBER)", "Progressive narrative pacing across 11 days: Roots -> Celebration -> Horizon Ahead.")}
      <div style="display:grid;grid-template-columns:repeat(3, 1fr);gap:24px;height:595px;margin-bottom:20px;">
        {phases_html}
      </div>
      <div class="card" style="padding:18px 26px;background:#FFFFFF;">
        <div class="h-ext" style="font-size:10px;color:{BLUE};margin-bottom:10px;">CONTINUOUS 9-POST NARRATIVE THREAD</div>
        <div style="display:grid;grid-template-columns:repeat(9, 1fr);gap:10px;align-items:start;">
          {timeline_dots}
        </div>
      </div>
      {slide_footer("07")}
    </div>'''
    slides.append(wrap_slide(s07, IVORY))

    # -------------------------------------------------------------------------
    # SLIDE 08 — COMPLETE CONTENT CALENDAR
    # -------------------------------------------------------------------------
    cal_rows = "".join(
        f'''<tr style="background:{'#FFFFFF' if idx % 2 == 0 else '#FAF9F6'};">
          <td style="font-weight:800;color:#000;">{esc(pub['date'])}</td>
          <td><span class="badge" style="background:{pub['pillar_color']};color:#FFF;">Post 0{pub['pos']}</span></td>
          <td style="font-weight:700;color:#000;">{esc(pub['theme'])}</td>
          <td class="h-cond" style="font-size:21px;color:#111;">{esc(pub['headline'])}</td>
          <td>{esc(pub['pillar'])}</td>
          <td style="font-weight:700;color:{BLUE};">{esc(pub['format'])}</td>
          <td style="font-weight:700;">{esc(pub['time'])}</td>
        </tr>'''
        for idx, pub in enumerate(PUBLICATIONS)
    )
    s08 = f'''<div class="pad-slide">
      {slide_header("08", "MASTER PUBLISHING SCHEDULE", "COMPLETE CONTENT CALENDAR (21–31 DEC 2026)", "Aligned verbatim with approved December calendar; Mauritius MUT (UTC+4) times clearly marked for Instagram Insights validation.")}
      <div class="card" style="padding:18px 22px;background:#FFFFFF;">
        <table class="cal-table">
          <thead>
            <tr>
              <th style="width:18%;">Date (2026)</th>
              <th style="width:9%;">Post</th>
              <th style="width:15%;">Main Theme</th>
              <th style="width:22%;">Artwork Headline</th>
              <th style="width:14%;">Editorial Pillar</th>
              <th style="width:12%;">Format</th>
              <th style="width:10%;">Est. Time*</th>
            </tr>
          </thead>
          <tbody>
            {cal_rows}
          </tbody>
        </table>
      </div>
      <div style="margin-top:16px;display:grid;grid-template-columns:1.2fr 1fr;gap:20px;">
        <div style="background:{SKY_TINT};border:1.5px solid #D1DFFA;border-radius:14px;padding:14px 20px;font-size:14px;color:#1E3A8A;">
          <strong>*Mauritius (MUT / UTC+4) Publishing Window Note:</strong> Proposed evening &amp; weekend afternoon slots (12:30 / 16:00–18:30 MUT) are strategic recommendations to be validated against @nxtlvl's live Instagram Insights peak-activity chart before scheduling.
        </div>
        <div style="background:{BLUSH_TINT};border:1.5px solid #FBC8C7;border-radius:14px;padding:14px 20px;font-size:14px;color:#7F1D1D;">
          <strong>Cadence Note:</strong> Fri 25 Dec &amp; Tue 29 Dec are purposefully paused on the Feed grid, giving the 11-day retrospective balanced pacing and production breathing room.
        </div>
      </div>
      {slide_footer("08")}
    </div>'''
    slides.append(wrap_slide(s08, IVORY))

    # -------------------------------------------------------------------------
    # SLIDES 09–17 — THE NINE PUBLICATIONS (CAPTION · IDEA/GOAL · REAL IMAGE)
    # -------------------------------------------------------------------------
    for idx, pub in enumerate(PUBLICATIONS):
        s_num = f"{9 + idx:02d}"
        s_pub = f'''<div class="pad-slide" style="padding:36px 48px 56px;">
          <!-- TOP HEADER BAR -->
          <div style="display:flex;justify-content:space-between;align-items:center;padding-bottom:12px;border-bottom:2px solid #E5E7EB;margin-bottom:18px;">
            <div>
              <div style="display:flex;align-items:center;gap:10px;margin-bottom:4px;">
                <span class="badge" style="background:{pub['pillar_color']};color:#FFFFFF;">POST 0{pub['pos']} // SLIDE {s_num}</span>
                <span class="badge" style="background:#000000;color:#FFFFFF;">{esc(pub['date'])} · {esc(pub['time'])}</span>
                <span class="badge" style="background:{SKY_TINT};color:{BLUE};border:1px solid #BFDBFE;">PILLAR: {esc(pub['pillar']).upper()}</span>
                <span class="badge" style="background:{BLUSH_TINT};color:{RED};border:1px solid #FECACA;">FORMAT: {esc(pub['format']).upper()}</span>
              </div>
              <h1 class="h-cond" style="font-size:48px;color:#000000;">POST 0{pub['pos']} — {esc(pub['theme']).upper()}: “{esc(pub['headline'])}”</h1>
            </div>
            {svg_logo(42)}
          </div>

          <!-- 3-COLUMN FOCUSED SHEET: PLACEHOLDER ARTWORK | IDEA, GOAL & REAL IMAGE BRIEF | READY CAPTION -->
          <div style="display:grid;grid-template-columns:535px 1fr 1.02fr;gap:22px;height:825px;">
            <!-- LEFT: LARGE ARTWORK MOCKUP + CLEAR PLACEHOLDER LABEL -->
            <div style="display:flex;flex-direction:column;gap:12px;">
              <div style="background:#FFFFFF;border:1.5px solid #D1D5DB;border-radius:20px;padding:14px;box-shadow:0 8px 24px rgba(0,0,0,0.06);flex:1;display:flex;flex-direction:column;justify-content:space-between;">
                <div>
                  <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
                    <span class="h-ext" style="font-size:10px;color:{BLUE};">VISUAL LAYOUT PREVIEW (TEMPORARY MOCKUP)</span>
                    <span style="font-size:10px;font-weight:800;padding:3px 10px;border-radius:99px;background:#FEF3C7;color:#92400E;">PLACEHOLDER</span>
                  </div>
                  <img src="{uri(pub['artwork'])}" style="width:100%;aspect-ratio:1/1;border-radius:14px;object-fit:cover;display:block;"/>
                </div>
                <div style="padding:12px 14px;border-radius:12px;background:#FEF3C7;border:1px solid #FDE68A;color:#92400E;font-size:12px;font-weight:700;line-height:1.42;">
                  {esc(pub['placeholder_note'])}
                </div>
              </div>
              <div style="background:#FFFFFF;border:1.5px solid #E5E7EB;border-radius:14px;padding:12px 16px;display:flex;justify-content:space-between;align-items:center;font-size:12px;font-weight:700;color:#374151;">
                <span>SLOT: {esc(pub['date'].upper())}</span>
                <span style="color:{BLUE};">{esc(pub['time']).upper()}</span>
              </div>
            </div>

            <!-- MIDDLE: IDEA / GOAL + OBJECTIVE & MAIN MESSAGE + REAL IMAGE BRIEF -->
            <div style="display:flex;flex-direction:column;gap:16px;">
              <div class="card" style="padding:24px;background:#FFFFFF;border-top:6px solid {BLUE};display:flex;flex-direction:column;gap:14px;">
                <div style="display:flex;justify-content:space-between;align-items:center;">
                  <span class="h-ext" style="font-size:10.5px;color:{BLUE};">IDEA, GOAL &amp; STRATEGIC MESSAGE</span>
                  <span class="badge" style="background:{SKY_TINT};color:{BLUE};padding:4px 10px;font-size:10px;">{esc(pub['phase'])}</span>
                </div>
                <div style="background:{SKY_TINT};border-left:5px solid {BLUE};border-radius:10px;padding:14px 16px;">
                  <div class="h-ext" style="font-size:9.5px;color:{BLUE};margin-bottom:5px;">IDEA / GOAL OF THIS POST</div>
                  <p style="font-size:14.8px;color:#111111;font-weight:600;line-height:1.46;">{esc(pub['post_idea_goal'])}</p>
                </div>
                <div>
                  <div class="h-ext" style="font-size:9.5px;color:#6B7280;margin-bottom:4px;">OBJECTIVE</div>
                  <p style="font-size:14.5px;color:#111111;line-height:1.46;">{esc(pub['objective'])}</p>
                </div>
                <div style="padding-top:10px;border-top:1px solid #E5E7EB;">
                  <div class="h-ext" style="font-size:9.5px;color:#6B7280;margin-bottom:4px;">MAIN MESSAGE</div>
                  <p style="font-size:14.8px;color:#000000;font-weight:700;line-height:1.45;">“{esc(pub['main_message'])}”</p>
                </div>
              </div>

              <div class="card" style="padding:24px;background:#FFFFFF;border-top:6px solid {RED};flex:1;display:flex;flex-direction:column;justify-content:space-between;">
                <div>
                  <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
                    <span class="h-ext" style="font-size:10.5px;color:{RED};">ACTUAL PHOTO / VIDEO WE WILL USE</span>
                    <span style="font-size:10px;font-weight:800;color:#92400E;background:#FEF3C7;padding:4px 10px;border-radius:99px;">REPLACING PLACEHOLDER</span>
                  </div>
                  <p style="font-size:15px;color:#111111;line-height:1.52;font-weight:500;">{esc(pub['real_image_brief'])}</p>
                </div>
                <div style="margin-top:14px;background:{BLUSH_TINT};border:1px solid #FECACA;border-radius:12px;padding:12px 16px;font-size:13px;color:#7F1D1D;line-height:1.42;">
                  <strong>Recommended Archive Source:</strong> Swap temporary placeholder with real NXT LVL material for “{esc(pub['theme'])}” ({esc(pub['format'])}).
                </div>
              </div>
            </div>

            <!-- RIGHT: PUBLISH-READY CAPTION & HASHTAGS -->
            <div class="card" style="padding:24px;background:#FFFFFF;border-left:10px solid {pub['pillar_color']};display:flex;flex-direction:column;justify-content:space-between;">
              <div style="flex:1;display:flex;flex-direction:column;">
                <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;">
                  <span class="h-ext" style="font-size:11px;color:{pub['pillar_color']};">INSTAGRAM CAPTION (READY TO PUBLISH)</span>
                  {svg_eye(34)}
                </div>
                <div style="flex:1;background:{IVORY};border:1px solid #E5E7EB;border-radius:14px;padding:24px;font-size:16.5px;line-height:1.60;color:#111111;display:flex;flex-direction:column;justify-content:space-between;">
                  <div>{nl2br(pub['caption'])}</div>
                  <div style="margin-top:16px;padding-top:12px;border-top:1px dashed #D1D5DB;display:flex;justify-content:space-between;font-size:12px;color:#4B5563;font-weight:700;">
                    <span>PILLAR: {esc(pub['pillar']).upper()}</span>
                    <span>READY FOR APPROVAL</span>
                  </div>
                </div>
              </div>

              <div style="margin-top:14px;display:flex;flex-direction:column;gap:12px;">
                <div style="background:{BLUSH_TINT};border:1px solid #FECACA;border-radius:12px;padding:14px 16px;">
                  <span class="h-ext" style="font-size:10px;color:{RED};display:block;margin-bottom:4px;">HASHTAGS</span>
                  <div style="font-size:14px;font-weight:700;color:#7F1D1D;line-height:1.45;">{esc(pub['hashtags'])}</div>
                </div>
                <div style="display:flex;justify-content:space-between;align-items:center;font-size:12px;font-weight:700;color:#4B5563;padding-top:6px;border-top:1px solid #E5E7EB;">
                  <span>COMPLIANCE: ZERO PRIVATE NYE DETAILS</span>
                  <span style="color:{BLUE};">FORMAT: {esc(pub['format'])}</span>
                </div>
              </div>
            </div>
          </div>
          {slide_footer(s_num, f"POST 0{pub['pos']} BRIEF & CAPTION")}
        </div>'''
        slides.append(wrap_slide(s_pub, IVORY))

    # -------------------------------------------------------------------------
    # SLIDE 18 — REELS AND VIDEO STRATEGY
    # -------------------------------------------------------------------------
    reels_cards = "".join(
        f'''<div class="card" style="padding:20px;background:#FFFFFF;border-top:6px solid {BLUE if idx != 0 else RED};display:flex;flex-direction:column;justify-content:space-between;">
          <div>
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
              <span class="badge" style="background:{RED if idx==0 else BLUE};color:#FFF;">{esc(r['num'])}</span>
              <span style="font-size:12px;font-weight:700;color:#4B5563;">{esc(r['duration'])}</span>
            </div>
            <div style="font-size:11px;font-weight:700;color:{BLUE};margin-bottom:4px;">{esc(r['post_ref'])}</div>
            <h3 class="h-cond" style="font-size:28px;color:#000;margin-bottom:10px;">{esc(r['title'])}</h3>
            <div style="display:grid;grid-template-columns:145px 1fr;gap:14px;margin-bottom:12px;align-items:center;">
              <img src="{uri(r['cover_img'])}" style="width:145px;aspect-ratio:9/16;object-fit:cover;border-radius:10px;border:1px solid #D1D5DB;"/>
              <div style="font-size:12.5px;color:#1F2937;line-height:1.4;">
                <p style="margin-bottom:6px;"><strong>Hook:</strong> {esc(r['hook'])}</p>
                <p><strong>Shots:</strong> {esc(r['sequence'])}</p>
              </div>
            </div>
            <div style="font-size:12.5px;color:#111;line-height:1.42;display:flex;flex-direction:column;gap:5px;">
              <div><strong>On-Screen Text:</strong> {esc(r['onscreen_text'])}</div>
              <div><strong>Music Direction:</strong> {esc(r['music'])}</div>
              <div><strong>Rhythm:</strong> {esc(r['rhythm'])}</div>
              <div><strong>Closing Frame:</strong> {esc(r['closing'])}</div>
            </div>
          </div>
          <div style="margin-top:8px;padding-top:6px;border-top:1px solid #E5E7EB;font-size:11px;font-weight:700;color:#047857;">
            Safe-Zone Ready: All titles inside 1:1 profile grid crop window.
          </div>
        </div>'''
        for idx, r in enumerate(REELS_DETAIL)
    )
    s18 = f'''<div class="pad-slide" style="padding:36px 48px 54px;">
      {slide_header("18", "MOTION & FORMAT MIX", "REELS AND VIDEO STRATEGY (9-POST ALLOCATION)", "Realistic 11-day split: 3 Hero Reels (Posts 05, 06, 08) · 3 Multi-Image Carousels (Posts 03, 04, 07) · 3 Static Photo Anchors (Posts 01, 02, 09).")}
      <div style="display:grid;grid-template-columns:repeat(3, 1fr);gap:20px;height:755px;">
        {reels_cards}
      </div>
      {slide_footer("18")}
    </div>'''
    slides.append(wrap_slide(s18, IVORY))

    # -------------------------------------------------------------------------
    # SLIDE 19 — VISUAL ART DIRECTION & TYPOGRAPHY SYSTEM
    # -------------------------------------------------------------------------
    typo_rows_html = ""
    for t_item in TYPOGRAPHY_SYSTEM:
        if "TOMMY" in t_item["font_name"]:
            spec_cls = "h-cond"
            spec_style = f"font-size:28px;color:{BLUE};line-height:0.95;"
        elif "MONUMENT" in t_item["font_name"]:
            spec_cls = "h-ext"
            spec_style = f"font-size:13px;color:{RED};line-height:1.25;"
        else:
            spec_cls = ""
            spec_style = "font-size:14.5px;font-weight:600;color:#111111;line-height:1.3;"
        typo_rows_html += f'''
        <div style="background:{IVORY};border:1px solid #E5E7EB;border-left:6px solid {t_item['color']};border-radius:12px;padding:12px 16px;">
          <div style="display:flex;justify-content:space-between;align-items:baseline;margin-bottom:4px;gap:10px;">
            <span class="h-ext" style="font-size:10px;color:{t_item['color']};">{esc(t_item['font_name'])}</span>
            <span style="font-size:11px;font-weight:700;color:#4B5563;">{esc(t_item['role'])}</span>
          </div>
          <div class="{spec_cls}" style="{spec_style} margin-bottom:5px;">{esc(t_item['specimen'])}</div>
          <div style="font-size:12.5px;color:#374151;line-height:1.4;"><strong>Why we use it:</strong> {esc(t_item['why'])}</div>
        </div>'''

    s19 = f'''<div class="pad-slide">
      {slide_header("19", "TRANSITIONAL DESIGN SYSTEM", "VISUAL ART DIRECTION & TYPOGRAPHY SYSTEM", "Introducing NXT LVL's future graphic & typographic voice gently across photography-led layouts ahead of January 2027.")}
      <div style="display:grid;grid-template-columns:1fr 1.05fr;gap:22px;height:755px;">
        <!-- LEFT COLUMN: BRAND HINTS + 3 APPROVED SHOWROOM DIRECTIONS -->
        <div style="display:flex;flex-direction:column;gap:16px;height:100%;">
          <div class="card" style="padding:18px 20px;background:#FFFFFF;border-top:5px solid {BLUE};">
            <div class="h-ext" style="font-size:10.5px;color:{BLUE};margin-bottom:8px;">SUBTLE IDENTITY HINTS INTEGRATED NATURALLY</div>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;font-size:13.2px;color:#111;line-height:1.4;">
              <div><strong>1. Wavy Mascot Lines:</strong> Thin Blue (#4076E6) &amp; Red (#D1211E) flowing contours framing scenes without blocking faces.</div>
              <div><strong>2. Central Eye Motif:</strong> Small corner 40px concentric Eye watermarks gently recurring on selected documentary captures.</div>
              <div><strong>3. Radiating Crown Spikes:</strong> Discreet Red &amp; White spike details crowning milestone statements or quiet sunset skies.</div>
              <div><strong>4. Colour &amp; Photo Ratio:</strong> 75–85%+ natural light photography; zero dark nightclub templates; Black for type details only.</div>
            </div>
          </div>

          <div class="card" style="padding:18px 20px;background:#FFFFFF;border-top:5px solid {RED};flex:1;display:flex;flex-direction:column;justify-content:space-between;">
            <div>
              <div class="h-ext" style="font-size:10.5px;color:{RED};margin-bottom:10px;">THREE APPROVED TRANSITIONAL DIRECTIONS &amp; SPECIMEN</div>
              <div style="display:grid;grid-template-columns:repeat(3, 1fr);gap:14px;align-items:start;">
                <div>
                  <img src="{uri(art(TRANS_DIR, 'grid_p06.jpg'))}" style="width:100%;aspect-ratio:1/1;object-fit:cover;border-radius:10px;border:1px solid #D1D5DB;"/>
                  <div style="font-size:12px;font-weight:800;margin-top:6px;">01 Editorial Layer</div>
                  <div style="font-size:11px;color:#4B5563;">Full-bleed + delicate edge waves</div>
                </div>
                <div>
                  <img src="{uri(art(TRANS_DIR_ORG, 'grid_p06.jpg'))}" style="width:100%;aspect-ratio:1/1;object-fit:cover;border-radius:10px;border:1px solid #D1D5DB;"/>
                  <div style="font-size:12px;font-weight:800;margin-top:6px;">02 Organic Frame</div>
                  <div style="font-size:11px;color:#4B5563;">Curved logo masks &amp; Eye stamp</div>
                </div>
                <div>
                  <img src="{uri(art(TRANS_DIR_SIG, 'grid_p09.jpg'))}" style="width:100%;aspect-ratio:1/1;object-fit:cover;border-radius:10px;border:1px solid #D1D5DB;"/>
                  <div style="font-size:12px;font-weight:800;margin-top:6px;">03 Visual Signature</div>
                  <div style="font-size:11px;color:#4B5563;">93% pure photo + micro rays</div>
                </div>
              </div>
            </div>
            <div style="display:grid;grid-template-columns:repeat(4, 1fr);gap:10px;margin-top:14px;">
              <div style="padding:14px 12px;border-radius:10px;background:{BLUE};color:#FFF;font-size:11.5px;font-weight:800;">BLUE #4076E6<br/><span style="font-weight:400;">Wavy accents &amp; tags</span></div>
              <div style="padding:14px 12px;border-radius:10px;background:{RED};color:#FFF;font-size:11.5px;font-weight:800;">RED #D1211E<br/><span style="font-weight:400;">Spikes, Eye &amp; accents</span></div>
              <div style="padding:14px 12px;border-radius:10px;background:#FFFFFF;border:1.5px solid #000;color:#000;font-size:11.5px;font-weight:800;">WHITE #FFFFFF<br/><span style="font-weight:400;">Breathing &amp; type ink</span></div>
              <div style="padding:14px 12px;border-radius:10px;background:#F3F4F6;border:1px solid #D1D5DB;color:#000;font-size:11.5px;font-weight:800;">BLACK #000000<br/><span style="font-weight:400;">Body ink / fine rules</span></div>
            </div>
          </div>
        </div>

        <!-- RIGHT COLUMN: DEDICATED TYPOGRAPHY SYSTEM + WHY WE USE IT + GRID/REEL PREVIEW -->
        <div style="display:flex;flex-direction:column;gap:16px;height:100%;">
          <div class="card" style="padding:20px;background:#FFFFFF;border-top:5px solid #000000;display:flex;flex-direction:column;gap:10px;">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <span class="h-ext" style="font-size:10.5px;color:#000000;">TYPOGRAPHY WE WILL USE &amp; WHY WE USE IT</span>
              {svg_wave(120, 14, 4, 3.5, 2.8)}
            </div>
            {typo_rows_html}
          </div>

          <div class="card" style="padding:16px 18px;background:#FFFFFF;flex:1;display:grid;grid-template-columns:1fr 196px 110px 110px;gap:14px;align-items:center;">
            <div>
              <div class="h-ext" style="font-size:9.5px;color:{BLUE};margin-bottom:8px;">COMPLETE FORMAT SPECIMEN</div>
              <p style="font-size:13px;color:#374151;line-height:1.45;">
                Condensed display headings + wide sublabels frame real Mauritian photos cleanly while Suisse Int'l carries readable captions across Grid, Stories &amp; Reels.
              </p>
            </div>
            <img src="{uri(art(TRANS_DIR, 'board_preview.jpg'))}" style="width:196px;height:196px;object-fit:cover;border-radius:10px;border:1px solid #D1D5DB;"/>
            <img src="{uri(art(TRANS_DIR, 'story_02_teaser.jpg'))}" style="width:110px;height:196px;object-fit:cover;border-radius:10px;border:1px solid #D1D5DB;"/>
            <img src="{uri(art(TRANS_DIR, 'reel_01_10years.jpg'))}" style="width:110px;height:196px;object-fit:cover;border-radius:10px;border:1px solid #D1D5DB;"/>
          </div>
        </div>
      </div>
      {slide_footer("19", "READY FOR OWNER APPROVAL · DECEMBER 2026")}
    </div>'''
    slides.append(wrap_slide(s19, IVORY))

    return "\n".join(slides)


def main():
    os.makedirs(os.path.dirname(OUT_PDF), exist_ok=True)
    html_path = os.path.join(SCRATCH, "nxt_lvl_strategy_deck_24.html")
    body = build_slides()
    full_html = f'''<!doctype html>
<html>
<head>
<meta charset="utf-8"/>
<title>NXT LVL — 10 Years In Motion (Strategy Deck)</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@600;700;800;900&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Space+Grotesk:wght@600;700;800&family=Syncopate:wght@700&display=swap" rel="stylesheet">
<style>
  @page {{
    size: 20in 11.25in;
    margin: 0;
  }}
  * {{ box-sizing: border-box; margin: 0; padding: 0; }}
  html, body {{
    font-family: 'Plus Jakarta Sans', -apple-system, sans-serif;
    background: #FFFFFF;
    color: #000000;
    -webkit-print-color-adjust: exact !important;
    print-color-adjust: exact !important;
  }}
  .slide {{
    width: 1920px;
    height: 1080px;
    position: relative;
    overflow: hidden;
    page-break-after: always;
    break-after: page;
  }}
  .slide:last-child {{
    page-break-after: auto;
    break-after: auto;
  }}
  .pad-slide {{
    width: 100%;
    height: 100%;
    padding: 40px 56px 60px;
    position: relative;
  }}
  .h-cond {{
    font-family: 'Barlow Condensed', sans-serif;
    font-weight: 900;
    text-transform: uppercase;
    letter-spacing: -0.015em;
    line-height: 0.94;
  }}
  .h-ext {{
    font-family: 'Syncopate', 'Space Grotesk', sans-serif;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.14em;
  }}
  .badge {{
    display: inline-block;
    padding: 6px 14px;
    border-radius: 999px;
    font-family: 'Space Grotesk', sans-serif;
    font-weight: 800;
    font-size: 11px;
    letter-spacing: 0.08em;
    text-transform: uppercase;
  }}
  .card {{
    border-radius: 18px;
    border: 1.5px solid #E5E7EB;
    box-shadow: 0 8px 24px rgba(0,0,0,0.04);
  }}
  .clean-list {{
    list-style: none;
    display: flex;
    flex-direction: column;
    gap: 12px;
    font-size: 15px;
    color: #374151;
    line-height: 1.44;
  }}
  .clean-list li {{
    padding-left: 18px;
    position: relative;
  }}
  .clean-list li::before {{
    content: "";
    position: absolute;
    left: 0;
    top: 8px;
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: #D1211E;
  }}
  .cal-table {{
    width: 100%;
    border-collapse: collapse;
    font-size: 14px;
  }}
  .cal-table th {{
    text-align: left;
    padding: 11px 12px;
    border-bottom: 2px solid #000000;
    font-family: 'Space Grotesk', sans-serif;
    font-size: 11px;
    text-transform: uppercase;
    letter-spacing: 0.10em;
    color: #4B5563;
  }}
  .cal-table td {{
    padding: 11px 12px;
    border-bottom: 1px solid #E5E7EB;
    color: #1F2937;
    vertical-align: middle;
  }}
</style>
</head>
<body>
{body}
</body>
</html>'''
    with open(html_path, "w") as f:
        f.write(full_html)

    cmd = [
        CHROME,
        "--headless",
        "--disable-gpu",
        "--no-pdf-header-footer",
        "--print-to-pdf-no-header",
        "--virtual-time-budget=6000",
        f"--print-to-pdf={OUT_PDF}",
        f"file://{html_path}",
    ]
    subprocess.run(cmd, check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    print("Generated PDF:", OUT_PDF, "bytes:", os.path.getsize(OUT_PDF))


if __name__ == "__main__":
    main()

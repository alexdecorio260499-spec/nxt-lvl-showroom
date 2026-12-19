#!/usr/bin/env python3
"""
Generates a 100% natively editable 24-slide 16:9 PowerPoint presentation (.pptx)
for NXT LVL — 10 YEARS IN MOTION (December 2026 Communication Strategy), driven
by the exact same single-source data in deck_data.py.
"""

import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "_pydeps"))
sys.path.insert(0, HERE)

from PIL import Image
from pptx import Presentation
from pptx.util import Inches, Pt
from pptx.dml.color import RGBColor
from pptx.enum.text import PP_ALIGN, MSO_ANCHOR
from pptx.enum.shapes import MSO_SHAPE

from deck_data import (
    ROOT, BRAND_ASSETS, TRANS_DIR, TRANS_DIR_ORG, TRANS_DIR_SIG,
    BLUE, RED, BLACK, WHITE, IVORY, SKY_TINT, BLUSH_TINT, BORDER,
    DECK_META, PILLARS, PHASES, PUBLICATIONS, STORIES_DAILY_PLAN, REELS_DETAIL,
    ph, art
)

OUT_PPTX = os.path.join(ROOT, "deliverables/NXT_LVL_10_Years_In_Motion_Strategy_Deck.pptx")

F_COND = "DIN Condensed"
F_CAPS = "Arial Black"
F_BODY = "Helvetica Neue"

C_BLUE = RGBColor(0x40, 0x76, 0xE6)
C_RED = RGBColor(0xD1, 0x21, 0x1E)
C_BLACK = RGBColor(0x00, 0x00, 0x00)
C_DARK = RGBColor(0x1F, 0x29, 0x37)
C_MUTED = RGBColor(0x4B, 0x55, 0x63)
C_WHITE = RGBColor(0xFF, 0xFF, 0xFF)
C_IVORY = RGBColor(0xFA, 0xF9, 0xF6)
C_SKY = RGBColor(0xF1, 0xF5, 0xFE)
C_BLUSH = RGBColor(0xFF, 0xF4, 0xF3)
C_AMBER_BG = RGBColor(0xFE, 0xF3, 0xC7)
C_AMBER_FG = RGBColor(0x92, 0x40, 0x0E)
C_BORDER = RGBColor(0xDF, 0xE3, 0xE8)


def rgb(hex_str):
    s = hex_str.lstrip("#")
    return RGBColor(int(s[0:2], 16), int(s[2:4], 16), int(s[4:6], 16))


def set_bg(slide, color=C_IVORY):
    fill = slide.background.fill
    fill.solid()
    fill.fore_color.rgb = color


def add_rect(slide, x, y, w, h, fill=C_WHITE, line_color=None, line_pt=1.0, rounded=False):
    shp_type = MSO_SHAPE.ROUNDED_RECTANGLE if rounded else MSO_SHAPE.RECTANGLE
    shp = slide.shapes.add_shape(shp_type, Inches(x), Inches(y), Inches(w), Inches(h))
    if rounded:
        shp.adjustments[0] = 0.05
    if fill is not None:
        shp.fill.solid()
        shp.fill.fore_color.rgb = fill
    else:
        shp.fill.background()
    if line_color is not None:
        shp.line.color.rgb = line_color
        shp.line.width = Pt(line_pt)
    else:
        shp.line.fill.background()
    return shp


def add_pill(slide, x, y, w, h, text, bg=C_BLUE, fg=C_WHITE, size=8.5, font=F_CAPS):
    shp = slide.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(x), Inches(y), Inches(w), Inches(h))
    shp.adjustments[0] = 0.48
    shp.fill.solid()
    shp.fill.fore_color.rgb = bg
    shp.line.fill.background()
    tf = shp.text_frame
    tf.word_wrap = True
    tf.margin_left = Pt(6)
    tf.margin_right = Pt(6)
    tf.margin_top = Pt(2)
    tf.margin_bottom = Pt(2)
    tf.vertical_anchor = MSO_ANCHOR.MIDDLE
    p = tf.paragraphs[0]
    p.alignment = PP_ALIGN.CENTER
    run = p.add_run()
    run.text = text
    run.font.name = font
    run.font.size = Pt(size)
    run.font.bold = True
    run.font.color.rgb = fg
    return shp


def add_textbox(slide, x, y, w, h, text, font=F_BODY, size=11, bold=False, color=C_DARK,
                align=PP_ALIGN.LEFT, valign=MSO_ANCHOR.TOP, line_spacing=1.18):
    tb = slide.shapes.add_textbox(Inches(x), Inches(y), Inches(w), Inches(h))
    tf = tb.text_frame
    tf.word_wrap = True
    tf.margin_left = Pt(2)
    tf.margin_right = Pt(2)
    tf.margin_top = Pt(1)
    tf.margin_bottom = Pt(1)
    tf.vertical_anchor = valign
    paras = text.split("\n")
    for idx, line in enumerate(paras):
        p = tf.paragraphs[0] if idx == 0 else tf.add_paragraph()
        p.alignment = align
        p.line_spacing = line_spacing
        run = p.add_run()
        run.text = line
        run.font.name = font
        run.font.size = Pt(size)
        run.font.bold = bold
        run.font.color.rgb = color
    return tb


def add_rich_lines(slide, x, y, w, h, entries, default_size=10.5, gap_pt=4):
    """entries: list of (label_or_none, body_text, label_color)"""
    tb = slide.shapes.add_textbox(Inches(x), Inches(y), Inches(w), Inches(h))
    tf = tb.text_frame
    tf.word_wrap = True
    tf.margin_left = Pt(2)
    tf.margin_right = Pt(2)
    tf.margin_top = Pt(2)
    tf.margin_bottom = Pt(2)
    for idx, (lbl, body, lc) in enumerate(entries):
        p = tf.paragraphs[0] if idx == 0 else tf.add_paragraph()
        p.space_after = Pt(gap_pt)
        p.line_spacing = 1.18
        if lbl:
            r1 = p.add_run()
            r1.text = lbl + " "
            r1.font.name = F_BODY
            r1.font.size = Pt(default_size)
            r1.font.bold = True
            r1.font.color.rgb = lc
        r2 = p.add_run()
        r2.text = body
        r2.font.name = F_BODY
        r2.font.size = Pt(default_size)
        r2.font.color.rgb = C_DARK
    return tb


def add_image_cover(slide, img_path, x, y, w, h):
    """Insert crop-matched image preserving aspect without stretching."""
    im = Image.open(img_path)
    iw, ih = im.size
    target_ratio = w / h
    src_ratio = iw / ih
    if abs(src_ratio - target_ratio) < 0.03:
        return slide.shapes.add_picture(img_path, Inches(x), Inches(y), Inches(w), Inches(h))
    pic = slide.shapes.add_picture(img_path, Inches(x), Inches(y), Inches(w), Inches(h))
    if src_ratio > target_ratio:
        crop = (src_ratio - target_ratio) / (2.0 * src_ratio)
        pic.crop_left = crop
        pic.crop_right = crop
    else:
        crop = (1.0 / src_ratio - 1.0 / target_ratio) / (2.0 / src_ratio)
        pic.crop_top = crop
        pic.crop_bottom = crop
    return pic


def add_brand_header_footer(slide, num_str, eyebrow, title, subtitle="", accent=C_BLUE, note="OWNER & TEAM APPROVAL"):
    set_bg(slide, C_IVORY)
    add_pill(slide, 0.48, 0.28, 0.92, 0.26, f"SLIDE {num_str}", bg=accent, size=8.5)
    add_textbox(slide, 1.50, 0.29, 7.5, 0.26, eyebrow.upper(), font=F_CAPS, size=9, bold=True, color=C_RED)
    add_textbox(slide, 0.48, 0.56, 10.6, 0.48, title.upper(), font=F_COND, size=29, bold=True, color=C_BLACK)
    if subtitle:
        add_textbox(slide, 0.48, 1.01, 10.6, 0.24, subtitle, font=F_BODY, size=10, color=C_MUTED)

    logo_p = os.path.join(BRAND_ASSETS, "logo_official.png")
    slide.shapes.add_picture(logo_p, Inches(11.65), Inches(0.26), Inches(0.50), Inches(0.42))
    add_textbox(slide, 12.18, 0.28, 0.72, 0.42, "NXT LVL\n10Y MOTION", font=F_CAPS, size=7, bold=True, color=C_BLACK)

    # Rule line under header
    add_rect(slide, 0.48, 1.28, 12.37, 0.02, fill=C_BORDER)
    # Footer rule
    add_rect(slide, 0.48, 7.08, 12.37, 0.015, fill=C_BORDER)
    add_textbox(slide, 0.48, 7.13, 8.2, 0.25, "NXT LVL — ESCAPE THE ORDINARY · DECEMBER 2026 COMMUNICATION STRATEGY",
                font=F_BODY, size=8, bold=True, color=C_MUTED)
    add_textbox(slide, 8.8, 7.13, 4.05, 0.25, f"{note}  |  {num_str} / 24",
                font=F_BODY, size=8, bold=True, color=C_MUTED, align=PP_ALIGN.RIGHT)


def style_cell(cell, text, bg=C_WHITE, fg=C_DARK, size=9, bold=False, font=F_BODY, align=PP_ALIGN.LEFT):
    cell.fill.solid()
    cell.fill.fore_color.rgb = bg
    cell.vertical_anchor = MSO_ANCHOR.MIDDLE
    cell.margin_left = Pt(6)
    cell.margin_right = Pt(6)
    cell.margin_top = Pt(3)
    cell.margin_bottom = Pt(3)
    tf = cell.text_frame
    tf.word_wrap = True
    p = tf.paragraphs[0]
    p.alignment = align
    r = p.add_run()
    r.text = str(text)
    r.font.name = font
    r.font.size = Pt(size)
    r.font.bold = bold
    r.font.color.rgb = fg


def build_pptx():
    prs = Presentation()
    prs.slide_width = Inches(13.3333)
    prs.slide_height = Inches(7.5)
    blank = prs.slide_layouts[6]

    logo_png = os.path.join(BRAND_ASSETS, "logo_official.png")
    wave_png = os.path.join(BRAND_ASSETS, "wavy_divider.png")
    eye_png = os.path.join(BRAND_ASSETS, "eye_motif.png")
    spikes_png = os.path.join(BRAND_ASSETS, "crown_spikes.png")

    # =========================================================================
    # SLIDE 01 — COVER
    # =========================================================================
    sl = prs.slides.add_slide(blank)
    set_bg(sl, C_IVORY)
    sl.shapes.add_picture(logo_png, Inches(0.55), Inches(0.48), Inches(0.76), Inches(0.64))
    add_textbox(sl, 1.40, 0.54, 3.2, 0.50, "NXT LVL\nESCAPE THE ORDINARY", font=F_CAPS, size=11, bold=True, color=C_BLACK)
    add_pill(sl, 0.55, 1.55, 2.75, 0.30, "21–31 DECEMBER 2026 · MAURITIUS", bg=C_BLUE, size=8.5)
    add_pill(sl, 3.42, 1.55, 1.95, 0.30, "CLIENT STRATEGY DECK", bg=C_RED, size=8.5)
    add_textbox(sl, 0.55, 2.02, 6.2, 2.25, "NXT LVL —\n10 YEARS IN MOTION.", font=F_COND, size=62, bold=True, color=C_BLACK, line_spacing=0.90)
    sl.shapes.add_picture(wave_png, Inches(0.55), Inches(4.32), Inches(3.8), Inches(0.28))
    add_textbox(sl, 0.55, 4.72, 6.1, 0.48, "December 2026 — Anniversary Communication Strategy", font=F_BODY, size=18, bold=True, color=C_BLACK)
    add_textbox(sl, 0.55, 5.22, 6.1, 0.42, "“One journey. Countless connections. A new chapter ahead.”", font=F_BODY, size=14, color=C_MUTED)
    add_rect(sl, 0.55, 5.95, 6.1, 0.92, fill=C_SKY, line_color=C_BLUE, line_pt=1.5, rounded=True)
    add_rich_lines(sl, 0.72, 6.07, 5.1, 0.72, [
        ("APPROVAL DOCUMENT:", "11-Day Rapid Sprint · 9 Feed Publications · Daily Stories · 3 Reels · Jan 2027 Bridge", C_BLUE)
    ], default_size=11)
    sl.shapes.add_picture(eye_png, Inches(6.02), Inches(6.14), Inches(0.48), Inches(0.48))

    add_rect(sl, 7.05, 0.48, 5.80, 4.95, fill=C_RED, rounded=True)
    add_rect(sl, 6.95, 0.38, 5.80, 4.95, fill=C_WHITE, line_color=C_BLUE, line_pt=3.0, rounded=True)
    add_image_cover(sl, DECK_META["cover_photo"], 7.02, 0.45, 5.66, 4.81)
    add_pill(sl, 10.45, 0.58, 2.08, 0.25, "PLACEHOLDER LIFESTYLE IMAGE", bg=C_AMBER_BG, fg=C_AMBER_FG, size=7.2)

    add_image_cover(sl, ph("tr_catamaran_party.jpg"), 6.95, 5.56, 1.84, 1.40)
    add_image_cover(sl, ph("tr_collective_planning.jpg"), 8.93, 5.56, 1.84, 1.40)
    add_image_cover(sl, ph("tr_backstage_collective.jpg"), 10.91, 5.56, 1.84, 1.40)

    # =========================================================================
    # SLIDE 02 — EXECUTIVE SUMMARY
    # =========================================================================
    sl = prs.slides.add_slide(blank)
    add_brand_header_footer(sl, "02", "EXECUTIVE OVERVIEW", "CAMPAIGN SNAPSHOT & STRATEGIC DIRECTION",
                            "Public retrospective building genuine community momentum ahead of January 2027.")
    cards_02 = [
        ("CAMPAIGN WINDOW", "11 DAYS RAPID SPRINT", "21–31 December 2026 across Instagram & Facebook, structured for two fast approval waves.", C_BLUE),
        ("NINE PUBLICATIONS", "3-ACT STORYTELLING", "Monday 21 Dec through Thursday 31 Dec (Fri 25 & Tue 29 Dec bridged via Stories only).", C_RED),
        ("FOUR PILLARS", "UNIFIED BRAND VOICE", "The Ecosystem, The Talent, The Experience & The Next Level Way woven smoothly into one narrative.", C_BLUE),
        ("TRANSITIONAL ART", "75–85% PHOTO FIRST", "Protect sunlit island, boat & crowd photography while seeding Wave, Eye & Spike hints cleanly.", C_RED),
    ]
    for i, (ey, hd, bd, col) in enumerate(cards_02):
        cx = 0.48 + (i % 2) * 3.85
        cy = 1.46 + (i // 2) * 2.05
        add_rect(sl, cx, cy, 3.68, 1.88, fill=C_WHITE, line_color=C_BORDER, rounded=True)
        add_rect(sl, cx, cy, 3.68, 0.08, fill=col)
        add_textbox(sl, cx + 0.18, cy + 0.16, 3.3, 0.22, ey, font=F_CAPS, size=8.5, bold=True, color=col)
        add_textbox(sl, cx + 0.18, cy + 0.40, 3.3, 0.42, hd, font=F_COND, size=23, bold=True, color=C_BLACK)
        add_textbox(sl, cx + 0.18, cy + 0.86, 3.3, 0.90, bd, font=F_BODY, size=10.5, color=C_DARK)

    add_rect(sl, 0.48, 5.58, 7.53, 1.28, fill=C_SKY, line_color=C_BLUE, line_pt=1.2, rounded=True)
    sl.shapes.add_picture(eye_png, Inches(0.68), Inches(5.90), Inches(0.54), Inches(0.54))
    add_rich_lines(sl, 1.35, 5.68, 6.5, 1.10, [
        ("AUDIENCE EXPERIENCE & PRIVATE EVENT BOUNDARY:",
         "Followers experience pride and closeness—not an abrupt corporate rebrand. Zero public mention of venue, DJs, lineup, prices or countdowns for the private NYE anniversary celebration.", C_BLUE)
    ], default_size=10.5)

    add_rect(sl, 8.20, 1.46, 4.65, 5.40, fill=C_WHITE, line_color=C_BORDER, rounded=True)
    add_textbox(sl, 8.38, 1.62, 4.3, 0.24, "RECOMMENDED FEED PREVIEW (EDITORIAL LAYER)", font=F_CAPS, size=8.5, bold=True, color=C_RED)
    add_image_cover(sl, art(TRANS_DIR, "board_preview.jpg"), 8.42, 1.94, 4.21, 4.21)
    add_textbox(sl, 8.42, 6.26, 4.21, 0.50, "75–85%+ real photography foregrounded across all 9 posts with light Cobalt/Poppy editorial hints.", font=F_BODY, size=9.5, color=C_MUTED)

    # =========================================================================
    # SLIDE 03 — WHERE WE ARE TODAY
    # =========================================================================
    sl = prs.slides.add_slide(blank)
    add_brand_header_footer(sl, "03", "BRAND AUDIT & TRANSITION RATIONALE", "WHERE WE ARE TODAY",
                            "Keeping NXT LVL's living photography soul intact while introducing consistent brand signatures.")
    add_rect(sl, 0.48, 1.46, 4.20, 5.40, fill=C_WHITE, line_color=C_BORDER, rounded=True)
    add_rect(sl, 0.48, 1.46, 4.20, 0.09, fill=C_BLUE)
    add_pill(sl, 0.68, 1.70, 2.35, 0.26, "EXISTING STRENGTHS TO KEEP", bg=C_BLUE, size=8)
    add_textbox(sl, 0.68, 2.06, 3.8, 0.72, "AUTHENTIC, HUMAN\n& SPONTANEOUS.", font=F_COND, size=26, bold=True, color=C_BLACK)
    add_rich_lines(sl, 0.68, 2.86, 3.8, 2.95, [
        ("• Real People & Community:", "Genuine crowd energy, artists and unposed warmth carry immediate authenticity.", C_RED),
        ("• Distinct Mauritius Lifestyle:", "Boats, beaches, valleys & bright daylight differentiate NXT LVL from dark club feeds.", C_RED),
        ("• Spontaneous Pulse:", "Candid rehearsals, DJ booths and shared setups keep audiences emotionally invested.", C_RED),
    ], default_size=10.5, gap_pt=8)
    add_rect(sl, 0.68, 6.02, 3.80, 0.68, fill=C_SKY, rounded=True)
    add_textbox(sl, 0.80, 6.12, 3.55, 0.48, "Keep the photographic heartbeat as hero—never trade warmth for stiff corporate flyers.", font=F_BODY, size=9.5, bold=True, color=C_BLUE)

    add_rect(sl, 4.86, 1.46, 4.20, 5.40, fill=C_WHITE, line_color=C_BORDER, rounded=True)
    add_rect(sl, 4.86, 1.46, 4.20, 0.09, fill=C_RED)
    add_pill(sl, 5.06, 1.70, 2.55, 0.26, "GAP & SMART TRANSITION", bg=C_RED, size=8)
    add_textbox(sl, 5.06, 2.06, 3.8, 0.72, "WHY EVOLVE STEP BY\nSTEP BEFORE JAN?", font=F_COND, size=26, bold=True, color=C_BLACK)
    add_rich_lines(sl, 5.06, 2.86, 3.8, 2.95, [
        ("• Visual Consistency Gap:", "Today's posts look lively individually, yet lack a recognisable NXT LVL visual signature in the scroll.", C_BLUE),
        ("• Premature Reveal Risk:", "Unveiling the complete January rebrand mid-December rushes storytelling and splits attention.", C_BLUE),
        ("• Transitional Hint System:", "Subtle #4076E6/#D1211E waves, tiny Eyes & Spikes plant visual familiarity safely now.", C_BLUE),
    ], default_size=10.5, gap_pt=8)
    add_rect(sl, 5.06, 6.02, 3.80, 0.68, fill=C_BLUSH, rounded=True)
    add_textbox(sl, 5.18, 6.12, 3.55, 0.48, "Result: Immediate elevation in cohesion while keeping 2027's full reveal exclusive.", font=F_BODY, size=9.5, bold=True, color=C_RED)

    add_rect(sl, 9.24, 1.46, 3.61, 5.40, fill=C_WHITE, line_color=C_BORDER, rounded=True)
    add_textbox(sl, 9.42, 1.64, 3.25, 0.24, "CURRENT PHOTO DNA REFERENCE", font=F_CAPS, size=8.5, bold=True, color=C_MUTED)
    add_image_cover(sl, DECK_META["audit_photo"], 9.42, 1.96, 3.25, 2.70)
    add_textbox(sl, 9.42, 4.78, 3.25, 0.44, "KEEP THE SOUL. ADD THE THREAD.", font=F_COND, size=22, bold=True, color=C_BLACK)
    add_textbox(sl, 9.42, 5.26, 3.25, 1.00, "Daylight outdoor closeness sits at the core; thin brand waves & micro stamps elevate recognition without clutter.", font=F_BODY, size=10, color=C_DARK)
    add_pill(sl, 9.42, 6.38, 3.25, 0.30, "PLACEHOLDER PHOTO AUDIT REFERENCE", bg=C_AMBER_BG, fg=C_AMBER_FG, size=7.5)

    # =========================================================================
    # SLIDE 04 — CAMPAIGN OBJECTIVES
    # =========================================================================
    sl = prs.slides.add_slide(blank)
    add_brand_header_footer(sl, "04", "STRATEGIC GOALS", "SIX CAMPAIGN OBJECTIVES",
                            "Focused 11-day communication outcomes built strictly from community warmth & craft.")
    objs = [
        ("01", "CELEBRATE TEN YEARS", "Honour a decade of creativity and unforgettable experiences warmly without invented statistics.", C_BLUE),
        ("02", "RECONNECT COMMUNITY", "Encourage longtime followers and new friends to share memories, comments and Story tags.", C_RED),
        ("03", "SPOTLIGHT TALENT", "Give DJs, live musicians, production crew and creative collaborators honest recognition.", C_BLUE),
        ("04", "SHOWCASE EXPERIENCES", "Elevate boats, open-air stages, beach gatherings and atmosphere in bright documentary framing.", C_RED),
        ("05", "EXPRESS NXT LVL WAY", "Communicate creative ambition, connection-first mindset and attention to experience craft.", C_BLACK),
        ("06", "BUILD JAN ANTICIPATION", "Introduce subtle Wavy Arms, Eye & Crown Spike cues priming the audience for January 2027.", C_BLUE),
    ]
    for idx, (num, t, desc, col) in enumerate(objs):
        cx = 0.48 + (idx % 3) * 4.18
        cy = 1.48 + (idx // 3) * 2.28
        add_rect(sl, cx, cy, 4.00, 2.08, fill=C_WHITE, line_color=C_BORDER, rounded=True)
        add_rect(sl, cx, cy, 0.12, 2.08, fill=col)
        add_textbox(sl, cx + 0.24, cy + 0.16, 0.72, 0.60, num, font=F_COND, size=34, bold=True, color=col)
        add_textbox(sl, cx + 0.24, cy + 0.78, 3.56, 0.36, t, font=F_COND, size=22, bold=True, color=C_BLACK)
        add_textbox(sl, cx + 0.24, cy + 1.18, 3.56, 0.78, desc, font=F_BODY, size=10.5, color=C_DARK)

    add_rect(sl, 0.48, 6.12, 12.37, 0.76, fill=C_WHITE, line_color=C_BLACK, line_pt=1.5, rounded=True)
    add_textbox(sl, 0.70, 6.32, 10.6, 0.38, "DECISION FILTER: Does every post celebrate 10 years, honour real people, & preserve January 2027's full reveal?",
                font=F_BODY, size=11, bold=True, color=C_BLACK)
    sl.shapes.add_picture(spikes_png, Inches(11.72), Inches(6.22), Inches(0.92), Inches(0.53))

    # =========================================================================
    # SLIDE 05 — THE CAMPAIGN CONCEPT
    # =========================================================================
    sl = prs.slides.add_slide(blank)
    add_brand_header_footer(sl, "05", "CREATIVE THESIS", "THE CAMPAIGN CONCEPT — 10 YEARS IN MOTION.",
                            "Celebrating ten years not as a closed retrospective, but living creative momentum forward.")
    add_rect(sl, 0.54, 1.54, 6.72, 3.12, fill=C_RED, rounded=True)
    add_rect(sl, 0.48, 1.48, 6.72, 3.12, fill=C_WHITE, line_color=C_BLUE, line_pt=2.5, rounded=True)
    add_textbox(sl, 0.78, 1.68, 5.5, 0.24, "OFFICIAL CAMPAIGN LINE", font=F_CAPS, size=9, bold=True, color=C_RED)
    add_textbox(sl, 0.78, 1.96, 6.2, 1.55, "10 YEARS\nIN MOTION.", font=F_COND, size=56, bold=True, color=C_BLACK, line_spacing=0.90)
    sl.shapes.add_picture(wave_png, Inches(0.78), Inches(3.60), Inches(3.2), Inches(0.24))
    add_textbox(sl, 0.78, 3.96, 6.1, 0.48, "“One journey. Countless connections. A new chapter ahead.”", font=F_BODY, size=15, bold=True, color=C_BLACK)

    add_rect(sl, 0.48, 4.82, 3.26, 2.04, fill=C_WHITE, line_color=C_BORDER, rounded=True)
    add_textbox(sl, 0.68, 4.98, 2.86, 0.24, "STORYTELLING PHILOSOPHY", font=F_CAPS, size=8.5, bold=True, color=C_BLUE)
    add_textbox(sl, 0.68, 5.26, 2.86, 1.48, "‘In Motion’ bridges past and future naturally—moving rhythmically across decks, boats, valleys and human friendships without static nostalgia.", font=F_BODY, size=10.5, color=C_DARK)

    add_rect(sl, 3.94, 4.82, 3.26, 2.04, fill=C_WHITE, line_color=C_BORDER, rounded=True)
    add_textbox(sl, 4.14, 4.98, 2.86, 0.24, "EMOTIONAL PROGRESSION", font=F_CAPS, size=8.5, bold=True, color=C_RED)
    add_textbox(sl, 4.14, 5.26, 2.86, 1.48, "Travels deliberately from grounded Intimate Roots (21–23 Dec) to Peak Celebration (24–28 Dec) to quiet Horizon Optimism (30–31 Dec).", font=F_BODY, size=10.5, color=C_DARK)

    add_rect(sl, 7.45, 1.48, 5.40, 5.38, fill=C_WHITE, line_color=C_BLACK, line_pt=2.0, rounded=True)
    add_image_cover(sl, DECK_META["concept_photo"], 7.51, 1.54, 5.28, 5.26)
    add_rect(sl, 7.66, 5.88, 4.98, 0.78, fill=C_WHITE, line_color=C_BLUE, line_pt=1.5, rounded=True)
    add_rich_lines(sl, 7.80, 5.96, 4.15, 0.64, [
        ("ESSENCE (PLACEHOLDER):", "Sunlight, ocean air, closeness & momentum", C_BLUE)
    ], default_size=10)
    sl.shapes.add_picture(eye_png, Inches(12.06), Inches(6.02), Inches(0.46), Inches(0.46))

    # =========================================================================
    # SLIDE 06 — THE FOUR EDITORIAL PILLARS
    # =========================================================================
    sl = prs.slides.add_slide(blank)
    add_brand_header_footer(sl, "06", "CONTENT ARCHITECTURE", "THE FOUR EDITORIAL PILLARS",
                            "Every December post embodies clear editorial intent connecting people, sound and vision.")
    for i, pl in enumerate(PILLARS):
        px = 0.48 + i * 3.14
        pc = rgb(pl["color"])
        add_rect(sl, px, 1.46, 2.96, 5.40, fill=C_WHITE, line_color=C_BORDER, rounded=True)
        add_rect(sl, px, 1.46, 2.96, 0.08, fill=pc)
        add_image_cover(sl, pl["photo"], px + 0.08, 1.56, 2.80, 1.42)
        add_pill(sl, px + 0.16, 1.66, 1.15, 0.24, f"PILLAR {pl['num']}", bg=pc, size=7.5)
        add_textbox(sl, px + 0.16, 3.06, 2.64, 0.36, pl["name"], font=F_COND, size=22, bold=True, color=C_BLACK)
        add_rect(sl, px + 0.16, 3.44, 2.64, 0.92, fill=rgb(pl["bg"]), rounded=True)
        add_rich_lines(sl, px + 0.22, 3.50, 2.52, 0.84, [
            ("PURPOSE:", pl["purpose"], pc)
        ], default_size=8.8)
        add_rich_lines(sl, px + 0.16, 4.44, 2.64, 2.34, [
            ("MESSAGE:", pl["message"], C_BLACK),
            ("EXAMPLES:", pl["examples"], C_BLUE if pc != C_BLUE else C_RED),
            ("PHOTO DIR:", pl["photo_dir"], C_MUTED),
        ], default_size=8.6, gap_pt=4)

    # =========================================================================
    # SLIDE 07 — STORYTELLING STRUCTURE (3 PHASES)
    # =========================================================================
    sl = prs.slides.add_slide(blank)
    add_brand_header_footer(sl, "07", "THREE-ACT CAMPAIGN ARC", "STORYTELLING STRUCTURE (21–31 DECEMBER)",
                            "Nine linked posts unfolding cleanly across three distinct emotional acts.")
    for i, ph_i in enumerate(PHASES):
        px = 0.48 + i * 4.18
        pc = rgb(ph_i["color"])
        add_rect(sl, px, 1.46, 4.00, 4.10, fill=C_WHITE, line_color=C_BORDER, rounded=True)
        add_rect(sl, px, 1.46, 4.00, 0.09, fill=pc)
        add_pill(sl, px + 0.20, 1.70, 1.10, 0.26, ph_i["phase"], bg=pc, size=8)
        add_textbox(sl, px + 1.40, 1.72, 2.40, 0.26, ph_i["dates"], font=F_CAPS, size=8.5, bold=True, color=C_MUTED, align=PP_ALIGN.RIGHT)
        add_textbox(sl, px + 0.20, 2.08, 3.60, 0.72, ph_i["title"], font=F_COND, size=26, bold=True, color=C_BLACK)
        add_rect(sl, px + 0.20, 2.86, 3.60, 0.56, fill=C_IVORY, line_color=C_BORDER, rounded=True)
        add_rich_lines(sl, px + 0.30, 2.94, 3.40, 0.42, [("POSTS:", ph_i["posts"], pc)], default_size=10)
        add_textbox(sl, px + 0.20, 3.52, 3.60, 1.15, ph_i["summary"], font=F_BODY, size=10, color=C_DARK)
        bg_note = C_SKY if ph_i["color"] == BLUE else (C_BLUSH if ph_i["color"] == RED else C_IVORY)
        add_rect(sl, px + 0.20, 4.78, 3.60, 0.62, fill=bg_note, rounded=True)
        add_rich_lines(sl, px + 0.30, 4.86, 3.40, 0.50, [("TONE:", ph_i["emotional_arc"], pc)], default_size=9.5)

    add_rect(sl, 0.48, 5.74, 12.37, 1.12, fill=C_WHITE, line_color=C_BORDER, rounded=True)
    add_textbox(sl, 0.68, 5.84, 5.0, 0.22, "CONTINUOUS 9-POST NARRATIVE THREAD", font=F_CAPS, size=8.5, bold=True, color=C_BLUE)
    for idx, pub in enumerate(PUBLICATIONS):
        tx = 0.62 + idx * 1.35
        pc = rgb(pub["pillar_color"])
        add_textbox(sl, tx, 6.12, 1.28, 0.68,
                    f"P0{pub['pos']} · {pub['date'].split()[1]} Dec\n{pub['theme'].replace(' (Centrepiece)', '')}",
                    font=F_BODY, size=8.5, bold=True, color=pc if idx % 2 == 0 else C_DARK, align=PP_ALIGN.CENTER)

    # =========================================================================
    # SLIDE 08 — COMPLETE CONTENT CALENDAR (NATIVE TABLE)
    # =========================================================================
    sl = prs.slides.add_slide(blank)
    add_brand_header_footer(sl, "08", "MASTER PUBLISHING SCHEDULE", "COMPLETE CONTENT CALENDAR (21–31 DEC 2026)",
                            "Exact weekdays & Mauritius (MUT / UTC+4) recommendations pending Instagram Insights confirmation.")
    tbl_shp = sl.shapes.add_table(10, 7, Inches(0.48), Inches(1.44), Inches(12.37), Inches(4.52))
    tbl = tbl_shp.table
    widths = [2.25, 0.90, 1.85, 2.75, 1.85, 1.52, 1.25]
    for ci, w_in in enumerate(widths):
        tbl.columns[ci].width = Inches(w_in)
    headers = ["Date (2026)", "Post", "Main Theme", "Artwork Headline", "Editorial Pillar", "Format", "Est. Time*"]
    for ci, htxt in enumerate(headers):
        style_cell(tbl.cell(0, ci), htxt, bg=C_BLACK, fg=C_WHITE, size=9, bold=True, font=F_CAPS)

    for ri, pub in enumerate(PUBLICATIONS, start=1):
        bg_row = C_WHITE if ri % 2 == 1 else C_IVORY
        vals = [pub["date"], f"Post 0{pub['pos']}", pub["theme"], pub["headline"], pub["pillar"], pub["format"], pub["time"]]
        for ci, val in enumerate(vals):
            fg_col = C_BLUE if ci == 5 else (rgb(pub["pillar_color"]) if ci == 1 else C_BLACK)
            style_cell(tbl.cell(ri, ci), val, bg=bg_row, fg=fg_col, size=9.2, bold=(ci in (0, 1, 2, 5)))

    add_rect(sl, 0.48, 6.12, 6.95, 0.78, fill=C_SKY, line_color=C_BLUE, line_pt=1.0, rounded=True)
    add_rich_lines(sl, 0.64, 6.20, 6.65, 0.64, [
        ("*Mauritius Timing Recommendation:", "Proposed MUT evening & weekend afternoon windows must be validated against @nxtlvl Instagram Insights prior to scheduling.", C_BLUE)
    ], default_size=9.5)
    add_rect(sl, 7.58, 6.12, 5.27, 0.78, fill=C_BLUSH, line_color=C_RED, line_pt=1.0, rounded=True)
    add_rich_lines(sl, 7.74, 6.20, 4.95, 0.64, [
        ("Cadence Note:", "Fri 25 Dec & Tue 29 Dec carry Stories-only community bridging frames to avoid feed fatigue & allow Reel finalisation.", C_RED)
    ], default_size=9.5)

    # =========================================================================
    # SLIDES 09–17 — THE NINE PUBLICATIONS (17 REQUIRED ELEMENTS EACH)
    # =========================================================================
    for idx, pub in enumerate(PUBLICATIONS):
        sl = prs.slides.add_slide(blank)
        s_num = f"{9 + idx:02d}"
        pc = rgb(pub["pillar_color"])
        add_brand_header_footer(sl, s_num, f"POST 0{pub['pos']} // {pub['phase'].upper()}",
                                f"POST 0{pub['pos']} — {pub['theme'].upper()}: “{pub['headline']}”",
                                f"{pub['date']} · {pub['time']}  |  Pillar: {pub['pillar']}  |  Format: {pub['format']}",
                                accent=pc, note=f"POST 0{pub['pos']} BRIEF")

        # Left column: Square Single-Source Artwork + Visual Design Spec (1-12)
        add_rect(sl, 0.48, 1.38, 3.60, 3.92, fill=C_WHITE, line_color=C_BORDER, rounded=True)
        add_image_cover(sl, pub["artwork"], 0.58, 1.46, 3.40, 3.40)
        add_rect(sl, 0.58, 4.90, 3.40, 0.34, fill=C_AMBER_BG, rounded=True)
        add_textbox(sl, 0.64, 4.92, 3.28, 0.30, pub["placeholder_note"], font=F_BODY, size=7.2, bold=True, color=C_AMBER_FG)

        add_rect(sl, 0.48, 5.38, 3.60, 1.62, fill=C_WHITE, line_color=C_BORDER, rounded=True)
        add_rich_lines(sl, 0.58, 5.44, 3.40, 1.50, [
            ("8–9. Headline & Sub:", f"“{pub['headline']}” — {pub['subtext']}", pc),
            ("10. Typography:", pub["typo_spec"], C_RED),
            ("11. Graphics:", pub["graphics_spec"], C_BLACK),
            ("12. Colours:", pub["colour_usage"], C_BLUE),
        ], default_size=8.0, gap_pt=2)

        # Middle column: Objectives, Photography Brief, Cross-Channel (1-7 & 15-17)
        add_rect(sl, 4.24, 1.38, 4.24, 1.72, fill=C_WHITE, line_color=C_BORDER, rounded=True)
        add_rect(sl, 4.24, 1.38, 4.24, 0.06, fill=C_BLUE)
        add_rich_lines(sl, 4.36, 1.48, 4.00, 1.58, [
            ("1–2. Slot & Pillar:", f"{pub['date']} ({pub['time']}) · {pub['pillar']}", C_BLUE),
            ("3. Objective:", pub["objective"], C_DARK),
            ("4. Main Message:", pub["main_message"], C_BLACK),
            ("5. Format:", pub["format"], C_RED),
        ], default_size=8.6, gap_pt=3)

        add_rect(sl, 4.24, 3.20, 4.24, 1.80, fill=C_WHITE, line_color=C_BORDER, rounded=True)
        add_rect(sl, 4.24, 3.20, 4.24, 0.06, fill=C_RED)
        add_rich_lines(sl, 4.36, 3.30, 4.00, 1.65, [
            ("6. Visual Concept:", pub["visual_concept"], C_RED),
            ("7. Photo / Video Req:", pub["photo_req"], C_BLUE),
        ], default_size=8.8, gap_pt=4)

        add_rect(sl, 4.24, 5.10, 4.24, 1.90, fill=C_SKY, line_color=C_BLUE, line_pt=1.0, rounded=True)
        add_rich_lines(sl, 4.36, 5.18, 4.00, 1.76, [
            ("15. Call To Action:", pub["cta"], C_BLUE),
            ("16. Facebook Adapt:", pub["fb_adapt"], C_BLACK),
            ("17. Story Amplify:", pub["story_amp"], C_RED),
        ], default_size=8.6, gap_pt=4)

        # Right column: Complete Ready-To-Publish Caption & Hashtags (13-14)
        add_rect(sl, 8.64, 1.38, 4.21, 5.62, fill=C_WHITE, line_color=C_BORDER, rounded=True)
        add_rect(sl, 8.64, 1.38, 0.10, 5.62, fill=pc)
        add_textbox(sl, 8.84, 1.48, 3.40, 0.24, "13. COMPLETE INSTAGRAM CAPTION (PUBLISH READY)", font=F_CAPS, size=8.5, bold=True, color=pc)
        sl.shapes.add_picture(eye_png, Inches(12.38), Inches(1.44), Inches(0.32), Inches(0.32))

        add_rect(sl, 8.84, 1.80, 3.86, 3.92, fill=C_IVORY, line_color=C_BORDER, rounded=True)
        add_textbox(sl, 8.96, 1.90, 3.62, 3.74, pub["caption"], font=F_BODY, size=9.8, color=C_BLACK, line_spacing=1.24)

        add_rect(sl, 8.84, 5.82, 3.86, 0.78, fill=C_BLUSH, line_color=C_RED, line_pt=0.8, rounded=True)
        add_rich_lines(sl, 8.94, 5.88, 3.66, 0.68, [
            ("14. HASHTAGS:", pub["hashtags"], C_RED)
        ], default_size=8.5)
        add_textbox(sl, 8.84, 6.68, 3.86, 0.24, "COMPLIANCE: ZERO PRIVATE EVENT PROMO · VERIFIED COPY", font=F_BODY, size=7.8, bold=True, color=C_MUTED)

    # =========================================================================
    # SLIDE 18 — STORIES STRATEGY (DAILY 21–31 DEC NATIVE TABLE)
    # =========================================================================
    sl = prs.slides.add_slide(blank)
    add_brand_header_footer(sl, "18", "VERTICAL CONVERSATION PLAN", "DAILY INSTAGRAM STORIES STRATEGY (21–31 DEC)",
                            "11 continuous days uniting interactive polls, Q&As, audience memory reposts & Feed post amplification.")
    st_tbl_shp = sl.shapes.add_table(12, 7, Inches(0.48), Inches(1.42), Inches(9.72), Inches(5.52))
    st_tbl = st_tbl_shp.table
    for ci, w_in in enumerate([1.08, 1.38, 0.78, 2.75, 1.15, 1.40, 1.18]):
        st_tbl.columns[ci].width = Inches(w_in)
    st_hdrs = ["Date", "Story Theme", "Frames", "Suggested Flow / Copy", "Format", "Interactive", "Feed Link"]
    for ci, h in enumerate(st_hdrs):
        style_cell(st_tbl.cell(0, ci), h, bg=C_BLACK, fg=C_WHITE, size=8, bold=True, font=F_CAPS)
    for ri, row in enumerate(STORIES_DAILY_PLAN, start=1):
        bg_r = C_WHITE if ri % 2 == 1 else C_IVORY
        for ci, val in enumerate(row):
            fg = C_RED if ci == 5 else (C_BLUE if ci == 0 else C_DARK)
            style_cell(st_tbl.cell(ri, ci), val, bg=bg_r, fg=fg, size=7.8, bold=(ci in (0, 1, 5)))

    add_rect(sl, 10.36, 1.42, 2.49, 5.52, fill=C_WHITE, line_color=C_BORDER, rounded=True)
    add_textbox(sl, 10.48, 1.54, 2.25, 0.22, "STORY MOCKUP (1080×1920)", font=F_CAPS, size=8, bold=True, color=C_RED)
    add_image_cover(sl, art(TRANS_DIR, "story_01_poll.jpg"), 10.48, 1.82, 2.25, 4.00)
    add_rect(sl, 10.48, 5.92, 2.25, 0.90, fill=C_SKY, rounded=True)
    add_rich_lines(sl, 10.56, 5.98, 2.10, 0.78, [
        ("Community Tip:", "Share follower throwback tags only with polite DM permission & bright brand stickers.", C_BLUE)
    ], default_size=8.2)

    # =========================================================================
    # SLIDE 19 — REELS AND VIDEO STRATEGY
    # =========================================================================
    sl = prs.slides.add_slide(blank)
    add_brand_header_footer(sl, "19", "MOTION & FORMAT MIX", "REELS AND VIDEO STRATEGY (9-POST ALLOCATION)",
                            "Practical production mix: 3 Flagship Reels (Posts 05, 06, 08) · 3 Carousels (Posts 03, 04, 07) · 3 Static Anchors (Posts 01, 02, 09).")
    for idx, r in enumerate(REELS_DETAIL):
        rx = 0.48 + idx * 4.18
        top_c = C_RED if idx == 0 else C_BLUE
        add_rect(sl, rx, 1.44, 4.00, 5.52, fill=C_WHITE, line_color=C_BORDER, rounded=True)
        add_rect(sl, rx, 1.44, 4.00, 0.08, fill=top_c)
        add_pill(sl, rx + 0.16, 1.62, 1.00, 0.24, r["num"], bg=top_c, size=8)
        add_textbox(sl, rx + 1.24, 1.64, 2.60, 0.24, r["duration"], font=F_BODY, size=9, bold=True, color=C_MUTED, align=PP_ALIGN.RIGHT)
        add_textbox(sl, rx + 0.16, 1.94, 3.68, 0.22, r["post_ref"], font=F_BODY, size=8.5, bold=True, color=C_BLUE)
        add_textbox(sl, rx + 0.16, 2.18, 3.68, 0.48, r["title"], font=F_COND, size=18, bold=True, color=C_BLACK)
        add_image_cover(sl, r["cover_img"], rx + 0.16, 2.74, 1.24, 2.20)
        add_rich_lines(sl, rx + 1.50, 2.72, 2.34, 2.24, [
            ("Hook:", r["hook"], top_c),
            ("Shots:", r["sequence"], C_DARK),
        ], default_size=8.4, gap_pt=4)
        add_rich_lines(sl, rx + 0.16, 5.02, 3.68, 1.84, [
            ("On-Screen Text:", r["onscreen_text"], C_BLUE),
            ("Music:", r["music"], C_RED),
            ("Rhythm:", r["rhythm"], C_BLACK),
            ("Closing:", r["closing"], C_MUTED),
        ], default_size=8.2, gap_pt=2)

    # =========================================================================
    # SLIDE 20 — VISUAL ART DIRECTION
    # =========================================================================
    sl = prs.slides.add_slide(blank)
    add_brand_header_footer(sl, "20", "TRANSITIONAL DESIGN SYSTEM", "VISUAL ART DIRECTION — IMAGE FIRST, IDENTITY SECOND",
                            "Gentle signature evolution integrating Logo shapes across photography without giving away January 2027.")
    add_rect(sl, 0.48, 1.44, 6.45, 2.18, fill=C_WHITE, line_color=C_BORDER, rounded=True)
    add_rect(sl, 0.48, 1.44, 6.45, 0.07, fill=C_BLUE)
    add_textbox(sl, 0.66, 1.58, 6.1, 0.24, "SUBTLE FUTURE BRAND CUES DEPLOYED", font=F_CAPS, size=8.5, bold=True, color=C_BLUE)
    add_rich_lines(sl, 0.66, 1.88, 2.95, 1.68, [
        ("1. Wavy Arms:", "Delicate Blue & Red edge contours framing movement without covering subjects.", C_BLUE),
        ("2. Eye Motif:", "Discreet 40px concentric Eye watermarks recurring in selected tile corners.", C_RED),
    ], default_size=9.5, gap_pt=6)
    add_rich_lines(sl, 3.74, 1.88, 3.00, 1.68, [
        ("3. Crown Spikes:", "Tiny Red/White rays punctuating milestone statements or ocean twilight shots.", C_RED),
        ("4. 75–85% Photo:", "Photography dominates luminance & hue; never dark nightclub flyers.", C_BLACK),
    ], default_size=9.5, gap_pt=6)

    add_rect(sl, 0.48, 3.76, 6.45, 3.16, fill=C_WHITE, line_color=C_BORDER, rounded=True)
    add_textbox(sl, 0.66, 3.88, 6.1, 0.24, "THREE SHOWROOM TRANSITIONAL APPROACHES", font=F_CAPS, size=8.5, bold=True, color=C_RED)
    specs_20 = [
        (art(TRANS_DIR, "grid_p06.jpg"), "01 Editorial Layer", "Full-bleed + edge waves"),
        (art(TRANS_DIR_ORG, "grid_p06.jpg"), "02 Organic Frame", "Curved mask + Eye seal"),
        (art(TRANS_DIR_SIG, "grid_p09.jpg"), "03 Visual Signature", "93% pure + micro rays"),
    ]
    for i, (im_p, ttl, sub) in enumerate(specs_20):
        ix = 0.66 + i * 2.08
        add_image_cover(sl, im_p, ix, 4.18, 1.90, 1.90)
        add_textbox(sl, ix, 6.14, 1.90, 0.24, ttl, font=F_BODY, size=9.5, bold=True, color=C_BLACK)
        add_textbox(sl, ix, 6.38, 1.90, 0.24, sub, font=F_BODY, size=8.5, color=C_MUTED)
    add_textbox(sl, 0.66, 6.66, 6.1, 0.24, "Type System: Made Tommy Condensed · Monument Extended · Suisse Int'l Regular",
                font=F_BODY, size=8.5, bold=True, color=C_BLUE)

    add_rect(sl, 7.12, 1.44, 5.73, 5.48, fill=C_WHITE, line_color=C_BORDER, rounded=True)
    add_textbox(sl, 7.30, 1.58, 5.3, 0.24, "COMPLETE FORMAT SPECIMEN (GRID · STORY · REEL)", font=F_CAPS, size=8.5, bold=True, color=C_BLACK)
    add_image_cover(sl, art(TRANS_DIR, "board_preview.jpg"), 7.30, 1.94, 3.00, 3.00)
    add_image_cover(sl, art(TRANS_DIR, "story_02_teaser.jpg"), 10.42, 1.94, 1.10, 1.96)
    add_image_cover(sl, art(TRANS_DIR, "reel_01_10years.jpg"), 11.62, 1.94, 1.10, 1.96)
    sl.shapes.add_picture(eye_png, Inches(10.65), Inches(4.15), Inches(0.62), Inches(0.62))
    sl.shapes.add_picture(spikes_png, Inches(11.55), Inches(4.18), Inches(0.95), Inches(0.54))

    swatches = [("BLUE #4076E6", C_BLUE, C_WHITE), ("RED #D1211E", C_RED, C_WHITE), ("WHITE #FFFFFF", C_WHITE, C_BLACK), ("BLACK #000000", C_IVORY, C_BLACK)]
    for i, (st, bg, fg) in enumerate(swatches):
        sx = 7.30 + i * 1.36
        add_rect(sl, sx, 5.24, 1.28, 1.40, fill=bg, line_color=C_BLACK if bg == C_WHITE else C_BORDER, rounded=True)
        add_textbox(sl, sx + 0.08, 5.40, 1.12, 1.10, st + "\n\nAccents & Identity Cues", font=F_BODY, size=8.5, bold=True, color=fg)

    # =========================================================================
    # SLIDE 21 — PRODUCTION & ASSET REQUIREMENTS
    # =========================================================================
    sl = prs.slides.add_slide(blank)
    add_brand_header_footer(sl, "21", "CLIENT ARCHIVE HANDOVER", "PRODUCTION & ASSET REQUIREMENTS",
                            "Separating essential items needed immediately for Day 1 from optional nostalgia extras.")
    add_rect(sl, 0.48, 1.46, 6.04, 5.42, fill=C_WHITE, line_color=C_BORDER, rounded=True)
    add_rect(sl, 0.48, 1.46, 6.04, 0.09, fill=C_RED)
    add_pill(sl, 0.68, 1.70, 2.85, 0.28, "ESSENTIAL ASSETS (URGENT IMMEDIATE)", bg=C_RED, size=8)
    add_rich_lines(sl, 0.68, 2.16, 5.64, 3.80, [
        ("• Official Logo Masters:", "Clean current SVG / AI vector files and high-res transparent PNG.", C_RED),
        ("• Early Setup Photos (P01–P03):", "Authentic organiser moments, intimate small DJ booths & festival crowds.", C_RED),
        ("• Raw Video Footage Clips:", "Portrait or landscape event clips for Reels 01, 02 & 03.", C_RED),
        ("• Talent, Artists & Crew Portraits:", "Candid group or individual photography for Posts 04 & 07.", C_RED),
        ("• Verified Names & @Handles:", "Accurate social handles and photo credits cleared for public tagging.", C_RED),
    ], default_size=10.5, gap_pt=8)
    add_rect(sl, 0.68, 6.04, 5.64, 0.64, fill=C_BLUSH, rounded=True)
    add_textbox(sl, 0.82, 6.14, 5.36, 0.44, "Priority Batch 1 (Logos + Posts 01–03 photos) unlocks Monday 21 Dec go-live cleanly.", font=F_BODY, size=10, bold=True, color=C_RED)

    add_rect(sl, 6.80, 1.46, 6.04, 5.42, fill=C_WHITE, line_color=C_BORDER, rounded=True)
    add_rect(sl, 6.80, 1.46, 6.04, 0.09, fill=C_BLUE)
    add_pill(sl, 7.00, 1.70, 2.85, 0.28, "OPTIONAL ARCHIVE BONUS ASSETS", bg=C_BLUE, size=8)
    add_rich_lines(sl, 7.00, 2.16, 5.64, 3.80, [
        ("• Vintage Posters & Early Flyers:", "Archived visual flyers for Carousel slides & memory Stories.", C_BLUE),
        ("• Founder & Team Selfie Clip:", "10–15 sec warm spoken note from team/founder for Dec 26/31 Stories.", C_BLUE),
        ("• Extended Boat & Lagoon Footage:", "Extra B-roll angles enriching Post 06 experience Reel.", C_BLUE),
        ("• Verified Historical Anecdotes:", "Owner-confirmed project milestones (included strictly once verified).", C_BLUE),
        ("• Placeholder Continuity:", "Our transitional photography holds ready cleanly wherever archive gaps remain.", C_BLUE),
    ], default_size=10.5, gap_pt=8)
    add_rect(sl, 7.00, 6.04, 5.64, 0.64, fill=C_SKY, rounded=True)
    add_textbox(sl, 7.14, 6.14, 5.36, 0.44, "Organised cleanly via Shared Drive folder sorted directly into Post 01–09 sub-buckets.", font=F_BODY, size=10, bold=True, color=C_BLUE)

    # =========================================================================
    # SLIDE 22 — EXECUTION & APPROVAL WORKFLOW
    # =========================================================================
    sl = prs.slides.add_slide(blank)
    add_brand_header_footer(sl, "22", "11-DAY RAPID PRODUCTION", "EXECUTION & APPROVAL WORKFLOW",
                            "Focused two-batch sign-off process engineered for immediate Dec 21 execution.")
    wf = [
        ("01", "ASSET COLLECTION", "Upload raw archive, videos & handle credits to shared folders.", "Day 1 AM", C_BLUE),
        ("02", "CONTENT PREP", "Curate strongest non-repeating selects & map Stories assets.", "Day 1 PM", C_BLUE),
        ("03", "ART & CAPTIONS", "Apply transitional hints & edit Batch 1 (Posts 01–03 first).", "Wave 1", C_RED),
        ("04", "INTERNAL REVIEW", "Check 75–85% photo dominance & zero private NYE details.", "Same Day", C_BLACK),
        ("05", "OWNER APPROVAL", "Fast 24h sign-off gate via WhatsApp/Notion (Waves 1 & 2).", "Urgent Gate", C_RED),
        ("06", "SCHEDULING", "Load Meta Business Suite drafts across MUT time slots.", "24h Buffer", C_BLUE),
        ("07", "PUBLICATION", "Publish live posts + manual Reel safe-crop verification.", "21–31 Dec", C_BLUE),
        ("08", "COMMUNITY CARE", "Real-time replies, tags & permitted follower Story reposts.", "Daily Live", C_BLACK),
    ]
    for i, (num, t, d, sla, col) in enumerate(wf):
        cx = 0.48 + (i % 4) * 3.14
        cy = 1.44 + (i // 4) * 1.92
        add_rect(sl, cx, cy, 2.96, 1.80, fill=C_WHITE, line_color=C_BORDER, rounded=True)
        add_rect(sl, cx, cy, 2.96, 0.08, fill=col)
        add_textbox(sl, cx + 0.16, cy + 0.14, 0.72, 0.42, num, font=F_COND, size=24, bold=True, color=col)
        add_pill(sl, cx + 1.72, cy + 0.18, 1.08, 0.24, sla, bg=C_IVORY, fg=C_DARK, size=7.5)
        add_textbox(sl, cx + 0.16, cy + 0.62, 2.64, 0.30, t, font=F_COND, size=18, bold=True, color=C_BLACK)
        add_textbox(sl, cx + 0.16, cy + 0.96, 2.64, 0.78, d, font=F_BODY, size=9.4, color=C_DARK)

    add_rect(sl, 0.48, 5.28, 6.08, 0.72, fill=C_WHITE, line_color=C_BORDER, rounded=True)
    add_rect(sl, 0.48, 5.28, 0.10, 0.72, fill=C_BLUE)
    add_rich_lines(sl, 0.68, 5.34, 5.76, 0.60, [
        ("WAVE 1 SPRINT (PRIORITY LAUNCH):", "Posts 01–03 + Stories Dec 21–23 approved first to lock Mon 21 Dec 18:00 MUT.", C_BLUE)
    ], default_size=9.2)
    add_rect(sl, 6.77, 5.28, 6.08, 0.72, fill=C_WHITE, line_color=C_BORDER, rounded=True)
    add_rect(sl, 6.77, 5.28, 0.10, 0.72, fill=C_RED)
    add_rich_lines(sl, 6.97, 5.34, 5.76, 0.60, [
        ("WAVE 2 SPRINT (REELS & FINALE):", "Posts 04–09 (Reels #01–#03 & Carousels) + Stories Dec 24–31 edited in parallel.", C_RED)
    ], default_size=9.2)

    add_rect(sl, 0.48, 6.12, 12.37, 0.76, fill=C_RED, rounded=True)
    add_textbox(sl, 0.72, 6.28, 10.8, 0.44, "RAPID TURNAROUND MANDATE: Approve Wave 1 (Posts 01–03) within 24h while Wave 2 (Posts 04–09) finalises in parallel.",
                font=F_BODY, size=11, bold=True, color=C_WHITE)
    sl.shapes.add_picture(eye_png, Inches(12.22), Inches(6.24), Inches(0.48), Inches(0.48))

    # =========================================================================
    # SLIDE 23 — COMMUNITY MANAGEMENT & KPIs
    # =========================================================================
    sl = prs.slides.add_slide(blank)
    add_brand_header_footer(sl, "23", "ACTIVE STEWARDSHIP & MEASUREMENT", "COMMUNITY MANAGEMENT & KPIs",
                            "Warm personal responsiveness paired with honest measurement (no invented percentage targets).")
    add_rect(sl, 0.48, 1.46, 6.04, 5.42, fill=C_WHITE, line_color=C_BORDER, rounded=True)
    add_rect(sl, 0.48, 1.46, 6.04, 0.09, fill=C_BLUE)
    add_pill(sl, 0.68, 1.66, 2.65, 0.26, "DAILY COMMUNITY PLAYBOOK", bg=C_BLUE, size=8)
    add_textbox(sl, 0.68, 1.98, 5.6, 0.40, "ACTIVE HUMAN DIALOGUE.", font=F_COND, size=26, bold=True, color=C_BLACK)
    add_rich_lines(sl, 0.68, 2.44, 5.64, 2.24, [
        ("• Fast Comment Engagement:", "Reply warmly within 2 hours of every drop in authentic human tone.", C_BLUE),
        ("• Discreet DM Replies:", "Thank supporters directly; protect private NYE celebration secrecy gracefully.", C_BLUE),
        ("• Permitted Reposts:", "Reshare nostalgic community Stories after courteous creator permission.", C_BLUE),
        ("• Collaborator Amplification:", "Use Collaborator tags cleanly with DJs, venues & crew to double organic reach.", C_BLUE),
    ], default_size=9.6, gap_pt=5)
    add_rect(sl, 0.68, 4.78, 5.64, 1.12, fill=C_IVORY, line_color=C_BORDER, rounded=True)
    add_rect(sl, 0.68, 4.78, 0.09, 1.12, fill=C_BLACK)
    add_rich_lines(sl, 0.86, 4.86, 5.34, 0.96, [
        ("APPROVED NYE GUARDRAIL SCRIPT:", "If asked publicly about NYE plans, reply graciously: “Thank you for being part of the journey! Keep close to this space—big news drops in January.” Never leak private party details.", C_BLACK)
    ], default_size=8.8)
    add_rect(sl, 0.68, 6.02, 5.64, 0.64, fill=C_SKY, rounded=True)
    add_textbox(sl, 0.82, 6.14, 5.36, 0.42, "Personal, warm replies foster anticipation for January far more effectively than automated templates.", font=F_BODY, size=9.4, bold=True, color=C_BLUE)

    add_rect(sl, 6.80, 1.46, 6.04, 5.42, fill=C_WHITE, line_color=C_BORDER, rounded=True)
    add_rect(sl, 6.80, 1.46, 6.04, 0.09, fill=C_RED)
    add_pill(sl, 7.00, 1.66, 2.95, 0.26, "METRICS TRACKED (ZERO FAKE GOALS)", bg=C_RED, size=8)
    add_textbox(sl, 7.00, 1.98, 5.6, 0.40, "WHAT WE MEASURE HONESTLY.", font=F_COND, size=26, bold=True, color=C_BLACK)

    kpi_shp = sl.shapes.add_table(5, 3, Inches(7.00), Inches(2.46), Inches(5.64), Inches(2.22))
    kt = kpi_shp.table
    for ci, w in enumerate([1.35, 2.35, 1.94]):
        kt.columns[ci].width = Inches(w)
    for ci, h in enumerate(["Category", "Metrics Tracked", "Decision Value"]):
        style_cell(kt.cell(0, ci), h, bg=C_BLACK, fg=C_WHITE, size=8.2, bold=True, font=F_CAPS)
    kpi_rows = [
        ("Awareness", "Reach · Profile Visits · Non-Follower Reach", "Jan discovery growth"),
        ("Resonance", "Saves · Shares · Comments · Likes", "Top pillar storytelling"),
        ("Dialogue", "Story Replies · Poll Votes · Questions", "Community sentiment"),
        ("Video", "3s Hook Hold · Watch Time · Retention", "Jan 2027 Reels pacing"),
    ]
    for ri, row in enumerate(kpi_rows, start=1):
        for ci, v in enumerate(row):
            style_cell(kt.cell(ri, ci), v, bg=C_WHITE if ri % 2 else C_IVORY, fg=C_BLACK if ci == 0 else C_DARK, size=8.6, bold=(ci == 0))

    add_rect(sl, 7.00, 4.78, 5.64, 1.12, fill=C_IVORY, line_color=C_BORDER, rounded=True)
    add_rect(sl, 7.00, 4.78, 0.09, 1.12, fill=C_RED)
    add_rich_lines(sl, 7.18, 4.86, 5.34, 0.96, [
        ("02 JAN POST-CAMPAIGN REPORT:", "Compile highest-saving photographs, top conversation prompts & Reel watch-time benchmarks directly into the January 2027 rebrand launch plan.", C_RED)
    ], default_size=8.8)
    add_rect(sl, 7.00, 6.02, 5.64, 0.64, fill=C_BLUSH, rounded=True)
    add_textbox(sl, 7.14, 6.14, 5.36, 0.42, "Baseline @nxtlvl Insights gathered during Dec 21–31 calibrate exact targets for January 2027.", font=F_BODY, size=9.4, bold=True, color=C_RED)

    # =========================================================================
    # SLIDE 24 — NEXT STEPS
    # =========================================================================
    sl = prs.slides.add_slide(blank)
    add_brand_header_footer(sl, "24", "IMMEDIATE ACTION ROADMAP", "NEXT STEPS TO LAUNCH ON 21 DECEMBER",
                            "Six immediate decisions to unlock Day 1 production today.", note="READY FOR APPROVAL")
    ns_list = [
        ("01", "APPROVE CAMPAIGN DIRECTION", "Sign off on '10 Years In Motion', transitional photography-first style & private-event boundary.", C_BLUE),
        ("02", "SHARE HISTORICAL ARCHIVE", "Deliver official vector logos plus photos/videos sorted into Post 01–09 folders.", C_RED),
        ("03", "VALIDATE 9 PUBLICATIONS", "Confirm Post 01–09 dates, captions & cleared tag handles.", C_BLUE),
        ("04", "APPROVE FIRST THREE POSTS", "Fast-track sign-off on Posts 01–03 alongside IG Insights peak hours.", C_RED),
        ("05", "LAUNCH ON 21 DECEMBER", "Go live with Post 01 ('10 Years In The Making') + Poll Story at 18:00 MUT.", C_BLUE),
        ("06", "PRODUCE WAVE 2 IN PARALLEL", "Cut Reels 01–03 & lock Dec 24–31 schedule while Wave 1 runs.", C_BLACK),
    ]
    for i, (n, t, d, col) in enumerate(ns_list):
        cx = 0.48 + (i % 2) * 6.28
        cy = 1.44 + (i // 2) * 1.38
        add_rect(sl, cx, cy, 6.08, 1.24, fill=C_WHITE, line_color=C_BORDER, rounded=True)
        add_rect(sl, cx, cy, 0.12, 1.24, fill=col)
        add_textbox(sl, cx + 0.22, cy + 0.22, 0.56, 0.72, n, font=F_COND, size=32, bold=True, color=col)
        add_textbox(sl, cx + 0.84, cy + 0.16, 5.08, 0.36, t, font=F_COND, size=20, bold=True, color=C_BLACK)
        add_textbox(sl, cx + 0.84, cy + 0.54, 5.08, 0.60, d, font=F_BODY, size=10, color=C_DARK)

    add_rect(sl, 0.56, 5.74, 12.29, 1.18, fill=C_BLUE, rounded=True)
    add_rect(sl, 0.48, 5.66, 12.29, 1.18, fill=C_WHITE, line_color=C_BLACK, line_pt=2.0, rounded=True)
    add_textbox(sl, 0.74, 5.78, 10.6, 0.56,
                "“Ten years of bringing people together, creating experiences and building connections. And this is only the beginning.”",
                font=F_BODY, size=14, bold=True, color=C_BLACK)
    add_textbox(sl, 0.74, 6.38, 4.2, 0.38, "10 YEARS IN MOTION.", font=F_COND, size=24, bold=True, color=C_RED)
    sl.shapes.add_picture(wave_png, Inches(3.20), Inches(6.48), Inches(2.2), Inches(0.16))
    sl.shapes.add_picture(logo_png, Inches(11.75), Inches(5.84), Inches(0.76), Inches(0.64))

    os.makedirs(os.path.dirname(OUT_PPTX), exist_ok=True)
    prs.save(OUT_PPTX)
    print("Generated PPTX:", OUT_PPTX, "slides:", len(prs.slides), "bytes:", os.path.getsize(OUT_PPTX))


if __name__ == "__main__":
    build_pptx()

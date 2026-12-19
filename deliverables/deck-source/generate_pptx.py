#!/usr/bin/env python3
"""
Generates a 100% natively editable 17-slide 16:9 PowerPoint presentation (.pptx)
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
    DECK_META, PILLARS, PHASES, PUBLICATIONS, TYPOGRAPHY_SYSTEM,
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
    add_textbox(slide, 8.8, 7.13, 4.05, 0.25, f"{note}  |  {num_str} / 17",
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
        ("APPROVAL DOCUMENT:", "11-Day Anniversary Series · 9 Feed Publications · Concept & Art Direction · Jan 2027 Bridge", C_BLUE)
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
        ("CAMPAIGN WINDOW", "21–31 DECEMBER 2026", "11-day anniversary series across Instagram & Facebook, structured clearly for team review.", C_BLUE),
        ("NINE PUBLICATIONS", "3-ACT STORYTELLING", "Monday 21 Dec through Thursday 31 Dec (skipping Fri 25 & Tue 29 Dec cleanly for balanced pacing).", C_RED),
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
    # SLIDE 03 — CAMPAIGN OBJECTIVES
    # =========================================================================
    sl = prs.slides.add_slide(blank)
    add_brand_header_footer(sl, "03", "STRATEGIC GOALS", "SIX CAMPAIGN OBJECTIVES",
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
    # SLIDE 04 — THE CAMPAIGN CONCEPT
    # =========================================================================
    sl = prs.slides.add_slide(blank)
    add_brand_header_footer(sl, "04", "CREATIVE THESIS", "THE CAMPAIGN CONCEPT — 10 YEARS IN MOTION.",
                            "Celebrating ten years not as a closed retrospective, but living creative momentum forward.")
    add_rect(sl, 0.54, 2.02, 6.72, 4.10, fill=C_RED, rounded=True)
    add_rect(sl, 0.48, 1.94, 6.72, 4.10, fill=C_WHITE, line_color=C_BLUE, line_pt=2.5, rounded=True)
    add_textbox(sl, 0.82, 2.22, 5.5, 0.28, "OFFICIAL CAMPAIGN LINE", font=F_CAPS, size=9.5, bold=True, color=C_RED)
    add_textbox(sl, 0.82, 2.58, 6.2, 1.95, "10 YEARS\nIN MOTION.", font=F_COND, size=66, bold=True, color=C_BLACK, line_spacing=0.90)
    sl.shapes.add_picture(wave_png, Inches(0.82), Inches(4.66), Inches(3.6), Inches(0.26))
    add_textbox(sl, 0.82, 5.10, 6.1, 0.64, "“One journey. Countless connections. A new chapter ahead.”", font=F_BODY, size=16.5, bold=True, color=C_BLACK)

    add_rect(sl, 7.45, 1.48, 5.40, 5.38, fill=C_WHITE, line_color=C_BLACK, line_pt=2.0, rounded=True)
    add_image_cover(sl, DECK_META["concept_photo"], 7.51, 1.54, 5.28, 5.26)
    add_rect(sl, 7.66, 5.88, 4.98, 0.78, fill=C_WHITE, line_color=C_BLUE, line_pt=1.5, rounded=True)
    add_rich_lines(sl, 7.80, 5.96, 4.15, 0.64, [
        ("ESSENCE (PLACEHOLDER):", "Sunlight, ocean air, closeness & momentum", C_BLUE)
    ], default_size=10)
    sl.shapes.add_picture(eye_png, Inches(12.06), Inches(6.02), Inches(0.46), Inches(0.46))

    # =========================================================================
    # SLIDE 05 — THE FOUR EDITORIAL PILLARS
    # =========================================================================
    sl = prs.slides.add_slide(blank)
    add_brand_header_footer(sl, "05", "CONTENT ARCHITECTURE", "THE FOUR EDITORIAL PILLARS",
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
    # SLIDE 06 — STORYTELLING STRUCTURE (3 PHASES)
    # =========================================================================
    sl = prs.slides.add_slide(blank)
    add_brand_header_footer(sl, "06", "THREE-ACT CAMPAIGN ARC", "STORYTELLING STRUCTURE (21–31 DECEMBER)",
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
    # SLIDE 07 — COMPLETE CONTENT CALENDAR (NATIVE TABLE)
    # =========================================================================
    sl = prs.slides.add_slide(blank)
    add_brand_header_footer(sl, "07", "MASTER PUBLISHING SCHEDULE", "COMPLETE CONTENT CALENDAR (21–31 DEC 2026)",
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
        ("Cadence Note:", "Fri 25 Dec & Tue 29 Dec are purposefully paused on the Feed grid to prevent fatigue & allow clean Reel preparation.", C_RED)
    ], default_size=9.5)

    # =========================================================================
    # SLIDES 08–16 — THE NINE PUBLICATIONS (CAPTION · IDEA/GOAL · REAL IMAGE)
    # =========================================================================
    for idx, pub in enumerate(PUBLICATIONS):
        sl = prs.slides.add_slide(blank)
        s_num = f"{8 + idx:02d}"
        pc = rgb(pub["pillar_color"])
        add_brand_header_footer(sl, s_num, f"POST 0{pub['pos']} // {pub['phase'].upper()}",
                                f"POST 0{pub['pos']} — {pub['theme'].upper()}: “{pub['headline']}”",
                                f"{pub['date']} · {pub['time']}  |  Pillar: {pub['pillar']}  |  Format: {pub['format']}",
                                accent=pc, note=f"POST 0{pub['pos']} BRIEF")

        # Left column: Large Square Single-Source Artwork Mockup + Placeholder Warning
        add_rect(sl, 0.48, 1.38, 4.05, 5.04, fill=C_WHITE, line_color=C_BORDER, rounded=True)
        add_pill(sl, 0.62, 1.48, 1.85, 0.22, "TEMPORARY PLACEHOLDER MOCKUP", bg=C_AMBER_BG, fg=C_AMBER_FG, size=6.8)
        add_image_cover(sl, pub["artwork"], 0.62, 1.76, 3.77, 3.77)
        add_rect(sl, 0.62, 5.62, 3.77, 0.68, fill=C_AMBER_BG, rounded=True)
        add_textbox(sl, 0.70, 5.68, 3.61, 0.56, pub["placeholder_note"], font=F_BODY, size=7.8, bold=True, color=C_AMBER_FG)

        add_rect(sl, 0.48, 6.50, 4.05, 0.48, fill=C_WHITE, line_color=C_BORDER, rounded=True)
        add_textbox(sl, 0.62, 6.60, 2.35, 0.26, f"SLOT: {pub['date'].upper()}", font=F_BODY, size=8.0, bold=True, color=C_BLACK)
        add_textbox(sl, 2.95, 6.60, 1.44, 0.26, pub["time"].upper(), font=F_BODY, size=8.0, bold=True, color=C_BLUE, align=PP_ALIGN.RIGHT)

        # Middle column: Idea/Goal + Objective & Main Message (full height matching Left & Right columns)
        add_rect(sl, 4.68, 1.38, 4.05, 5.60, fill=C_WHITE, line_color=C_BORDER, rounded=True)
        add_rect(sl, 4.68, 1.38, 4.05, 0.08, fill=C_BLUE)
        add_textbox(sl, 4.86, 1.54, 2.75, 0.24, "IDEA, GOAL & STRATEGIC MESSAGE", font=F_CAPS, size=8.0, bold=True, color=C_BLUE)
        add_pill(sl, 7.62, 1.52, 0.96, 0.24, pub["phase"], bg=C_SKY, fg=C_BLUE, size=6.6)

        add_rect(sl, 4.86, 1.88, 3.69, 1.54, fill=C_SKY, rounded=True)
        add_rect(sl, 4.86, 1.88, 0.08, 1.54, fill=C_BLUE)
        add_textbox(sl, 5.04, 1.98, 3.40, 0.20, "IDEA / GOAL OF THIS POST", font=F_CAPS, size=7.6, bold=True, color=C_BLUE)
        add_textbox(sl, 5.04, 2.22, 3.40, 1.14, pub["post_idea_goal"], font=F_BODY, size=10.2, bold=True, color=C_BLACK, line_spacing=1.22)

        add_rect(sl, 4.86, 3.54, 3.69, 1.34, fill=C_IVORY, line_color=C_BORDER, rounded=True)
        add_rect(sl, 4.86, 3.54, 0.08, 1.34, fill=C_BLACK)
        add_textbox(sl, 5.04, 3.64, 3.40, 0.20, "OBJECTIVE", font=F_CAPS, size=7.6, bold=True, color=C_BLACK)
        add_textbox(sl, 5.04, 3.88, 3.40, 0.94, pub["objective"], font=F_BODY, size=10.2, color=C_DARK, line_spacing=1.22)

        add_rect(sl, 4.86, 5.00, 3.69, 1.24, fill=C_BLUSH, rounded=True)
        add_rect(sl, 4.86, 5.00, 0.08, 1.24, fill=C_RED)
        add_textbox(sl, 5.04, 5.10, 3.40, 0.20, "MAIN MESSAGE", font=F_CAPS, size=7.6, bold=True, color=C_RED)
        add_textbox(sl, 5.04, 5.34, 3.40, 0.84, f"“{pub['main_message']}”", font=F_BODY, size=10.6, bold=True, color=C_BLACK, line_spacing=1.22)

        add_rect(sl, 4.86, 6.38, 3.69, 0.44, fill=C_IVORY, line_color=C_BORDER, rounded=True)
        add_textbox(sl, 4.98, 6.48, 3.45, 0.24, f"{pub['pillar'].upper()} · {pub['format'].upper()}", font=F_BODY, size=7.8, bold=True, color=C_MUTED)

        # Right column: Complete Ready-To-Publish Caption & Hashtags
        add_rect(sl, 8.88, 1.38, 3.97, 5.60, fill=C_WHITE, line_color=C_BORDER, rounded=True)
        add_rect(sl, 8.88, 1.38, 0.10, 5.60, fill=pc)
        add_textbox(sl, 9.08, 1.48, 3.20, 0.24, "INSTAGRAM CAPTION (PUBLISH READY)", font=F_CAPS, size=8.2, bold=True, color=pc)
        sl.shapes.add_picture(eye_png, Inches(12.38), Inches(1.44), Inches(0.32), Inches(0.32))

        add_rect(sl, 9.08, 1.80, 3.62, 3.92, fill=C_IVORY, line_color=C_BORDER, rounded=True)
        add_textbox(sl, 9.20, 1.90, 3.38, 3.74, pub["caption"], font=F_BODY, size=10.1, color=C_BLACK, line_spacing=1.26)

        add_rect(sl, 9.08, 5.82, 3.62, 0.78, fill=C_BLUSH, line_color=C_RED, line_pt=0.8, rounded=True)
        add_rich_lines(sl, 9.18, 5.88, 3.42, 0.68, [
            ("HASHTAGS:", pub["hashtags"], C_RED)
        ], default_size=8.4)
        add_textbox(sl, 9.08, 6.68, 3.62, 0.24, "COMPLIANCE: ZERO PRIVATE NYE PROMO · COPY READY", font=F_BODY, size=7.8, bold=True, color=C_MUTED)

    # =========================================================================
    # SLIDE 17 — VISUAL ART DIRECTION & TYPOGRAPHY SYSTEM
    # =========================================================================
    sl = prs.slides.add_slide(blank)
    add_brand_header_footer(sl, "17", "TRANSITIONAL DESIGN SYSTEM", "VISUAL ART DIRECTION & TYPOGRAPHY SYSTEM",
                            "Gentle signature evolution & typographic hierarchy across photography-led layouts ahead of January 2027.",
                            note="READY FOR APPROVAL")
    # Left column: 4 Identity Cues + 3 Approved Directions + Colours
    add_rect(sl, 0.48, 1.42, 5.90, 2.12, fill=C_WHITE, line_color=C_BORDER, rounded=True)
    add_rect(sl, 0.48, 1.42, 5.90, 0.07, fill=C_BLUE)
    add_textbox(sl, 0.64, 1.54, 5.5, 0.22, "SUBTLE FUTURE BRAND CUES DEPLOYED", font=F_CAPS, size=8.0, bold=True, color=C_BLUE)
    add_rich_lines(sl, 0.64, 1.82, 2.72, 1.62, [
        ("1. Wavy Arms:", "Thin Blue & Red edge contours framing movement cleanly.", C_BLUE),
        ("2. Eye Motif:", "Discreet 40px Eye marks recurring gently in corners.", C_RED),
    ], default_size=8.8, gap_pt=5)
    add_rich_lines(sl, 3.48, 1.82, 2.74, 1.62, [
        ("3. Crown Spikes:", "Minimal Red/White rays accenting key headlines.", C_RED),
        ("4. 75–85% Photo:", "Natural sunlight imagery dominates; zero club templates.", C_BLACK),
    ], default_size=8.8, gap_pt=5)

    add_rect(sl, 0.48, 3.66, 5.90, 3.26, fill=C_WHITE, line_color=C_BORDER, rounded=True)
    add_rect(sl, 0.48, 3.66, 5.90, 0.07, fill=C_RED)
    add_textbox(sl, 0.64, 3.78, 5.5, 0.22, "THREE APPROVED TRANSITIONAL DIRECTIONS & COLOURS", font=F_CAPS, size=8.0, bold=True, color=C_RED)
    specs_17 = [
        (art(TRANS_DIR, "grid_p06.jpg"), "01 Editorial Layer", "Full-bleed + edge waves"),
        (art(TRANS_DIR_ORG, "grid_p06.jpg"), "02 Organic Frame", "Curved mask + Eye seal"),
        (art(TRANS_DIR_SIG, "grid_p09.jpg"), "03 Visual Signature", "93% pure + micro rays"),
    ]
    for i, (im_p, ttl, sub) in enumerate(specs_17):
        ix = 0.64 + i * 1.90
        add_image_cover(sl, im_p, ix, 4.06, 1.74, 1.74)
        add_textbox(sl, ix, 5.84, 1.74, 0.20, ttl, font=F_BODY, size=8.8, bold=True, color=C_BLACK)
        add_textbox(sl, ix, 6.02, 1.74, 0.20, sub, font=F_BODY, size=7.8, color=C_MUTED)

    swatches = [("BLUE #4076E6", C_BLUE, C_WHITE), ("RED #D1211E", C_RED, C_WHITE), ("WHITE #FFFFFF", C_WHITE, C_BLACK), ("BLACK #000000", C_IVORY, C_BLACK)]
    for i, (st, bg, fg) in enumerate(swatches):
        sx = 0.64 + i * 1.42
        add_rect(sl, sx, 6.28, 1.34, 0.52, fill=bg, line_color=C_BLACK if bg == C_WHITE else C_BORDER, rounded=True)
        add_textbox(sl, sx + 0.06, 6.36, 1.22, 0.36, st, font=F_BODY, size=7.8, bold=True, color=fg, align=PP_ALIGN.CENTER)

    # Right column: FULL-HEIGHT TYPOGRAPHY WE WILL USE & WHY WE USE IT
    add_rect(sl, 6.54, 1.42, 6.31, 5.50, fill=C_WHITE, line_color=C_BORDER, rounded=True)
    add_rect(sl, 6.54, 1.42, 6.31, 0.07, fill=C_BLACK)
    add_textbox(sl, 6.72, 1.56, 4.6, 0.24, "TYPOGRAPHY WE WILL USE & WHY WE USE IT", font=F_CAPS, size=8.5, bold=True, color=C_BLACK)
    sl.shapes.add_picture(wave_png, Inches(11.30), Inches(1.58), Inches(1.36), Inches(0.14))

    for ti, t_item in enumerate(TYPOGRAPHY_SYSTEM):
        ty = 1.94 + ti * 1.62
        tc = rgb(t_item["color"])
        add_rect(sl, 6.72, ty, 5.95, 1.48, fill=C_IVORY, line_color=C_BORDER, rounded=True)
        add_rect(sl, 6.72, ty, 0.10, 1.48, fill=tc)
        add_textbox(sl, 6.94, ty + 0.10, 2.85, 0.22, t_item["font_name"], font=F_CAPS, size=8.5, bold=True, color=tc)
        add_textbox(sl, 9.80, ty + 0.10, 2.74, 0.22, t_item["role"], font=F_BODY, size=8.5, bold=True, color=C_MUTED, align=PP_ALIGN.RIGHT)
        if "TOMMY" in t_item["font_name"]:
            add_textbox(sl, 6.94, ty + 0.36, 5.60, 0.36, t_item["specimen"], font=F_COND, size=20.0, bold=True, color=tc)
        elif "MONUMENT" in t_item["font_name"]:
            add_textbox(sl, 6.94, ty + 0.38, 5.60, 0.30, t_item["specimen"], font=F_CAPS, size=10.5, bold=True, color=tc)
        else:
            add_textbox(sl, 6.94, ty + 0.38, 5.60, 0.30, t_item["specimen"], font=F_BODY, size=11.0, bold=True, color=C_BLACK)
        add_rich_lines(sl, 6.94, ty + 0.78, 5.60, 0.62, [
            ("Why we use it:", t_item["why"], C_BLACK),
        ], default_size=8.8)

    os.makedirs(os.path.dirname(OUT_PPTX), exist_ok=True)
    prs.save(OUT_PPTX)
    print("Generated PPTX:", OUT_PPTX, "slides:", len(prs.slides), "bytes:", os.path.getsize(OUT_PPTX))


if __name__ == "__main__":
    build_pptx()

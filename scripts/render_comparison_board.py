import os
from PIL import Image, ImageDraw, ImageFont

OUT_DIR = '/Users/alex/.gemini/antigravity/brain/24fb05d5-8060-40dc-8377-120657c8fbca/instagram-campaign-02-living-x'
os.makedirs(OUT_DIR, exist_ok=True)

# Brand Colors
RED = (209, 33, 30)       # #D1211E
BLUE = (64, 118, 230)     # #4076E6
BLACK = (10, 10, 10)      # #0A0A0A
WHITE = (255, 255, 255)   # #FFFFFF
DARK_BG = (15, 15, 18)
CARD_BG = (24, 24, 28)

# Fonts
FONT_CONDENSED_BOLD = '/System/Library/Fonts/Supplemental/Arial Narrow Bold.ttf'
FONT_EXTENDED_BLACK = '/System/Library/Fonts/Supplemental/Arial Black.ttf'
FONT_REGULAR = '/System/Library/Fonts/Supplemental/Arial.ttf'

def get_font(path, size):
    try:
        return ImageFont.truetype(path, size)
    except:
        return ImageFont.load_default()

font_title = get_font(FONT_CONDENSED_BOLD, 96)
font_sub = get_font(FONT_EXTENDED_BLACK, 32)
font_card_title = get_font(FONT_CONDENSED_BOLD, 64)
font_label = get_font(FONT_EXTENDED_BLACK, 24)
font_body = get_font(FONT_REGULAR, 26)
font_table_head = get_font(FONT_EXTENDED_BLACK, 22)
font_table_cell = get_font(FONT_REGULAR, 22)

# Create 3840x2160 Board
W, H = 3840, 2160
board = Image.new('RGB', (W, H), DARK_BG)
draw = ImageDraw.Draw(board)

# Top Header
draw.rectangle([100, 80, 520, 130], fill=BLACK, outline=WHITE, width=2)
draw.text((120, 92), "10-YEAR ANNIVERSARY SHOWCASE", font=font_label, fill=WHITE)
draw.text((100, 150), "CAMPAIGN 01 (ROMAN X)  VS  CAMPAIGN 02 (THE LIVING X)", font=font_title, fill=WHITE)
draw.text((100, 255), "WHICH VISUAL ARCHITECTURE BEST CELEBRATES A DECADE OF ESCAPING THE ORDINARY?", font=font_sub, fill=RED)

# Left Column: Campaign 01 (Roman X - Geometric)
# Load Campaign 01 Grid Image or create geometric X representation
c1_grid_size = 1050
c1_box = (100, 340, 1820, 1620)
draw.rectangle(c1_box, fill=CARD_BG, outline=(60, 60, 65), width=2)

draw.rectangle([140, 380, 520, 430], fill=BLACK)
draw.rectangle([140, 380, 148, 430], fill=RED)
draw.text((160, 392), "CAMPAIGN 01 // GEOMETRIC", font=font_label, fill=WHITE)

draw.text((140, 450), "THE MONOLITHIC ROMAN X", font=font_card_title, fill=WHITE)
draw.text((140, 520), 
    "A bold, architectural approach. 5 diagonal Poppy Red tiles form a classical Roman Numeral X,\n"
    "grounded in high-contrast Obsidian Black and Crisp White supporting negative space.",
    font=font_body, fill=(180, 180, 180))

# Try pasting c1 preview if available
c1_path = '/Users/alex/.gemini/antigravity/brain/24fb05d5-8060-40dc-8377-120657c8fbca/instagram-anniversary-x/step_31.png'
if os.path.exists(c1_path):
    try:
        c1_img = Image.open(c1_path).convert('RGB')
        c1_img = c1_img.resize((c1_grid_size, c1_grid_size), Image.Resampling.LANCZOS)
        board.paste(c1_img, (140, 600))
    except Exception as e:
        print("C1 image error:", e)

# Right Column: Campaign 02 (The Living X - Organic & Flowing)
c2_box = (1940, 340, 3740, 1620)
draw.rectangle(c2_box, fill=CARD_BG, outline=BLUE, width=3)

# Recommended Pill
draw.rectangle([3400, 340, 3740, 400], fill=RED)
draw.text((3420, 355), "★ NEW CAMPAIGN", font=font_label, fill=WHITE)

draw.rectangle([1980, 380, 2460, 430], fill=BLUE)
draw.text((2000, 392), "CAMPAIGN 02 // LIVING & KINETIC", font=font_label, fill=WHITE)

draw.text((1980, 450), "THE LIVING X (FLOWING RIBBONS)", font=font_card_title, fill=WHITE)
draw.text((1980, 520), 
    "An expressive, human approach. Two continuous organic ribbons inspired by the logo mascot's\n"
    "raised wavy arms flow across all 9 posts with Cobalt Blue body and Poppy Red offset contour.",
    font=font_body, fill=(200, 210, 255))

# Paste Campaign 02 Grid
c2_path = os.path.join(OUT_DIR, 'living_x_full_grid_3x3_preview.png')
if os.path.exists(c2_path):
    c2_img = Image.open(c2_path).convert('RGB')
    c2_img = c2_img.resize((c1_grid_size, c1_grid_size), Image.Resampling.LANCZOS)
    board.paste(c2_img, (1980, 600))

# Bottom Comparison Table (Y = 1660 to 2080)
table_box = (100, 1660, 3740, 2080)
draw.rectangle(table_box, fill=(20, 20, 24), outline=(60, 60, 65), width=2)

draw.text((140, 1690), "STRATEGIC COMPARISON MATRIX", font=font_sub, fill=WHITE)

headers = ["DIMENSION", "CAMPAIGN 01: THE ROMAN X", "CAMPAIGN 02: THE LIVING X (RECOMMENDED)"]
hx = [140, 950, 2350]
for idx, h_text in enumerate(headers):
    draw.text((hx[idx], 1740), h_text, font=font_table_head, fill=(RED if idx == 1 else (BLUE if idx == 2 else WHITE)))

draw.line([140, 1780, 3700, 1780], fill=(70, 70, 75), width=2)

rows = [
    ("Visual Architecture", "Straight diagonal bands, sharp angular cuts, geometric cross.", "Undulating serpentine waves, fluid organic curves, continuous flow."),
    ("Logo Inspiration", "Radiating spikes accent, corporate monogram Roman X.", "Mascot's wavy raised arms, blue body + red offset outline, intertwined S."),
    ("Tile Boundary Flow", "Straight geometric diagonal continuity.", "Mathematical Bezier wave alignment across all tile boundaries."),
    ("Post 05 Epicenter", "Center diamond cut with Roman X numeral.", "Intertwined arms cross, Concentric Eye Target, Radiating Crown Spikes."),
    ("Emotional Tone", "Monolithic, authoritative, corporate, structured.", "Alive, kinetic, human, festive, celebratory, authentic Mauritian soul.")
]

ry = 1800
for dimension, c1_val, c2_val in rows:
    draw.text((hx[0], ry), dimension, font=font_table_head, fill=(200, 200, 200))
    draw.text((hx[1], ry), c1_val, font=font_table_cell, fill=(180, 180, 180))
    draw.text((hx[2], ry), c2_val, font=font_table_cell, fill=WHITE)
    draw.line([140, ry + 42, 3700, ry + 42], fill=(40, 40, 45), width=1)
    ry += 52

# Output Comparison Board
comp_path = os.path.join(OUT_DIR, 'campaign_comparison_roman_x_vs_living_x_4k.png')
board.save(comp_path, quality=95)
print('Comparison Board saved to:', comp_path)

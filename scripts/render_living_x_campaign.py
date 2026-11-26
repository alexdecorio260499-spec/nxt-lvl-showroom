import os
import math
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageOps

OUT_DIR = '/Users/alex/.gemini/antigravity/brain/24fb05d5-8060-40dc-8377-120657c8fbca/instagram-campaign-02-living-x'
ASSETS_PHOTOS = '/Users/alex/.gemini/antigravity/scratch/nxt-lvl-showroom/public/assets/photos'
ASSETS_BRAND = '/Users/alex/.gemini/antigravity/scratch/nxt-lvl-showroom/public/assets/brand'

os.makedirs(OUT_DIR, exist_ok=True)

# Brand Colors
RED = (209, 33, 30)       # #D1211E
BLUE = (64, 118, 230)     # #4076E6
BLACK = (10, 10, 10)      # #0A0A0A
WHITE = (255, 255, 255)   # #FFFFFF
GRAY_DARK = (24, 24, 24)

# Fonts
FONT_CONDENSED_BOLD = '/System/Library/Fonts/Supplemental/Arial Narrow Bold.ttf'
FONT_EXTENDED_BLACK = '/System/Library/Fonts/Supplemental/Arial Black.ttf'
FONT_REGULAR = '/System/Library/Fonts/Supplemental/Arial.ttf'

def get_font(path, size):
    try:
        return ImageFont.truetype(path, size)
    except:
        return ImageFont.load_default()

# 1. Generate cubic bezier curve points
def bezier_point(p0, p1, p2, p3, t):
    x = (1-t)**3 * p0[0] + 3*(1-t)**2 * t * p1[0] + 3*(1-t) * t**2 * p2[0] + t**3 * p3[0]
    y = (1-t)**3 * p0[1] + 3*(1-t)**2 * t * p1[1] + 3*(1-t) * t**2 * p2[1] + t**3 * p3[1]
    return (x, y)

def generate_curve(control_points, num_points=300):
    points = []
    # multi-segment bezier
    for i in range(0, len(control_points) - 3, 3):
        p0, p1, p2, p3 = control_points[i:i+4]
        for step in range(num_points):
            t = step / float(num_points)
            points.append(bezier_point(p0, p1, p2, p3, t))
    points.append(control_points[-1])
    return points

# 2. Draw thick smooth ribbon
def draw_thick_wave(draw, points, color, width):
    radius = width / 2
    for p in points:
        draw.ellipse([p[0]-radius, p[1]-radius, p[0]+radius, p[1]+radius], fill=color)

# 3. Main 3240x3240 Canvas Creation
TILE_SIZE = 1080
GRID_SIZE = TILE_SIZE * 3  # 3240

canvas = Image.new('RGB', (GRID_SIZE, GRID_SIZE), BLACK)
draw = ImageDraw.Draw(canvas)

# Background photos for each tile
tile_photos = {
    (0, 0): os.path.join(ASSETS_PHOTOS, 'darkwoods_1.jpg'),
    (1, 0): os.path.join(ASSETS_PHOTOS, 'nxt_level_82038233_10221311332634836_4948017794911305728_o.jpg'),
    (2, 0): os.path.join(ASSETS_PHOTOS, 'nxt_level_81514864_10221311333314853_6286808549032984576_o.jpg'),
    (0, 1): os.path.join(ASSETS_PHOTOS, 'nxt_level_18254459_1504199362926543_1146798206_n.jpg'),
    (1, 1): os.path.join(ASSETS_PHOTOS, 'nxt_level_imp.jpg'),
    (2, 1): os.path.join(ASSETS_PHOTOS, 'darkwoods_2.jpg'),
    (0, 2): os.path.join(ASSETS_PHOTOS, 'nxt_level_81594017_10221311331954819_7661128260469653504_o.jpg'),
    (1, 2): os.path.join(ASSETS_PHOTOS, 'nxt_level_18254459_1504199362926543_1146798206_n.jpg'),
    (2, 2): os.path.join(ASSETS_PHOTOS, 'darkwoods_3.jpg'),
}

# Paste background photos with custom styling
for (col, row), photo_path in tile_photos.items():
    if os.path.exists(photo_path):
        try:
            im = Image.open(photo_path).convert('L') # Grayscale
            im = ImageOps.autocontrast(im)
            im = im.resize((TILE_SIZE, TILE_SIZE), Image.Resampling.LANCZOS)
            im_rgb = im.convert('RGB')
            
            # Supporting tiles (02, 06) are crisp white background with circular photo
            if (col, row) == (1, 0): # Post 02
                tile_bg = Image.new('RGB', (TILE_SIZE, TILE_SIZE), WHITE)
                # Circular mask for portrait
                mask = Image.new('L', (TILE_SIZE, TILE_SIZE), 0)
                mask_draw = ImageDraw.Draw(mask)
                mask_draw.ellipse([500, 150, 980, 630], fill=255)
                # Red crescent arc behind photo
                bg_draw = ImageDraw.Draw(tile_bg)
                bg_draw.ellipse([460, 110, 1020, 670], fill=RED)
                tile_bg.paste(im_rgb, (0, 0), mask)
                canvas.paste(tile_bg, (col * TILE_SIZE, row * TILE_SIZE))
                continue
            elif (col, row) == (2, 1): # Post 06
                tile_bg = Image.new('RGB', (TILE_SIZE, TILE_SIZE), WHITE)
                mask = Image.new('L', (TILE_SIZE, TILE_SIZE), 0)
                mask_draw = ImageDraw.Draw(mask)
                mask_draw.ellipse([100, 150, 600, 650], fill=255)
                bg_draw = ImageDraw.Draw(tile_bg)
                bg_draw.ellipse([80, 130, 620, 670], fill=BLUE)
                tile_bg.paste(im_rgb, (0, 0), mask)
                canvas.paste(tile_bg, (col * TILE_SIZE, row * TILE_SIZE))
                continue
            
            # Dark tiles with photo texture
            dimmed = Image.blend(Image.new('RGB', (TILE_SIZE, TILE_SIZE), BLACK), im_rgb, 0.28)
            canvas.paste(dimmed, (col * TILE_SIZE, row * TILE_SIZE))
        except Exception as e:
            print(f"Error loading photo {photo_path}: {e}")

# DRAW THE LIVING X CONTINUOUS WAVES
# Wave 1: Top-Left to Bottom-Right
w1_controls = [
    (-50, 120),
    (320, 520), (720, 460), (1080, 1080), # Tile 01 to seam
    (1350, 1420), (1620, 1620), (1890, 1820), # Through Tile 05 center
    (2160, 2160), # Seam to Tile 09
    (2520, 2780), (2920, 2720), (3300, 3120)  # Through Tile 09
]

# Wave 2: Top-Right to Bottom-Left
w2_controls = [
    (3290, 120),
    (2920, 520), (2520, 460), (2160, 1080), # Tile 03 to seam
    (1890, 1420), (1620, 1620), (1350, 1820), # Through Tile 05 center
    (1080, 2160), # Seam to Tile 07
    (720, 2780), (320, 2720), (-50, 3120)   # Through Tile 07
]

pts_w1 = generate_curve(w1_controls, 600)
pts_w2 = generate_curve(w2_controls, 600)

# Offset paths for Poppy Red outline (shifted down-right by 30px)
pts_w1_red = [(p[0] + 25, p[1] + 35) for p in pts_w1]
pts_w2_red = [(p[0] - 25, p[1] + 35) for p in pts_w2]

# Draw Red Offset Shadows First (Width ~190px)
draw_thick_wave(draw, pts_w1_red, RED, 190)
draw_thick_wave(draw, pts_w2_red, RED, 190)

# Draw Cobalt Blue Main Waves (Width ~140px)
draw_thick_wave(draw, pts_w1, BLUE, 140)
draw_thick_wave(draw, pts_w2, BLUE, 140)

# Inner kinetic dash highlight (Width ~14px)
for i in range(0, len(pts_w1), 6):
    p = pts_w1[i]
    draw.ellipse([p[0]-6, p[1]-6, p[0]+6, p[1]+6], fill=WHITE)
for i in range(0, len(pts_w2), 6):
    p = pts_w2[i]
    draw.ellipse([p[0]-6, p[1]-6, p[0]+6, p[1]+6], fill=WHITE)

# Draw Radiating Spikes behind Tile 05 center
cx, cy = 1620, 1620
num_spikes = 9
for k in range(num_spikes):
    angle = -math.pi/2 + (k - (num_spikes-1)/2) * (math.pi / 7)
    r1 = 280
    r2 = 520 if k % 2 == 0 else 440
    color = RED if k % 2 == 0 else WHITE
    width = 24 if k == (num_spikes-1)//2 else 16
    x1 = cx + math.cos(angle) * r1
    y1 = cy + math.sin(angle) * r1
    x2 = cx + math.cos(angle) * r2
    y2 = cy + math.sin(angle) * r2
    draw.line([x1, y1, x2, y2], fill=color, width=width)

# Draw Concentric Eye Target at Center (Tile 05)
draw.ellipse([cx-140, cy-140, cx+140, cy+140], fill=WHITE, outline=BLACK, width=16)
draw.ellipse([cx-95, cy-95, cx+95, cy+95], fill=BLACK)
draw.ellipse([cx-60, cy-60, cx+60, cy+60], fill=RED)
draw.ellipse([cx-25, cy-25, cx+25, cy+25], fill=BLUE)
draw.ellipse([cx-10, cy-10, cx+10, cy+10], fill=WHITE)

# Save the full master 3240x3240 artwork
master_path = os.path.join(OUT_DIR, 'living_x_full_grid_3240.png')
canvas.save(master_path, quality=95)
print('Master 3240x3240 saved to:', master_path)

# Also save a 1620x1620 presentation preview
preview_1620 = canvas.resize((1620, 1620), Image.Resampling.LANCZOS)
preview_path = os.path.join(OUT_DIR, 'living_x_full_grid_3x3_preview.png')
preview_1620.save(preview_path, quality=95)
print('Preview 1620x1620 saved to:', preview_path)

# Post content definitions for individual tile overlays
posts_meta = [
    {
        'index': 1, 'pos': (0, 0),
        'title': 'POST 01', 'file': 'post_01_the_beginning.png',
        'pillar': '01 THE ECOSYSTEM', 'pillar_color': BLUE,
        'headline': ['10 YEARS', 'IN THE MAKING.'],
        'sub': 'THE BEGINNING // 2016 ARCHIVES',
        'arrow': '↘', 'dark': True
    },
    {
        'index': 2, 'pos': (1, 0),
        'title': 'POST 02', 'file': 'post_02_the_people.png',
        'pillar': '02 THE TALENT', 'pillar_color': RED,
        'headline': ['BUILT BY PEOPLE.', 'POWERED BY CONNECTIONS.'],
        'sub': '120+ VERIFIED ARTISANS & CREATORS',
        'arrow': '→', 'dark': False
    },
    {
        'index': 3, 'pos': (2, 0),
        'title': 'POST 03', 'file': 'post_03_the_journey.png',
        'pillar': '03 THE EXPERIENCE', 'pillar_color': BLUE,
        'headline': ['10 YEARS.', 'THOUSANDS OF MOMENTS.'],
        'sub': 'THE JOURNEY // ARCHIVE FLYERS',
        'arrow': '↙', 'dark': True
    },
    {
        'index': 4, 'pos': (0, 1),
        'title': 'POST 04', 'file': 'post_04_the_ecosystem.png',
        'pillar': '01 THE ECOSYSTEM', 'pillar_color': BLUE,
        'headline': ['STRONGER', 'TOGETHER.'],
        'sub': 'ONE NETWORK. ENDLESS POSSIBILITIES.',
        'arrow': '→', 'dark': True
    },
    {
        'index': 5, 'pos': (1, 1),
        'title': 'POST 05', 'file': 'post_05_the_anniversary_living_x.png',
        'pillar': '★ 10-YEAR ANNIVERSARY', 'pillar_color': RED,
        'headline': ['10 YEARS.', 'ONE COMMUNITY.', 'A NEW LEVEL.'],
        'sub': 'THE LIVING X // EPICENTER',
        'arrow': '★', 'dark': True, 'center': True
    },
    {
        'index': 6, 'pos': (2, 1),
        'title': 'POST 06', 'file': 'post_06_the_experiences.png',
        'pillar': '03 THE EXPERIENCE', 'pillar_color': BLUE,
        'headline': ['CREATING EXPERIENCES', 'THAT CONNECT.'],
        'sub': 'DARKWOODS · GROOVBOAT · BESPOKE',
        'arrow': '→', 'dark': False
    },
    {
        'index': 7, 'pos': (0, 2),
        'title': 'POST 07', 'file': 'post_07_the_evolution.png',
        'pillar': '01 THE ECOSYSTEM', 'pillar_color': BLUE,
        'headline': ['FROM A COMMUNITY', 'TO AN ECOSYSTEM.'],
        'sub': 'THE EVOLUTION // 2016 — 2026',
        'arrow': '↗', 'dark': True
    },
    {
        'index': 8, 'pos': (1, 2),
        'title': 'POST 08', 'file': 'post_08_the_future.png',
        'pillar': '04 THE NEXT LEVEL WAY', 'pillar_color': WHITE,
        'headline': ['THE NEXT CHAPTER', 'STARTS NOW.'],
        'sub': 'LISTEN · UNDERSTAND · CREATE · ELEVATE',
        'arrow': '↑', 'dark': True
    },
    {
        'index': 9, 'pos': (2, 2),
        'title': 'POST 09', 'file': 'post_09_the_celebration.png',
        'pillar': '03 THE EXPERIENCE', 'pillar_color': RED,
        'headline': ['WELCOME TO THE', 'NEXT LEVEL.'],
        'sub': '10 YEARS // ESCAPE THE ORDINARY',
        'arrow': '↖', 'dark': True
    }
]

# Generate each of the 9 individual posts at 1080x1080
font_h1 = get_font(FONT_CONDENSED_BOLD, 74)
font_h1_center = get_font(FONT_CONDENSED_BOLD, 82)
font_sub = get_font(FONT_EXTENDED_BLACK, 24)
font_pillar = get_font(FONT_EXTENDED_BLACK, 22)
font_arrow = get_font(FONT_REGULAR, 48)

for meta in posts_meta:
    col, row = meta['pos']
    # Crop exact tile from continuous 3240 canvas
    box = (col * TILE_SIZE, row * TILE_SIZE, (col + 1) * TILE_SIZE, (row + 1) * TILE_SIZE)
    tile_img = canvas.crop(box)
    t_draw = ImageDraw.Draw(tile_img)

    is_dark = meta['dark']
    text_color = WHITE if is_dark else BLACK
    sub_color = (200, 200, 200) if is_dark else (80, 80, 80)

    # 1. Top Bar: Pillar Tag
    pillar_text = meta['pillar']
    t_draw.rectangle([50, 50, 480, 95], fill=(BLACK if is_dark else WHITE))
    t_draw.rectangle([50, 50, 58, 95], fill=meta['pillar_color'])
    t_draw.text((70, 60), pillar_text, font=font_pillar, fill=text_color)

    # Direction Arrow
    t_draw.text((TILE_SIZE - 90, 45), meta['arrow'], font=font_arrow, fill=meta['pillar_color'])

    # 2. Typography Headlines
    if meta.get('center'):
        # Center tile typography centered at bottom
        y_text = 680
        for line in meta['headline']:
            w = t_draw.textlength(line, font=font_h1_center)
            c = RED if 'ONE COMMUNITY' in line else WHITE
            t_draw.text(((TILE_SIZE - w) / 2, y_text), line, font=font_h1_center, fill=c)
            y_text += 85
        
        # Subtitle
        w_sub = t_draw.textlength(meta['sub'], font=font_sub)
        t_draw.text(((TILE_SIZE - w_sub) / 2, y_text + 15), meta['sub'], font=font_sub, fill=RED)
    else:
        # Standard tile headline
        y_text = TILE_SIZE - 220
        for line in meta['headline']:
            t_draw.text((60, y_text), line, font=font_h1, fill=text_color)
            y_text += 70
        t_draw.text((60, y_text + 10), meta['sub'], font=font_sub, fill=meta['pillar_color'])

    # Watermark Brand Stamp in bottom-right
    if not meta.get('center'):
        t_draw.text((TILE_SIZE - 220, TILE_SIZE - 80), 'NXT LVL 10Y', font=font_sub, fill=sub_color)

    # Save 1080x1080 post
    out_file = os.path.join(OUT_DIR, meta['file'])
    tile_img.save(out_file, quality=95)
    print(f"Post {meta['index']} saved to: {out_file}")

# 4. Generate Presentation Board (3840x2160 4K)
BOARD_W, BOARD_H = 3840, 2160
board = Image.new('RGB', (BOARD_W, BOARD_H), (15, 15, 18))
b_draw = ImageDraw.Draw(board)

# Header
font_b_title = get_font(FONT_CONDENSED_BOLD, 110)
font_b_sub = get_font(FONT_EXTENDED_BLACK, 36)
font_b_body = get_font(FONT_REGULAR, 28)

b_draw.text((120, 100), "NXT LVL — CAMPAIGN 02: THE LIVING X", font=font_b_title, fill=WHITE)
b_draw.text((120, 220), "10-YEAR ANNIVERSARY INSTAGRAM GRID • AN X THAT FLOWS, MOVES AND CONNECTS", font=font_b_sub, fill=RED)

# Insert the 3x3 Grid in the board (1500x1500px)
grid_board_preview = canvas.resize((1500, 1500), Image.Resampling.LANCZOS)
board.paste(grid_board_preview, (120, 360))

# Right Column: Campaign Architecture & Visual System (from X = 1720)
rx = 1720
ry = 360

b_draw.rectangle([rx, ry, rx + 1950, ry + 1500], fill=(24, 24, 28), outline=(60, 60, 65), width=2)
# Inside Box
b_draw.text((rx + 60, ry + 60), "THE CREATIVE PHILOSOPHY", font=font_b_sub, fill=BLUE)
b_draw.text((rx + 60, ry + 120), 
    "Instead of rigid diagonal strokes, Campaign 02 transforms the NXT LVL logo's wavy raised arms into two\n"
    "monumental organic ribbons flowing diagonally across 9 posts to create a Living Roman X.", 
    font=font_b_body, fill=WHITE)

# Color Palette Swatches
b_draw.text((rx + 60, ry + 260), "OFFICIAL BRAND PALETTE", font=font_b_sub, fill=WHITE)
swatches = [
    ("COBALT BLUE", "#4076E6", BLUE),
    ("POPPY RED", "#D1211E", RED),
    ("OBSIDIAN BLACK", "#000000", BLACK),
    ("CRISP WHITE", "#FFFFFF", WHITE)
]
for i, (name, hex_code, col) in enumerate(swatches):
    sx = rx + 60 + i * 450
    sy = ry + 320
    b_draw.rectangle([sx, sy, sx + 80, sy + 80], fill=col, outline=WHITE, width=2)
    b_draw.text((sx + 100, sy + 10), name, font=font_b_sub, fill=WHITE)
    b_draw.text((sx + 100, sy + 50), hex_code, font=font_b_body, fill=(160, 160, 160))

# 4 Core Pillars
b_draw.text((rx + 60, ry + 460), "FOUR STRATEGIC PILLARS ACROSS 9 POSTS", font=font_b_sub, fill=RED)
pillars_info = [
    ("01 THE ECOSYSTEM", "Posts 01, 04, 07 — The open creative network of Mauritian artists and spaces."),
    ("02 THE TALENT", "Post 02 — High-contrast portrait of artisans, sound architects and collaborators."),
    ("03 THE EXPERIENCE", "Posts 03, 06, 09 — The visceral gathering formats: Darkwoods, Groovboat and galas."),
    ("04 THE NEXT LEVEL WAY", "Post 08 — Four-stage methodology: Listen · Understand · Create · Elevate."),
    ("★ 10-YEAR EPICENTER", "Post 05 — The Living X intersection, Concentric Eye Target & Radiating Spikes Crown.")
]
for j, (p_name, p_desc) in enumerate(pillars_info):
    py = ry + 530 + j * 120
    b_draw.text((rx + 60, py), p_name, font=font_b_sub, fill=WHITE)
    b_draw.text((rx + 60, py + 45), p_desc, font=font_b_body, fill=(180, 180, 180))

# Footer Stamp
b_draw.text((120, 1980), "NXT LVL // ESCAPE THE ORDINARY // 2016 — 2026", font=font_b_sub, fill=(120, 120, 120))

board_path = os.path.join(OUT_DIR, 'campaign_02_presentation_board_4k.png')
board.save(board_path, quality=95)
print('Presentation Board saved to:', board_path)

print('All images generated successfully!')

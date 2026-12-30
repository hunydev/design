from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
PUBLIC = ROOT / "public"
PUBLIC.mkdir(parents=True, exist_ok=True)

FONTS_DIR = Path(r"C:\Windows\Fonts")


def load_font(name: str, size: int) -> ImageFont.FreeTypeFont:
    path = FONTS_DIR / name
    if path.exists():
        return ImageFont.truetype(str(path), size)
    return ImageFont.load_default()


def draw_logo(draw: ImageDraw.ImageDraw, x: int, y: int, size: int, radius: int) -> None:
    draw.rounded_rectangle([x, y, x + size, y + size], radius=radius, fill="#141413")
    pad = int(size * 0.19)
    gap = int(size * 0.09)
    cell = (size - pad * 2 - gap) // 2
    r_sm = max(2, int(size * 0.05))
    # Top-left cream square
    draw.rounded_rectangle([x + pad, y + pad, x + pad + cell, y + pad + cell], radius=r_sm, fill="#F8F8F6")
    # Top-right vermilion circle
    draw.ellipse([x + pad + cell + gap, y + pad, x + pad + cell * 2 + gap, y + pad + cell], fill="#E63926")
    # Bottom-left ochre square
    draw.rounded_rectangle([x + pad, y + pad + cell + gap, x + pad + cell, y + pad + cell * 2 + gap], radius=r_sm, fill="#F4B400")
    # Bottom-right outlined square
    stroke = max(2, int(size * 0.045))
    draw.rounded_rectangle(
        [x + pad + cell + gap, y + pad + cell + gap, x + pad + cell * 2 + gap, y + pad + cell * 2 + gap],
        radius=r_sm,
        outline="#F8F8F6",
        width=stroke,
    )


def generate_icons() -> None:
    for filename, sz in [
        ("favicon-32x32.png", 32),
        ("apple-touch-icon.png", 180),
        ("icon-192.png", 192),
        ("icon-512.png", 512),
    ]:
        scale = 4
        canvas = Image.new("RGBA", (sz * scale, sz * scale), (0, 0, 0, 0))
        d = ImageDraw.Draw(canvas)
        radius = int(sz * scale * 0.22) if filename != "apple-touch-icon.png" else 0
        draw_logo(d, 0, 0, sz * scale, radius)
        out = canvas.resize((sz, sz), Image.Resampling.LANCZOS)
        out.save(PUBLIC / filename, "PNG", optimize=True)


def generate_og_image() -> None:
    # 2x supersampling (2400x1260 -> 1200x630) for crisp vector-like edges
    W, H = 2400, 1260
    img = Image.new("RGB", (W, H), "#F7F7F4")
    draw = ImageDraw.Draw(img)

    # Subtle dot matrix backdrop
    for gx in range(36, W, 36):
        for gy in range(36, H, 36):
            draw.ellipse([gx - 1, gy - 1, gx + 1, gy + 1], fill="#E4E3DD")

    # Outer editorial hairline frame
    draw.rectangle([48, 48, W - 48, H - 48], outline="#141413", width=3)

    # Left column typography & branding
    lx = 112
    draw_logo(draw, lx, 112, 84, 18)

    f_brand = load_font("consolab.ttf", 40)
    f_badge = load_font("consolab.ttf", 26)
    f_title_en = load_font("segoeuib.ttf", 104)
    f_title_ko = load_font("malgunbd.ttf", 52)
    f_sub = load_font("malgun.ttf", 34)
    f_meta = load_font("consolab.ttf", 28)
    f_card_t = load_font("segoeuib.ttf", 30)
    f_card_m = load_font("consolab.ttf", 22)

    draw.text((lx + 108, 130), "design.huny.dev", fill="#141413", font=f_brand)

    # Category pill
    draw.rounded_rectangle([lx, 244, lx + 465, 304], radius=30, fill="#141413")
    draw.text((lx + 30, 260), "18 CURATED DESIGN SYSTEMS", fill="#F8F8F6", font=f_badge)

    # Hero Headline
    draw.text((lx, 344), "AI Design", fill="#141413", font=f_title_en)
    draw.text((lx, 456), "Language", fill="#141413", font=f_title_en)
    draw.text((lx, 568), "Catalog.", fill="#E63926", font=f_title_en)

    # Korean Tagline
    draw.text((lx, 720), "눈으로 디자인 컨셉을 고르고,", fill="#141413", font=f_title_ko)
    draw.text((lx, 788), "DESIGN.md로 AI에게 바로 전달", fill="#575652", font=f_title_ko)

    # Feature chips row
    chips = ["Live Preview", "Color Tokens", "DESIGN.md", "llms.txt"]
    cx = lx
    cy = 918
    for label in chips:
        bbox = draw.textbbox((0, 0), label, font=f_badge)
        tw = bbox[2] - bbox[0]
        draw.rounded_rectangle([cx, cy, cx + tw + 44, cy + 56], radius=12, fill="#FFFFFF", outline="#141413", width=2)
        draw.text((cx + 22, cy + 14), label, fill="#141413", font=f_badge)
        cx += tw + 62

    # Bottom footer strip on left
    draw.line([(lx, 1068), (1180, 1068)], fill="#D4D2C9", width=2)
    draw.text((lx, 1094), "https://design.huny.dev  ·  /llms.txt  ·  /prompts/*.md", fill="#575652", font=f_meta)

    # Right column: 2x3 Miniature Style Bento Showcase
    rx0 = 1264
    ry0 = 112
    cw, ch = 486, 316
    gx, gy = 34, 34

    # Card 1: Swiss Grid Editorial
    x, y = rx0, ry0
    draw.rectangle([x, y, x + cw, y + ch], fill="#F6F5F0", outline="#141413", width=3)
    draw.line([(x, y + 54), (x + cw, y + 54)], fill="#141413", width=2)
    draw.line([(x + 332, y + 54), (x + 332, y + ch)], fill="#141413", width=2)
    draw.text((x + 22, y + 15), "01 · SWISS EDITORIAL", fill="#141413", font=f_card_m)
    draw.text((x + 22, y + 86), "Order creates", fill="#141413", font=f_card_t)
    draw.text((x + 22, y + 124), "visual clarity.", fill="#141413", font=f_card_t)
    draw.rectangle([x + 22, y + 226, x + 204, y + 278], fill="#141413")
    draw.text((x + 42, y + 240), "EXPLORE", fill="#FFFFFF", font=f_card_m)
    draw.rectangle([x + 332, y + 216, x + cw, y + ch], fill="#E63926")
    draw.text((x + 356, y + 104), "12 COL", fill="#141413", font=f_card_t)
    draw.text((x + 356, y + 252), "0PX ->", fill="#FFFFFF", font=f_card_m)

    # Card 2: Obsidian Precision (Dark SaaS)
    x, y = rx0 + cw + gx, ry0
    draw.rounded_rectangle([x, y, x + cw, y + ch], radius=24, fill="#090A0D", outline="#2E3240", width=3)
    draw.rounded_rectangle([x + 24, y + 74, x + cw - 24, y + ch - 28], radius=16, fill="#131620", outline="#32374A", width=2)
    draw.ellipse([x + 26, y + 24, x + 46, y + 44], fill="#7C6CFF")
    draw.text((x + 60, y + 22), "04 · OBSIDIAN DARK", fill="#E5E7EB", font=f_card_m)
    draw.text((x + 46, y + 104), "High-velocity UI", fill="#FFFFFF", font=f_card_t)
    draw.text((x + 46, y + 150), "P99 · 14ms · CMD+K", fill="#8B92A5", font=f_card_m)
    draw.rounded_rectangle([x + 46, y + 210, x + 236, y + 262], radius=12, fill="#7C6CFF")
    draw.text((x + 70, y + 224), "DEPLOY", fill="#FFFFFF", font=f_card_m)

    # Card 3: Neo-Brutalism
    x, y = rx0, ry0 + ch + gy
    draw.rounded_rectangle([x + 12, y + 12, x + cw + 12, y + ch + 12], radius=14, fill="#111111")
    draw.rounded_rectangle([x, y, x + cw, y + ch], radius=14, fill="#FFFDF5", outline="#111111", width=5)
    draw.rectangle([x + 24, y + 22, x + 230, y + 66], fill="#FFE500", outline="#111111", width=3)
    draw.text((x + 38, y + 32), "07 · BRUTAL", fill="#111111", font=f_card_m)
    draw.text((x + 24, y + 102), "Make it loud.", fill="#111111", font=f_card_t)
    draw.text((x + 24, y + 142), "Ship it fast.", fill="#111111", font=f_card_t)
    draw.rounded_rectangle([x + 32, y + 226, x + 238, y + 280], radius=10, fill="#111111")
    draw.rounded_rectangle([x + 24, y + 218, x + 230, y + 272], radius=10, fill="#FF5C39", outline="#111111", width=4)
    draw.text((x + 48, y + 234), "GRAB KIT →", fill="#111111", font=f_card_m)
    draw.rounded_rectangle([x + 298, y + 222, x + 452, y + 272], radius=8, fill="#A3E635", outline="#111111", width=3)
    draw.text((x + 324, y + 235), "0 BLUR", fill="#111111", font=f_card_m)

    # Card 4: Terminal TUI
    x, y = rx0 + cw + gx, ry0 + ch + gy
    draw.rectangle([x, y, x + cw, y + ch], fill="#080C0A", outline="#23382C", width=3)
    draw.rectangle([x + 20, y + 58, x + cw - 20, y + ch - 22], fill="#0E1411", outline="#2B4837", width=2)
    draw.text((x + 22, y + 18), "root@huny:~# [11]", fill="#39FF88", font=f_card_m)
    draw.text((x + 38, y + 86), "> Zero-noise TUI", fill="#39FF88", font=f_card_t)
    draw.text((x + 38, y + 142), "MEM [######..] 78%", fill="#9BD1B2", font=f_card_m)
    draw.text((x + 38, y + 180), "STATUS: OK [200]", fill="#FFB000", font=f_card_m)
    draw.rectangle([x + 38, y + 228, x + 238, y + 274], fill="#39FF88")
    draw.text((x + 56, y + 239), "[ RUN BUILD ]", fill="#080C0A", font=f_card_m)

    # Card 5: Blueprint CAD
    x, y = rx0, ry0 + (ch + gy) * 2
    draw.rectangle([x, y, x + cw, y + ch], fill="#0B2D63", outline="#8BBCEB", width=3)
    for bx in range(x + 28, x + cw, 28):
        draw.line([(bx, y), (bx, y + ch)], fill="#164286", width=1)
    for by in range(y + 28, y + ch, 28):
        draw.line([(x, by), (x + cw, by)], fill="#164286", width=1)
    draw.rectangle([x + 26, y + 66, x + cw - 26, y + ch - 28], outline="#BBD9FA", width=2)
    draw.text((x + 26, y + 20), "+ 12 · BLUEPRINT CAD", fill="#F0F7FF", font=f_card_m)
    draw.text((x + 44, y + 96), "SCHEMATIC SPEC", fill="#FFFFFF", font=f_card_t)
    draw.text((x + 44, y + 150), "<-- 240.0mm -->", fill="#60EFFF", font=f_card_m)
    draw.rectangle([x + 44, y + 214, x + 230, y + 262], fill="#FFFFFF")
    draw.text((x + 64, y + 227), "SHEET A-101", fill="#0B2D63", font=f_card_m)

    # Card 6: Neon Telemetry HUD
    x, y = rx0 + cw + gx, ry0 + (ch + gy) * 2
    draw.rectangle([x, y, x + cw, y + ch], fill="#06070D", outline="#00F0FF", width=3)
    # Chamfered inner frame
    inset = 22
    chamf = 22
    poly = [
        (x + inset, y + 66),
        (x + cw - inset - chamf, y + 66),
        (x + cw - inset, y + 66 + chamf),
        (x + cw - inset, y + ch - 26),
        (x + inset + chamf, y + ch - 26),
        (x + inset, y + ch - 26 - chamf),
    ]
    draw.polygon(poly, fill="#0E1222", outline="#00F0FF")
    draw.text((x + 24, y + 20), "18 · NEON HUD", fill="#00F0FF", font=f_card_m)
    draw.rectangle([x + cw - 154, y + 16, x + cw - 22, y + 50], fill="#FF2A85")
    draw.text((x + cw - 140, y + 21), "LIVE 98%", fill="#FFFFFF", font=f_card_m)
    draw.text((x + 44, y + 100), "HYPER TELEMETRY", fill="#EAF6FF", font=f_card_t)
    draw.text((x + 44, y + 148), "SECTOR 09 // LOCKED", fill="#7E8FB0", font=f_card_m)
    for i in range(8):
        bx = x + 44 + i * 50
        color = "#00F0FF" if i < 6 else ("#FF2A85" if i == 6 else "#1F2937")
        draw.rectangle([bx, y + 224, bx + 40, y + 258], fill=color)

    out = img.resize((1200, 630), Image.Resampling.LANCZOS)
    out.save(PUBLIC / "og-image.png", "PNG", optimize=True)
    print("Generated og-image.png (1200x630) and PNG icons successfully.")


if __name__ == "__main__":
    generate_icons()
    generate_og_image()

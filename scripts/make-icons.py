from PIL import Image, ImageDraw, ImageFont
import math, os

OUT = "/workspace/projects/cash-poten/public/icons"
os.makedirs(OUT, exist_ok=True)

def lerp(a, b, t):
    return tuple(int(a[i] + (b[i] - a[i]) * t) for i in range(3))

def gradient(size, top=(255, 216, 119), bottom=(240, 140, 0)):
    img = Image.new("RGB", (size, size), top)
    d = ImageDraw.Draw(img)
    for y in range(size):
        d.line([(0, y), (size, y)], fill=lerp(top, bottom, y / max(1, size - 1)))
    return img

def coin_icon(size, bg_full=True):
    S = size * 4
    img = Image.new("RGBA", (S, S), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    # 배경 (둥근 사각형)
    pad = int(S * 0.06) if bg_full else 0
    radius = int(S * 0.40) if bg_full else int(S * 0.5)
    if bg_full:
        bg = gradient(S)
        mask = Image.new("L", (S, S), 0)
        ImageDraw.Draw(mask).rounded_rectangle([0, 0, S - 1, S - 1], radius=radius, fill=255)
        img.paste(bg, (0, 0), mask)
    # 코인 원
    r = int(S * 0.34)
    cx, cy = S // 2, S // 2
    d.ellipse([cx - r, cy - r, cx + r, cy + r], fill=(255, 252, 240, 255))
    d.ellipse([cx - r, cy - r, cx + r, cy + r], outline=(255, 214, 130, 255), width=int(S * 0.012))
    r2 = int(r * 0.84)
    d.ellipse([cx - r2, cy - r2, cx + r2, cy + r2], outline=(250, 176, 32, 255), width=int(S * 0.028))
    # C 글자
    font = None
    for path in [
        "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
        "/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf",
    ]:
        if os.path.exists(path):
            font = ImageFont.truetype(path, int(r * 1.25))
            break
    if font is None:
        font = ImageFont.load_default()
    text = "C"
    bbox = d.textbbox((0, 0), text, font=font)
    tw, th = bbox[2] - bbox[0], bbox[3] - bbox[1]
    d.text((cx - tw / 2 - bbox[0], cy - th / 2 - bbox[1] - int(r * 0.02)), text, font=font, fill=(196, 122, 0, 255))
    # 반짝임
    for (dx, dy, rr) in [(-0.22, -0.26, 0.028), (0.20, -0.30, 0.018), (0.26, 0.12, 0.014)]:
        x, y = cx + dx * r * 2.1, cy + dy * r * 2.1
        d.ellipse([x - rr * S, y - rr * S, x + rr * S, y + rr * S], fill=(255, 255, 255, 220))
    return img.resize((size, size), Image.LANCZOS)

coin_icon(192).save(f"{OUT}/icon-192.png")
coin_icon(512).save(f"{OUT}/icon-512.png")
coin_icon(180).save(f"{OUT}/apple-touch-icon.png")
# maskable: 여백을 두고 배경을 꽉 채운다
mask_img = coin_icon(512)
bg = gradient(512)
full = Image.new("RGBA", (512, 512), (255, 176, 32, 255))
inner = coin_icon(360)
full.paste(inner, ((512 - 360) // 2, (512 - 360) // 2), inner)
full.convert("RGB").save(f"{OUT}/maskable-512.png")

# OG 이미지 (1200x630)
W, H = 1200, 630
og = Image.new("RGB", (W, H), (255, 250, 240))
d = ImageDraw.Draw(og)
for y in range(H):
    d.line([(0, y), (W, y)], fill=lerp((255, 246, 227), (255, 255, 255), y / H))
big = coin_icon(220)
og.paste(big, (110, 200), big)
font_path = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"
try:
    f1 = ImageFont.truetype(font_path, 74)
    f2 = ImageFont.truetype(font_path, 34)
except Exception:
    f1 = f2 = ImageFont.load_default()
d.text((370, 232), "CashPoten", font=f1, fill=(26, 29, 36))
d.text((372, 330), "walk · tap · collect rewards", font=f2, fill=(240, 140, 0))
d.text((372, 380), "daily missions / treasure box / gift coupons", font=f2, fill=(120, 124, 134))
og.save(f"{OUT}/og.png")
print("done")

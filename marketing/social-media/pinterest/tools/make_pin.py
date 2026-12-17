"""Build a 1000x1500 Pinterest pin: unaltered product photo on top, brand panel below.

The product photo is only cropped and scaled, never retouched. Requires Pillow.
If the source photo carries an IPTC "trainedAlgorithmicMedia" XMP tag, that tag is
copied into the output PNG so the provenance is not silently dropped.

Usage:
  py make_pin.py PHOTO OUT --title "Line one|Line two" --subtitle "..." [--price "$385"]
    [--focus-x 0.5] [--focus-y 0.5] [--zoom 1.0] [--photo-h 1070] [--count "One only"]
  py make_pin.py PHOTO OUT --no-footer [--focus-x 0.5] [--focus-y 0.5] [--zoom 1.0]
  py make_pin.py PHOTO OUT --no-footer --keep-aspect

Omit --price to leave the price off; the footer line then shows only the count.
--no-footer makes the photo-only version: the photo fills the whole 1000x1500 pin and
no title, crest or text is drawn (so --title and --subtitle are not needed).
--keep-aspect (with --no-footer) scales the whole photo to 1000 px wide instead of
cropping it to 2:3, so nothing is cut off; the pin is as tall as the photo.
--zoom crops tighter around the focus point. --photo-h shortens the photo area (for
square sources, 1000 shows the whole image without cropping the sides).
"""

import argparse
import re
from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter, ImageFont
from PIL.PngImagePlugin import PngInfo

ROOT = Path(__file__).resolve().parents[4]
FONTS = Path("C:/Windows/Fonts")
ROSE = ROOT / "brand-images" / "Rose 1. Signature layered rose@2x.png"

W, H = 1000, 1500
PHOTO_H = 1070
PANEL = (74, 14, 24)
GOLD = (212, 175, 95)
CREAM = (255, 251, 244)
TEXT_X = 260


def font(name, size):
    return ImageFont.truetype(str(FONTS / name), size)


def cover(photo, width, height, focus_x=0.5, focus_y=0.5, zoom=1.0):
    """Crop the largest box with the target aspect (shrunk by zoom), then scale."""
    aspect = width / height
    box_w = min(photo.width, photo.height * aspect) / zoom
    box_h = box_w / aspect
    left = round((photo.width - box_w) * focus_x)
    top = round((photo.height - box_h) * focus_y)
    box = (left, top, round(left + box_w), round(top + box_h))
    return photo.crop(box).resize((width, height), Image.LANCZOS)


def source_xmp(path):
    """Return the AI-provenance XMP packet from the source file, if it has one."""
    raw = Path(path).read_bytes().decode("latin1")
    packet = re.search(r"<x:xmpmeta.*?</x:xmpmeta>", raw, re.S)
    if packet and "trainedAlgorithmicMedia" in packet.group(0):
        return packet.group(0)
    return None


def tracked(draw, xy, text, fnt, fill, tracking):
    x, y = xy
    for ch in text:
        draw.text((x, y), ch, font=fnt, fill=fill)
        x += fnt.getlength(ch) + tracking


def build(
    photo_path,
    out_path,
    title,
    subtitle,
    price=None,
    focus_x=0.5,
    focus_y=0.5,
    zoom=1.0,
    photo_h=PHOTO_H,
    count="One only",
    footer=True,
    keep_aspect=False,
):
    photo = Image.open(photo_path).convert("RGB")
    if not footer:
        if keep_aspect:
            height = round(W * photo.height / photo.width)
            canvas = photo.resize((W, height), Image.LANCZOS)
        else:
            canvas = cover(photo, W, H, focus_x, focus_y, zoom)
        info = PngInfo()
        xmp = source_xmp(photo_path)
        if xmp:
            info.add_itxt("XML:com.adobe.xmp", xmp)
        canvas.save(out_path, pnginfo=info)
        return
    canvas = Image.new("RGB", (W, H), PANEL)
    canvas.paste(cover(photo, W, photo_h, focus_x, focus_y, zoom), (0, 0))

    draw = ImageDraw.Draw(canvas)
    draw.rectangle((0, photo_h, W, photo_h + 2), fill=(198, 157, 67))

    title_font = font("NotoSerif-Regular.ttf", 59)
    brand_font = font("NotoSans-Regular.ttf", 30)
    lines = title.split("|")

    # Center the text block vertically in the panel below the photo, so a shorter
    # or taller photo leaves equal space above and below the text. Offsets are
    # relative to the first title line's y position (y0).
    block_top = title_font.getbbox(lines[0])[1]
    last_line_y = 72 * len(lines) + 130
    block_bottom = last_line_y + brand_font.getbbox("ROZAYA BOUTIQUE")[3]
    panel_top, panel_bottom = photo_h + 2, H
    panel_mid = (panel_top + panel_bottom) / 2
    y0 = round(panel_mid - (block_top + block_bottom) / 2)

    # Crest, feathered into the panel so its square edge does not show. It is
    # centered on the same line as the text block.
    size = 220
    crest = Image.open(ROSE).convert("RGB").resize((size, size), Image.LANCZOS)
    mask = Image.new("L", (size, size), 0)
    ImageDraw.Draw(mask).ellipse((14, 14, size - 14, size - 14), fill=255)
    mask = mask.filter(ImageFilter.GaussianBlur(22))
    canvas.paste(crest, (28, round(panel_mid - size / 2)), mask)

    y = y0
    for line in lines:
        draw.text((TEXT_X, y), line, font=title_font, fill=CREAM)
        y += 72
    draw.text(
        (TEXT_X, y + 6),
        subtitle,
        font=font("NotoSerif-Italic.ttf", 36),
        fill=(255, 241, 234),
    )
    draw.text(
        (TEXT_X, y + 66),
        f"{price} \u00b7 {count}" if price else count,
        font=font("NotoSerif-Regular.ttf", 39),
        fill=GOLD,
    )
    tracked(
        draw,
        (TEXT_X, y + 130),
        "ROZAYA BOUTIQUE",
        brand_font,
        (255, 247, 246),
        7.5,
    )
    info = PngInfo()
    xmp = source_xmp(photo_path)
    if xmp:
        info.add_itxt("XML:com.adobe.xmp", xmp)
    canvas.save(out_path, pnginfo=info)


if __name__ == "__main__":
    p = argparse.ArgumentParser()
    p.add_argument("photo")
    p.add_argument("out")
    p.add_argument("--title", help="Use | for a line break (required with a footer)")
    p.add_argument("--subtitle", help="Required with a footer")
    p.add_argument("--price", default=None, help="Omit to leave the price off")
    p.add_argument("--focus-x", type=float, default=0.5)
    p.add_argument("--focus-y", type=float, default=0.5)
    p.add_argument("--zoom", type=float, default=1.0)
    p.add_argument("--photo-h", type=int, default=PHOTO_H)
    p.add_argument("--count", default="One only")
    p.add_argument(
        "--no-footer", action="store_true", help="Photo-only pin, no panel or text"
    )
    p.add_argument(
        "--keep-aspect",
        action="store_true",
        help="With --no-footer: scale the whole photo instead of cropping to 2:3",
    )
    a = p.parse_args()
    if not a.no_footer and not (a.title and a.subtitle):
        p.error("--title and --subtitle are required unless --no-footer is set")
    build(
        a.photo,
        a.out,
        a.title or "",
        a.subtitle or "",
        a.price,
        a.focus_x,
        a.focus_y,
        a.zoom,
        a.photo_h,
        a.count,
        not a.no_footer,
        a.keep_aspect,
    )

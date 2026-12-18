#!/usr/bin/env python3
"""
Composites classic Impact-font meme text onto chosen blank templates from
public/library/templates/, for jokes/nostalgia where a recognizable meme
*format* fits better than a freshly generated scene (see TEMPLATE_MEMES
below -- these replace the 4 AI-generated images at public/memes/12-15.jpg
that didn't land well).

Templates are reused formats (Imgflip's own public template API, meant for
this), but final output is this project's own composite -- not a copy of
anyone's specific finished meme.

Usage: python3 scripts/compose_template_memes.py
"""

from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
TEMPLATES_DIR = ROOT / "public" / "library" / "templates"
OUT_DIR = ROOT / "public" / "memes"

FONT_PATH = "/System/Library/Fonts/Supplemental/Impact.ttf"


def wrap_to_width(text: str, font: ImageFont.FreeTypeFont, max_width: int) -> list[str]:
    words = text.split()
    lines, current = [], ""
    for word in words:
        trial = f"{current} {word}".strip()
        bbox = font.getbbox(trial)
        if bbox[2] - bbox[0] <= max_width or not current:
            current = trial
        else:
            lines.append(current)
            current = word
    if current:
        lines.append(current)
    return lines


def fit_wrapped(text: str, max_width: int, max_height: int, max_size: int) -> tuple[ImageFont.FreeTypeFont, list[str]]:
    """Shrinks font size until the text, wrapped to max_width, fits within max_height."""
    size = max_size
    while size > 10:
        font = ImageFont.truetype(FONT_PATH, size)
        lines = wrap_to_width(text, font, max_width)
        line_height = int(size * 1.15)
        if len(lines) * line_height <= max_height:
            return font, lines
        size -= 2
    font = ImageFont.truetype(FONT_PATH, 10)
    return font, wrap_to_width(text, font, max_width)


def draw_impact_text(draw: ImageDraw.ImageDraw, xy, text: str, font, anchor="mm", stroke_width=None):
    if stroke_width is None:
        stroke_width = max(2, font.size // 15)
    draw.text(xy, text, font=font, fill="white", stroke_width=stroke_width, stroke_fill="black", anchor=anchor)


def top_bottom_meme(template_file: str, top: str, bottom: str, out_file: str):
    img = Image.open(TEMPLATES_DIR / template_file).convert("RGB")
    draw = ImageDraw.Draw(img)
    w, h = img.size
    pad = int(w * 0.04)
    max_text_width = w - 2 * pad

    if top:
        font, lines = fit_wrapped(top.upper(), max_text_width, int(h * 0.20), int(h * 0.095))
        y = int(h * 0.04)
        for line in lines:
            draw_impact_text(draw, (w / 2, y), line, font, anchor="ma")
            y += int(font.size * 1.15)

    if bottom:
        font, lines = fit_wrapped(bottom.upper(), max_text_width, int(h * 0.20), int(h * 0.095))
        total_h = len(lines) * int(font.size * 1.15)
        y = h - int(h * 0.04) - total_h
        for line in lines:
            draw_impact_text(draw, (w / 2, y), line, font, anchor="ma")
            y += int(font.size * 1.15)

    img.save(OUT_DIR / out_file, "JPEG", quality=92)
    print(f"saved {out_file}")


def change_my_mind_meme(claim: str, out_file: str):
    img = Image.open(TEMPLATES_DIR / "change-my-mind.jpg").convert("RGB")
    draw = ImageDraw.Draw(img)
    w, h = img.size
    # The blank sign sits roughly in the lower-right two-thirds of the
    # frame, above the fixed "CHANGE MY MIND" print -- measured against
    # this specific template image.
    sign_left, sign_right = int(w * 0.33), int(w * 0.97)
    sign_top, sign_bottom = int(h * 0.60), int(h * 0.84)
    max_width = sign_right - sign_left - 20

    font = ImageFont.truetype(FONT_PATH, 34)
    lines = wrap_to_width(claim.upper(), font, max_width)
    while True:
        line_height = int(font.size * 1.05)
        total_h = len(lines) * line_height
        if total_h <= (sign_bottom - sign_top) or font.size <= 14:
            break
        font = ImageFont.truetype(FONT_PATH, font.size - 2)
        lines = wrap_to_width(claim.upper(), font, max_width)

    y = sign_top + ((sign_bottom - sign_top) - total_h) // 2
    for line in lines:
        draw.text((sign_left + max_width / 2 + 10, y), line, font=font, fill="black", anchor="ma")
        y += line_height

    img.save(OUT_DIR / out_file, "JPEG", quality=92)
    print(f"saved {out_file}")


def buff_cheems_meme(buff_label: str, cheems_label: str, out_file: str):
    template = Image.open(TEMPLATES_DIR / "buff-doge-vs-cheems.png").convert("RGBA")
    bg = Image.new("RGBA", template.size, (255, 255, 255, 255))
    bg.paste(template, (0, 0), template)
    img = bg.convert("RGB")
    draw = ImageDraw.Draw(img)
    w, h = img.size

    for label, cx in ((buff_label, w * 0.26), (cheems_label, w * 0.78)):
        font, lines = fit_wrapped(label.upper(), int(w * 0.42), int(h * 0.22), 42)
        y = int(h * 0.03)
        for line in lines:
            draw_impact_text(draw, (cx, y), line, font, anchor="ma", stroke_width=3)
            y += int(font.size * 1.1)

    img.save(OUT_DIR / out_file, "JPEG", quality=92)
    print(f"saved {out_file}")


TEMPLATE_MEMES = [
    {
        "kind": "top_bottom",
        "template": "is-this-a-pigeon.jpg",
        "top": "sees \"ragnarok\" trending",
        "bottom": "is this ragnarok online?",
        "out": "12.jpg",
    },
    {
        "kind": "top_bottom",
        "template": "waiting-skeleton.jpg",
        "top": "me: i'll quit ragnarok online after this one last level",
        "bottom": "14 years later",
        "out": "13.jpg",
    },
    {
        "kind": "change_my_mind",
        "claim": "\"ruwach mo nga diyan\" is a valid life philosophy.",
        "out": "14.jpg",
    },
    {
        "kind": "buff_cheems",
        "buff": "99 str monk after skipping every meal",
        "cheems": "any other build after a full buffet",
        "out": "15.jpg",
    },
]


def main():
    for entry in TEMPLATE_MEMES:
        if entry["kind"] == "top_bottom":
            top_bottom_meme(entry["template"], entry["top"], entry["bottom"], entry["out"])
        elif entry["kind"] == "change_my_mind":
            change_my_mind_meme(entry["claim"], entry["out"])
        elif entry["kind"] == "buff_cheems":
            buff_cheems_meme(entry["buff"], entry["cheems"], entry["out"])


if __name__ == "__main__":
    main()

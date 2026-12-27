"""
Turn a source image into a portfolio sample-card thumbnail: the site's
duotone treatment, cropped or padded to the card's 3:2 aspect ratio,
saved at 960x640 into static/img/samples/.

Two modes:
  crop  - top-crop (or center-crop, for images shorter than 3:2) to fill
           the frame. Use this by default: it's what most screenshots and
           photos want, and it matches every existing thumbnail.
  pad   - scale the WHOLE image to fit inside the frame and letterbox the
           rest with the standard fill color. Use this only when cropping
           would cut off content that matters (e.g. a wide diagram where
           every box carries information) - ask the user first if you're
           not sure, since pad-vs-crop is a judgment call.

Usage:
  python make_thumbnail.py crop  <src> <out_name> [--top-frac 0.0] [--no-trim]
  python make_thumbnail.py pad   <src> <out_name> [--no-trim]

<out_name> is just the filename (e.g. "my-thumb.webp") - this script always
writes into static/img/samples/ relative to the portfolio repo root, found
by walking up from the current directory.

Both modes auto-trim near-black letterbox bars first (screenshots taken at
a window size taller than the actual content leave black bands; so do
transparent PNGs screenshotted without a white backdrop - see the
transparent-PNG note in SKILL.md before you screenshot one). Pass
--no-trim if the source is already clean and you don't want any edge
pixels touched (rare - only needed if autotrim is clipping real content
that happens to be very dark).
"""
import argparse
import os
import sys
from PIL import Image, ImageOps, ImageChops

# Colors pulled directly from the site's src/css/custom.css tokens, so
# thumbnails read as part of the same visual system instead of looking
# like separate stock images pasted in.
SHADOW = (8, 20, 18)        # --text / --accent-strong ink
HILITE = (244, 251, 250)    # --accent-contrast - the STANDARD fill for
                             # empty space (letterboxing, padding). Do not
                             # use black or the accent teal here - both
                             # were tried in this skill's originating
                             # thread and rejected in favor of this pale,
                             # barely-tinted white.
ASPECT = 3 / 2
TARGET_W, TARGET_H = 960, 640


def find_repo_root():
    # Walk up from the current working directory, so the script writes into
    # the checkout or worktree that you are working in.
    d = os.path.abspath(os.getcwd())
    while d != os.path.dirname(d):
        if os.path.isdir(os.path.join(d, "static", "img", "samples")):
            return d
        d = os.path.dirname(d)
    raise SystemExit(
        "Could not find static/img/samples/ above the current directory. "
        "Run this from inside the portfolio repo."
    )


def autotrim_dark(img, thresh=24):
    gray = ImageOps.grayscale(img)
    bg = Image.new("L", img.size, 0)
    diff = ImageChops.difference(gray, bg).point(lambda p: 255 if p > thresh else 0)
    bbox = diff.getbbox()
    return img.crop(bbox) if bbox else img


def duotone_of(img):
    gray = ImageOps.grayscale(img)
    gray = ImageOps.autocontrast(gray, cutoff=1)
    return ImageOps.colorize(gray, black=SHADOW, white=HILITE)


def save(img, out_path):
    # The file extension sets the format. The site uses .webp thumbnails.
    if out_path.lower().endswith(".webp"):
        img.save(out_path, "WEBP", quality=85, method=6)
    else:
        img.save(out_path)


def do_crop(src_path, out_path, top_frac=0.0, trim=True):
    img = Image.open(src_path).convert("RGB")
    if trim:
        img = autotrim_dark(img)
    w, h = img.size
    crop_h = int(w / ASPECT)
    if crop_h < h:
        top = int((h - crop_h) * top_frac)
        crop = img.crop((0, top, w, top + crop_h))
    else:
        crop_w = int(h * ASPECT)
        left = (w - crop_w) // 2
        crop = img.crop((left, 0, left + crop_w, h))
    duotone = duotone_of(crop).resize((TARGET_W, TARGET_H), Image.LANCZOS)
    save(duotone, out_path)
    return duotone.size


def do_pad(src_path, out_path, trim=True):
    img = Image.open(src_path).convert("RGB")
    if trim:
        img = autotrim_dark(img)
    duotone = duotone_of(img)
    w, h = duotone.size
    scale = min(TARGET_W / w, TARGET_H / h)
    new_w, new_h = round(w * scale), round(h * scale)
    resized = duotone.resize((new_w, new_h), Image.LANCZOS)
    canvas = Image.new("RGB", (TARGET_W, TARGET_H), HILITE)
    canvas.paste(resized, ((TARGET_W - new_w) // 2, (TARGET_H - new_h) // 2))
    save(canvas, out_path)
    return canvas.size


def main():
    p = argparse.ArgumentParser()
    p.add_argument("mode", choices=["crop", "pad"])
    p.add_argument("src")
    p.add_argument("out_name")
    p.add_argument("--top-frac", type=float, default=0.0)
    p.add_argument("--no-trim", action="store_true")
    args = p.parse_args()

    repo_root = find_repo_root()
    out_path = os.path.join(repo_root, "static", "img", "samples", args.out_name)

    if os.path.exists(out_path):
        print(
            f"WARNING: {out_path} already exists and will be overwritten. "
            "If the user wants the old version kept for comparison, Ctrl-C "
            "now and save it under a different name instead.",
            file=sys.stderr,
        )

    trim = not args.no_trim
    if args.mode == "crop":
        size = do_crop(args.src, out_path, top_frac=args.top_frac, trim=trim)
    else:
        size = do_pad(args.src, out_path, trim=trim)

    print(f"saved {out_path} ({size[0]}x{size[1]})")


if __name__ == "__main__":
    main()

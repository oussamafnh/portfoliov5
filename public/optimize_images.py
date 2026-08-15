#!/usr/bin/env python3
"""
PNG Image Optimizer
-------------------
Place this script in the same folder as your PNG images and run it.
Optimized images are saved to an "optimized/" subfolder.

Usage:
    python optimize_images.py               # default quality
    python optimize_images.py --quality 70  # lower = smaller file, less detail
    python optimize_images.py --max-width 1920  # also resize if wider than this
"""

import os
import sys
import argparse
from pathlib import Path

try:
    from PIL import Image
except ImportError:
    print("Installing Pillow...")
    os.system(f"{sys.executable} -m pip install Pillow")
    from PIL import Image


def format_size(bytes_val):
    for unit in ("B", "KB", "MB"):
        if bytes_val < 1024:
            return f"{bytes_val:.1f} {unit}"
        bytes_val /= 1024
    return f"{bytes_val:.1f} GB"


def optimize_png(src_path: Path, out_path: Path, quality: int, max_width: int | None):
    img = Image.open(src_path)

    # Resize if wider than max_width
    if max_width and img.width > max_width:
        ratio = max_width / img.width
        new_size = (max_width, int(img.height * ratio))
        img = img.resize(new_size, Image.LANCZOS)

    # Convert palette/RGBA to RGB for smaller output (skip if transparency matters)
    # Keep RGBA so transparency is preserved
    if img.mode == "P":
        img = img.convert("RGBA")

    # Save as optimized PNG
    img.save(
        out_path,
        format="PNG",
        optimize=True,
        compress_level=9,       # max PNG compression (lossless)
    )

    # Also save a compressed WebP version alongside (optional — comment out if unwanted)
    webp_path = out_path.with_suffix(".webp")
    img.save(webp_path, format="WEBP", quality=quality, method=6)

    return out_path, webp_path


def main():
    parser = argparse.ArgumentParser(description="Optimize PNG images in the current folder.")
    parser.add_argument("--quality", type=int, default=82,
                        help="WebP quality 1-100 (default: 82)")
    parser.add_argument("--max-width", type=int, default=None,
                        help="Resize images wider than this (pixels). Default: no resize.")
    args = parser.parse_args()

    script_dir = Path(__file__).parent
    out_dir = script_dir / "optimized"
    out_dir.mkdir(exist_ok=True)

    png_files = sorted(script_dir.glob("*.png"))
    if not png_files:
        print("No PNG files found next to this script.")
        return

    print(f"Found {len(png_files)} PNG file(s) — optimizing into '{out_dir.name}/'...\n")

    total_original = 0
    total_png_out = 0

    for src in png_files:
        original_size = src.stat().st_size
        total_original += original_size

        out_png = out_dir / src.name
        out_png, out_webp = optimize_png(src, out_png, args.quality, args.max_width)

        png_size = out_png.stat().st_size
        webp_size = out_webp.stat().st_size
        total_png_out += png_size

        png_saved = (1 - png_size / original_size) * 100
        webp_saved = (1 - webp_size / original_size) * 100

        print(f"  {src.name}")
        print(f"    Original : {format_size(original_size)}")
        print(f"    PNG opt  : {format_size(png_size)}  ({png_saved:+.1f}%)")
        print(f"    WebP     : {format_size(webp_size)}  ({webp_saved:+.1f}%)")
        print()

    total_saved = (1 - total_png_out / total_original) * 100
    print("─" * 45)
    print(f"Total original : {format_size(total_original)}")
    print(f"Total PNG opt  : {format_size(total_png_out)}  ({total_saved:+.1f}% saved)")
    print(f"\nDone! Files saved in: {out_dir}")


if __name__ == "__main__":
    main()

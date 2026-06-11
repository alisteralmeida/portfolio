#!/usr/bin/env python3
"""
Process a studio portrait (light/white background) for the dark site:
1. key out the background via edge flood-fill (tolerant of soft studio
   gradients), feather the mask edge
2. trim to the subject with breathing room
3. fade the bottom edge to transparent so it melts into the canvas
4. save as lossless-alpha WebP to public/images/alister.webp

Usage: python3 scripts/process-portrait.py <input-photo> [output]
Then update the width/height in content/site.ts (printed at the end).
"""
import sys
from collections import deque

import numpy as np
from PIL import Image, ImageFilter

src = sys.argv[1]
dst = sys.argv[2] if len(sys.argv) > 2 else "public/images/alister.webp"

im = Image.open(src).convert("RGB")
a = np.asarray(im).astype(np.int16)
h, w = a.shape[:2]

# Flood fill from the border across "near background" pixels.
# Tolerance is generous because studio backgrounds vary smoothly.
bg = np.zeros((h, w), dtype=bool)
corners = [a[0, 0], a[0, -1], a[-1, 0], a[-1, -1]]
ref = np.mean(corners, axis=0)
TOL = 38  # max channel distance from the local neighbour to keep flowing

visited = np.zeros((h, w), dtype=bool)
q = deque()
for x in range(w):
    q.append((0, x)); q.append((h - 1, x))
for y in range(h):
    q.append((y, 0)); q.append((y, w - 1))

def is_bg_like(y, x):
    px = a[y, x]
    return abs(int(px[0]) - int(ref[0])) + abs(int(px[1]) - int(ref[1])) + abs(
        int(px[2]) - int(ref[2])
    ) < TOL * 3 or (px.min() > 185 and px.max() - px.min() < 40)

while q:
    y, x = q.popleft()
    if visited[y, x]:
        continue
    visited[y, x] = True
    if not is_bg_like(y, x):
        continue
    bg[y, x] = True
    if y > 0: q.append((y - 1, x))
    if y < h - 1: q.append((y + 1, x))
    if x > 0: q.append((y, x - 1))
    if x < w - 1: q.append((y, x + 1))

alpha = np.where(bg, 0, 255).astype(np.uint8)
# Feather the cut edge slightly so it never looks clipped.
alpha = np.asarray(
    Image.fromarray(alpha).filter(ImageFilter.GaussianBlur(1.6))
)

out = np.dstack([np.asarray(im), alpha])
img = Image.fromarray(out, "RGBA")

# Trim to subject + small margin.
bbox = img.getchannel("A").getbbox()
pad = 24
img = img.crop((
    max(bbox[0] - pad, 0), max(bbox[1] - pad, 0),
    min(bbox[2] + pad, w), min(bbox[3] + pad, h),
))

# Fade the bottom 18% to transparent — melts into the page.
arr = np.asarray(img).copy()
fh = int(arr.shape[0] * 0.18)
ramp = np.linspace(1, 0, fh)[:, None]
arr[-fh:, :, 3] = (arr[-fh:, :, 3] * ramp).astype(np.uint8)

final = Image.fromarray(arr, "RGBA")
final.save(dst, quality=90, method=6)
print(f"saved {dst}  {final.size[0]}x{final.size[1]}")
print(f"→ set about.portrait in content/site.ts to width={final.size[0]}, height={final.size[1]}")

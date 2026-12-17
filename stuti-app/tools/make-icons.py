#!/usr/bin/env python3
"""Regenerate the app icons from the Anuṣṭhānam brand mark.

Sources (both square, opaque, pale-rose ground #fef0f0):
  design_handoff_stuti/app/assets/app-icon.png       the whole tile, wordmark and all
  design_handoff_stuti/app/assets/app-icon-mark.png  the lotus-lamp alone

The square icons use the tile. Anywhere the platform crops to a circle —
the maskable PWA icon, the Android adaptive foreground — the wordmark
would be cut through, so those use the mark alone on the same ground.

Writes the PWA icons (public/icons/) and the 1024-px sources
(stuti-app/assets/) that @capacitor/assets turns into every Android
launcher density + the splash. From the repo root:

  python3 -m venv /tmp/stuti-venv && /tmp/stuti-venv/bin/pip install pillow
  /tmp/stuti-venv/bin/python stuti-app/tools/make-icons.py
  cd stuti-app && npx --yes @capacitor/assets generate --android \
      --iconBackgroundColor '#fef0f0' --iconBackgroundColorDark '#fef0f0' \
      --splashBackgroundColor '#fef0f0' --splashBackgroundColorDark '#fef0f0'
"""
import os
from PIL import Image

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..")
ART = os.path.join(ROOT, "design_handoff_stuti", "app", "assets")
TILE = os.path.join(ART, "app-icon.png")
MARK = os.path.join(ART, "app-icon-mark.png")
PWA = os.path.join(ROOT, "stuti-app", "public", "icons")
AND = os.path.join(ROOT, "stuti-app", "assets")
ROSE = (254, 240, 240)  # #fef0f0, the tile's own ground


def fit(img, size, scale=1.0):
    m = int(size * scale)
    r = img.convert("RGB").resize((m, m), Image.LANCZOS)
    c = Image.new("RGB", (size, size), ROSE)
    c.paste(r, ((size - m) // 2, (size - m) // 2))
    return c


tile = Image.open(TILE)
mark = Image.open(MARK)
os.makedirs(PWA, exist_ok=True)
os.makedirs(AND, exist_ok=True)

fit(tile, 192).save(os.path.join(PWA, "icon-192.png"))
fit(tile, 512).save(os.path.join(PWA, "icon-512.png"))
fit(tile, 180).save(os.path.join(PWA, "apple-touch-icon.png"))
fit(mark, 512, 0.80).save(os.path.join(PWA, "icon-512-maskable.png"))

fit(tile, 1024).save(os.path.join(AND, "icon-only.png"))
fit(mark, 1024, 0.62).save(os.path.join(AND, "icon-foreground.png"))
Image.new("RGB", (1024, 1024), ROSE).save(os.path.join(AND, "icon-background.png"))
fit(mark, 2732, 0.26).save(os.path.join(AND, "splash.png"))

print("icons written to", PWA, "and", AND)

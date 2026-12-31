#!/usr/bin/env python3
# Makes lbd-glow.png, the picture behind every screen, from the grey colours named in lbd-desktop.css. Run it again after changing one of those colours.
# A browser draws a CSS gradient between these dark greys as grain and arc lines. This draws it once with fine even dithering, so it shows as a soft glow.
# Needs numpy and Pillow.
import os, re
import numpy as np
from PIL import Image

here = os.path.dirname(os.path.abspath(__file__))
css = open(os.path.join(here, "lbd-desktop.css")).read()
grey = lambda name: np.array([int(re.search(r"--lbd-grey-" + name + r":\s*#([0-9a-fA-F]{6})", css).group(1)[i:i + 2], 16) for i in (0, 2, 4)], float)

W, H = 1280, 1280                      # stretched to the screen, so the glow keeps the same shape on every screen
CX, CY = 0.58, -0.14                   # centre of the glow, as parts of the screen width and height
STOPS = [(0.0, grey("d9")), (0.46, grey("d5")), (0.93, grey("d1"))]

# One smooth curve through the three colours (no corner at the middle colour, level at the end), so no ring shows where they meet.
x = np.array([s[0] for s in STOPS]); y = np.array([s[1] for s in STOPS])
d = np.diff(y, axis=0) / np.diff(x)[:, None]
m = np.zeros_like(y); m[0] = d[0]
m[1] = np.where(d[0] * d[1] > 0, 2 * d[0] * d[1] / np.where(d[0] + d[1] == 0, 1, d[0] + d[1]), 0)

def curve(t):
    out = np.empty(t.shape + (3,))
    t = np.clip(t, x[0], x[-1])
    for i in range(len(x) - 1):
        k = (t >= x[i]) & (t <= x[i + 1]); h = x[i + 1] - x[i]; u = ((t[k] - x[i]) / h)[:, None]
        out[k] = (2*u**3 - 3*u**2 + 1) * y[i] + (u**3 - 2*u**2 + u) * h * m[i] + (-2*u**3 + 3*u**2) * y[i + 1] + (u**3 - u**2) * h * m[i + 1]
    return out

# Fine random noise of up to one colour step, always the same, so the picture only changes when a colour does. It stays in place when the browser stretches the picture.
rng = np.random.default_rng(1)
noise = rng.random((H, W)) + rng.random((H, W)) - 0.5

px = (np.arange(W) + 0.5) / W; py = (np.arange(H) + 0.5) / H
rx = max(CX, 1 - CX) * 2 ** 0.5; ry = max(abs(CY), abs(1 - CY)) * 2 ** 0.5   # the size CSS gives "ellipse at 58% -14%"
t = np.hypot((px[None, :] - CX) / rx, (py[:, None] - CY) / ry)
rgb = np.floor(curve(t) + noise[..., None]).astype(np.uint8)

img = Image.fromarray(rgb, "RGB")
colours = img.getcolors(256)
if colours:
    img = img.convert("P", palette=Image.ADAPTIVE, colors=len(colours))
    assert np.array_equal(np.array(img.convert("RGB")), rgb)
img.save(os.path.join(here, "lbd-glow.png"), optimize=True)

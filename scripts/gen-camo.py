"""Generate the Impeccable Freight signature camo as seamless SVG tiles.

Matched to reference photos in ../brand/trailer-photos/ (pattern only):
  - organic, slightly jagged blob shapes, mildly stretched horizontally
  - 4 tones sampled by k-means from the photos, with approximate area shares:
      black #23222B ~15%, dark #484552 ~25%, mid #797A88 ~36%, light #B5BCCA ~24%
Periodic (integer-frequency) noise means the tile repeats with no seams.

Outputs:
  ../brand/camo-tile.svg              full-color master tile (reusable brand asset)
  public/patterns/camo.svg            same tile, used on site (dividers, card strips, OG)
  public/patterns/camo-overlay.svg    white-only tonal version for subtle overlays on dark bases
  public/patterns/camo-light.svg      pale version for light (porcelain) sections
Run from site/:  ../.venv/bin/python scripts/gen-camo.py
"""
import math, random
import numpy as np
from skimage import measure

SEED = 11
TILE = 600          # px
N = 300             # grid cells (2 px each)
PAD = 30            # padding cells around the tile (wrapped), shapes are cut outside view
COLORS = {'black': '#23222B', 'dark': '#484552', 'mid': '#797A88', 'light': '#B5BCCA'}
TARGET = {'light': .24, 'dark': .25, 'black': .15}   # mid is the base (~.36); light share nudged up vs k-means (cluster centers blur flat tones)
rng = random.Random(SEED)

def periodic_field(fxmax, fymax, n=90, jag=0.07):
    """Sum of sinusoids with integer frequencies (periodic over N). Vertical frequencies are
    higher than horizontal ones, so blobs come out stretched horizontally like the reference."""
    comps = []
    for _ in range(n):
        fx = rng.randint(-fxmax, fxmax); fy = rng.randint(fymax // 3, fymax) * rng.choice([-1, 1])  # no very-low freqs: even density
        a = 1.0 / (1 + math.hypot(fx * 1.6, fy))
        comps.append((fx, fy, rng.uniform(0, 2*math.pi), a))
    for _ in range(40):  # subtle high-frequency edge irregularity
        fx = rng.randint(-fxmax * 4, fxmax * 4); fy = rng.randint(fymax * 2, fymax * 4) * rng.choice([-1, 1])
        comps.append((fx, fy, rng.uniform(0, 2*math.pi), jag * 8 / (1 + math.hypot(fx * 1.8, fy))))
    M = N + 2 * PAD
    yy, xx = np.mgrid[0:M, 0:M].astype(float) - PAD
    f = np.zeros((M, M))
    for fx, fy, p, a in comps:
        f += a * np.sin(2*math.pi*(fx*xx + fy*yy)/N + p)
    return (f - f.mean()) / f.std()

L, D, K0 = periodic_field(6, 17), periodic_field(6, 18), periodic_field(7, 19)
# Black tends to sit inside/next to dark areas in the reference, so correlate it with D.
K = 0.3 * D + 0.7 * K0
K = (K - K.mean()) / K.std()
inner = (slice(PAD, PAD + N), slice(PAD, PAD + N))

def shares(tl, td, tk):
    lab = np.zeros((N, N), dtype=int)            # 0 mid
    lab[L[inner] > tl] = 1                        # light
    lab[D[inner] > td] = 2                        # dark
    lab[K[inner] > tk] = 3                        # black (painted last)
    return {'light': (lab == 1).mean(), 'dark': (lab == 2).mean(), 'black': (lab == 3).mean(), 'mid': (lab == 0).mean()}

# Fit thresholds to target shares (simple coordinate search)
t = {'light': .8, 'dark': .6, 'black': 1.0}
for _ in range(60):
    s = shares(t['light'], t['dark'], t['black'])
    for k in TARGET:
        t[k] += (s[k] - TARGET[k]) * 1.5
s = shares(t['light'], t['dark'], t['black'])
print('shares', {k: round(v, 3) for k, v in s.items()})

scale = TILE / N
def layer_path(field, thr):
    f = field.copy()
    f[:2, :] = f[-2:, :] = f[:, :2] = f[:, -2:] = -99   # force closed contours
    d = []
    for c in measure.find_contours(f, thr):
        c = measure.approximate_polygon(c, tolerance=0.5)
        pts = [((x - PAD) * scale, (y - PAD) * scale) for y, x in c]
        if len(pts) < 3: continue
        d.append('M' + 'L'.join(f'{x:.1f} {y:.1f}' for x, y in pts) + 'Z')
    return ''.join(d)

paths = {'light': layer_path(L, t['light']), 'dark': layer_path(D, t['dark']), 'black': layer_path(K, t['black'])}

def svg(fills, base, base_opacity=1):
    head = f'<svg xmlns="http://www.w3.org/2000/svg" width="{TILE}" height="{TILE}" viewBox="0 0 {TILE} {TILE}">'
    body = '' if base is None else f'<rect width="{TILE}" height="{TILE}" fill="{base}" fill-opacity="{base_opacity}"/>'
    for k in ('light', 'dark', 'black'):
        fill, op = fills[k]
        body += f'<path fill="{fill}" fill-opacity="{op}" fill-rule="evenodd" d="{paths[k]}"/>'
    return head + body + '</svg>'

full = svg({'light': (COLORS['light'], 1), 'dark': (COLORS['dark'], 1), 'black': (COLORS['black'], 1)}, COLORS['mid'])
open('../brand/camo-tile.svg', 'w').write(full)
open('public/patterns/camo.svg', 'w').write(full)
# White-only tonal overlay: light=1, mid=.55, dark=.22, black=0 (transparent)
open('public/patterns/camo-overlay.svg', 'w').write(
    svg({'light': ('#FFFFFF', 1), 'dark': ('#0E0F11', 1), 'black': ('#0E0F11', 1)}, '#FFFFFF', .55)
      .replace('fill="#0E0F11" fill-opacity="1"', 'fill="#FFFFFF" fill-opacity="0"', 1)
      .replace('fill="#0E0F11" fill-opacity="1"', 'fill="#FFFFFF" fill-opacity="0"', 1))
# Pale version for light sections: same shapes, compressed tonal range
pale = {'light': '#F1F2F4', 'mid': '#DDDFE3', 'dark': '#C9CCD2', 'black': '#B7BBC2'}
open('public/patterns/camo-light.svg', 'w').write(svg({'light': (pale['light'], 1), 'dark': (pale['dark'], 1), 'black': (pale['black'], 1)}, pale['mid']))
import os
for f in ('../brand/camo-tile.svg', 'public/patterns/camo.svg', 'public/patterns/camo-overlay.svg', 'public/patterns/camo-light.svg'):
    print(f, os.path.getsize(f), 'bytes')

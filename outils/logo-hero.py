# Logo du hero : double anneau dore (epais dehors, fin dedans) + eclairage metallique
import sys, numpy as np
from PIL import Image, ImageDraw, ImageFilter
src, out = sys.argv[1], sys.argv[2]
im = Image.open(src).convert("RGBA")
W, H = im.size
S = 4  # sur-echantillonnage pour un trait lisse
cx, cy, rx, ry = 366.5, 350.5, 354.5, 338.5
# anneau fin interieur, separe de l'anneau epais par un petit ecart
inset, thick = 26, 4.2
m = Image.new("L", (W*S, H*S), 0)
d = ImageDraw.Draw(m)
r1x, r1y = rx - inset, ry - inset
d.ellipse([(cx-r1x)*S, (cy-r1y)*S, (cx+r1x)*S, (cy+r1y)*S], outline=255, width=int(thick*S))
ring = np.array(m.resize((W, H), Image.LANCZOS)).astype(float) / 255

arr = np.array(im).astype(float)
alpha = arr[..., 3] / 255
lum = (0.299*arr[...,0] + 0.587*arr[...,1] + 0.114*arr[...,2]) / 255
# l'anneau fin prend la luminance moyenne du dore
mean_lum = (lum*alpha).sum() / alpha.sum()
lum = np.where(ring > alpha, mean_lum, lum)
a = np.maximum(alpha, ring)

# Eclairage : bandes de lumiere en diagonale (reflets) + lumiere venant d'en haut a gauche
yy, xx = np.mgrid[0:H, 0:W]
u = (xx/W*0.8 + yy/H*1.0)            # axe diagonal
bands = 0.5 + 0.5*np.cos((u - 0.38) * 2*np.pi * 1.35)
light = 0.55*bands + 0.45*(1 - np.clip(np.hypot(xx/W-0.25, yy/H-0.2)/1.1, 0, 1))
t = np.clip(0.65*light + 0.35*(lum/mean_lum - 0.5), 0, 1)

# Palette du metal : brun cuivre -> or orange -> or -> reflet champagne
stops = np.array([0, .35, .62, .85, 1.0])
cols = np.array([[122, 72, 28], [196, 120, 44], [222, 168, 70], [244, 214, 132], [255, 244, 205]], float)
rgb = np.stack([np.interp(t, stops, cols[:, k]) for k in range(3)], -1)
res = np.dstack([rgb, a*255]).clip(0, 255).astype(np.uint8)
Image.fromarray(res, "RGBA").save(out, optimize=True)
print("ok", W, H)

# Logo du hero : double anneau dore (epais dehors, fin dedans) + eclairage metallique.
# Le mot « Element » garde sa taille ; les deux anneaux (fin dedans, epais dehors) sont agrandis et passent
# tous les deux A L'EXTERIEUR des cinq elements qui tournent autour du mot (texte SVG dans index.html, voir .logo-ring).
# Usage : python outils/logo-hero.py <logo d'origine a un anneau.png> assets/img/site/logo-hero.png
import sys, numpy as np
from PIL import Image, ImageDraw
src, out = sys.argv[1], sys.argv[2]
im = Image.open(src).convert("RGBA")
W, H = im.size
S = 4  # sur-echantillonnage pour un trait lisse
cx, cy, rx, ry = 366.5, 350.5, 354.5, 338.5
RING_SCALE = 1.2       # grand anneau agrandi par rapport a l'original
INNER = 1.13           # anneau fin, en fraction du grand anneau d'origine (juste a l'exterieur des elements)
THICK = 4.2

# Separer le grand anneau et le mot « Element »
arr0 = np.array(im)
yy, xx = np.mgrid[0:H, 0:W]
e = ((xx - cx) / rx) ** 2 + ((yy - cy) / ry) ** 2
word = arr0.copy(); word[e >= 0.85, 3] = 0
ring_outer = arr0.copy(); ring_outer[e < 0.85, 3] = 0

# Agrandir le grand anneau sur une toile plus grande, le mot reste a sa taille au centre
W2, H2 = int(round(W * RING_SCALE)), int(round(H * RING_SCALE))
cx2, cy2 = cx * RING_SCALE, cy * RING_SCALE
canvas = Image.fromarray(ring_outer, "RGBA").resize((W2, H2), Image.LANCZOS)
canvas.alpha_composite(Image.fromarray(word, "RGBA"), (int(round(cx2 - cx)), int(round(cy2 - cy))))
W, H, cx, cy = W2, H2, cx2, cy2
yy, xx = np.mgrid[0:H, 0:W]

# Anneau fin interieur
m = Image.new("L", (W * S, H * S), 0)
d = ImageDraw.Draw(m)
r1x, r1y = rx * INNER, ry * INNER
d.ellipse([(cx - r1x) * S, (cy - r1y) * S, (cx + r1x) * S, (cy + r1y) * S], outline=255, width=int(THICK * S))
ring = np.array(m.resize((W, H), Image.LANCZOS)).astype(float) / 255

arr = np.array(canvas).astype(float)
alpha = arr[..., 3] / 255
lum = (0.299 * arr[..., 0] + 0.587 * arr[..., 1] + 0.114 * arr[..., 2]) / 255
mean_lum = (lum * alpha).sum() / alpha.sum()
lum = np.where(ring > alpha, mean_lum, lum)
a = np.maximum(alpha, ring)

# Eclairage : bandes de lumiere en diagonale (reflets) + lumiere venant d'en haut a gauche
u = (xx / W * 0.8 + yy / H * 1.0)
bands = 0.5 + 0.5 * np.cos((u - 0.38) * 2 * np.pi * 1.35)
light = 0.55 * bands + 0.45 * (1 - np.clip(np.hypot(xx / W - 0.25, yy / H - 0.2) / 1.1, 0, 1))
t = np.clip(0.65 * light + 0.35 * (lum / mean_lum - 0.5), 0, 1)

# Palette du metal : brun cuivre -> or orange -> or -> reflet champagne
stops = np.array([0, .35, .62, .85, 1.0])
cols = np.array([[122, 72, 28], [196, 120, 44], [222, 168, 70], [244, 214, 132], [255, 244, 205]], float)
rgb = np.stack([np.interp(t, stops, cols[:, k]) for k in range(3)], -1)
res = np.dstack([rgb, a * 255]).clip(0, 255).astype(np.uint8)
Image.fromarray(res, "RGBA").save(out, optimize=True)
print("ok", W, H)

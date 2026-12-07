# ELEMENT by Lilly — efface des photos ORIGINALES les anciennes marques (tampon « ELEMENTBYLILLY » + soleil,
# textes « ELEMENTbyLilly », mentions du smartphone HUAWEI / LEICA) pour qu'elles portent toutes le meme filigrane.
# Lit ../photos-originales/products/, ecrit ../photos-originales/propres/ (jamais publie) ;
# outils/filigrane.py part ensuite des photos « propres ».
#   python outils/nettoyer-photos.py            -> toutes les photos
#   python outils/nettoyer-photos.py nom.jpg    -> seulement celles-ci
import os, sys, cv2, numpy as np

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ORIG = os.path.join(os.path.dirname(ROOT), "photos-originales", "products")
CLEAN = os.path.join(os.path.dirname(ROOT), "photos-originales", "propres")

# Le tampon d'Emilie, releve sur une photo (mot + devise + soleil) : origine du masque = (100, 0) de la photo
# boucles-d-oreilles-bleu-de-glace-1.jpg ; le mot seul (servant a la recherche) est en (130, 15), 370 x 35 px.
TPL = cv2.imread(os.path.join(ROOT, "outils", "data", "tampon-masque.png"), 0)
WORD = TPL[15:50, 30:400].astype(np.float32) / 255
# Le soleil (cercle de points), cherche a part : sa place sous le mot varie d'une photo a l'autre
SUN = TPL[64:132, 182:250]

# Photos qui portent le tampon (les bijoux et les pieces en bois)
STAMPED = ("boucles-d-oreilles-", "hotel-en-bois-", "maison-en-bois-", "navire-en-bois-flotte-",
           "phare-cotier-en-bois-flotte-", "port-cotier-", "village-cotier-", "village-de-pecheurs-en-bois-flotte-")
STAMPED_FILES = {"voilier-en-bois-flotte-et-voile-en-toile-de-lin-2.jpg", "voilier-en-bois-flotte-et-voile-en-toile-de-lin-3.jpg",
                 "voilier-en-bois-flotte-et-voile-en-toile-de-lin-4.jpg"}

# Marques qui touchent le bord : on recadre (x0, y0, x1, y1 ; None = bord de la photo)
HUAWEI = (0, 0, None, 795)        # « HUAWEI P30 Pro / LEICA QUAD CAMERA » en bas a gauche
CROPS = {
    **{f"le-phare-des-marees-{i}.jpg": HUAWEI for i in range(1, 7)},
    "boucles-d-oreilles-pastel-d-eau-2.jpg": HUAWEI,
    "portique-d-eveil-1.jpg": (0, 0, None, 1095),   # « ELEMENT by Lilly » sur le parquet
    "portique-d-eveil-2.jpg": (0, 300, None, None),  # « ELEMENT by Lilly » en haut
}
# Texte lumineux en travers du dessin : impossible a effacer proprement, il faut la photo d'origine d'Emilie
# (femme-aux-fleurs-1, insouciance-1, intuition-1, resilience-1) -> voir SANS_FILIGRANE dans filigrane.py


def ink_maps(g, k):
    ker = cv2.getStructuringElement(cv2.MORPH_RECT, (k, k))
    return (cv2.morphologyEx(g, cv2.MORPH_BLACKHAT, ker).astype(np.float32),
            cv2.morphologyEx(g, cv2.MORPH_TOPHAT, ker).astype(np.float32))


def match(maps, scales, region=None):
    best = (-1,)
    for s in scales:
        t = cv2.resize(WORD, None, fx=s, fy=s)
        for name, m in maps:
            x0 = y0 = 0
            if region:
                x0, y0, x1, y1 = region
                m = m[y0:y1, x0:x1]
            if t.shape[0] >= m.shape[0] or t.shape[1] >= m.shape[1] or t.shape[1] < 40:
                continue
            r = cv2.matchTemplate(m, t, cv2.TM_CCOEFF_NORMED)
            _, mx, _, loc = cv2.minMaxLoc(r)
            if mx > best[0]:
                best = (mx, s, name, (loc[0] + x0, loc[1] + y0))
    return best


def stamp_mask(g):
    H, W = g.shape
    maps = list(zip(("dark", "light"), ink_maps(g, 15)))
    score, s, name, (x, y) = match(maps, np.geomspace(0.25, 2.5, 40))
    # affinage : echelle plus fine autour du premier resultat
    pad = int(40 * s)
    score, s, name, (x, y) = match(maps, np.linspace(s * 0.93, s * 1.07, 29),
                                   (max(0, x - pad), max(0, y - pad), min(W, x + int(370 * s) + pad), min(H, y + int(35 * s) + pad)))
    word_only = TPL.copy(); word_only[64:, :] = 0      # le mot et la devise ; le soleil est traite a part
    mk = cv2.resize(word_only, None, fx=s, fy=s, interpolation=cv2.INTER_LINEAR)
    ox, oy = int(round(x - 30 * s)), int(round(y - 15 * s))
    mask = np.zeros((H, W), np.uint8)
    xa, ya = max(0, ox), max(0, oy)
    xb, yb = min(W, ox + mk.shape[1]), min(H, oy + mk.shape[0])
    mask[ya:yb, xa:xb] = mk[ya - oy:yb - oy, xa - ox:xb - ox]
    # + l'encre reellement presente autour du mot et de la devise (rattrape un leger decalage)
    bx0, by0 = max(0, int(x - 12 * s)), max(0, int(y - 10 * s))
    bx1, by1 = min(W, int(x + 382 * s)), min(H, int(y + 52 * s))
    inkm = dict(maps)[name][by0:by1, bx0:bx1]
    mask[by0:by1, bx0:bx1] = np.maximum(mask[by0:by1, bx0:bx1], (inkm > 35).astype(np.uint8) * 255)
    d = max(3, int(round(4 * s)))
    mask = cv2.dilate((mask > 60).astype(np.uint8) * 255, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (2 * d + 1, 2 * d + 1)))
    # Soleil : recherche sous le mot, a toutes les echelles proches
    cx, top = x + 185 * s, y + 35 * s
    sx0, sy0 = int(max(0, cx - 260 * s)), int(max(0, top - 10 * s))
    sx1, sy1 = int(min(W, cx + 260 * s)), int(min(H, top + 200 * s))
    sun_f = (SUN.astype(np.float32) / 255)
    best = (-1,)
    for k in np.linspace(s * 0.6, s * 1.5, 30):
        t = cv2.resize(sun_f, None, fx=k, fy=k)
        for mname, m in maps:
            sub = m[sy0:sy1, sx0:sx1]
            if t.shape[0] >= sub.shape[0] or t.shape[1] >= sub.shape[1] or t.shape[0] < 8:
                continue
            r = cv2.matchTemplate(sub, t, cv2.TM_CCOEFF_NORMED)
            _, mx, _, loc = cv2.minMaxLoc(r)
            if mx > best[0]:
                best = (mx, k, loc)
    if best[0] > 0.3:
        _, k, (lx, ly) = best
        r = 34 * k
        cv2.circle(mask, (int(sx0 + lx + r), int(sy0 + ly + r)), int(r + max(3, 4 * k)), 255, -1)
    return mask, score


def main():
    os.makedirs(CLEAN, exist_ok=True)
    names = sys.argv[1:] or sorted(f for f in os.listdir(ORIG) if f.lower().endswith(".jpg"))
    for name in names:
        img = cv2.imread(os.path.join(ORIG, name))
        g = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)
        mask = np.zeros(g.shape, np.uint8)
        info = ""
        if name.startswith(STAMPED) or name in STAMPED_FILES:
            m, score = stamp_mask(g)
            mask |= m
            info = f"tampon {score:.2f}"
        out = cv2.inpaint(img, mask, 6, cv2.INPAINT_TELEA) if mask.any() else img
        if name in CROPS:
            x0, y0, x1, y1 = CROPS[name]
            out = out[y0:y1, x0:x1]
            info += " recadree"
        cv2.imwrite(os.path.join(CLEAN, name), out, [cv2.IMWRITE_JPEG_QUALITY, 95])
        if info:
            print(name, info)


if __name__ == "__main__":
    main()

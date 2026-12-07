# ELEMENT by Lilly — filigrane « E L E M E N T B Y L I L L Y » sur les photos des articles,
# fin, gris clair et transparent, en travers du milieu de l'image (comme sur les photos d'Emilie).
#
# Les photos ORIGINALES (sans filigrane) sont gardees HORS du site, dans ../photos-originales/products/
# (jamais publiees). Le script repart toujours de ces originaux : on peut le relancer sans empiler les filigranes.
#   python outils/filigrane.py              -> toutes les photos (sauf celles qui ont deja la marque d'Emilie)
#   python outils/filigrane.py nom.jpg ...  -> seulement ces photos (ex. apres en avoir ajoute de nouvelles)
import os, sys, shutil
from PIL import Image, ImageDraw, ImageFont, ImageStat

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PHOTOS = os.path.join(ROOT, "assets", "img", "products")
ORIG = os.path.join(os.path.dirname(ROOT), "photos-originales", "products")

# Photos qui portent deja la marque d'Emilie : on n'y touche pas
SKIP_PREFIX = ("boucles-d-oreilles-",)
SKIP_FILES = {"insouciance-1.jpg", "intuition-1.jpg", "resilience-1.jpg"}

TEXT = "ELEMENTBYLILLY"
FONT = "C:/Windows/Fonts/segoeuil.ttf"   # Segoe UI Light : trait fin
WIDTH = 0.92                              # largeur occupee par le texte
COLOR = (112, 112, 112, 150)              # gris moyen, environ 60 % d'opacite (sur fond clair)
COLOR_ON_DARK = (240, 240, 240, 140)      # blanc transparent (sur fond fonce ou colore)


def watermark(src, dst):
    im = Image.open(src).convert("RGB")
    W, H = im.size
    # taille de police pour que le texte espace occupe ~92 % de la largeur
    size = max(10, int(W * 0.072))
    font = ImageFont.truetype(FONT, size)
    widths = [font.getlength(c) for c in TEXT]
    gap = (W * WIDTH - sum(widths)) / (len(TEXT) - 1)
    layer = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(layer)
    x = (W - W * WIDTH) / 2
    y = H / 2 - size * 0.6
    gray = im.convert("L")
    for c, w in zip(TEXT, widths):
        # chaque lettre prend la teinte la plus lisible selon le fond juste en dessous
        box = (int(x), int(y), int(x + w) + 1, int(y + size * 1.2))
        lum = ImageStat.Stat(gray.crop(box)).mean[0] / 255
        d.text((x, y), c, font=font, fill=COLOR if lum > 0.62 else COLOR_ON_DARK)
        x += w + gap
    out = Image.alpha_composite(im.convert("RGBA"), layer).convert("RGB")
    out.save(dst, quality=86, optimize=True)


def main():
    os.makedirs(ORIG, exist_ok=True)
    names = sys.argv[1:] or sorted(f for f in os.listdir(PHOTOS) if f.lower().endswith(".jpg"))
    done = 0
    for name in names:
        if name.startswith(SKIP_PREFIX) or name in SKIP_FILES:
            continue
        photo, orig = os.path.join(PHOTOS, name), os.path.join(ORIG, name)
        if not os.path.exists(orig):
            shutil.copy2(photo, orig)       # premiere fois : on met l'original a l'abri
        watermark(orig, photo)
        done += 1
    print(f"{done} photos avec filigrane (originaux dans {ORIG})")


if __name__ == "__main__":
    main()

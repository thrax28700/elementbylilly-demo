// ELEMENT by Lilly — genere galerie.html : les illustrations d'Emilie (tableaux et dessins), toutes en vente avec cadre au choix.
// Pour ajouter une oeuvre : deposer les photos dans assets/img/products/ (nom-1.jpg, nom-2.jpg...), l'ajouter dans js/products.js
// (category "illustrations", et "serie": "dessins" pour la partie Les dessins), puis lancer :  node outils/generer-galerie.js && node outils/versionner.js && node outils/generer-fiches.js
// Les pieces en bois sont en boutique (parties Enfant et Panneaux personnalises) : la galerie montre les dessins.

const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "..");
const BASE = "https://elementbylilly.fr/";

// Toutes les oeuvres de la galerie sont des illustrations du catalogue (js/products.js) : prix, cadre au choix et fiche.
const catalog = fs.readFileSync(path.join(ROOT, "js/products.js"), "utf8");
const { PRODUCTS } = new Function(catalog + "; return { PRODUCTS };")();
const euro = (n) => new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR" }).format(n);
const nice = (name) => name.replace(/"([^"]+)"/, "« $1 »");
const titleHTML = (title) => {
  const m = title.match(/^(.*?)\s*(«[^»]+»)\s*$/);
  return m && m[1] ? `${esc(m[1])}<br><span class="name-quote">${esc(m[2])}</span>` : esc(title);
};
const toWork = (p) => {
  const technique = (p.description.find(t => /^Technique :/.test(t)) || "").replace(/^Technique :\s*/, "").replace(/\.$/, "");
  return {
    id: p.id,
    images: p.gallery || [p.image],
    title: nice(p.name),
    product: p,
    text: p.description.filter(t => t.length > 60 && !/^(Technique|Support) :/.test(t)).slice(0, 2),
    details: [technique && technique.charAt(0).toUpperCase() + technique.slice(1), p.dimensions ? "Format " + p.dimensions.replace(/^.*format\s*/i, "") : "", "Numérotée et certifiée pièce unique"].filter(Boolean),
  };
};
const ARTS = PRODUCTS.filter(p => p.category === "illustrations");

const SECTIONS = [
  {
    id: "dispo",
    title: "Les tableaux",
    intro: "Pointillisme et aquarelle : des œuvres originales, numérotées et certifiées pièces uniques. 210 € sans cadre, cadre bois +5 €, cadre aluminium +15 €.",
    works: ARTS.filter(p => !p.serie).map(toWork),
  },
  {
    id: "dessins",
    title: "Les dessins",
    intro: "Mandalas, animaux, portraits et cartes de voyage : des dessins originaux au trait minutieux, numérotés, signés et certifiés par Émilie. 210 € sans cadre, cadre bois +5 €, cadre aluminium +15 €.",
    works: ARTS.filter(p => p.serie === "dessins").map(toWork),
  },
];


const esc = (t) => String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const photosOf = (w) => w.images;
const STATUS = { vendu: "Vendu", reserve: "Réservé" };

function work(w){
  const photos = photosOf(w);
  const p = w.product;
  const action = p
    ? `<a class="gal-ask" href="creations/${p.id}.html"><span data-i18n="${p.status ? "galerie.see" : "galerie.order"}">${p.status ? "Voir l'œuvre" : "Choisir le cadre et commander"}</span> <span aria-hidden="true">→</span></a>`
    : `<a class="gal-ask" href="contact.html?oeuvre=${encodeURIComponent(w.title)}"><span data-i18n="galerie.ask">Demander le prix ou une pièce similaire</span> <span aria-hidden="true">→</span></a>`;
  return `
        <article class="gal-work" id="${w.id}" data-gal-work>
          <button type="button" class="gal-media" data-gal-open aria-label="Agrandir la photo : ${esc(w.title)}">
            <img src="${photos[0]}" alt="${esc(w.title)}, œuvre d'Émilie (ELEMENT by Lilly)" loading="lazy" data-gal-main>
            ${photos.length > 1 ? `<span class="gal-count"><span class="ms" aria-hidden="true">photo_library</span>${photos.length}</span>` : ""}
          </button>${photos.length > 1 ? `
          <div class="gal-thumbs">${photos.map((src, i) => `
            <button type="button" class="gal-thumb${i ? "" : " is-active"}" data-gal-thumb="${src}" aria-label="Photo ${i + 1} sur ${photos.length}"><img src="${src}" alt="" loading="lazy"></button>`).join("")}
          </div>` : ""}
          <div class="gal-body">
            <h3>${titleHTML(w.title)}</h3>${p ? `
            <div class="gal-price">À partir de ${euro(p.price)}${p.status ? ` <span class="product-badge badge-${p.status}" data-i18n="status.${p.status}">${STATUS[p.status]}</span>` : ""}</div>` : ""}
            ${w.text.map(t => `<p>${esc(t)}</p>`).join("\n            ")}
            <ul class="gal-details">${w.details.map(d => `<li>${esc(d)}</li>`).join("")}</ul>
            ${action}
          </div>
        </article>`;
}

const main = `<main>
  <section class="page-hero gal-hero">
    <div class="container">
      <span class="eyebrow" data-i18n="galerie.eyebrow">L'atelier en images</span>
      <h1 data-i18n="galerie.title">Galerie des créations</h1>
      <p class="lead" data-i18n="galerie.lead">Des œuvres originales, numérotées, signées et certifiées pièces uniques. Choisissez votre dessin, puis son cadre : sans cadre, bois ou aluminium.</p>
    </div>
  </section>
${SECTIONS.map(s => `
  <section class="gal-section" id="${s.id}">
    <div class="container">
      <div class="gal-head">
        <h2 data-i18n="galerie.${s.id}">${s.title}</h2>
        <p data-i18n="galerie.${s.id}.intro">${esc(s.intro)}</p>
      </div>
      <div class="gal-grid">${s.works.map(work).join("")}
      </div>
    </div>
  </section>`).join("")}

  <dialog class="gal-lightbox" data-gal-lightbox aria-label="Photo agrandie">
    <button type="button" class="gal-close" data-gal-close aria-label="Fermer">&times;</button>
    <button type="button" class="gal-nav gal-prev" data-gal-step="-1" aria-label="Photo précédente">‹</button>
    <img src="" alt="" data-gal-big>
    <button type="button" class="gal-nav gal-next" data-gal-step="1" aria-label="Photo suivante">›</button>
  </dialog>
</main>`;

// En-tete et pied repris de la page « Notre histoire » (meme navigation, memes scripts)
let html = fs.readFileSync(path.join(ROOT, "histoire.html"), "utf8");
const start = html.indexOf("<main>"), end = html.indexOf("</main>") + "</main>".length;
html = html.slice(0, start) + main + html.slice(end);

const title = "Galerie des créations : mandalas et dessins originaux | ELEMENT by Lilly";
const desc = "Mandalas, éléphants, paon, corbeau, cartes France et Italie, pointillisme et aquarelle : des œuvres originales d'Émilie, numérotées et certifiées, à commander avec ou sans cadre.";
html = html
  .replace(/<html lang="fr"[^>]*>/, '<html lang="fr" data-title-key="meta.galerie.title">')
  .replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(title)}</title>`)
  .replace(/<meta name="description" content="[^"]*">/, `<meta name="description" content="${esc(desc)}">`)
  .replace(/<link rel="canonical" href="[^"]*">/, `<link rel="canonical" href="${BASE}galerie.html">`)
  .replace(/<meta property="og:title" content="[^"]*">/, `<meta property="og:title" content="${esc(title)}">`)
  .replace(/<meta property="og:description" content="[^"]*">/, `<meta property="og:description" content="${esc(desc)}">`)
  .replace(/<meta property="og:url" content="[^"]*">/, `<meta property="og:url" content="${BASE}galerie.html">`)
  .replace(/<meta property="og:image" content="[^"]*">/, `<meta property="og:image" content="${BASE}${photosOf(SECTIONS[0].works[0])[0]}">`)
  .replace(/<meta name="twitter:title" content="[^"]*">/, `<meta name="twitter:title" content="${esc(title)}">`)
  .replace(/<meta name="twitter:description" content="[^"]*">/, `<meta name="twitter:description" content="${esc(desc)}">`)
  .replace(/<meta name="twitter:image" content="[^"]*">/, `<meta name="twitter:image" content="${BASE}${photosOf(SECTIONS[0].works[0])[0]}">`)
  .replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/, () => `<script type="application/ld+json">\n${JSON.stringify({
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "name": "Galerie des créations ELEMENT by Lilly",
    "url": BASE + "galerie.html",
    "hasPart": SECTIONS.flatMap(s => s.works).map(w => ({
      "@type": "VisualArtwork", "name": w.title, "image": BASE + photosOf(w)[0],
      "creator": { "@type": "Person", "name": "Émilie" }, "description": w.text[0],
    })),
  }, null, 2)}\n</script>`)
  // Lien actif dans la navigation
  .replace(/<a href="histoire.html" class="active"/g, '<a href="histoire.html"')
  .replace(/<a href="galerie.html"( data-i18n="nav.galerie")/g, '<a href="galerie.html" class="active"$1')
  .replace(/(<script src="js\/main.js[^"]*"><\/script>)/, '<script src="js/galerie.js"></script>\n$1');

fs.writeFileSync(path.join(ROOT, "galerie.html"), html);
const count = SECTIONS.reduce((n, s) => n + s.works.length, 0);
console.log(`galerie.html generee : ${count} oeuvres.`);

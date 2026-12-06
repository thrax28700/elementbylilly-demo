// ELEMENT by Lilly — genere galerie.html : les oeuvres d'Emilie qui ne sont pas (encore) en boutique.
// Pour ajouter une oeuvre : deposer les photos dans assets/img/galerie/ (nom-1.jpg, nom-2.jpg...), completer WORKS ci-dessous,
// puis lancer :  node outils/generer-galerie.js && node outils/versionner.js && node outils/generer-fiches.js
// Ordre de la page : le bois d'abord, puis les dessins.

const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "..");
const BASE = "https://elementbylilly.fr/";

const SECTIONS = [
  {
    id: "bois",
    title: "Le bois",
    intro: "Des pièces en bois façonnées et peintes à la main, pour la chambre d'un tout-petit, le jardin ou la maison de vacances.",
    works: [
      {
        id: "portique-d-eveil", photos: 2,
        title: "Portique d'éveil en bois",
        text: [
          "Un portique d'éveil pour bébé, en bois naturel aux pieds teintés de rose poudré. Quatre suspensions de perles en bois et de pompons de feutrine aux tons orange, moutarde et crème accompagnent de petits animaux en bois : oiseau, éléphant, cheval à bascule et ourson.",
          "Une pièce douce et naturelle, pensée pour éveiller la curiosité des tout-petits et décorer joliment leur chambre.",
        ],
        details: ["Bois, perles en bois, pompons de feutrine", "Couleurs personnalisables sur demande"],
      },
      {
        id: "panneaux-bord-de-mer", photos: 1,
        title: "Panneaux indicateurs « Bord de mer »",
        text: [
          "Cinq flèches en bois peint, comme un poteau de plage : Océan, Plage, Atelier, Refuge et Hamac. Chaque planche a sa couleur, ses lettres au pochoir et son petit dessin peint à la main : la vague, le parasol, les outils de l'atelier, la maison aux cœurs, le hamac entre les palmiers.",
          "Pour le jardin, la terrasse ou la maison de vacances. Les mots et les dessins peuvent être choisis ensemble.",
        ],
        details: ["Bois peint, lettres au pochoir", "Textes et dessins personnalisables"],
      },
      {
        id: "panneaux-bretagne", photos: 1,
        title: "Panneaux indicateurs « Bretagne »",
        text: [
          "Une série aux couleurs de l'Ouest : Potager, Ker Breizh, Phar'Ouest, L'Atlantique, Crêperie et Brocéliande. Le bois est patiné pour un aspect vieilli, et chaque flèche porte un dessin peint à la main : les légumes du potager, la maison aux cœurs, le phare, la vague, la crêpe qui saute et la fée de la forêt.",
          "Une décoration pleine d'humour et de tendresse pour les amoureux de la Bretagne.",
        ],
        details: ["Bois peint et patiné, lettres au pochoir", "Textes et dessins personnalisables"],
      },
    ],
  },
  {
    id: "dessins",
    title: "Les dessins",
    intro: "Mandalas, animaux, portraits et cartes de voyage : des dessins originaux au trait minutieux, signés de la main d'Émilie.",
    works: [
      {
        id: "mandala-ocean-de-perles", photos: 4,
        title: "Mandala « Océan de perles »",
        text: [
          "Un grand mandala aux bleus profonds, construit autour d'un cœur de galets bleus et d'une étoile à huit branches. Des fleurs ocre, des cercles remplis de bulles et des rayons de perles qui s'échappent sur le papier blanc.",
          "Chaque bulle reçoit son petit reflet blanc : le dessin semble mouillé, comme une poignée de perles sorties de l'eau.",
        ],
        details: ["Feutres à alcool et encre noire", "Format A4"],
      },
      {
        id: "mandala-rose-des-vents", photos: 4,
        title: "Mandala « Rose des vents »",
        text: [
          "Au centre, une rose des vents bleu nuit ; autour, des vagues qui s'enroulent, des bulles et des plumes turquoise, dans un écrin bronze et doré.",
          "Le cadre dessiné reprend les mêmes éventails bleus et dorés : un hommage aux voyages en mer et à l'élément Eau.",
        ],
        details: ["Feutres à alcool, encre et touches métallisées", "Format A4"],
      },
      {
        id: "mandala-fleur-de-vie", photos: 4,
        title: "Mandala « Fleur de vie »",
        text: [
          "Une fleur de vie orange vif sur fond vert olive, entourée de pavés cuivrés, de feuilles rayées et de petites fleurs vert d'eau. Huit branches ornées de perles rayonnent vers l'extérieur.",
          "Un dessin chaleureux et apaisant, aux couleurs de la terre et des feuilles d'automne.",
        ],
        details: ["Feutres à alcool et encre noire", "Format A4"],
      },
      {
        id: "mandala-soleil-turquoise", photos: 3,
        title: "Mandala « Soleil turquoise »",
        text: [
          "Un soleil éclatant : cœur rouge et noir, pétales jaune d'or, couronnes de perles turquoise et pointes dorées qui tournent comme une roue.",
          "Damiers, plumes de paon et petites flammes orange : c'est le dessin le plus vibrant de la série, une ode au Feu.",
        ],
        details: ["Feutres à alcool et encre noire", "Format A4"],
      },
      {
        id: "mandala-spirale-de-terre", photos: 4,
        title: "Mandala « Spirale de terre »",
        text: [
          "Un mandala décalé, en deux moitiés qui se décollent comme les cernes d'un tronc. Galets rose poudré, damiers cuivrés, pois vert olive et grands cercles chocolat s'enroulent vers un centre en spirale.",
          "Un jeu d'illusion tout en tons de terre, de cuivre et de bois.",
        ],
        details: ["Feutres à alcool, encre et touches cuivrées", "Format A4"],
      },
      {
        id: "mandala-noir-et-or", photos: 2,
        title: "Mandala « Noir et or »",
        text: [
          "Un mandala en noir, gris et blanc, découpé en parts qui semblent glisser les unes sur les autres. Le pointillisme dessine les ombres, et de fines touches dorées viennent éclairer les motifs.",
          "Une pièce élégante et sobre, qui se marie avec tous les intérieurs.",
        ],
        details: ["Encre noire, pointillisme et touches dorées", "Format A4"],
      },
      {
        id: "mandala-jardin-d-ete", photos: 2,
        title: "Mandala « Jardin d'été »",
        text: [
          "Des pétales vert émeraude et jaune soleil, des feuilles ciselées et des éventails noir et blanc, dans un double cercle doré.",
          "Une grande fleur lumineuse, comme un jardin en plein été.",
        ],
        details: ["Feutres à alcool, encre et cercle doré", "Format A4"],
      },
      {
        id: "elephant-fleur-de-vie", photos: 2,
        title: "Éléphant à la fleur de vie",
        text: [
          "Un éléphant majestueux, entièrement paré de motifs : fleurs dorées, frises rouges, damiers et rosaces. Derrière lui, une fleur de vie turquoise et jaune cerclée de rouge, comme un soleil.",
          "Symbole de sagesse et de force tranquille.",
        ],
        details: ["Feutres à alcool et encre noire"],
      },
      {
        id: "elephant-de-fete", photos: 2,
        title: "Éléphant de fête",
        text: [
          "Un éléphant habillé pour la fête : coiffe brodée de perles, grand tapis rouge et brun à pompons, bracelets dorés aux chevilles. Autour de lui, des branches fleuries et des baies rouges.",
          "Le cadre de carreaux en forme de fleurs, rouges, orange et bleus, rappelle les tissus imprimés indiens.",
        ],
        details: ["Feutres à alcool et encre noire", "Format A4"],
      },
      {
        id: "paon", photos: 2,
        title: "Le Paon",
        text: [
          "Un paon bleu nuit au corps décoré de frises vertes et dorées, porté par une traîne de plumes bleues et de volutes ocre. Au cœur de son aile, une fleur vert d'eau sur un soleil jaune.",
          "Le cadre géométrique noir, turquoise et or encadre la scène comme une mosaïque.",
        ],
        details: ["Feutres à alcool et encre noire", "Format A4"],
      },
      {
        id: "corbeau", photos: 2,
        title: "Le Corbeau",
        text: [
          "Un corbeau dessiné plume par plume, posé sur une branche devant une lune bleue et dorée. Des milliers de petits traits et de points donnent tout le relief du plumage.",
          "En arrière-plan, deux sommets à peine esquissés au crayon : une ambiance calme et mystérieuse.",
        ],
        details: ["Encre noire, crayon, aquarelle bleue et dorée", "Format A4"],
      },
      {
        id: "femme-aux-fleurs", photos: 1,
        title: "La Femme aux fleurs",
        text: [
          "Un profil de femme au teint gris perle, une rose pâle dans les cheveux. Sa chevelure se déploie en grands rubans de tissus imprimés aux tons corail, rose et vert, et quelques mèches dessinées au crayon s'envolent.",
          "Le cadre tressé, cuivre et blanc, prolonge la douceur de la composition.",
        ],
        details: ["Feutres à alcool, crayon et encre", "Format A4"],
      },
      {
        id: "eucalyptus", photos: 2,
        title: "Eucalyptus à l'aquarelle",
        text: [
          "Des branches d'eucalyptus peintes à l'aquarelle, dans des verts d'eau tout en transparence. Les feuilles rondes se superposent légèrement, avec de fines nervures laissées en blanc.",
          "Présenté sous passe-partout dans un cadre doré : une touche de nature douce et apaisante.",
        ],
        details: ["Aquarelle", "Encadré, cadre doré"],
      },
      {
        id: "france", photos: 5,
        title: "Carte « France »",
        text: [
          "Une affiche gourmande et pleine d'humour qui rassemble tout ce qu'on aime en France : la tour Eiffel, le coq, la 2 CV rouge, la baguette, les macarons, le croissant, la lavande, le raisin, la montgolfière, l'escargot à béret…",
          "Le tout dans un cadre qui rappelle les bords dentelés d'un timbre. Une belle idée de cadeau pour les amoureux de la France ou les amis de l'étranger.",
        ],
        details: ["Feutres à alcool et encre noire", "Format A4"],
      },
      {
        id: "italie", photos: 5,
        title: "Carte « Italie »",
        text: [
          "Le pendant italien : le Colisée, la gondole de Venise, la Vespa rouge, la pizza, les citrons, la mandoline, l'huile d'olive, le casque romain, le masque du carnaval… et un « Ciao Bella » pour finir.",
          "Un cadre timbre aux couleurs du drapeau, vert, blanc et rouge. Une invitation au voyage à accrocher chez soi.",
        ],
        details: ["Feutres à alcool et encre noire", "Format A4"],
      },
    ],
  },
];

const esc = (t) => String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const photo = (w, i) => `assets/img/galerie/${w.id}-${i}.jpg`;

function work(w){
  const photos = Array.from({ length: w.photos }, (_, i) => photo(w, i + 1));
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
            <h3>${esc(w.title)}</h3>
            ${w.text.map(t => `<p>${esc(t)}</p>`).join("\n            ")}
            <ul class="gal-details">${w.details.map(d => `<li>${esc(d)}</li>`).join("")}</ul>
            <a class="gal-ask" href="contact.html?oeuvre=${encodeURIComponent(w.title)}"><span data-i18n="galerie.ask">Demander le prix ou une pièce similaire</span> <span aria-hidden="true">→</span></a>
          </div>
        </article>`;
}

const main = `<main>
  <section class="page-hero gal-hero">
    <div class="container">
      <span class="eyebrow" data-i18n="galerie.eyebrow">L'atelier en images</span>
      <h1 data-i18n="galerie.title">Galerie des créations</h1>
      <p class="lead" data-i18n="galerie.lead">Des pièces uniques, déjà parties ou encore à l'atelier. Une œuvre vous plaît ? Émilie peut vous indiquer son prix ou créer une pièce dans le même esprit.</p>
      <nav class="gal-jump" aria-label="Sections de la galerie">${SECTIONS.map(s => `<a href="galerie.html#${s.id}" data-i18n="galerie.${s.id}">${s.title}</a>`).join("")}</nav>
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

const title = "Galerie des créations : mandalas, dessins et bois peint | ELEMENT by Lilly";
const desc = "Les créations d'Émilie en images : mandalas, éléphants, paon, corbeau, cartes France et Italie, aquarelles, panneaux en bois peint et portique d'éveil.";
html = html
  .replace(/<html lang="fr"[^>]*>/, '<html lang="fr" data-title-key="meta.galerie.title">')
  .replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(title)}</title>`)
  .replace(/<meta name="description" content="[^"]*">/, `<meta name="description" content="${esc(desc)}">`)
  .replace(/<link rel="canonical" href="[^"]*">/, `<link rel="canonical" href="${BASE}galerie.html">`)
  .replace(/<meta property="og:title" content="[^"]*">/, `<meta property="og:title" content="${esc(title)}">`)
  .replace(/<meta property="og:description" content="[^"]*">/, `<meta property="og:description" content="${esc(desc)}">`)
  .replace(/<meta property="og:url" content="[^"]*">/, `<meta property="og:url" content="${BASE}galerie.html">`)
  .replace(/<meta property="og:image" content="[^"]*">/, `<meta property="og:image" content="${BASE}${photo(SECTIONS[1].works[0], 1)}">`)
  .replace(/<meta name="twitter:title" content="[^"]*">/, `<meta name="twitter:title" content="${esc(title)}">`)
  .replace(/<meta name="twitter:description" content="[^"]*">/, `<meta name="twitter:description" content="${esc(desc)}">`)
  .replace(/<meta name="twitter:image" content="[^"]*">/, `<meta name="twitter:image" content="${BASE}${photo(SECTIONS[1].works[0], 1)}">`)
  .replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/, () => `<script type="application/ld+json">\n${JSON.stringify({
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "name": "Galerie des créations ELEMENT by Lilly",
    "url": BASE + "galerie.html",
    "hasPart": SECTIONS.flatMap(s => s.works).map(w => ({
      "@type": "VisualArtwork", "name": w.title, "image": BASE + photo(w, 1),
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

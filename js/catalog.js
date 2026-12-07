// ELEMENT by Lilly — catalogue, filtres, apercu rapide, selection (liste d'envies)

function escHTML(t){ return String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }

// Titre d'une piece : le nom entre guillemets passe a la ligne, sans etre coupe
//   Mandala
//   « Rose des vents »
function nameHTML(name){
  const m = String(name).match(/^(.*?)\s*(«[^»]+»)\s*$/);
  return m && m[1] ? `${escHTML(m[1])}<br><span class="name-quote">${escHTML(m[2])}</span>` : escHTML(name);
}

function formatPrice(n){
  const lang = getCurrentLang();
  return new Intl.NumberFormat(lang === "en" ? "en-IE" : lang === "es" ? "es-ES" : "fr-FR", { style: "currency", currency: "EUR" }).format(n);
}

// Adresse de la fiche detaillee d'une creation (pages generees par outils/generer-fiches.js)
function productUrl(p){ return p.page || ("creations/" + p.id.replace(/-1$/, "") + ".html"); }

// Prix affiche : « Prix sur demande », « A partir de 15 € » (piece a personnaliser) ou le prix
function priceText(p){
  if (p.price == null) return t("price.ask");
  if (p.custom || hasFrames(p)) return t("price.from").replace("{p}", formatPrice(p.price));
  return formatPrice(p.price);
}

/* ---------- Illustrations : encadrement au choix ---------- */
const FRAMES = { sans: 0, bois: 5, alu: 15 };
function hasFrames(p){ return !!p && p.category === "illustrations"; }

/* ---------- Panneaux personnalises ---------- */
// 15 € la planche (sans vernis, sans logo) ; en option sur chaque planche : vernis +2 €, logo ou dessin +5 €. 6 planches au plus.
const PANNEAU = { plank: 15, vernis: 2, logo: 5, max: 6 };
function plankPrice(pl){ return PANNEAU.plank + (pl.vernis ? PANNEAU.vernis : 0) + (pl.logo ? PANNEAU.logo : 0); }
function panneauPrice(planks){ return planks.reduce((sum, pl) => sum + plankPrice(pl), 0); }
// Couleurs proposees pour les planches (les noms sont dans i18n.js : col.bleu, col.sable...)
const PANNEAU_COLORS = {
  "bleu": "#1f5fbf", "bleu-cyan": "#00a8c6", "bleu-ciel": "#8ccfee", "bleu-nuit": "#1b2a4a",
  "beige": "#e6d5b8", "sable": "#d8b98a", "jaune": "#f2c230", "jaune-fluo": "#e4f53a",
  "vert-fonce": "#1f4d2b", "vert": "#3f8f3a", "vert-clair": "#9fd37a", "noir": "#1a1a1a",
  "blanc": "#ffffff", "rose": "#f2a7c3", "orange": "#f08a24", "rouge": "#c8302c", "violet": "#6e3d9a"
};
// Texte lisible sur la couleur de la planche : blanc sur fonce, encre sur clair
function inkOn(hex){
  const n = parseInt(hex.slice(1), 16);
  const lum = (0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) / 255;
  return lum > 0.6 ? "#2b2b2b" : "#ffffff";
}
// Articles avec options gardes dans le panier :
//   illustration encadree : { uid, type:"oeuvre", id, frame }
//   panneau compose       : { uid, type:"panneau", planks:[{text,color,dir,vernis,logo,logoText}] }
function customItem(e){
  if (e && e.type === "oeuvre") {
    const art = PRODUCTS.find(p => p.id === e.id);
    if (!isAvailable(art) || !(e.frame in FRAMES)) return null;
    return { id: e.uid, uid: e.uid, category: art.category, page: productUrl(art), image: art.image,
      name: art.name, price: art.price + FRAMES[e.frame], details: [t("frame." + e.frame)] };
  }
  const base = e && typeof e === "object" && PRODUCTS.find(p => p.custom === e.type);
  if (!base || !Array.isArray(e.planks) || !e.planks.length || e.planks.length > PANNEAU.max) return null;
  const n = e.planks.length;
  return {
    id: e.uid, uid: e.uid, category: base.category, page: productUrl(base), image: base.image,
    name: n > 1 ? t("pan.name").replace("{n}", n) : t("pan.name1"),
    price: panneauPrice(e.planks),
    details: e.planks.map(pl => [
      pl.text,
      t("col." + pl.color),
      pl.dir === "left" ? "← " + t("pan.dir.left") : t("pan.dir.right") + " →",
      pl.vernis ? t("pan.vernis.short") : "",
      pl.logo ? t("pan.logo.short") + (pl.logoText ? " : " + pl.logoText : "") : ""
    ].filter(Boolean).join(" · "))
  };
}

// Texte alternatif descriptif, utile a Google Images comme aux lecteurs d'ecran
function productAlt(p){
  if (p.category === "bijoux") return p.name + ", boucles d'oreilles faites main en argile";
  if (p.category === "illustrations") return p.name + ", dessin original encadré d'Émilie";
  if (p.category === "panneaux") return p.name + ", flèches en bois peintes à la main";
  if (p.category === "enfant") return p.name + ", pièce en bois faite main pour enfant";
  return p.name + ", décoration faite main";
}

function productsByCategory(cat){
  return PRODUCTS.filter(p => cat === "all" ? true : p.category === cat);
}

/* ---------- Boutique : reglages ---------- */
// Tarifs de livraison INDICATIFS (demonstration) : a confirmer par Emilie avant l'ouverture reelle.
const SHOP = {
  demo: true,
  shipping: [
    { id: "colissimo", price: 6.9, freeFrom: 100 },
    { id: "retrait", price: 0 }
  ]
};
function isAvailable(p){ return !!p && !p.status && p.price != null; }
function statusLabel(p){ return p && p.status ? t("status." + p.status) : ""; }
function shippingCost(option, subtotal){
  if (!option) return 0;
  if (option.freeFrom && subtotal >= option.freeFrom) return 0;
  return option.price;
}

/* ---------- Panier (garde sur l'appareil du visiteur) ---------- */
const SELECTION_KEY = "ebl_selection";
function getSelection(){
  let list = [];
  try { list = JSON.parse(localStorage.getItem(SELECTION_KEY)) || []; } catch(e){}
  // Une piece vendue ou retiree du catalogue sort automatiquement du panier
  return list.filter(e => typeof e === "string" ? isAvailable(PRODUCTS.find(p => p.id === e)) : !!customItem(e));
}
function resolveEntry(e){ return typeof e === "string" ? PRODUCTS.find(p => p.id === e) : customItem(e); }
function saveSelection(list){ try { localStorage.setItem(SELECTION_KEY, JSON.stringify(list)); } catch(e){} }
function isSelected(id){ return getSelection().includes(id); }
function selectionItems(){ return getSelection().map(resolveEntry).filter(Boolean); }
function toggleSelection(id){
  let list = getSelection();
  const custom = list.find(e => typeof e === "object" && e.uid === id);
  if (custom) { saveSelection(list.filter(e => e !== custom)); updateSelectionUI(); return; }
  if (!isAvailable(PRODUCTS.find(p => p.id === id))) return;
  if (list.includes(id)) list = list.filter(x => x !== id);
  else { list.push(id); bumpCart(); }
  saveSelection(list);
  updateSelectionUI();
}
function addToSelection(id){ if (!isSelected(id)) toggleSelection(id); }
function addCustomToSelection(entry){
  const list = getSelection();
  list.push(entry);
  saveSelection(list);
  bumpCart();
  updateSelectionUI();
}
// Une illustration n'existe qu'en un exemplaire : on remplace le choix de cadre precedent
function setArtworkFrame(id, frame){
  const uid = "oeuvre-" + id;
  const list = getSelection().filter(e => e !== id && !(typeof e === "object" && e.uid === uid));
  list.push({ uid, type: "oeuvre", id, frame });
  saveSelection(list);
  bumpCart();
  updateSelectionUI();
}
function artworkFrameInCart(id){
  const entry = getSelection().find(e => typeof e === "object" && e.uid === "oeuvre-" + id);
  return entry ? entry.frame : null;
}
function clearSelection(){ saveSelection([]); updateSelectionUI(); }

// Petit signe sur l'icone du panier quand on ajoute une piece
function bumpCart(){
  document.querySelectorAll(".selection-toggle").forEach(btn => {
    btn.classList.remove("is-bumped"); void btn.offsetWidth; btn.classList.add("is-bumped");
  });
}

function addButtonLabel(id){
  const p = PRODUCTS.find(x => x.id === id);
  if (!isAvailable(p)) return statusLabel(p);
  return isSelected(id) ? t("product.added") : t("product.add");
}

function updateSelectionUI(){
  const list = getSelection();
  document.querySelectorAll(".selection-count").forEach(el => {
    el.textContent = list.length;
    el.style.display = list.length ? "flex" : "none";
  });
  document.querySelectorAll("[data-add-id]").forEach(btn => {
    const id = btn.getAttribute("data-add-id");
    const p = PRODUCTS.find(x => x.id === id);
    btn.disabled = !isAvailable(p);
    btn.classList.toggle("added", list.includes(id));
    const label = btn.querySelector("[data-add-label]");
    if (label) label.textContent = addButtonLabel(id);
  });
  renderSelectionPanel();
  document.dispatchEvent(new CustomEvent("cartchange"));
}

// Le panneau du panier est construit ici, pour etre le meme sur toutes les pages
function ensureCartPanel(){
  if (document.querySelector(".selection-panel")) return;
  const overlay = document.createElement("div");
  overlay.className = "selection-overlay";
  const panel = document.createElement("aside");
  panel.className = "selection-panel";
  panel.setAttribute("aria-labelledby", "cart-title");
  panel.innerHTML = `
    <div class="selection-head">
      <h3 id="cart-title" data-cart-text="selection.title"></h3>
      <button class="selection-close" type="button" aria-label="Fermer">&times;</button>
    </div>
    <div class="selection-list"></div>
    <div class="selection-foot">
      <div class="selection-total"><span data-cart-text="selection.total"></span><strong class="selection-total-value">0,00 €</strong></div>
      <p class="selection-shipnote" data-cart-text="selection.shipnote"></p>
      <a class="btn btn-primary selection-checkout-btn" href="commande.html" data-cart-text="selection.checkout"></a>
      <button class="btn btn-outline selection-send-btn" type="button" data-cart-text="selection.cta"></button>
      <button class="selection-clear-btn" type="button" data-cart-text="selection.clear"></button>
    </div>`;
  document.body.appendChild(overlay);
  document.body.appendChild(panel);
  fillCartTexts();
  document.addEventListener("langchange", fillCartTexts);
}
function fillCartTexts(){
  document.querySelectorAll("[data-cart-text]").forEach(el => { el.textContent = t(el.getAttribute("data-cart-text")); });
}

function renderSelectionPanel(){
  const panel = document.querySelector(".selection-panel");
  if (!panel) return;
  const listEl = panel.querySelector(".selection-list");
  const totalEl = panel.querySelector(".selection-total-value");
  const items = selectionItems();
  listEl.innerHTML = "";
  if (!items.length) {
    listEl.innerHTML = `<div class="selection-empty">${t("selection.empty")}</div>`;
  } else {
    items.forEach(p => {
      const row = document.createElement("div");
      row.className = "selection-item";
      row.innerHTML = `
        <a href="${productUrl(p)}"><img src="${p.image}" alt="${productAlt(p)}"></a>
        <div>
          <a class="product-title" href="${productUrl(p)}">${p.name}</a>
          ${p.details ? `<ul class="selection-details">${p.details.map(d => `<li>${escHTML(d)}</li>`).join("")}</ul>` : ""}
          <div class="product-price">${formatPrice(p.price)}</div>
        </div>
        <button class="remove" type="button" aria-label="${t("selection.remove")}" data-remove-id="${p.id}">&times;</button>
      `;
      listEl.appendChild(row);
    });
  }
  if (totalEl) totalEl.textContent = formatPrice(items.reduce((s,p) => s + p.price, 0));
  panel.querySelector(".selection-foot").classList.toggle("is-empty", !items.length);
  listEl.querySelectorAll("[data-remove-id]").forEach(btn => {
    btn.addEventListener("click", () => toggleSelection(btn.getAttribute("data-remove-id")));
  });
}

function openCartPanel(){
  document.querySelector(".selection-panel")?.classList.add("open");
  document.querySelector(".selection-overlay")?.classList.add("open");
}
function wireSelectionPanel(){
  ensureCartPanel();
  const panel = document.querySelector(".selection-panel");
  const overlay = document.querySelector(".selection-overlay");
  document.querySelectorAll(".selection-toggle").forEach(btn => btn.addEventListener("click", openCartPanel));
  const closePanel = () => { panel.classList.remove("open"); overlay.classList.remove("open"); };
  panel.querySelector(".selection-close").addEventListener("click", closePanel);
  overlay.addEventListener("click", closePanel);
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closePanel(); });
  panel.querySelector(".selection-clear-btn").addEventListener("click", clearSelection);
  panel.querySelector(".selection-send-btn").addEventListener("click", () => {
    window.location.href = "contact.html" + (getSelection().length ? "?items=panier" : "");
  });
  updateSelectionUI();
}

/* ---------- Rendu des cartes produit ---------- */
function productCardHTML(p){
  return `
    <div class="product-card${p.status ? " is-" + p.status : ""}" data-product-id="${p.id}" data-category="${p.category}">
      <div class="product-media">
        <img src="${p.image}" alt="${productAlt(p)}" loading="lazy">
        ${p.status ? `<span class="product-badge badge-${p.status}">${statusLabel(p)}</span>` : ""}
        ${p.custom ? "" : `<button class="product-quick" data-quickview-id="${p.id}" aria-label="${t('product.quickview')}">
          <span class="ms" aria-hidden="true">visibility</span>
        </button>`}
      </div>
      <span class="product-cat" data-i18n="cat.${p.category}">${t('cat.' + p.category)}</span>
      <h3 class="product-title"><a href="${productUrl(p)}">${nameHTML(p.name)}</a></h3>
      <div class="product-price">${priceText(p)}</div>
    </div>
  `;
}

function wireProductCards(container){
  container.querySelectorAll("[data-quickview-id]").forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      openQuickView(btn.getAttribute("data-quickview-id"));
    });
  });
  container.querySelectorAll(".product-card").forEach(card => {
    card.addEventListener("click", (e) => {
      if (e.target.closest("a")) return;
      const p = PRODUCTS.find(x => x.id === card.getAttribute("data-product-id"));
      if (p && p.custom) { window.location.href = productUrl(p); return; }
      openQuickView(card.getAttribute("data-product-id"));
    });
  });
}

/* ---------- Modal apercu rapide ---------- */
function ensureModal(){
  if (document.querySelector(".modal-overlay")) return;
  const overlay = document.createElement("div");
  overlay.className = "modal-overlay";
  overlay.innerHTML = `
    <div class="modal">
      <button class="modal-close" aria-label="Fermer">&times;</button>
      <div class="modal-media"><img alt=""></div>
      <div class="modal-body">
        <span class="product-cat"></span>
        <h3 class="product-title" style="font-size:1.6rem"></h3>
        <div class="modal-price"></div>
        <button class="btn btn-primary" data-modal-add>
          <span data-add-label>${t('product.add')}</span>
        </button>
        <a class="modal-page-link" data-modal-page href="#">${t('product.page')}</a>
        <p class="modal-note">${t('product.note')}</p>
      </div>
    </div>
  `;
  document.body.appendChild(overlay);
  overlay.addEventListener("click", (e) => { if (e.target === overlay) closeQuickView(); });
  overlay.querySelector(".modal-close").addEventListener("click", closeQuickView);
}

function openQuickView(id){
  const p = PRODUCTS.find(x => x.id === id);
  if (!p) return;
  ensureModal();
  const overlay = document.querySelector(".modal-overlay");
  overlay.querySelector(".modal-media img").src = p.image;
  overlay.querySelector(".modal-media img").alt = productAlt(p);
  overlay.querySelector("[data-modal-page]").href = productUrl(p);
  overlay.querySelector(".product-cat").textContent = t("cat." + p.category);
  overlay.querySelector(".modal-body .product-title").innerHTML = nameHTML(p.name);
  overlay.querySelector(".modal-price").textContent = priceText(p);
  const addBtn = overlay.querySelector("[data-modal-add]");
  if (p.price == null) {
    // Prix sur demande : le bouton mene au formulaire de contact
    addBtn.removeAttribute("data-add-id");
    addBtn.disabled = false;
    addBtn.querySelector("[data-add-label]").textContent = t("product.askprice");
    addBtn.onclick = () => { window.location.href = "contact.html?prix=" + encodeURIComponent(p.name); };
    overlay.classList.add("open");
    document.body.style.overflow = "hidden";
    return;
  }
  if (hasFrames(p) && isAvailable(p)) {
    // Illustration : le cadre se choisit sur la fiche
    addBtn.removeAttribute("data-add-id");
    addBtn.disabled = false;
    addBtn.querySelector("[data-add-label]").textContent = t("frame.choose");
    addBtn.onclick = () => { window.location.href = productUrl(p); };
    overlay.classList.add("open");
    document.body.style.overflow = "hidden";
    return;
  }
  addBtn.setAttribute("data-add-id", p.id);
  addBtn.disabled = !isAvailable(p);
  addBtn.querySelector("[data-add-label]").textContent = addButtonLabel(p.id);
  addBtn.onclick = () => { toggleSelection(p.id); addBtn.querySelector("[data-add-label]").textContent = addButtonLabel(p.id); };
  overlay.classList.add("open");
  document.body.style.overflow = "hidden";
}
function closeQuickView(){
  const overlay = document.querySelector(".modal-overlay");
  if (overlay) overlay.classList.remove("open");
  document.body.style.overflow = "";
}

/* ---------- Page d'accueil : savoir-faire, explorateur par element, galerie ---------- */
const CRAFTS = [
  { key: "bois", cat: "decorations-a-poser", images: ["le-phare-des-marees", "voilier-en-bois-flotte-et-voile-en-toile-de-lin"] },
  { key: "dessin", cat: "illustrations", href: "galerie.html", images: ["intuition", "insouciance"] },
  { key: "bijoux", cat: "bijoux", images: ["boucles-d-oreilles-reve-azur", "boucles-d-oreilles-terre-de-lune-1"] },
];

function productById(id){ return PRODUCTS.find(p => p.id === id); }

function renderCrafts(){
  const wrap = document.querySelector("[data-crafts]");
  if (!wrap) return;
  wrap.innerHTML = CRAFTS.map((c, i) => {
    const items = productsByCategory(c.cat);
    const min = Math.min(...items.map(p => p.price));
    const imgs = c.images.map(productById).filter(Boolean);
    return `
      <article class="craft ${i % 2 ? 'craft-reverse' : ''} reveal">
        <div class="craft-media">
          ${imgs.map((p, k) => `<button type="button" class="craft-img craft-img-${k}" data-quickview-id="${p.id}" aria-label="${p.name}"><img src="${p.image}" alt="${productAlt(p)}" loading="lazy"></button>`).join("")}
        </div>
        <div class="craft-body">
          <h3 data-i18n="craft.${c.key}.title">${t('craft.' + c.key + '.title')}</h3>
          <p data-i18n="craft.${c.key}.text">${t('craft.' + c.key + '.text')}</p>
          <div class="craft-meta">
            <span>${t('craft.count').replace('{n}', items.length)}</span>
            <span>${t('craft.from').replace('{p}', formatPrice(min))}</span>
          </div>
          <a class="btn btn-outline" href="${c.href || "boutique.html?cat=" + c.cat}">${t('craft.cta')}</a>
        </div>
      </article>
    `;
  }).join("");
  wrap.querySelectorAll("[data-quickview-id]").forEach(btn => btn.addEventListener("click", () => openQuickView(btn.getAttribute("data-quickview-id"))));
  observeReveal(wrap);
}

// Illustrations au trait des cinq elements, pour le bandeau defilant
const ELEMENT_ART = {
  eau: '<path d="M32 6s9 10 9 16a9 9 0 0 1-18 0c0-6 9-16 9-16Z"/><path d="M28 21a4 4 0 0 0 3 4"/><path d="M4 42c5-5 9-5 14 0s9 5 14 0 9-5 14 0 9 5 14 0"/><path d="M4 52c5-5 9-5 14 0s9 5 14 0 9-5 14 0 9 5 14 0"/>',
  terre: '<path d="M4 54 22 24l10 15 8-11 20 26Z"/><path d="M17 32l5-8 5 8-5-2Z"/><circle cx="48" cy="13" r="6"/><path d="M48 3v2M58 13h-2M41 6l1.5 1.5M55 6l-1.5 1.5"/><path d="M2 54h60"/>',
  feu: '<path d="M32 50c9 0 15-6 15-14 0-11-10-15-10-25-6 4-9 10-9 15-2-2-4-4-4-8-4 4-7 10-7 17 0 9 6 15 15 15Z"/><path d="M32 50c-4 0-7-3-7-7 0-4 3-6 4-10 2 3 3 4 3 6 1-2 2-3 4-4 0 3 3 5 3 8 0 4-3 7-7 7Z"/><path d="M16 59l32-6M48 59l-32-6"/>',
  air: '<path d="M4 22h30a7 7 0 1 0-7-7"/><path d="M4 32h44a7 7 0 1 1-7 7"/><path d="M4 42h22"/><path d="M48 12c6-1 10 2 11 8-6 1-10-2-11-8Z"/><path d="M50 14l7 5"/>',
  ether: '<path d="M32 10c1.6 10 9.8 18.2 20 20-10.2 1.8-18.4 10-20 20-1.6-10-9.8-18.2-20-20 10.2-1.8 18.4-10 20-20Z"/><circle cx="32" cy="30" r="25" stroke-dasharray="2 5"/><circle cx="52" cy="10" r="2"/><circle cx="12" cy="52" r="2"/><circle cx="54" cy="50" r="1.4"/>',
};

function renderMarquee(){
  const track = document.querySelector("[data-marquee]");
  if (!track) return;
  const run = ELEMENT_ORDER.map(el => `
    <svg class="mq-art mq-${el}" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><title>${t('el.' + el)}</title>${ELEMENT_ART[el]}</svg><i></i>`).join("");
  // Contenu double pour un defilement continu
  track.innerHTML = `<div>${run.repeat(3)}</div><div>${run.repeat(3)}</div>`;
}

let explorerElement = "eau";
function renderExplorer(){
  const section = document.querySelector("[data-explorer]");
  if (!section) return;
  const tabs = section.querySelector("[data-explorer-tabs]");
  const grid = section.querySelector("[data-explorer-grid]");
  const link = section.querySelector("[data-explorer-link]");
  tabs.innerHTML = ELEMENT_ORDER.map(el => `
    <button type="button" role="tab" class="explorer-tab" data-tab="${el}" aria-selected="${el === explorerElement}">
      <span class="explorer-dot dot-${el}"></span>${t('el.' + el)}
      <small>${PRODUCTS.filter(p => p.elements.includes(el)).length}</small>
    </button>
  `).join("");
  const items = PRODUCTS.filter(p => p.elements.includes(explorerElement)).slice(0, 8);
  grid.innerHTML = items.map(productCardHTML).join("");
  grid.classList.remove("is-swapping");
  void grid.offsetWidth;
  grid.classList.add("is-swapping");
  wireProductCards(grid);
  section.setAttribute("data-mode", explorerElement);
  if (link) link.href = "boutique.html?el=" + explorerElement;
  tabs.querySelectorAll("[data-tab]").forEach(btn => btn.addEventListener("click", () => {
    setActiveElement(btn.getAttribute("data-tab"), "explorer");
  }));
}

function observeReveal(root){
  const els = root.querySelectorAll(".reveal:not(.in-view)");
  if (!("IntersectionObserver" in window)) { els.forEach(el => el.classList.add("in-view")); return; }
  const io = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.classList.add("in-view"); io.unobserve(entry.target); }
  }), { threshold: 0.15 });
  els.forEach(el => io.observe(el));
}

function renderHome(){
  renderMarquee();
  renderCrafts();
  renderExplorer();
}

document.addEventListener("elementchange", (e) => {
  if (e.detail.source === "auto" || !document.querySelector("[data-explorer]")) return;
  if (explorerElement === e.detail.element) return;
  explorerElement = e.detail.element;
  renderExplorer();
});

/* ---------- Donnees structurees (SEO) pour la boutique ---------- */
function injectProductListSchema(){
  if (document.querySelector('script[data-schema="product-list"]')) return;
  const base = "https://elementbylilly.fr/";
  const schema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "itemListElement": PRODUCTS.map((p, i) => ({
      "@type": "ListItem",
      "position": i + 1,
      "item": {
        "@type": "Product",
        "name": p.name,
        "category": t("cat." + p.category),
        "image": base + p.image,
        "url": base + productUrl(p),
        "offers": p.price == null ? undefined : {
          "@type": "Offer",
          "priceCurrency": "EUR",
          "price": p.price,
          "availability": p.status === "vendu" ? "https://schema.org/SoldOut" : p.status === "reserve" ? "https://schema.org/LimitedAvailability" : "https://schema.org/InStock",
          "url": base + productUrl(p)
        }
      }
    }))
  };
  const script = document.createElement("script");
  script.type = "application/ld+json";
  script.setAttribute("data-schema", "product-list");
  script.textContent = JSON.stringify(schema);
  document.head.appendChild(script);
}

/* ---------- Boutique : parties presentees en grand (photos, points cles, actions) ---------- */
const FEATURES = {
  panneaux: { points: 4, extra: ["dim"], note: true, prices: true, actions: [{ key: "feature.panneaux.cta", primary: true }] },
  enfant: { points: 4, extra: ["dim"], actions: [{ key: "feature.enfant.cta", primary: true }, { key: "feature.enfant.cta2", href: "contact.html" }] },
};
function featureHTML(cat, items){
  const f = FEATURES[cat];
  const main = items[0];
  const photos = items.flatMap(p => (p.gallery || [p.image]).map(src => ({ src, p }))).slice(0, 3);
  const points = Array.from({ length: f.points }, (_, i) => `
        <li><span class="ms" aria-hidden="true">check_circle</span><span>${t(`feature.${cat}.${i + 1}`)}</span></li>`).join("")
    + (f.extra || []).map(k => `
        <li><span class="ms" aria-hidden="true">straighten</span><span>${t(`feature.${cat}.${k}`)}</span></li>`).join("");
  const ladder = f.prices ? `
      <div class="feature-ladder">
        <span class="feature-ladder-label">${t("feature.ladder")}</span>
        <ol class="feature-prices">
          <li><small>${t("feature.plank1")}</small><strong>${formatPrice(PANNEAU.plank)}</strong></li>
          <li><small>${t("pan.vernis.short")}</small><strong>+${formatPrice(PANNEAU.vernis)}</strong></li>
          <li><small>${t("pan.logo.short")}</small><strong>+${formatPrice(PANNEAU.logo)}</strong></li>
        </ol>
      </div>` : "";
  const actions = f.actions.map(a => `<a class="btn ${a.primary ? "btn-primary" : "btn-outline"}" href="${a.href || productUrl(main)}">${t(a.key)}</a>`).join("");
  return `
      <div class="shop-feature">
        <div class="feature-media">${photos.map((ph, i) => `
          <a class="feature-img feature-img-${i}" href="${productUrl(ph.p)}"><img src="${ph.src}" alt="${productAlt(ph.p)}" loading="lazy"></a>`).join("")}
        </div>
        <div class="feature-body">
          <span class="feature-price">${priceText(main)}</span>
          <h3>${t(`feature.${cat}.title`)}</h3>
          <p>${t(`feature.${cat}.text`)}</p>
          <ul class="feature-points">${points}
          </ul>${ladder}
          <div class="feature-actions">${actions}</div>${f.note ? `
          <p class="feature-note">${t(`feature.${cat}.note`)}</p>` : ""}
        </div>
      </div>`;
}

/* ---------- Page boutique ---------- */
function renderBoutique(){
  const grid = document.querySelector("[data-boutique-grid]");
  if (!grid) return;
  injectProductListSchema();
  const params = new URLSearchParams(window.location.search);
  if (params.get("cat") === "illustrations") { window.location.replace("galerie.html"); return; }
  if (params.get("cat") === "decorations-murales") params.set("cat", "decorations-a-poser");
  let activeCat = params.get("cat") || "all";
  let activeEl = ELEMENT_ORDER.includes(params.get("el")) ? params.get("el") : null;

  const filterBar = document.querySelector("[data-filter-bar]");
  const cats = ["all", ...CATEGORY_ORDER];
  filterBar.innerHTML = cats.map(cat => `
    <button class="filter-btn ${cat === activeCat ? 'active' : ''}" data-filter="${cat}" data-i18n="cat.${cat === 'all' ? 'all' : cat}">${t('cat.' + (cat === 'all' ? 'all' : cat))}</button>
  `).join("");

  const elementBar = document.querySelector("[data-element-bar]");
  if (elementBar) {
    elementBar.innerHTML = `<span class="element-bar-label" data-i18n="boutique.elements">${t('boutique.elements')}</span>` + ELEMENT_ORDER.map(el => `
      <button class="element-filter ${el === activeEl ? 'active' : ''}" data-element-filter="${el}" aria-pressed="${el === activeEl}">
        <span class="explorer-dot dot-${el}"></span><span data-i18n="el.${el}">${t('el.' + el)}</span>
      </button>
    `).join("");
  }

  // Une section par categorie, chacune avec son titre, son texte et sa propre grille
  // (les parties Panneaux et Enfant, avec peu de pieces, sont presentees en grand : voir featureHTML)
  function draw(){
    const cats = activeCat === "all" ? CATEGORY_ORDER : [activeCat];
    const sections = cats.map(cat => {
      const items = productsByCategory(cat).filter(p => !activeEl || p.elements.includes(activeEl));
      if (!items.length) return "";
      return `
        <section class="shop-section" id="${cat}">
          <header class="shop-section-head">
            <div>
              ${FEATURES[cat] ? "" : `<span class="shop-section-count">${t('craft.count').replace('{n}', items.length)}</span>`}
              <h2><span class="shop-section-dot shop-dot-${cat}"></span>${t('cat.' + cat)}</h2>
            </div>
            <p>${t('shop.intro.' + cat)}</p>
          </header>
          ${FEATURES[cat] ? featureHTML(cat, items) : `<div class="product-grid">${items.map(productCardHTML).join("")}</div>`}
        </section>`;
    }).join("");
    grid.innerHTML = sections || `<p class="text-center">${t('boutique.empty')}</p>`;
    wireProductCards(grid);
    updateSelectionUI();
  }

  function syncUrl(){
    const url = new URL(window.location);
    if (activeCat === "all") url.searchParams.delete("cat"); else url.searchParams.set("cat", activeCat);
    if (activeEl) url.searchParams.set("el", activeEl); else url.searchParams.delete("el");
    window.history.replaceState({}, "", url);
  }
  draw();
  if (activeEl) document.dispatchEvent(new CustomEvent("elementchange", { detail: { element: activeEl, source: "boutique" } }));

  filterBar.querySelectorAll("[data-filter]").forEach(btn => {
    btn.addEventListener("click", () => {
      activeCat = btn.getAttribute("data-filter");
      filterBar.querySelectorAll(".filter-btn").forEach(b => b.classList.toggle("active", b === btn));
      syncUrl();
      draw();
    });
  });

  if (elementBar) elementBar.querySelectorAll("[data-element-filter]").forEach(btn => {
    btn.addEventListener("click", () => {
      const el = btn.getAttribute("data-element-filter");
      activeEl = activeEl === el ? null : el;
      elementBar.querySelectorAll("[data-element-filter]").forEach(b => {
        const on = b.getAttribute("data-element-filter") === activeEl;
        b.classList.toggle("active", on);
        b.setAttribute("aria-pressed", on ? "true" : "false");
      });
      syncUrl();
      draw();
      if (activeEl) document.dispatchEvent(new CustomEvent("elementchange", { detail: { element: activeEl, source: "boutique" } }));
    });
  });

  document.addEventListener("langchange", draw);
}

/* ---------- Fiche d'une illustration : choix du cadre ---------- */
function wireFrameChoice(){
  const box = document.querySelector("[data-frame-choice]");
  if (!box) return;
  const id = box.getAttribute("data-product");
  const p = productById(id);
  const priceEl = document.querySelector("[data-pp-price]");
  const addBtn = document.querySelector("[data-frame-add]");
  const inCart = artworkFrameInCart(id);
  if (inCart) box.querySelector(`input[value="${inCart}"]`).checked = true;
  const frame = () => box.querySelector("input:checked").value;
  const refresh = () => {
    priceEl.textContent = formatPrice(p.price + FRAMES[frame()]);
    addBtn.querySelector("[data-add-label]").textContent = artworkFrameInCart(id) === frame() ? t("product.added") : t("product.add");
  };
  box.addEventListener("change", refresh);
  addBtn.addEventListener("click", () => { setArtworkFrame(id, frame()); refresh(); openCartPanel(); });
  document.querySelector("[data-frame-buy]").addEventListener("click", () => {
    setArtworkFrame(id, frame());
    window.location.href = "commande.html";
  });
  document.addEventListener("langchange", refresh);
  document.addEventListener("cartchange", refresh);
  refresh();
}

document.addEventListener("DOMContentLoaded", () => {
  renderHome();
  renderBoutique();
  document.querySelectorAll("[data-pp-thumb]").forEach(btn => btn.addEventListener("click", () => {
    document.querySelector("[data-pp-main]").src = btn.getAttribute("data-pp-thumb");
    document.querySelectorAll("[data-pp-thumb]").forEach(b => b.classList.toggle("is-active", b === btn));
  }));
  document.querySelectorAll("[data-page-add]").forEach(btn => btn.addEventListener("click", () => toggleSelection(btn.getAttribute("data-add-id"))));
  document.querySelectorAll("[data-buy-now]").forEach(btn => btn.addEventListener("click", () => {
    addToSelection(btn.getAttribute("data-buy-now"));
    window.location.href = "commande.html";
  }));
  wireFrameChoice();
  wireSelectionPanel();
  document.addEventListener("langchange", () => {
    renderMarquee();
    renderCrafts();
    renderExplorer();
    updateSelectionUI();
  });
});

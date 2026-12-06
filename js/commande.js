// ELEMENT by Lilly — page de commande (demonstration).
// Le paiement est SIMULE : rien n'est envoye nulle part, aucune donnee bancaire n'est demandee.
// Pour la vraie boutique, le bouton « Payer » redirigera vers la page du prestataire (lien de paiement).

document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector("#checkout-form");
  if (!form) return;

  const grid = document.querySelector("[data-checkout]");
  const head = document.querySelector("[data-checkout-head]");
  const empty = document.querySelector("[data-checkout-empty]");
  const done = document.querySelector("[data-checkout-done]");
  const addressBlock = form.querySelector("[data-address]");

  const selectedShipping = () => SHOP.shipping.find(o => o.id === form.shipping.value) || SHOP.shipping[0];
  const subtotal = () => selectionItems().reduce((s, p) => s + p.price, 0);

  function shippingText(option){
    const cost = shippingCost(option, subtotal());
    return cost ? formatPrice(cost) : t("ship.free");
  }

  function linesHTML(items, removable){
    return items.map(p => `
      <div class="checkout-line">
        <img src="${p.image}" alt="${productAlt(p)}">
        <div><div>${p.name}</div>${p.details ? `<ul class="selection-details">${p.details.map(d => `<li>${escHTML(d)}</li>`).join("")}</ul>` : ""}<div class="product-price">${formatPrice(p.price)}</div></div>
        ${removable ? `<button class="remove" type="button" aria-label="${t("selection.remove")}" data-line-remove="${p.id}">&times;</button>` : ""}
      </div>`).join("");
  }

  function render(){
    if (!done.hidden) return;
    const items = selectionItems();
    const isEmpty = !items.length;
    grid.hidden = isEmpty;
    empty.hidden = !isEmpty;
    if (isEmpty) return;

    const linesEl = document.querySelector("[data-checkout-lines]");
    linesEl.innerHTML = linesHTML(items, true);
    linesEl.querySelectorAll("[data-line-remove]").forEach(btn =>
      btn.addEventListener("click", () => toggleSelection(btn.getAttribute("data-line-remove"))));

    const option = selectedShipping();
    const ship = shippingCost(option, subtotal());
    const total = subtotal() + ship;
    document.querySelector('[data-sum="subtotal"]').textContent = formatPrice(subtotal());
    document.querySelector('[data-sum="shipping"]').textContent = shippingText(option);
    document.querySelector('[data-sum="total"]').textContent = formatPrice(total);
    document.querySelectorAll("[data-ship-price]").forEach(el => {
      el.textContent = shippingText(SHOP.shipping.find(o => o.id === el.getAttribute("data-ship-price")));
    });
    form.querySelector("[data-pay-label]").textContent = t("checkout.pay").replace("{p}", formatPrice(total));

    // Pas d'adresse a saisir pour un retrait a l'atelier
    const pickup = option.id === "retrait";
    addressBlock.hidden = pickup;
    addressBlock.querySelectorAll("input").forEach(input => { input.required = !pickup; });
  }

  form.addEventListener("change", (e) => { if (e.target.name === "shipping") render(); });
  document.addEventListener("cartchange", render);
  document.addEventListener("langchange", render);

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!form.checkValidity()) { form.reportValidity(); return; }

    const items = selectionItems();
    const option = selectedShipping();
    const total = subtotal() + shippingCost(option, subtotal());
    const email = form.email.value.trim();
    const number = "EBL-" + new Date().toISOString().slice(2, 10).replace(/-/g, "") + "-" + String(Math.floor(1000 + Math.random() * 9000));

    // Simulation du passage par la page de paiement securisee
    const waiting = document.createElement("div");
    waiting.className = "checkout-processing";
    waiting.setAttribute("role", "status");
    waiting.innerHTML = `<div class="spinner" aria-hidden="true"></div><p>${t("checkout.processing")}</p>`;
    document.body.appendChild(waiting);

    setTimeout(() => {
      waiting.remove();
      done.querySelector("[data-done-number]").textContent = t("done.number").replace("{n}", number);
      done.querySelector("[data-done-text]").textContent = t(option.id === "retrait" ? "done.pickup" : "done.text").replace("{e}", email);
      done.querySelector("[data-done-lines]").innerHTML = linesHTML(items, false) +
        `<div class="checkout-sums"><span class="grand">${t("checkout.total")}</span><span class="grand">${formatPrice(total)}</span></div>`;
      grid.hidden = true;
      head.hidden = true;
      empty.hidden = true;
      done.hidden = false;
      clearSelection();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, 1800);
  });

  render();
});

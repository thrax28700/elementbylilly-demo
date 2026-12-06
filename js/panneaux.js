// ELEMENT by Lilly — configurateur des panneaux personnalises (fiche « Panneau indicateur personnalise »).
// Le client choisit 1 a 6 planches, un texte et une couleur par planche, et un logo en option (offert).
// Les prix et les couleurs sont regles dans js/catalog.js (PANNEAU, PANNEAU_COLORS).
document.addEventListener("DOMContentLoaded", () => {
  const root = document.querySelector("[data-panneau-config]");
  if (!root) return;

  const DEFAULTS = ["bleu", "sable", "bleu-ciel", "vert", "rouge", "jaune"];
  const state = { planks: [{ text: "", color: DEFAULTS[0], dir: "right" }], logo: false, logoText: "" };
  // Par defaut les fleches alternent, comme sur un vrai poteau ; le client peut changer chaque planche
  const nextDir = (i) => (i % 2 ? "left" : "right");

  const colorDots = (i, current) => Object.entries(PANNEAU_COLORS).map(([key, hex]) => `
      <label class="pan-dot" title="${t("col." + key)}">
        <input type="radio" name="pan-color-${i}" value="${key}"${key === current ? " checked" : ""}>
        <span style="background:${hex}"></span>
        <span class="visually-hidden">${t("col." + key)}</span>
      </label>`).join("");

  function plankFields(pl, i){
    return `
      <fieldset class="pan-plank" data-plank="${i}">
        <legend>${t("pan.plank").replace("{n}", i + 1)}</legend>
        <label class="pan-field">
          <span>${t("pan.text")}</span>
          <input type="text" maxlength="24" placeholder="${t("pan.text.ph")}" value="${escHTML(pl.text)}" data-plank-text>
        </label>
        <div class="pan-field">
          <span>${t("pan.color")} : <strong data-color-name>${t("col." + pl.color)}</strong></span>
          <div class="pan-colors" role="radiogroup" aria-label="${t("pan.color")}">${colorDots(i, pl.color)}
          </div>
        </div>
        <div class="pan-field">
          <span>${t("pan.dir")}</span>
          <div class="pan-dirs" role="radiogroup" aria-label="${t("pan.dir")}">${["left", "right"].map(d => `
            <label class="pan-dir"><input type="radio" name="pan-dir-${i}" value="${d}"${d === pl.dir ? " checked" : ""}><span>${d === "left" ? "← " + t("pan.dir.left") : t("pan.dir.right") + " →"}</span></label>`).join("")}
          </div>
        </div>
      </fieldset>`;
  }

  function render(){
    const n = state.planks.length;
    root.innerHTML = `
      <h2 class="pan-title">${t("pan.title")}</h2>
      <div class="pan-count">
        <span id="pan-count-label">${t("pan.count")}</span>
        <div class="pan-stepper" role="group" aria-labelledby="pan-count-label">
          <button type="button" data-step="-1" aria-label="${t("pan.less")}"${n <= 1 ? " disabled" : ""}>−</button>
          <output aria-live="polite">${n}</output>
          <button type="button" data-step="1" aria-label="${t("pan.more")}"${n >= PANNEAU.max ? " disabled" : ""}>+</button>
        </div>
      </div>
      <p class="pan-rate">${t("pan.rate")}</p>
      <div class="pan-preview" aria-label="${t("pan.preview")}">
        <span class="pan-post" aria-hidden="true"></span>
        <div class="pan-boards" data-boards></div>
      </div>
      <div class="pan-planks">${state.planks.map(plankFields).join("")}</div>
      <label class="pan-logo-toggle">
        <input type="checkbox" data-logo${state.logo ? " checked" : ""}> ${t("pan.logo")}
      </label>
      <textarea class="pan-logo-text" rows="2" maxlength="200" placeholder="${t("pan.logo.ph")}" data-logo-text${state.logo ? "" : " hidden"}>${escHTML(state.logoText)}</textarea>
      <div class="pan-total"><span>${t("pan.total")}</span><strong data-total>${formatPrice(panneauPrice(n))}</strong></div>
      <button type="button" class="btn btn-primary pan-add" data-pan-add>${t("pan.add")}</button>
      <p class="pan-msg" role="status" data-pan-msg></p>
      <p class="modal-note">${t("product.note")}</p>`;
    drawBoards();
    wire();
  }

  // Apercu : les planches en fleches, alternativement vers la droite et vers la gauche
  function drawBoards(){
    const wrap = root.querySelector("[data-boards]");
    wrap.innerHTML = "";
    state.planks.forEach((pl, i) => {
      const hex = PANNEAU_COLORS[pl.color];
      const board = document.createElement("div");
      board.className = "pan-board " + (pl.dir === "left" ? "to-left" : "to-right");
      board.style.background = hex;
      board.style.color = inkOn(hex);
      board.textContent = pl.text || t("pan.plank").replace("{n}", i + 1);
      board.classList.toggle("is-empty", !pl.text);
      wrap.appendChild(board);
    });
  }

  function wire(){
    root.querySelectorAll("[data-step]").forEach(btn => btn.addEventListener("click", () => {
      const step = Number(btn.getAttribute("data-step"));
      if (step > 0 && state.planks.length < PANNEAU.max) {
        state.planks.push({ text: "", color: DEFAULTS[state.planks.length % DEFAULTS.length], dir: nextDir(state.planks.length) });
      } else if (step < 0 && state.planks.length > 1) {
        state.planks.pop();
      }
      render();
      root.querySelector(`[data-step="${step}"]:not([disabled])`)?.focus();
    }));
    root.querySelectorAll("[data-plank]").forEach(field => {
      const i = Number(field.getAttribute("data-plank"));
      field.querySelector("[data-plank-text]").addEventListener("input", (e) => {
        state.planks[i].text = e.target.value;
        root.querySelector("[data-pan-msg]").textContent = "";
        drawBoards();
      });
      field.querySelectorAll(`input[name="pan-dir-${i}"]`).forEach(radio => radio.addEventListener("change", () => {
        state.planks[i].dir = radio.value;
        drawBoards();
      }));
      field.querySelectorAll(`input[name="pan-color-${i}"]`).forEach(radio => radio.addEventListener("change", () => {
        state.planks[i].color = radio.value;
        field.querySelector("[data-color-name]").textContent = t("col." + radio.value);
        drawBoards();
      }));
    });
    const logoText = root.querySelector("[data-logo-text]");
    root.querySelector("[data-logo]").addEventListener("change", (e) => {
      state.logo = e.target.checked;
      logoText.hidden = !state.logo;
      if (state.logo) logoText.focus();
    });
    logoText.addEventListener("input", () => { state.logoText = logoText.value; });

    root.querySelector("[data-pan-add]").addEventListener("click", () => {
      const msg = root.querySelector("[data-pan-msg]");
      const missing = state.planks.findIndex(pl => !pl.text.trim());
      if (missing >= 0) {
        msg.textContent = t("pan.missing");
        msg.classList.add("is-error");
        root.querySelectorAll("[data-plank-text]")[missing].focus();
        return;
      }
      addCustomToSelection({
        uid: "pan-" + Date.now(),
        type: "panneau",
        planks: state.planks.map(pl => ({ text: pl.text.trim(), color: pl.color, dir: pl.dir })),
        logo: state.logo ? state.logoText.trim() : ""
      });
      msg.textContent = t("pan.added");
      msg.classList.remove("is-error");
      openCartPanel();
    });
  }

  render();
  document.addEventListener("langchange", render);
});

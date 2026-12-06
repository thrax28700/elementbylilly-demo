// ELEMENT by Lilly — galerie : vignettes par oeuvre et photo agrandie (fleches du clavier, Echap pour fermer)
document.addEventListener("DOMContentLoaded", () => {
  const box = document.querySelector("[data-gal-lightbox]");
  if (!box) return;
  const big = box.querySelector("[data-gal-big]");
  let photos = [], index = 0;

  const show = (i) => {
    index = (i + photos.length) % photos.length;
    big.src = photos[index].src;
    big.alt = photos[index].alt;
    box.classList.toggle("is-single", photos.length < 2);
  };

  document.querySelectorAll("[data-gal-work]").forEach(work => {
    const main = work.querySelector("[data-gal-main]");
    const thumbs = [...work.querySelectorAll("[data-gal-thumb]")];
    thumbs.forEach(btn => btn.addEventListener("click", () => {
      main.src = btn.getAttribute("data-gal-thumb");
      thumbs.forEach(b => b.classList.toggle("is-active", b === btn));
    }));
    work.querySelector("[data-gal-open]").addEventListener("click", () => {
      const list = thumbs.length ? thumbs.map(b => b.getAttribute("data-gal-thumb")) : [main.getAttribute("src")];
      photos = list.map(src => ({ src, alt: main.alt }));
      show(Math.max(0, list.indexOf(main.getAttribute("src"))));
      box.showModal();
    });
  });

  box.querySelectorAll("[data-gal-step]").forEach(btn =>
    btn.addEventListener("click", () => show(index + Number(btn.getAttribute("data-gal-step")))));
  box.querySelector("[data-gal-close]").addEventListener("click", () => box.close());
  box.addEventListener("click", (e) => { if (e.target === box) box.close(); });
  box.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") show(index + 1);
    if (e.key === "ArrowLeft") show(index - 1);
  });
});

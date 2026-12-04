// ELEMENT by Lilly — comportements globaux (nav, langue, PWA)

document.addEventListener("DOMContentLoaded", () => {
  // Menu mobile
  const navToggle = document.querySelector(".nav-toggle");
  const mobileNav = document.querySelector(".mobile-nav");
  const mobileNavClose = document.querySelector(".mobile-nav-close");
  if (navToggle && mobileNav) {
    navToggle.addEventListener("click", () => mobileNav.classList.add("open"));
    if (mobileNavClose) mobileNavClose.addEventListener("click", () => mobileNav.classList.remove("open"));
    mobileNav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => mobileNav.classList.remove("open")));
  }

  // Selecteur de langue
  document.querySelectorAll(".lang-switch").forEach(switchEl => {
    const current = switchEl.querySelector(".lang-current");
    current.addEventListener("click", (e) => {
      e.stopPropagation();
      document.querySelectorAll(".lang-switch").forEach(s => { if (s !== switchEl) s.classList.remove("open"); });
      switchEl.classList.toggle("open");
    });
    switchEl.querySelectorAll("[data-lang-option]").forEach(btn => {
      btn.addEventListener("click", () => {
        setLang(btn.getAttribute("data-lang-option"));
        switchEl.classList.remove("open");
      });
    });
  });
  document.addEventListener("click", () => {
    document.querySelectorAll(".lang-switch.open").forEach(s => s.classList.remove("open"));
  });

  // Annee footer
  document.querySelectorAll("[data-year]").forEach(el => { el.textContent = new Date().getFullYear(); });

  // Apparition douce des sections au defilement
  const revealEls = document.querySelectorAll(".reveal");
  if (revealEls.length) {
    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.15, rootMargin: "0px 0px -60px 0px" });
      revealEls.forEach(el => io.observe(el));
    } else {
      revealEls.forEach(el => el.classList.add("in-view"));
    }
  }

  // Video de "Notre histoire" : boutons de lecture
  const storyVideo = document.querySelector("[data-story-video]");
  if (storyVideo) {
    const frame = storyVideo.closest(".story-video-frame");
    document.querySelectorAll("[data-story-play]").forEach(btn => btn.addEventListener("click", () => {
      storyVideo.play();
      frame.scrollIntoView({ behavior: "smooth", block: "center" });
    }));
    // Les commandes n'apparaissent qu'une fois la video lancee : l'apercu reste epure
    storyVideo.addEventListener("click", () => { if (!storyVideo.controls) storyVideo.play(); });
    storyVideo.addEventListener("play", () => {
      storyVideo.controls = true;
      frame.classList.add("is-playing");
    });
    storyVideo.addEventListener("ended", () => frame.classList.remove("is-playing"));
  }

  // Bandeau discret : la boutique est une demonstration (paiements simules)
  const siteHeader = document.querySelector(".site-header");
  if (siteHeader && typeof SHOP !== "undefined" && SHOP.demo) {
    const ribbon = document.createElement("div");
    ribbon.className = "demo-ribbon";
    ribbon.setAttribute("data-i18n", "demo.ribbon");
    ribbon.textContent = t("demo.ribbon");
    siteHeader.before(ribbon);
  }

  // Petit message d'information sur les cookies (aucun cookie de suivi : simple information, affichee une seule fois)
  let noticeSeen = false;
  try { noticeSeen = localStorage.getItem("ebl_cookie_notice") === "ok"; } catch(e){}
  if (!noticeSeen && !/qrcode\.html$/.test(location.pathname)) {
    const notice = document.createElement("div");
    notice.className = "cookie-notice";
    notice.setAttribute("role", "region");
    notice.setAttribute("aria-label", "Cookies");
    notice.innerHTML = '<p><span data-cookie-text></span> <a href="mentions-legales.html" data-cookie-more></a></p><button type="button" class="btn btn-primary" data-cookie-ok></button>';
    const fill = () => {
      notice.querySelector("[data-cookie-text]").textContent = t("cookie.text");
      notice.querySelector("[data-cookie-more]").textContent = t("cookie.more");
      notice.querySelector("[data-cookie-ok]").textContent = t("cookie.ok");
    };
    fill();
    document.addEventListener("langchange", fill);
    notice.querySelector("[data-cookie-ok]").addEventListener("click", () => {
      try { localStorage.setItem("ebl_cookie_notice", "ok"); } catch(e){}
      notice.classList.add("is-hidden");
      setTimeout(() => notice.remove(), 300);
    });
    document.body.appendChild(notice);
    requestAnimationFrame(() => notice.classList.add("is-visible"));
  }

  // Enregistrement du service worker (PWA)
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("sw.js").catch(() => {});
    });
  }
});

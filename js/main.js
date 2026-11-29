/* Entremasas Grill Urbano — comportamiento del sitio (JS puro) */
const CONFIG = {
  nombre: "Entremasas Grill Urbano",
  telefono: "+56322548572",          // formato internacional, sin espacios (por confirmar con el local)
  telefonoVisible: "+56 32 254 8572",
  whatsapp: "56950918184",           // número publicado en Instagram para pedidos al por mayor. Confirmar si también recibe reservas; si no, dejar "" y se reserva por teléfono.
  mensajeReserva: "Hola! Quiero reservar una mesa en Entremasas Reñaca. Somos __ personas, el día __ a las __ hrs.",
  links: {
    instagram: "https://www.instagram.com/entremasas_grill_urbano/",
    facebook: "https://www.facebook.com/EntremasasGrillUrbano",
    uberEats: "https://www.ubereats.com/cl/store/entremasas/umwUUnPiUy2qWusgeESkIg",
    pedidosYa: "https://www.pedidosya.cl/restaurantes/vina-del-mar/entre-masasrenaca-b5250e32-4027-4ebe-aad5-d0dec501f357-menu",
    rappi: "https://rappi.app.link/Entremasas",
    tripadvisor: "https://www.tripadvisor.cl/UserReviewEdit-g2546917-d6434231-Entre_Masas_Renaca-Renaca_Vina_del_Mar_Valparaiso_Region.html",
    cartaAntigua: "https://entremasas2.webnode.es/"
  }
};

(function () {
  "use strict";
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Reserva: WhatsApp o teléfono según CONFIG ---------- */
  function setupReserva() {
    const wa = String(CONFIG.whatsapp || "").replace(/\D/g, "");
    const href = wa
      ? "https://wa.me/" + wa + "?text=" + encodeURIComponent(CONFIG.mensajeReserva)
      : "tel:" + CONFIG.telefono;
    $$("[data-reserva]").forEach((a) => {
      a.setAttribute("href", href);
      if (wa) {
        a.setAttribute("target", "_blank");
        a.setAttribute("rel", "noopener");
      } else {
        a.removeAttribute("target");
        a.removeAttribute("rel");
      }
    });
    $$("[data-tel]").forEach((a) => {
      a.setAttribute("href", "tel:" + CONFIG.telefono);
      a.textContent = CONFIG.telefonoVisible;
    });
    const label = wa ? "Reservar por WhatsApp" : "Reservar llamando al " + CONFIG.telefonoVisible;
    $$(".float-reserva").forEach((a) => a.setAttribute("aria-label", label));
  }

  /* ---------- Formato de precios CLP ---------- */
  const clp = (n) => "$" + String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  function priceHTML(p) {
    if (Array.isArray(p)) {
      return clp(p[0]) + ' <span class="xl">· XL ' + clp(p[1]) + "</span>";
    }
    return typeof p === "number" ? clp(p) : "";
  }
  const esc = (s) =>
    String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const norm = (s) => String(s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

  /* ---------- Carta interactiva ---------- */
  function setupMenu() {
    const data = window.MENU;
    const tabsEl = $("#menu-tabs");
    const panel = $("#menu-panel");
    const input = $("#menu-q");
    if (!Array.isArray(data) || !tabsEl || !panel) return;

    let active = data[0].id;
    const noscript = $("noscript", panel);
    if (noscript) noscript.remove();

    tabsEl.innerHTML = data
      .map(
        (c) =>
          '<button class="menu-tab" role="tab" type="button" id="tab-' + esc(c.id) + '" data-id="' + esc(c.id) +
          '" aria-selected="false" aria-controls="menu-panel" tabindex="-1">' + esc(c.nombre) + "</button>"
      )
      .join("");

    const itemHTML = (it) =>
      '<li class="menu-item"><div class="mi-row"><span class="mi-name">' + esc(it.n) +
      (it.tag ? '<span class="pill">' + esc(it.tag) + "</span>" : "") +
      '</span><span class="mi-dots" aria-hidden="true"></span><span class="mi-price">' + priceHTML(it.p) + "</span></div>" +
      (it.d ? '<p class="mi-desc">' + esc(it.d) + "</p>" : "") + "</li>";

    const groupHTML = (g) =>
      '<section class="menu-group"><h3>' + esc(g.titulo) + "</h3><ul>" + g.items.map(itemHTML).join("") + "</ul></section>";

    function setTabs(id) {
      $$(".menu-tab", tabsEl).forEach((b) => {
        const on = b.dataset.id === id;
        b.setAttribute("aria-selected", on ? "true" : "false");
        b.tabIndex = on ? 0 : -1;
      });
    }

    function renderCategory(id) {
      const c = data.find((x) => x.id === id) || data[0];
      active = c.id;
      setTabs(active);
      panel.setAttribute("aria-labelledby", "tab-" + active);
      panel.innerHTML =
        '<h3 class="menu-cat-title">' + esc(c.nombre) + "</h3>" +
        (c.intro ? '<p class="menu-intro">' + esc(c.intro) + "</p>" : "") +
        '<div class="menu-groups">' + c.grupos.map(groupHTML).join("") + "</div>";
    }

    function renderSearch(q) {
      const terms = norm(q).split(/\s+/).filter(Boolean);
      let total = 0;
      let html = "";
      data.forEach((c) => {
        const groups = [];
        c.grupos.forEach((g) => {
          const items = g.items.filter((it) => {
            const hay = norm([it.n, it.d, it.tag, g.titulo, c.nombre].join(" "));
            return terms.every((t) => hay.includes(t));
          });
          if (items.length) {
            total += items.length;
            groups.push({ titulo: g.titulo, items });
          }
        });
        if (groups.length) {
          html += '<section class="menu-cat"><h3 class="menu-cat-title">' + esc(c.nombre) +
            '</h3><div class="menu-groups">' + groups.map(groupHTML).join("") + "</div></section>";
        }
      });
      setTabs(null);
      panel.removeAttribute("aria-labelledby");
      panel.setAttribute("aria-label", "Resultados de la búsqueda");
      panel.innerHTML = total
        ? '<p class="menu-count">' + total + (total === 1 ? " resultado" : " resultados") + " para «" + esc(q.trim()) + "»</p>" + html
        : '<p class="menu-empty">No encontramos «' + esc(q.trim()) + "» en la carta. Prueba con otra palabra, por ejemplo «queso», «gin» o «salmón».</p>";
    }

    tabsEl.addEventListener("click", (e) => {
      const b = e.target.closest(".menu-tab");
      if (!b) return;
      input.value = "";
      renderCategory(b.dataset.id);
      scrollToMenuTop();
    });

    // Navegación con flechas, Inicio y Fin
    tabsEl.addEventListener("keydown", (e) => {
      const tabs = $$(".menu-tab", tabsEl);
      let i = tabs.indexOf(document.activeElement);
      if (i < 0) return;
      if (e.key === "ArrowRight") i = (i + 1) % tabs.length;
      else if (e.key === "ArrowLeft") i = (i - 1 + tabs.length) % tabs.length;
      else if (e.key === "Home") i = 0;
      else if (e.key === "End") i = tabs.length - 1;
      else return;
      e.preventDefault();
      tabs[i].focus();
      tabs[i].click();
    });

    let timer;
    input.addEventListener("input", () => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        const q = input.value;
        if (q.trim().length === 0) renderCategory(active);
        else renderSearch(q);
      }, 120);
    });
    input.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && input.value) {
        input.value = "";
        renderCategory(active);
      }
    });

    function scrollToMenuTop() {
      const bar = $("#menu-bar");
      const top = bar.getBoundingClientRect().top;
      const hh = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--hh")) || 64;
      // Si el usuario ya está dentro de la carta, volver al inicio del panel
      if (top <= hh + 2) {
        const y = window.scrollY + panel.getBoundingClientRect().top - hh - bar.offsetHeight - 16;
        window.scrollTo({ top: y, behavior: reduceMotion ? "auto" : "smooth" });
      }
    }

    renderCategory(active);
  }

  /* ---------- Header, menú móvil, botón flotante ---------- */
  function setupChrome() {
    const header = $(".site-header");
    const toggle = $(".nav-toggle");
    const nav = $("#main-nav");
    const hero = $(".hero");
    const fab = $(".float-reserva");

    const onScroll = () => {
      header.classList.toggle("is-scrolled", window.scrollY > 24);
      const limit = hero ? hero.offsetHeight - 120 : 400;
      if (fab) fab.classList.toggle("is-visible", window.scrollY > limit);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    onScroll();

    function closeNav(returnFocus) {
      header.classList.remove("nav-open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Abrir menú");
      if (returnFocus) toggle.focus();
    }
    toggle.addEventListener("click", () => {
      const open = header.classList.toggle("nav-open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
    });
    nav.addEventListener("click", (e) => {
      if (e.target.closest("a")) closeNav(false);
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && header.classList.contains("nav-open")) closeNav(true);
    });
    window.matchMedia("(min-width: 960px)").addEventListener("change", (m) => {
      if (m.matches) closeNav(false);
    });
  }

  /* ---------- Reveal al hacer scroll ---------- */
  function setupReveal() {
    const els = $$(".reveal");
    if (!("IntersectionObserver" in window) || reduceMotion) {
      els.forEach((el) => el.classList.add("is-in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add("is-in");
            io.unobserve(en.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );
    els.forEach((el) => io.observe(el));
  }

  function init() {
    setupReserva();
    setupMenu();
    setupChrome();
    setupReveal();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();

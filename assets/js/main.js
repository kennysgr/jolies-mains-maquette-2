/* ==========================================================================
   JOLIES MAINS — Script commun à toutes les pages
   - En-tête, menu plein écran et pied de page (générés ici une seule fois
     pour tout le site : modifier la navigation se fait dans NAV ci-dessous)
   - Animations d'apparition, modales, notifications, validation de formulaires
   ========================================================================== */
(function () {
  "use strict";
  var JM = window.JM = window.JM || {};
  var doc = document;
  var root = doc.documentElement;

  /* ------------------------------------------------------------------ */
  /* Icônes (SVG en ligne)                                              */
  /* ------------------------------------------------------------------ */
  var ICONS = {
    arrow: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.2" aria-hidden="true"><path d="M1 8h13M9.5 3.5 14 8l-4.5 4.5"/></svg>',
    arrowLeft: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.2" aria-hidden="true"><path d="M15 8H2M6.5 3.5 2 8l4.5 4.5"/></svg>',
    external: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.2" aria-hidden="true"><path d="M6 2.5H2.5v11h11V10M9 2.5h4.5V7M13.5 2.5 7 9"/></svg>',
    close: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.2" aria-hidden="true"><path d="m2 2 12 12M14 2 2 14"/></svg>',
    clock: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.1" aria-hidden="true"><circle cx="8" cy="8" r="6.5"/><path d="M8 4.5V8l2.5 1.5"/></svg>',
    info: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.2" aria-hidden="true"><circle cx="10" cy="10" r="8.5"/><path d="M10 9v5M10 6.2v.1"/></svg>',
    check: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="m3 8.5 3 3 7-7"/></svg>',
    play: '<svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M4 2.5v11l9-5.5z"/></svg>',
    instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.4" cy="6.6" r="0.6" fill="currentColor"/></svg>',
    bag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true"><path d="M5 8h14l-1 13H6L5 8Z"/><path d="M9 10V6a3 3 0 0 1 6 0v4"/></svg>',
    lock: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.2" aria-hidden="true"><rect x="3" y="7" width="10" height="7.5" rx="1"/><path d="M5.5 7V5a2.5 2.5 0 0 1 5 0v2"/></svg>',
    phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true"><path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2Z"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="1"/><path d="m3 6 9 7 9-7"/></svg>',
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true"><path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21Z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
    sparkle: '<svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M8 0c.4 4.2 3.8 7.6 8 8-4.2.4-7.6 3.8-8 8-.4-4.2-3.8-7.6-8-8 4.2-.4 7.6-3.8 8-8Z"/></svg>'
  };
  JM.icon = function (name) { return ICONS[name] || ""; };

  /* Monogramme : forme amande + initiales */
  JM.monogram = function (cls) {
    return '<svg class="' + (cls || "") + '" viewBox="0 0 40 56" fill="none" aria-hidden="true">' +
      '<path d="M20 1.5C32.5 10 38.6 25.5 37 39.5 35.8 49.6 28.8 54.5 20 54.5S4.2 49.6 3 39.5C1.4 25.5 7.5 10 20 1.5Z" stroke="currentColor" stroke-width="1"/>' +
      '<text x="20" y="38" text-anchor="middle" font-family="Bodoni Moda, Didot, serif" font-style="italic" font-size="15" fill="currentColor">JM</text></svg>';
  };

  /* Échappement HTML pour les contenus injectés */
  JM.esc = function (s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  };

  /* Lien externe (nouvel onglet) */
  JM.ext = function (url, label, cls, aria) {
    return '<a class="' + (cls || "") + '" href="' + JM.esc(url) + '" target="_blank" rel="noopener"' +
      (aria ? ' aria-label="' + JM.esc(aria) + '"' : "") + '>' + label + '</a>';
  };

  /* ------------------------------------------------------------------ */
  /* Navigation                                                         */
  /* ------------------------------------------------------------------ */
  var NAV = [
    { id: "accueil", label: "Accueil", href: "index.html" },
    { id: "prestations", label: "Prestations et tarifs", href: "prestations.html" },
    { id: "galerie", label: "Galerie", href: "galerie.html" },
    { id: "formations", label: "Formations", href: "formations.html" },
    { id: "coaching", label: "Coaching privé", href: "coaching.html" },
    { id: "maison", label: "L'Institut", href: "maison.html" },
    { id: "faq", label: "FAQ", href: "faq.html" },
    { id: "contact", label: "Contact", href: "contact.html" },
    { id: "boutique", label: "Boutique digitale", href: "boutique.html" }
  ];  var page = doc.body.getAttribute("data-page") || "";
  var tone = doc.body.getAttribute("data-header") || "dark";
  var S = JM.site;

  function current(id) { return id === page || (page === "formation" && id === "formations") || (page === "espace" && id === "boutique") ? ' aria-current="page"' : ""; }

  /* Barre principale : les rubriques essentielles, en mots simples */
  var BAR = [
    { id: "prestations", label: "Prestations et tarifs", href: "prestations.html" },
    { id: "galerie", label: "Galerie", href: "galerie.html" },
    { id: "formations", label: "Formations", href: "formations.html" },
    { id: "coaching", label: "Coaching privé", href: "coaching.html" },
    { id: "maison", label: "L'Institut", href: "maison.html" },
    { id: "faq", label: "FAQ", href: "faq.html" },
    { id: "contact", label: "Contact", href: "contact.html" }
  ];
  function renderHeader() {
    var mount = doc.getElementById("site-header");
    if (!mount) return;
    var links = BAR.map(function (n) {
      return '<li><a class="nav-bar__link" href="' + n.href + '"' + current(n.id) + '>' + n.label + '</a></li>';
    }).join("");
    mount.outerHTML =
      '<header class="site-header" id="site-header" data-tone="' + tone + '">' +
        '<div class="container site-header__inner">' +
          '<a class="logo logo--mark" href="index.html" aria-label="Jolies Mains Institut — retour à l\'accueil">' +
            '<span class="logo-mark" aria-hidden="true"></span>' +
          '</a>' +
          '<nav class="nav-bar" aria-label="Rubriques principales"><ul>' + links + '</ul></nav>' +
          '<div class="header-actions">' +
            '<a class="btn btn--sm header-cta" href="' + S.square.accueil + '" target="_blank" rel="noopener" aria-label="Réserver un rendez-vous sur Square (nouvel onglet)">' +
              '<span class="header-cta__label">Réserver<span class="header-cta__more"> sur Square</span></span>' +
            '</a>' +
            '<button class="menu-toggle" type="button" aria-expanded="false" aria-controls="menu" id="menu-open">' +
              '<span class="menu-toggle__label">Menu</span><span class="menu-toggle__icon" aria-hidden="true"></span>' +
              '<span class="sr-only">Ouvrir le menu complet</span>' +
            '</button>' +
          '</div>' +
        '</div>' +
      '</header>';
  }

  function renderMenu() {
    var items = NAV.map(function (n, i) {
      return '<li class="menu__item"><a class="menu__link" href="' + n.href + '"' + current(n.id) +
        ' style="transition-delay:' + (0.18 + i * 0.05).toFixed(2) + 's"><span>' + String(i + 1).padStart(2, "0") +
        '</span><span class="menu__label">' + n.label + '</span></a></li>';
    }).join("");
    var el = doc.createElement("div");
    el.className = "menu";
    el.id = "menu";
    el.setAttribute("role", "dialog");
    el.setAttribute("aria-modal", "true");
    el.setAttribute("aria-label", "Menu principal");
    el.innerHTML =
      '<div class="menu__scrim" data-menu-close aria-hidden="true"></div>' +
      '<div class="menu__panel">' +
      '<div class="container menu__top">' +
        '<a class="logo logo--mark" href="index.html" aria-label="Jolies Mains Institut — accueil"><span class="logo-mark" aria-hidden="true"></span></a>' +
        '<span></span>' +
        '<button class="menu__close" type="button" id="menu-close">' + JM.icon("close") + '<span>Fermer</span></button>' +
      '</div>' +
      '<div class="container menu__body">' +
        '<nav aria-label="Menu complet"><ul class="menu__list">' + items + '</ul></nav>' +
        '<div class="menu__aside">' +
          '<div class="menu__info">' +
            '<p>' + S.adresse.rue + ', ' + S.adresse.codePostal + ' ' + S.adresse.ville + '</p>' +
            '<p><a href="' + S.telephoneLien + '">' + S.telephone + '</a></p>' +
            '<p><a href="mailto:' + S.email + '">' + S.email + '</a></p>' +
          '</div>' +
          '<a class="btn btn--bordeaux" href="' + S.square.accueil + '" target="_blank" rel="noopener" aria-label="Réserver sur Square (nouvel onglet)">Réserver sur Square ' + JM.icon("external") + '</a>' +
        '</div>' +
      '</div>' +
      '<div class="container menu__bottom">' +
        JM.ext(S.instagram.url, "Instagram " + S.instagram.compte) +
        '<a href="maquette.html">Notes de maquette</a>' +
      '</div>' +
      '</div>';
    doc.body.appendChild(el);
  }

  function renderFooter() {
    var mount = doc.getElementById("site-footer");
    if (!mount) return;
    var hours = S.horaires.map(function (h) { return "<dt>" + h.jour + "</dt><dd>" + h.heures + "</dd>"; }).join("");
    mount.outerHTML =
      '<footer class="site-footer">' +
        '<div class="container footer-v2">' +
          '<p class="footer-v3__logo" role="img" aria-label="Jolies Mains Institut"><span class="relief" data-relief="logo" aria-hidden="true"></span></p>' +
          '<div class="footer-v2__rule" aria-hidden="true"><span></span>' + JM.monogram("footer-v2__mark") + '<span></span></div>' +
          '<div class="footer-v2__grid">' +
            '<div class="footer-v2__intro">' +
              '<h2 class="footer__title">Institut Jolies Mains</h2>' +
              '<p>Institut d\'onglerie et de formation à Rennes : poses, nail art, formations de groupe et coaching privé.</p>' +
              '<div class="btn-row">' +
                '<a class="btn btn--bordeaux btn--sm" href="' + S.square.accueil + '" target="_blank" rel="noopener" aria-label="Réserver sur Square (nouvel onglet)">Réserver sur Square ' + JM.icon("external") + '</a>' +
                JM.ext(S.instagram.url, JM.icon("instagram") + '<span>' + S.instagram.compte + '</span>', "footer-v2__insta", "Instagram " + S.instagram.compte + " (nouvel onglet)") +
              '</div>' +
            '</div>' +
            '<div><h2 class="footer__title">L\'institut</h2><ul class="footer__list">' +
              '<li><a href="prestations.html">Prestations et tarifs</a></li><li><a href="galerie.html">Galerie</a></li>' +
              '<li><a href="maison.html">L\'institut</a></li><li><a href="maison.html#fondatrice">La fondatrice</a></li><li><a href="faq.html">Questions fréquentes</a></li>' +
              '<li>' + JM.ext(S.square.carteCadeau, "Carte cadeau") + '</li>' +
            '</ul></div>' +
            '<div><h2 class="footer__title">Se former</h2><ul class="footer__list">' +
              '<li><a href="formations.html">Formations de groupe</a></li><li><a href="coaching.html">Coaching privé</a></li>' +
              '<li><a href="boutique.html">Boutique digitale</a></li><li><a href="espace-eleve.html">Espace élève</a></li>' +
            '</ul></div>' +
            '<div><h2 class="footer__title">Contact</h2><ul class="footer__list">' +
              '<li>' + S.adresse.rue + '<br>' + S.adresse.codePostal + ' ' + S.adresse.ville + '</li>' +
              '<li>' + JM.ext(S.adresse.itineraire, "Itinéraire") + '</li>' +
              '<li><a href="' + S.telephoneLien + '">' + S.telephone + '</a></li>' +
              '<li><a href="mailto:' + S.email + '">' + S.email + '</a></li>' +
            '</ul></div>' +
            '<div><h2 class="footer__title">Horaires</h2><dl class="footer__hours">' + hours + '</dl></div>' +
          '</div>' +
          '<div class="footer__legal">' +
            '<span>© ' + new Date().getFullYear() + ' Institut Jolies Mains · Maquette de démonstration, site non définitif</span>' +
            '<span class="footer__legal-links"><a href="mentions-legales.html">Mentions légales</a><a href="maquette.html">Notes de maquette</a><a href="contact.html">Contact</a></span>' +
          '</div>' +
        '</div>' +
      '</footer>';
  }

  function renderDemoPill() {
    try { if (sessionStorage.getItem("jm-pill-closed")) return; } catch (e) { /* stockage indisponible */ }
    var el = doc.createElement("div");
    el.className = "demo-pill";
    el.setAttribute("role", "note");
    el.innerHTML = '<a href="maquette.html"><span class="demo-pill__dot" aria-hidden="true"></span>Maquette de démonstration</a>' +
      '<button class="demo-pill__close" type="button" aria-label="Masquer ce badge">' + JM.icon("close") + '</button>';
    el.querySelector("button").addEventListener("click", function () {
      el.remove();
      try { sessionStorage.setItem("jm-pill-closed", "1"); } catch (e) { /* ignore */ }
    });
    doc.body.appendChild(el);
  }

  /* ------------------------------------------------------------------ */
  /* Comportements de l'en-tête et du menu                              */
  /* ------------------------------------------------------------------ */
  function initHeader() {
    var header = doc.getElementById("site-header");
    if (!header) return;
    var lastY = window.scrollY;
    var ticking = false;
    function update() {
      var y = window.scrollY;
      var solidAt = tone === "light" ? Math.min(window.innerHeight * 0.6, 420) : 24;
      header.classList.toggle("is-solid", y > solidAt);
      var hide = false; /* V2 : l'en-tête reste visible pour garder « Réserver » à portée */
      header.classList.toggle("is-hidden", hide);
      doc.body.classList.toggle("header-visible", !hide && y > 0);
      doc.body.classList.toggle("has-scrolled", y > 160);
      lastY = y;
      ticking = false;
    }
    window.addEventListener("scroll", function () {
      if (!ticking) { window.requestAnimationFrame(update); ticking = true; }
    }, { passive: true });
    update();
  }

  function initMenu() {
    var menu = doc.getElementById("menu");
    var openBtn = doc.getElementById("menu-open");
    var closeBtn = doc.getElementById("menu-close");
    if (!menu || !openBtn) return;
    var release;
    function open() {
      menu.classList.add("is-open");
      openBtn.setAttribute("aria-expanded", "true");
      lockScroll(true);
      release = trapFocus(menu);
      setTimeout(function () { closeBtn.focus(); }, 60);
    }
    function close() {
      menu.classList.remove("is-open");
      openBtn.setAttribute("aria-expanded", "false");
      lockScroll(false);
      if (release) release();
      openBtn.focus();
    }
    openBtn.addEventListener("click", open);
    closeBtn.addEventListener("click", close);
    menu.querySelectorAll("[data-menu-close]").forEach(function (b) { b.addEventListener("click", close); });
    menu.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });
    menu.querySelectorAll("a[href]").forEach(function (a) {
      a.addEventListener("click", function () {
        if (a.getAttribute("target") === "_blank") return;
        // Lien vers la page courante : simplement refermer le menu
        if (a.getAttribute("aria-current") === "page") { close(); }
      });
    });
  }

  /* ------------------------------------------------------------------ */
  /* Utilitaires d'interface                                            */
  /* ------------------------------------------------------------------ */
  var lockCount = 0;
  function lockScroll(on) {
    lockCount = Math.max(0, lockCount + (on ? 1 : -1));
    doc.body.classList.toggle("is-locked", lockCount > 0);
  }
  JM.lockScroll = lockScroll;

  var FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), video[controls], [tabindex]:not([tabindex="-1"])';
  function trapFocus(container) {
    function onKey(e) {
      if (e.key !== "Tab") return;
      var els = Array.prototype.filter.call(container.querySelectorAll(FOCUSABLE), function (el) {
        return el.offsetParent !== null || el === doc.activeElement;
      });
      if (!els.length) return;
      var first = els[0], last = els[els.length - 1];
      if (e.shiftKey && doc.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && doc.activeElement === last) { e.preventDefault(); first.focus(); }
    }
    container.addEventListener("keydown", onKey);
    return function () { container.removeEventListener("keydown", onKey); };
  }
  JM.trapFocus = trapFocus;

  /* Modales : JM.modal.open(id) / JM.modal.close(id) */
  JM.modal = (function () {
    var stack = [];
    function open(id) {
      var m = typeof id === "string" ? doc.getElementById(id) : id;
      if (!m || m.classList.contains("is-open")) return;
      var entry = { el: m, opener: doc.activeElement, release: trapFocus(m) };
      stack.push(entry);
      m.classList.add("is-open");
      m.setAttribute("aria-hidden", "false");
      lockScroll(true);
      setTimeout(function () {
        var target = m.querySelector("[data-autofocus]") || m.querySelector(".modal__close, .drawer__close") || m;
        target.focus();
      }, 80);
    }
    function close(id) {
      var m = typeof id === "string" ? doc.getElementById(id) : id;
      if (!m) { var last = stack[stack.length - 1]; if (!last) return; m = last.el; }
      var idx = -1;
      stack.forEach(function (s, i) { if (s.el === m) idx = i; });
      if (idx === -1) return;
      var entry = stack.splice(idx, 1)[0];
      m.classList.remove("is-open");
      m.setAttribute("aria-hidden", "true");
      entry.release();
      lockScroll(false);
      m.querySelectorAll("video").forEach(function (v) { v.pause(); });
      if (entry.opener && entry.opener.focus) entry.opener.focus();
      m.dispatchEvent(new CustomEvent("jm:closed"));
    }
    doc.addEventListener("click", function (e) {
      var opener = e.target.closest("[data-open]");
      if (opener) { e.preventDefault(); open(opener.getAttribute("data-open")); return; }
      var closer = e.target.closest("[data-close]");
      if (closer) { e.preventDefault(); close(closer.closest(".modal, .drawer")); }
    });
    doc.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && stack.length) { close(stack[stack.length - 1].el); }
    });
    return { open: open, close: close };
  })();

  /* Notification brève */
  JM.toast = function (msg) {
    var t = doc.querySelector(".toast");
    if (!t) {
      t = doc.createElement("div");
      t.className = "toast";
      t.setAttribute("role", "status");
      t.setAttribute("aria-live", "polite");
      doc.body.appendChild(t);
    }
    t.innerHTML = JM.icon("check") + "<span>" + JM.esc(msg) + "</span>";
    t.classList.add("is-visible");
    clearTimeout(t._timer);
    t._timer = setTimeout(function () { t.classList.remove("is-visible"); }, 3200);
  };

  /* Validation de formulaire (champs [required], e-mail, téléphone) */
  JM.validate = function (scope) {
    var ok = true, firstBad = null;
    scope.querySelectorAll(".field, .field-group").forEach(function (f) {
      f.classList.remove("has-error");
      var err = f.querySelector(".field__error");
      if (err) err.textContent = "";
    });
    scope.querySelectorAll("[required], [data-required-group]").forEach(function (input) {
      var field = input.closest(".field, .field-group");
      var msg = "";
      if (input.hasAttribute("data-required-group")) {
        if (!input.querySelector("input:checked")) msg = input.getAttribute("data-msg") || "Veuillez faire un choix.";
      } else if (input.type === "checkbox") {
        if (!input.checked) msg = input.getAttribute("data-msg") || "Ce champ est obligatoire.";
      } else if (input.type === "radio") {
        var name = input.name;
        if (!scope.querySelector('input[name="' + name + '"]:checked')) msg = "Veuillez faire un choix.";
      } else {
        var v = (input.value || "").trim();
        if (!v) msg = input.getAttribute("data-msg") || "Ce champ est obligatoire.";
        else if (input.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) msg = "Adresse e-mail invalide.";
        else if (input.type === "tel" && v.replace(/[^\d+]/g, "").length < 10) msg = "Numéro de téléphone incomplet.";
        else if (input.hasAttribute("data-digits") && v.replace(/\D/g, "").length < +input.getAttribute("data-digits")) msg = input.getAttribute("data-msg-format") || "Format incomplet.";
      }
      if (msg) {
        ok = false;
        if (field) {
          field.classList.add("has-error");
          var err = field.querySelector(".field__error");
          if (err && !err.textContent) err.textContent = msg;
        }
        if (!firstBad) firstBad = input.hasAttribute("data-required-group") ? input.querySelector("input") : input;
      }
    });
    if (firstBad) firstBad.focus();
    return ok;
  };
  /* Efface l'erreur d'un champ dès qu'il est modifié */
  doc.addEventListener("input", function (e) {
    var f = e.target.closest && e.target.closest(".has-error");
    if (f) { f.classList.remove("has-error"); var err = f.querySelector(".field__error"); if (err) err.textContent = ""; }
  });
  doc.addEventListener("change", function (e) {
    var f = e.target.closest && e.target.closest(".has-error");
    if (f) { f.classList.remove("has-error"); var err = f.querySelector(".field__error"); if (err) err.textContent = ""; }
  });

  /* Apparitions au défilement */
  JM.reveal = function (scope) {
    var els = (scope || doc).querySelectorAll("[data-reveal]:not(.is-visible), .bigletter:not(.is-visible)");
    if (!("IntersectionObserver" in window)) { els.forEach(function (el) { el.classList.add("is-visible"); }); return; }
    var io = JM._io || (JM._io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("is-visible"); JM._io.unobserve(en.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }));
    els.forEach(function (el) { io.observe(el); });
  };
  /* Filet de sécurité : si une apparition ne se déclenche pas (défilement très rapide,
     navigateur ancien), le contenu devient visible dès qu'il entre dans l'écran. */
  function revealCheck() {
    var vh = window.innerHeight;
    doc.querySelectorAll("[data-reveal]:not(.is-visible), .bigletter:not(.is-visible)").forEach(function (el) {
      var r = el.getBoundingClientRect();
      if (r.top < vh * 0.98 && r.bottom > 0) el.classList.add("is-visible");
    });
  }
  var rcT = null;
  window.addEventListener("scroll", function () { if (!rcT) rcT = setTimeout(function () { rcT = null; revealCheck(); }, 120); }, { passive: true });
  window.addEventListener("load", function () { setTimeout(revealCheck, 300); });
  JM.revealCheck = revealCheck;
  /* Lettres géantes : légère profondeur au défilement (désactivée si animations réduites) */
  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    var lt = false;
    var paintLetters = function () {
      lt = false;
      var vh = window.innerHeight;
      doc.querySelectorAll(".bigletter.is-visible").forEach(function (el) {
        var r = el.parentNode.getBoundingClientRect();
        if (r.bottom < -200 || r.top > vh + 200) return;
        el.style.setProperty("--py", ((r.top + r.height / 2 - vh / 2) * -0.12).toFixed(1) + "px");
      });
    };
    window.addEventListener("scroll", function () { if (!lt) { lt = true; requestAnimationFrame(paintLetters); } }, { passive: true });
  }

  /* Helpers de rendu partagés */
  JM.placeholder = function (title, text, cls) {
    return '<div class="placeholder ' + (cls || "") + '"><div class="placeholder__inner">' + JM.monogram("placeholder__mark") +
      '<p class="placeholder__title">' + title + '</p><p class="placeholder__text">' + (text || "Emplacement réservé") + '</p></div></div>';
  };
  JM.img = function (name, alt, opts) {
    opts = opts || {};
    var file = "assets/img/realisations/" + name + (opts.small ? "-sm" : "") + ".webp";
    return '<img src="' + file + '" alt="' + JM.esc(alt || "") + '"' + (opts.eager ? "" : ' loading="lazy"') + ' decoding="async">';
  };

  /* Lettres géantes du logo dans les fonds (pages intérieures) :
     un cadrage différent d'une section à l'autre */
  var PAGE_LETTER = { prestations: "S", galerie: "J", formations: "A", formation: "E", coaching: "N", maison: "M", faq: "O", contact: "L", boutique: "I", espace: "I", mentions: "E", maquette: "O", erreur: "O" };
  var CYCLE = ["O", "M", "J", "S", "A", "N"];
  function addLetter(section, L) {
    if (!section || section.querySelector(":scope > .bigletter")) return;
    section.classList.add("has-letter");
    var sp = doc.createElement("span");
    sp.className = "bigletter bigletter--" + L;
    sp.setAttribute("data-relief", "big");
    sp.setAttribute("data-letter", L);
    sp.setAttribute("aria-hidden", "true");
    section.insertBefore(sp, section.firstChild);
  }
  function decorateLetters() {
    if (page === "accueil") return; /* l'accueil place ses lettres dans le HTML */
    var hero = doc.querySelector("main .page-hero");
    var first = PAGE_LETTER[page] || "O";
    if (hero) addLetter(hero, first);
    var secs = doc.querySelectorAll("main > section:not(.page-hero), main > div > section");
    var k = CYCLE.indexOf(first) + 1;
    secs.forEach(function (sec, i) {
      if (i % 3 !== 1) return;
      var L = CYCLE[k++ % CYCLE.length];
      if (L === first) L = CYCLE[k++ % CYCLE.length];
      addLetter(sec, L);
    });
  }

  /* Cadre photo en verre : rebords givrés (la photo floutée), centre net */
  JM.gframe = function (src, alt, opts) {
    opts = opts || {};
    var w = opts.w || 640, h = opts.h || 800;
    return '<img class="gframe__frost" src="' + (opts.frost || src) + '" alt="" aria-hidden="true" loading="lazy" decoding="async">' +
      '<span class="gframe__inner"><img class="gframe__img" src="' + src + '" alt="' + JM.esc(alt || "") + '" width="' + w + '" height="' + h + '"' +
      (opts.eager ? "" : ' loading="lazy"') + ' decoding="async"' + (opts.style ? ' style="' + opts.style + '"' : "") + '></span>';
  };

  /* Titre : évite la coupure au trait d'union (« Semi-/permanent ») */
  JM.title = function (t) {
    return JM.esc(t).replace(/(\S+-\S+)/g, '<span class="nowrap">$1</span>');
  };

  /* Couverture de produit digital (dessinée en CSS) */
  JM.cover = function (p) {
    var c = p.couverture;
    return '<div class="cover" data-motif="' + c.motif + '" style="--c-bg:' + c.fond + ';--c-fg:' + c.texte + ';--c-accent:' + c.accent + '" aria-hidden="true">' +
      '<span class="cover__brand">Jolies Mains</span><span class="cover__motif"></span>' +
      '<div><p class="cover__title">' + JM.esc(p.titre) + '</p><p class="cover__type">' + JM.esc(p.type) + '</p></div></div>';
  };

  /* Horaires résumés (regroupe les jours consécutifs identiques) */
  JM.horairesResume = function () {
    var groups = [];
    S.horaires.forEach(function (h) {
      var last = groups[groups.length - 1];
      if (last && last.heures === h.heures) last.fin = h.jour; else groups.push({ debut: h.jour, fin: null, heures: h.heures, ferme: h.ferme });
    });
    return groups.filter(function (g) { return !g.ferme; }).map(function (g) {
      return (g.fin ? g.debut + " au " + g.fin.toLowerCase() : g.debut) + " · " + g.heures.replace(/h00/g, "h");
    }).join("<br>");
  };

  /* Rendu des contenus « site » dans la page ([data-site="telephone"]…) */
  function fillSiteData() {
    doc.querySelectorAll("[data-site]").forEach(function (el) {
      var key = el.getAttribute("data-site");
      switch (key) {
        case "telephone": el.textContent = S.telephone; if (el.tagName === "A") el.href = S.telephoneLien; break;
        case "email": el.textContent = S.email; if (el.tagName === "A") el.href = "mailto:" + S.email; break;
        case "adresse": el.innerHTML = JM.esc(S.adresse.rue) + "<br>" + JM.esc(S.adresse.codePostal + " " + S.adresse.ville); break;
        case "rue": el.textContent = S.adresse.rue; break;
        case "horaires": el.innerHTML = JM.horairesResume(); break;
        case "square": el.href = S.square.accueil; break;
        case "carte-cadeau": el.href = S.square.carteCadeau; break;
        case "instagram": el.href = S.instagram.url; break;
        case "itineraire": el.href = S.adresse.itineraire; break;
      }
    });
    doc.querySelectorAll("[data-square-id]").forEach(function (a) { a.href = JM.squareLink(a.getAttribute("data-square-id")); });
  }

  /* ------------------------------------------------------------------ */
  /* Initialisation                                                     */
  /* ------------------------------------------------------------------ */
  /* iOS : active les états :active (reflet des boutons au toucher) */
  doc.addEventListener("touchstart", function () {}, { passive: true });

  renderHeader();
  renderMenu();
  renderFooter();
  /* V4 : plus de badge flottant ; les démonstrations restent signalées sur place et dans le pied de page */
  decorateLetters();
  fillSiteData();
  initHeader();
  initMenu();

  doc.addEventListener("DOMContentLoaded", function () { JM.reveal(); });
  if (doc.readyState !== "loading") JM.reveal();
  window.addEventListener("load", function () { root.classList.add("is-loaded"); });
  // Sécurité : affiche l'ouverture même si une ressource tarde à charger
  setTimeout(function () { root.classList.add("is-loaded"); }, 1600);
})();

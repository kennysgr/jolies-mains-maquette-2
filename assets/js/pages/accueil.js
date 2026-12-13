/* JOLIES MAINS — Accueil : choix du profil, classeurs, carte prestations */
(function () {
  "use strict";
  var JM = window.JM;

  /* 1. « Je suis cliente » / « Je veux me former » -------------------- */
  var profile = document.querySelector("[data-profile]");
  if (profile) {
    var sw = profile.querySelector(".profile__switch");
    var btns = profile.querySelectorAll("[data-profile-btn]");
    var panels = profile.querySelectorAll("[data-profile-panel]");
    var select = function (key, focus) {
      sw.setAttribute("data-active", key);
      btns.forEach(function (b) {
        var on = b.getAttribute("data-profile-btn") === key;
        b.setAttribute("aria-pressed", on ? "true" : "false");
        if (on && focus) b.focus();
      });
      panels.forEach(function (p) { p.hidden = p.getAttribute("data-profile-panel") !== key; });
    };
    btns.forEach(function (b, i) {
      b.addEventListener("click", function () { select(b.getAttribute("data-profile-btn")); });
      /* Flèches gauche / droite pour passer d'une option à l'autre */
      b.addEventListener("keydown", function (e) {
        if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
        e.preventDefault();
        var next = btns[(i + (e.key === "ArrowRight" ? 1 : btns.length - 1)) % btns.length];
        select(next.getAttribute("data-profile-btn"), true);
      });
    });
  }

  /* 2. Classeurs : le classeur survolé, sélectionné ou ciblé s'ouvre --- */
  var folders = document.querySelector("[data-folders]");
  if (folders) {
    var items = folders.querySelectorAll(".folder");
    var wide = window.matchMedia("(min-width: 900px)");
    var touch = window.matchMedia("(hover: none)");
    var activate = function (li) {
      items.forEach(function (x) { x.classList.toggle("is-active", x === li); });
    };
    items.forEach(function (li) {
      li.addEventListener("mouseenter", function () { if (wide.matches) activate(li); });
      li.addEventListener("focusin", function () { activate(li); });
      /* Sur écran tactile large : un premier toucher ouvre, le second navigue */
      li.querySelector("a").addEventListener("click", function (e) {
        if (wide.matches && touch.matches && !li.classList.contains("is-active")) {
          e.preventDefault();
          activate(li);
        }
      });
    });
  }

  /* 3. Carte prestations : tarif d'appel réel, issu des données Square -- */
  var priceEl = document.getElementById("bento-price");
  if (priceEl && JM.prestations) {
    var min = Infinity;
    JM.prestations.forEach(function (c) {
      if (c.id !== "poses") return;
      c.services.forEach(function (s) {
        s.variantes.forEach(function (v) { var m = String(v.prix).match(/\d+/); if (m) min = Math.min(min, +m[0]); });
      });
    });
    if (isFinite(min)) priceEl.innerHTML = "Poses complètes <strong>dès " + min + " €</strong>";
  }
})();

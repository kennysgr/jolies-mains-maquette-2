/* JOLIES MAINS — Accueil : prestations phares, formations, Instagram, boutique */
(function () {
  "use strict";
  var JM = window.JM;
  var arrow = JM.icon("arrow");

  /* Prestations mises en avant (noms tels que dans data/prestations.js) */
  var FEATURED = ["Pose américaine / Gel X", "Semi-permanent", "Gainage", "Pose chablon"];
  var TEASERS = {
    "Pose américaine / Gel X": "Une capsule en gel sur l'intégralité de l'ongle.",
    "Semi-permanent": "Une tenue longue durée, bien plus résistante qu'un vernis.",
    "Gainage": "Le gel appliqué sur l'ongle naturel.",
    "Pose chablon": "L'extension sculptée, pour un ongle bien fin."
  };

  function findService(name) {
    var found = null;
    JM.prestations.forEach(function (c) { c.services.forEach(function (s) { if (s.nom === name) found = s; }); });
    return found;
  }
  function minPrice(s) {
    var nums = s.variantes.map(function (v) { var m = String(v.prix).match(/\d+/); return m ? +m[0] : Infinity; });
    var min = Math.min.apply(null, nums);
    return isFinite(min) ? min + " €" : "";
  }

  var pc = document.getElementById("home-prestations");
  if (pc) {
    pc.innerHTML = FEATURED.map(function (name, i) {
      var s = findService(name);
      if (!s) return "";
      return '<a class="p-card" href="prestations.html#poses" data-reveal data-reveal-delay="' + i + '">' +
        '<div class="media media--zoom p-card__media">' + JM.img(s.image, s.nom, { small: true }) + '</div>' +
        '<div class="p-card__top"><h3 class="p-card__title">' + JM.title(s.nom) + '</h3><span class="p-card__price">dès ' + minPrice(s) + '</span></div>' +
        '<p class="p-card__text">' + JM.esc(TEASERS[name] || "") + '</p></a>';
    }).join("");
  }

  var fl = document.getElementById("home-formations");
  if (fl) {
    fl.innerHTML = JM.formations.map(function (f, i) {
      return '<a class="f-row" href="formation.html?id=' + f.id + '" data-reveal data-reveal-delay="' + Math.min(i, 3) + '">' +
        '<span class="numeral">' + String(i + 1).padStart(2, "0") + '</span>' +
        '<span class="f-row__title">' + JM.esc(f.titre) + '</span>' +
        '<span class="f-row__meta f-row__meta--level">' + f.niveau + '</span>' +
        '<span class="f-row__meta">' + f.duree + ' · groupe</span>' +
        '<span class="f-row__arrow">' + arrow + '</span></a>';
    }).join("");
  }

  var ig = document.getElementById("home-insta");
  if (ig) {
    var picks = ["pose-americaine", "nail-art", "gainage", "semi-permanent-bordeaux", "formation-atelier", "capsules-gel-chrome"];
    ig.innerHTML = picks.map(function (p, i) {
      return '<a class="insta-tile" href="' + JM.site.instagram.url + '" target="_blank" rel="noopener" aria-label="Voir le compte Instagram (nouvel onglet)" data-reveal data-reveal-delay="' + (i % 4) + '">' +
        JM.img(p, "", { small: true }) + '<span class="insta-tile__icon">' + JM.icon("instagram") + '</span></a>';
    }).join("");
  }

  var books = document.getElementById("home-books");
  if (books) {
    books.innerHTML = JM.boutique.slice(0, 3).map(function (p) { return JM.cover(p); }).join("");
  }

  JM.reveal();
})();

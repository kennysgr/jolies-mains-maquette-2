/* ==========================================================================
   JOLIES MAINS — Accueil (V3)
   - Profondeur : la photo, le verre et les sphères bougent à des vitesses
     différentes au défilement ; un reflet glisse sur le bord du verre
   - Réalisations à la une (ouverture en grand depuis la vignette)
   - Extrait des prestations (données Square) et des formations
   ========================================================================== */
(function () {
  "use strict";
  var JM = window.JM;
  var doc = document;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Profondeur au défilement + reflet mobile ---------- */
  var hero = doc.getElementById("hero");
  if (hero && !reduce) {
    var layers = hero.querySelectorAll("[data-depth]");
    var glass = hero.querySelector(".hero3__glass");
    var ticking = false, px = 0;
    var paint = function () {
      ticking = false;
      var y = Math.min(window.scrollY, window.innerHeight * 1.2);
      layers.forEach(function (el) {
        var d = parseFloat(el.getAttribute("data-depth")) || 0;
        el.style.setProperty("--py", (y * d).toFixed(1) + "px");
      });
      if (glass) glass.style.setProperty("--sheen", (y / window.innerHeight * 140 + px * 30).toFixed(1) + "%");
    };
    var ask = function () { if (!ticking) { ticking = true; requestAnimationFrame(paint); } };
    window.addEventListener("scroll", ask, { passive: true });
    hero.addEventListener("pointermove", function (e) {
      if (e.pointerType !== "mouse") return;
      px = e.clientX / window.innerWidth - 0.5;
      ask();
    });
    paint();
  }
  if (hero) requestAnimationFrame(function () { hero.classList.add("is-revealed"); });

  /* ---------- Réalisations à la une ---------- */
  var grid = doc.getElementById("works-grid");
  var items = JM.galerie || [];
  var FEATURED = ["amande-bordeaux-noeuds-argent", "stiletto-leopard-or", "amande-french-pois", "stiletto-fleurs-tropicales",
    "amande-fleurs-chocolat-or", "stiletto-rouge-flocons", "carre-french-hibiscus", "stiletto-french-bleu-fleur",
    "stiletto-chrome-zebre", "amande-french-bordeaux-pois"];
  if (grid) {
    var picks = FEATURED.map(function (f) {
      for (var i = 0; i < items.length; i++) if (items[i].fichier === f) return i;
      return -1;
    }).filter(function (i) { return i > -1; });
    grid.innerHTML = picks.map(function (idx, k) {
      var it = items[idx];
      it.w = it.w || 640; it.h = it.h || 790;
      return '<button class="w-tile w-tile--' + (k + 1) + '" type="button" data-index="' + idx + '" aria-label="Agrandir : ' + JM.esc(it.titre + " — " + it.legende) + '">' +
        '<img src="' + JM.mediaSrc(it, true) + '" alt="" width="640" height="790" loading="lazy" decoding="async">' +
        '<span class="w-tile__cap" aria-hidden="true">' + JM.esc(it.titre) + '</span></button>';
    }).join("");
    grid.addEventListener("click", function (e) {
      var b = e.target.closest(".w-tile");
      if (!b) return;
      JM.viewer.open(+b.getAttribute("data-index"), picks, items, function (idx) {
        return grid.querySelector('[data-index="' + idx + '"] img');
      });
    });
    var photos = items.filter(function (it) { return it.type === "photo"; }).length;
    var all = doc.getElementById("works-all");
    if (all) all.textContent = "Voir toutes les réalisations (" + photos + ")";
    var pc = doc.getElementById("path-count");
    if (pc) pc.textContent = photos + " réalisations à parcourir et à ouvrir en grand.";
  }

  /* ---------- Prestations et tarifs (extrait) ---------- */
  function priceNum(p) { var m = String(p).match(/\d+/); return m ? +m[0] : 9999; }
  var list = doc.getElementById("price-list");
  if (list && JM.prestations) {
    var rows = [];
    JM.prestations.forEach(function (cat) {
      cat.services.forEach(function (s) {
        var v = s.variantes.slice().sort(function (a, b) { return priceNum(a.prix) - priceNum(b.prix); })[0];
        rows.push({ cat: cat.titre, s: s, v: v, multi: s.variantes.length > 1 });
      });
    });
    list.innerHTML = rows.slice(0, 6).map(function (r) {
      return '<li class="price-row">' +
        '<div class="price-row__main"><span class="price-row__cat">' + JM.esc(r.cat) + '</span>' +
          '<span class="price-row__name">' + JM.title(r.s.nom) + '</span></div>' +
        '<span class="price-row__time">' + JM.icon("clock") + JM.esc(r.v.duree) + '</span>' +
        '<span class="price-row__price">' + (r.multi ? '<small>dès</small> ' : "") + JM.esc(r.v.prix) + '</span>' +
        '<a class="btn btn--sm btn--bordeaux price-row__btn" href="' + JM.squareLink(r.s.squareId) + '" target="_blank" rel="noopener" aria-label="Réserver : ' + JM.esc(r.s.nom) + ' (Square, nouvel onglet)">Réserver</a>' +
      '</li>';
    }).join("");
    /* Prix d'appel : la pose complète la moins chère (hors suppléments) */
    var min = 9999;
    JM.prestations[0].services.forEach(function (s) { s.variantes.forEach(function (v) { min = Math.min(min, priceNum(v.prix)); }); });
    var pp = doc.getElementById("path-price");
    if (pp && min < 9999) pp.textContent = "Noms, prix et durées. " + JM.prestations[0].titre + " dès " + min + " €.";
  }

  /* ---------- Formations de groupe ---------- */
  var ll = doc.getElementById("learn-list");
  if (ll && JM.formations) {
    ll.innerHTML = JM.formations.map(function (f) {
      return '<li><a href="formation.html?id=' + f.id + '"><span class="learn-card__name">' + JM.esc(f.titre) + '</span>' +
        '<span class="learn-card__meta">' + JM.esc(f.niveau) + ' · ' + JM.esc(f.duree) + ' · ' + (f.prix ? JM.esc(f.prix) : "Tarif communiqué prochainement") + '</span></a></li>';
    }).join("");
  }

  JM.reveal();
})();

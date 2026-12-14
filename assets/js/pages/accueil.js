/* ==========================================================================
   JOLIES MAINS — Accueil (V4)
   - Ouverture : logo sculpté révélé par une lumière rasante, photo en verre
   - Réalisations juste après l'ouverture (ouverture en grand depuis la vignette)
   - Extrait des prestations (données Square) et des formations
   ========================================================================== */
(function () {
  "use strict";
  var JM = window.JM;
  var doc = document;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Ouverture ---------- */
  var hero = doc.getElementById("hero");
  if (hero) {
    requestAnimationFrame(function () { hero.classList.add("is-revealed"); });
    /* fin de la révélation : on retire le masque pour laisser l'ombre portée déborder */
    var rel = hero.querySelector(".hero4__logo .relief");
    if (rel) {
      rel.addEventListener("animationend", function () { rel.classList.add("is-done"); });
      setTimeout(function () { rel.classList.add("is-done"); }, 3200);
    }
    if (!reduce) {
      var layers = hero.querySelectorAll("[data-depth]");
      var ticking = false;
      var paint = function () {
        ticking = false;
        var y = Math.min(window.scrollY, window.innerHeight * 1.2);
        layers.forEach(function (el) { el.style.setProperty("--py", (y * (parseFloat(el.getAttribute("data-depth")) || 0)).toFixed(1) + "px"); });
      };
      window.addEventListener("scroll", function () { if (!ticking) { ticking = true; requestAnimationFrame(paint); } }, { passive: true });
    }
  }

  /* ---------- Réalisations de l'institut ---------- */
  var grid = doc.getElementById("works-grid");
  var items = JM.galerie || [];
  var DIMS = JM.galerieDims || {};
  var FEATURED = ["stiletto-leopard-or", "amande-french-pois", "stiletto-rouge-flocons", "stiletto-fleurs-tropicales",
    "carre-french-hibiscus", "amande-fleurs-chocolat-or", "stiletto-french-bleu-fleur", "stiletto-chrome-zebre",
    "stiletto-rose-vert-bijoux", "amande-french-bordeaux-pois", "stiletto-orchidee-rose", "amande-nude-nacre"];
  if (grid) {
    var picks = FEATURED.map(function (f) {
      for (var i = 0; i < items.length; i++) if (items[i].fichier === f) return i;
      return -1;
    }).filter(function (i) { return i > -1; });
    grid.innerHTML = picks.map(function (idx, k) {
      var it = items[idx];
      var d = DIMS[it.fichier] || [640, 800];
      var src = JM.mediaSrc(it, true);
      return '<button class="gframe w-tile" type="button" data-index="' + idx + '" data-reveal="rise" style="--i:' + (k % 4) + '" aria-label="Agrandir : ' + JM.esc(it.titre + " — " + it.legende) + '">' +
        JM.gframe(src, "", { w: d[0], h: d[1], style: "aspect-ratio:" + d[0] + "/" + d[1] }) + '</button>';
    }).join("");
    grid.addEventListener("click", function (e) {
      var b = e.target.closest(".w-tile");
      if (!b) return;
      JM.viewer.open(+b.getAttribute("data-index"), picks, items, function (idx) {
        return grid.querySelector('[data-index="' + idx + '"] .gframe__img');
      });
    });
    var photos = items.filter(function (it) { return it.type === "photo"; }).length;
    var all = doc.getElementById("works-all");
    if (all) all.textContent = "Voir toutes les réalisations (" + photos + ")";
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
      return '<li class="price-row" data-reveal="rise">' +
        '<div class="price-row__main"><span class="price-row__cat">' + JM.esc(r.cat) + '</span>' +
          '<span class="price-row__name">' + JM.title(r.s.nom) + '</span></div>' +
        '<span class="price-row__time">' + JM.icon("clock") + JM.esc(r.v.duree) + '</span>' +
        '<span class="price-row__price">' + (r.multi ? '<small>dès</small> ' : "") + JM.esc(r.v.prix) + '</span>' +
        '<a class="btn btn--sm btn--bordeaux price-row__btn" href="' + JM.squareLink(r.s.squareId) + '" target="_blank" rel="noopener" aria-label="Réserver : ' + JM.esc(r.s.nom) + ' (Square, nouvel onglet)">Réserver</a>' +
      '</li>';
    }).join("");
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

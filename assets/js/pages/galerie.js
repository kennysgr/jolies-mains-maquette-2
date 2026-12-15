/* JOLIES MAINS — Galerie : toutes les réalisations, filtres, visionneuse
   - Mosaïque à tailles variées (certaines photos mises en avant)
   - Chargement au fil du défilement (loading="lazy" + apparition douce)
   - Chaque photo s'ouvre en grand depuis sa vignette (assets/js/viewer.js) */
(function () {
  "use strict";
  var JM = window.JM;
  /* Dimensions des miniatures : réservent la place pendant le chargement. */
  var DIMS = JM.galerieDims || {};

  var items = JM.galerie.map(function (it) {
    var d = DIMS[it.fichier];
    if (d && it.type !== "video") { it.w = d[0]; it.h = d[1]; }
    return it;
  });
  var cats = JM.galerieCategories;
  var grid = document.getElementById("gallery");
  var filters = document.getElementById("gallery-filters");
  var countEl = document.getElementById("gallery-count");
  var empty = document.getElementById("gallery-empty");
  var active = "tout";

  /* Mosaïque aux formats réels : chaque photo garde son cadrage (mains et ongles entiers) */
  grid.classList.add("g-grid");
  grid.innerHTML = items.map(function (it, i) {
    var t = JM.mediaSrc(it, true);
    var w = it.type === "video" ? 720 : (it.w || 640), h = it.type === "video" ? 1280 : (it.h || 800);
    return '<button class="g-item gframe" type="button" data-index="' + i + '" aria-label="Agrandir : ' + JM.esc(it.titre + " — " + it.legende) + (it.type === "video" ? " (vidéo)" : "") + '">' +
      JM.gframe(t, "", { w: w, h: h, style: "--ar:" + w + "/" + h }) +
      (it.type === "video" ? '<span class="g-item__play" aria-hidden="true">' + JM.icon("play") + '</span>' : "") +
      '<span class="g-item__cap" aria-hidden="true"><span><span class="g-item__title">' + JM.esc(it.titre) + '</span><br><span class="g-item__sub">' + JM.esc(it.legende) + '</span></span></span>' +
    '</button>';
  }).join("");
  var nodes = grid.querySelectorAll(".g-item");
  nodes.forEach(function (n) {
    var img = n.querySelector(".gframe__img");
    function done() { n.classList.add("is-loaded"); }
    if (img.complete && img.naturalWidth) done(); else { img.addEventListener("load", done); img.addEventListener("error", done); }
  });

  filters.innerHTML = cats.map(function (c) {
    var n = c.id === "tout" ? items.length : items.filter(function (it) { return it.categories.indexOf(c.id) > -1; }).length;
    return '<button class="chip" type="button" data-filter="' + c.id + '" aria-pressed="false">' + c.label + '<span class="chip__count">' + n + '</span></button>';
  }).join("");

  function visibleIndexes() {
    var out = [];
    items.forEach(function (it, i) { if (active === "tout" || it.categories.indexOf(active) > -1) out.push(i); });
    return out;
  }

  function apply(cat, fromUser) {
    if (!cats.some(function (c) { return c.id === cat; })) cat = "tout";
    active = cat;
    filters.querySelectorAll(".chip").forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-filter") === cat)); });
    var vis = visibleIndexes();
    nodes.forEach(function (n, i) { n.classList.toggle("is-hidden", vis.indexOf(i) === -1); });
    empty.hidden = vis.length > 0;
    var label = cats.filter(function (c) { return c.id === cat; })[0].label;
    countEl.textContent = vis.length + " réalisation" + (vis.length > 1 ? "s" : "") + (cat === "tout" ? "" : " · " + label);
    if (fromUser) history.replaceState(null, "", cat === "tout" ? location.pathname + location.search : "#" + cat);
  }

  filters.addEventListener("click", function (e) {
    var b = e.target.closest("[data-filter]");
    if (b) apply(b.getAttribute("data-filter"), true);
  });
  window.addEventListener("hashchange", function () { apply(location.hash.slice(1)); });
  apply(location.hash.slice(1) || "tout");

  grid.addEventListener("click", function (e) {
    var b = e.target.closest(".g-item");
    if (!b) return;
    JM.viewer.open(+b.getAttribute("data-index"), visibleIndexes(), items, function (idx) {
      var n = nodes[idx];
      return n && !n.classList.contains("is-hidden") ? n.querySelector(".gframe__img") : null;
    });
  });

  JM.reveal();
})();

/* JOLIES MAINS — Galerie : filtres + visionneuse (photos et vidéos) */
(function () {
  "use strict";
  var JM = window.JM;
  /* Dimensions des miniatures (stabilité de la mise en page pendant le chargement).
     Une photo absente de cette liste s'affiche normalement, sans dimensions réservées. */
  var DIMS = {"beaute-des-mains":[700,700],"c-curve":[700,700],"capsules-gel-chrome":[525,700],"depose-gel":[570,700],"depose-repose":[700,700],"depose-semi-manucure":[700,700],"formation-atelier":[522,700],"gainage":[394,700],"manucure-femme":[700,700],"manucure-homme":[700,700],"manucure-russe":[700,700],"nail-art":[467,700],"ongles-ronges":[700,700],"pose-americaine":[525,700],"pose-chablon":[365,700],"remplissage-french":[525,700],"semi-permanent-bordeaux":[525,700],"semi-permanent-renforce":[467,700]};

  var items = JM.galerie;
  var cats = JM.galerieCategories;
  var grid = document.getElementById("gallery");
  var filters = document.getElementById("gallery-filters");
  var countEl = document.getElementById("gallery-count");
  var empty = document.getElementById("gallery-empty");
  var active = "tout";

  function thumb(it) {
    if (it.type === "video") return { src: "assets/video/" + it.fichier + "-poster.webp", w: 720, h: 1280 };
    var d = DIMS[it.fichier];
    return { src: "assets/img/realisations/" + it.fichier + "-sm.webp", w: d && d[0], h: d && d[1] };
  }

  grid.innerHTML = items.map(function (it, i) {
    var t = thumb(it);
    return '<button class="g-item" type="button" data-index="' + i + '" aria-label="Agrandir : ' + JM.esc(it.titre + " — " + it.legende) + (it.type === "video" ? " (vidéo)" : "") + '">' +
      '<img src="' + t.src + '" alt=""' + (t.w ? ' width="' + t.w + '" height="' + t.h + '"' : "") + ' loading="lazy" decoding="async">' +
      (it.type === "video" ? '<span class="g-item__play" aria-hidden="true">' + JM.icon("play") + '</span>' : "") +
      '<span class="g-item__cap" aria-hidden="true"><span><span class="g-item__title">' + JM.esc(it.titre) + '</span><br><span class="g-item__sub">' + JM.esc(it.legende) + '</span></span></span>' +
    '</button>';
  }).join("");
  var nodes = grid.querySelectorAll(".g-item");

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

  /* ---------------- Visionneuse ---------------- */
  var lb = document.getElementById("lightbox");
  var media = document.getElementById("lb-media");
  var title = document.getElementById("lb-title");
  var sub = document.getElementById("lb-sub");
  var count = document.getElementById("lb-count");
  var list = [], pos = 0, opener = null, release = null;

  function show() {
    var it = items[list[pos]];
    if (it.type === "video") {
      media.innerHTML = '<video class="lightbox__media" src="assets/video/' + it.fichier + '.mp4" poster="assets/video/' + it.fichier + '-poster.webp" controls autoplay muted loop playsinline aria-label="' + JM.esc(it.titre) + '"></video>';
    } else {
      media.innerHTML = '<img class="lightbox__media" src="assets/img/realisations/' + it.fichier + '.webp" alt="' + JM.esc(it.titre + " — " + it.legende) + '">';
    }
    title.textContent = it.titre;
    sub.textContent = it.legende + (it.type === "video" ? " · vidéo" : "");
    count.textContent = String(pos + 1).padStart(2, "0") + " / " + String(list.length).padStart(2, "0");
  }
  function open(index) {
    list = visibleIndexes();
    pos = Math.max(0, list.indexOf(index));
    opener = document.activeElement;
    show();
    lb.classList.add("is-open");
    lb.setAttribute("aria-hidden", "false");
    JM.lockScroll(true);
    release = JM.trapFocus(lb);
    setTimeout(function () { document.getElementById("lb-close").focus(); }, 60);
  }
  function close() {
    if (!lb.classList.contains("is-open")) return;
    lb.classList.remove("is-open");
    lb.setAttribute("aria-hidden", "true");
    media.innerHTML = "";
    JM.lockScroll(false);
    if (release) release();
    if (opener) opener.focus();
  }
  function step(d) { pos = (pos + d + list.length) % list.length; show(); }

  grid.addEventListener("click", function (e) {
    var b = e.target.closest(".g-item");
    if (b) open(+b.getAttribute("data-index"));
  });
  document.getElementById("lb-close").addEventListener("click", close);
  document.getElementById("lb-prev").addEventListener("click", function () { step(-1); });
  document.getElementById("lb-next").addEventListener("click", function () { step(1); });
  lb.addEventListener("click", function (e) { if (e.target === lb || e.target.id === "lb-stage") close(); });
  document.addEventListener("keydown", function (e) {
    if (!lb.classList.contains("is-open")) return;
    if (e.key === "Escape") close();
    else if (e.key === "ArrowRight") step(1);
    else if (e.key === "ArrowLeft") step(-1);
  });
  var x0 = null;
  lb.addEventListener("touchstart", function (e) { x0 = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener("touchend", function (e) {
    if (x0 === null) return;
    var dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
    x0 = null;
  });

  JM.reveal();
})();

/* ==========================================================================
   JOLIES MAINS — Accueil (V5, direction « magazine de haute couture »)
   - Ouverture : un filet se trace, les lettres du logo s'élèvent de ce filet,
     les mains se dévoilent par une ouverture en arche puis un reflet satiné
     glisse sur les ongles ; aucun élément ne disparaît au défilement
   - Manifeste révélé mot à mot au défilement
   - Réalisations : défilement horizontal épinglé (ordinateur), glissé natif (téléphone)
   - Prestations (données Square) avec aperçu photo qui suit la souris
   ========================================================================== */
(function () {
  "use strict";
  var JM = window.JM;
  var doc = document;
  var win = window;
  var reduce = JM.reduced;
  var fine = JM.fine;

  /* ---------- Ouverture ---------- */
  var hero = doc.getElementById("hero");
  if (hero) {
    var logo = doc.getElementById("hero-logo");
    if (logo) logo.innerHTML = JM.logoSVG("wide", "h5-hero__svg h5-hero__svg--wide") + JM.logoSVG("stack", "h5-hero__svg h5-hero__svg--stack");
    var img = hero.querySelector(".h5-hero__hands img");
    var start = function () { if (!hero.classList.contains("is-in")) requestAnimationFrame(function () { hero.classList.add("is-in"); }); };
    if (img && img.decode) img.decode().then(start, start); else start();
    setTimeout(start, 900); /* sécurité : l'ouverture se joue même si l'image tarde */

    /* Lumière : sur ordinateur, un halo satiné suit la souris sur les ongles
       (les plans ne bougent pas, seule la lumière se déplace) */
    var hands = hero.querySelector(".h5-hero__hands");
    if (!reduce && fine && hands) {
      var gx = 50, gy = 50, cx = 50, cy = 50, graf = null, hw = 1, hh = 1;
      var glowLoop = function () {
        cx += (gx - cx) * 0.12; cy += (gy - cy) * 0.12;
        hands.style.setProperty("--gxpx", (cx * hw / 100).toFixed(1) + "px");
        hands.style.setProperty("--gypx", (cy * hh / 100).toFixed(1) + "px");
        graf = (Math.abs(gx - cx) + Math.abs(gy - cy) > 0.05) ? requestAnimationFrame(glowLoop) : null;
      };
      hero.addEventListener("pointermove", function (e) {
        var r = hands.getBoundingClientRect(); hw = r.width; hh = r.height;
        gx = (e.clientX - r.left) / r.width * 100; gy = (e.clientY - r.top) / r.height * 100;
        hands.classList.add("is-lit");
        if (!graf) graf = requestAnimationFrame(glowLoop);
      });
      hero.addEventListener("pointerleave", function () { hands.classList.remove("is-lit"); });
    }
  }

  /* ---------- Manifeste : les mots s'allument au fil du défilement ---------- */
  var words = doc.querySelector("[data-words]");
  if (words) {
    var list = [];
    (function walk(node) {
      Array.prototype.slice.call(node.childNodes).forEach(function (n) {
        if (n.nodeType === 3) {
          var frag = doc.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach(function (t) {
            if (!t) return;
            if (/^\s+$/.test(t)) { frag.appendChild(doc.createTextNode(" ")); return; }
            var sp = doc.createElement("span"); sp.className = "mw"; sp.textContent = t; list.push(sp); frag.appendChild(sp);
          });
          node.replaceChild(frag, n);
        } else if (n.nodeType === 1) walk(n);
      });
    })(words);
    var lightWords = function () {
      var r = words.getBoundingClientRect(), vh = win.innerHeight;
      var p = reduce ? 1 : Math.min(1, Math.max(0, (vh * 0.88 - r.top) / (r.height + vh * 0.35)));
      var n = Math.round(p * list.length);
      list.forEach(function (w, i) { w.classList.toggle("is-lit", i < n); });
    };
    var wt = false;
    win.addEventListener("scroll", function () { if (!wt) { wt = true; requestAnimationFrame(function () { wt = false; lightWords(); }); } }, { passive: true });
    win.addEventListener("resize", lightWords);
    lightWords();
  }

  /* ---------- Réalisations ---------- */
  var track = doc.getElementById("works-grid");
  var items = JM.galerie || [];
  var DIMS = JM.galerieDims || {};
  var FEATURED = ["amande-fleurs-chocolat-or", "stiletto-leopard-or", "amande-french-pois", "stiletto-rouge-flocons",
    "carre-french-hibiscus", "stiletto-fleurs-tropicales", "amande-nude-nacre", "stiletto-french-bleu-fleur",
    "stiletto-chrome-zebre", "stiletto-rose-vert-bijoux", "amande-french-bordeaux-pois", "stiletto-orchidee-rose"];
  var photos = items.filter(function (it) { return it.type === "photo"; }).length;
  if (track) {
    var picks = FEATURED.map(function (f) {
      for (var i = 0; i < items.length; i++) if (items[i].fichier === f) return i;
      return -1;
    }).filter(function (i) { return i > -1; });
    track.innerHTML = picks.map(function (idx, k) {
      var it = items[idx];
      var d = DIMS[it.fichier] || [640, 800];
      return '<figure class="h5-tile" style="--k:' + k + ';--ar:' + d[0] + '/' + d[1] + '">' +
        '<button class="w-tile" type="button" data-index="' + idx + '" data-cursor="Voir" aria-label="Agrandir : ' + JM.esc(it.titre + " — " + it.legende) + '">' +
          '<img class="gframe__img" src="' + JM.mediaSrc(it, true) + '" alt="" width="' + d[0] + '" height="' + d[1] + '" loading="lazy" decoding="async">' +
        '</button>' +
        '<figcaption><span>' + String(k + 1).padStart(2, "0") + '</span>' + JM.esc(it.titre) + '</figcaption>' +
      '</figure>';
    }).join("") +
    '<a class="h5-tile h5-tile--all" id="works-all-2" href="galerie.html" data-cursor="Galerie">' +
      '<span class="h5-tile__all-num">' + photos + '</span><span class="h5-tile__all-label">Voir toute<br><span class="italic">la galerie</span></span>' + JM.icon("arrow") +
    '</a>';
    track.addEventListener("click", function (e) {
      var b = e.target.closest(".w-tile");
      if (!b) return;
      JM.viewer.open(+b.getAttribute("data-index"), picks, items, function (idx) {
        return track.querySelector('[data-index="' + idx + '"] img');
      });
    });
    var all = doc.getElementById("works-all");
    if (all) all.textContent = "Voir toutes les réalisations (" + photos + ")";

    /* Ordinateur : la section est épinglée et le défilement vertical fait glisser la bande */
    var sec = doc.getElementById("realisations");
    var viewport = sec.querySelector(".h5-works__viewport");
    var bar = doc.getElementById("works-progress");
    var count = doc.getElementById("works-count");
    var pinned = false, dist = 0;
    var progress = function () {
      var p;
      if (pinned) {
        var top = sec.getBoundingClientRect().top;
        p = dist ? Math.min(1, Math.max(0, -top / dist)) : 0;
        track.style.transform = "translate3d(" + (-p * dist).toFixed(1) + "px,0,0)";
      } else {
        var max = viewport.scrollWidth - viewport.clientWidth;
        p = max > 0 ? viewport.scrollLeft / max : 0;
      }
      if (bar) bar.style.transform = "scaleX(" + Math.max(0.04, p).toFixed(3) + ")";
      if (count) count.textContent = String(Math.min(picks.length, Math.round(p * (picks.length - 1)) + 1)).padStart(2, "0") + " / " + String(picks.length).padStart(2, "0");
    };
    var layout = function () {
      pinned = !reduce && win.innerWidth >= 900 && win.innerHeight >= 560;
      sec.classList.toggle("is-pinned", pinned);
      track.style.transform = "";
      dist = Math.max(0, track.scrollWidth - viewport.clientWidth);
      sec.style.height = pinned ? (win.innerHeight + dist) + "px" : "";
      progress();
    };
    var pt = false;
    win.addEventListener("scroll", function () { if (pinned && !pt) { pt = true; requestAnimationFrame(function () { pt = false; progress(); }); } }, { passive: true });
    viewport.addEventListener("scroll", function () { if (!pinned) progress(); }, { passive: true });
    var rt = null;
    win.addEventListener("resize", function () { clearTimeout(rt); rt = setTimeout(layout, 120); });
    win.addEventListener("load", layout);
    track.querySelectorAll("img").forEach(function (im) {
      var mark = function () { im.closest(".h5-tile").classList.add("is-loaded"); };
      im.addEventListener("load", mark);
      if (im.complete) mark();
    });
    /* La bande n'a sa largeur définitive qu'une fois les images décodées */
    track.querySelectorAll("img").forEach(function (im) { im.addEventListener("load", function () { clearTimeout(rt); rt = setTimeout(layout, 60); }); });
    layout();
  }

  /* ---------- Prestations et tarifs ---------- */
  function priceNum(p) { var m = String(p).match(/\d+/); return m ? +m[0] : 9999; }
  var plist = doc.getElementById("price-list");
  if (plist && JM.prestations) {
    var rows = [];
    JM.prestations.forEach(function (cat) {
      (cat.services || []).forEach(function (s) {
        if (!s.squareId || !s.variantes) return;
        var v = s.variantes.slice().sort(function (a, b) { return priceNum(a.prix) - priceNum(b.prix); })[0];
        rows.push({ cat: cat.titre, s: s, v: v, multi: s.variantes.length > 1 });
      });
    });
    plist.innerHTML = rows.slice(0, 6).map(function (r, i) {
      return '<li class="h5-price" data-reveal style="--i:' + i + '">' +
        '<a class="h5-price__link" href="' + JM.bookingUrl(r.s.squareId) + '" data-img="assets/img/realisations/' + (r.s.image || "nail-art") + '-sm.webp" aria-label="Réserver : ' + JM.esc(r.s.nom) + ', ' + (r.multi ? "dès " : "") + JM.esc(r.v.prix) + '">' +
          '<span class="h5-price__num">' + String(i + 1).padStart(2, "0") + '</span>' +
          '<span class="h5-price__main"><span class="h5-price__cat">' + JM.esc(r.cat) + '</span><span class="h5-price__name">' + JM.title(r.s.nom) + '</span></span>' +
          '<span class="h5-price__dur">' + JM.esc(r.v.duree) + '</span>' +
          '<span class="h5-price__val">' + (r.multi ? '<small>dès</small> ' : "") + JM.esc(r.v.prix) + '</span>' +
          '<span class="h5-price__go"><span>Réserver</span><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4"/></svg></span>' +
        '</a></li>';
    }).join("");
    /* Aperçu « amande » (ordinateur) : la photo prend la forme d'un ongle,
       chaque nouvelle prestation se pose de bas en haut comme un vernis,
       un filet suit avec un léger retard. Le bouton « Réserver » de la
       ligne reste toujours dégagé. */
    var fl = doc.getElementById("price-float");
    if (fl && fine && !reduce) {
      var ALM = "M115 0C190 40 230 130 230 205C230 270 180 320 115 320C50 320 0 270 0 205C0 130 40 40 115 0Z";
      fl.innerHTML = '<div class="pf__shape"></div>';
      var shape = fl.firstChild;
      var ring = doc.createElement("div");
      ring.className = "pf__ring"; ring.setAttribute("aria-hidden", "true");
      ring.innerHTML = '<svg viewBox="-14 -14 258 348"><path d="' + ALM + '"/></svg>';
      fl.parentNode.appendChild(ring);
      var W = 230, H = 320;
      var tx = 0, ty = 0, px = 0, py = 0, rx = 0, ry = 0, vx = 0, tilt = 0, fr = null, curSrc = "", primed = false, active = false;
      var place = function (e, a) {
        var row = a.getBoundingClientRect(), stop = a.querySelector(".h5-price__val") || a.querySelector(".h5-price__go");
        var maxX = (stop ? stop.getBoundingClientRect().left : row.right) - W / 2 - 24;
        tx = Math.max(row.left + W / 2 + 10, Math.min(e.clientX + W * 0.42, maxX));
        ty = e.clientY - H * 0.18;
      };
      var floop = function () {
        var dx = tx - px; vx = dx;
        px += dx * 0.15; py += (ty - py) * 0.15;
        rx += (tx - rx) * 0.085; ry += (ty - ry) * 0.085;
        tilt += (Math.max(-9, Math.min(9, dx * 0.09)) - tilt) * 0.2;
        fl.style.transform = "translate3d(" + (px - W / 2).toFixed(1) + "px," + (py - H / 2).toFixed(1) + "px,0) rotate(" + tilt.toFixed(2) + "deg)";
        ring.style.transform = "translate3d(" + (rx - W / 2).toFixed(1) + "px," + (ry - H / 2).toFixed(1) + "px,0) rotate(" + (tilt * 1.6).toFixed(2) + "deg)";
        var moving = Math.abs(tx - px) + Math.abs(ty - py) + Math.abs(tx - rx) + Math.abs(ty - ry) + Math.abs(tilt) > 0.3;
        fr = moving ? requestAnimationFrame(floop) : null;
      };
      var setImage = function (src) {
        if (src === curSrc) return;
        curSrc = src;
        var layer = doc.createElement("div");
        layer.className = "pf__layer";
        layer.innerHTML = '<img alt="" src="' + src + '" decoding="async">';
        shape.appendChild(layer);
        shape.querySelectorAll(".pf__layer.is-in").forEach(function (old) { old.classList.add("is-out"); });
        requestAnimationFrame(function () { requestAnimationFrame(function () { layer.classList.add("is-in"); }); });
        var all = shape.querySelectorAll(".pf__layer");
        if (all.length > 3) all[0].remove();
        setTimeout(function () { if (layer.classList.contains("is-in")) shape.querySelectorAll(".pf__layer.is-out").forEach(function (o) { if (o !== layer && o.compareDocumentPosition(layer) & 4) o.remove(); }); }, 1100);
      };
      plist.addEventListener("mousemove", function (e) {
        var a = e.target.closest(".h5-price__link"); if (!a) return;
        place(e, a);
        if (!active) { px = rx = tx; py = ry = ty; active = true; }
        if (!fr) fr = requestAnimationFrame(floop);
      });
      plist.addEventListener("mouseover", function (e) {
        var a = e.target.closest(".h5-price__link");
        if (!a) return;
        if (!primed) { primed = true; plist.querySelectorAll("[data-img]").forEach(function (l) { var im = new Image(); im.src = l.getAttribute("data-img"); }); }
        setImage(a.getAttribute("data-img"));
        fl.classList.add("is-on"); ring.classList.add("is-on");
      });
      plist.addEventListener("mouseleave", function () { fl.classList.remove("is-on"); ring.classList.remove("is-on"); active = false; });
    }
  }

  /* ---------- Formations de groupe ---------- */
  var ll = doc.getElementById("learn-list");
  if (ll && JM.formations) {
    ll.innerHTML = JM.formations.map(function (f) {
      return '<li><a href="formation.html?id=' + f.id + '"><span class="h5-panel__fname">' + JM.esc(f.titre) + '</span>' +
        '<span class="h5-panel__fmeta">' + JM.esc(f.niveau) + ' · ' + JM.esc(f.duree) + ' · ' + (f.prix ? JM.esc(f.prix) : "Tarif communiqué prochainement") + '</span></a></li>';
    }).join("");
  }

  JM.split();
  JM.reveal();
  if (JM.parallaxRefresh) JM.parallaxRefresh();
})();

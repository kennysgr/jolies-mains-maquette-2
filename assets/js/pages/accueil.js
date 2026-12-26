/* ==========================================================================
   JOLIES MAINS — Accueil (V5, direction « magazine de haute couture »)
   - Ouverture : le logo géant se dessine lettre à lettre, les mains détourées
     montent au premier plan et le masquent en partie (profondeur)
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

    if (!reduce) {
      /* Profondeur : la souris déplace le logo et les mains en sens opposés */
      var mx = 0, my = 0, tx = 0, ty = 0, raf = null;
      var loop = function () {
        tx += (mx - tx) * 0.07; ty += (my - ty) * 0.07;
        hero.style.setProperty("--mx", tx.toFixed(4));
        hero.style.setProperty("--my", ty.toFixed(4));
        raf = (Math.abs(mx - tx) + Math.abs(my - ty) > 0.0005) ? requestAnimationFrame(loop) : null;
      };
      if (fine) {
        hero.addEventListener("mousemove", function (e) {
          var r = hero.getBoundingClientRect();
          mx = (e.clientX - r.left) / r.width - 0.5; my = (e.clientY - r.top) / r.height - 0.5;
          if (!raf) raf = requestAnimationFrame(loop);
        });
        hero.addEventListener("mouseleave", function () { mx = 0; my = 0; if (!raf) raf = requestAnimationFrame(loop); });
      }
      /* Défilement : les plans se séparent quand on quitte l'ouverture */
      var ht = false;
      var paintHero = function () {
        ht = false;
        var p = Math.min(1, Math.max(0, win.scrollY / (hero.offsetHeight || 1)));
        hero.style.setProperty("--hs", p.toFixed(4));
      };
      win.addEventListener("scroll", function () { if (!ht) { ht = true; requestAnimationFrame(paintHero); } }, { passive: true });
      paintHero();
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
        '<a class="h5-price__link" href="' + JM.squareLink(r.s.squareId) + '" target="_blank" rel="noopener" data-img="assets/img/realisations/' + (r.s.image || "nail-art") + '-sm.webp" data-cursor="Réserver" aria-label="Réserver : ' + JM.esc(r.s.nom) + ', ' + (r.multi ? "dès " : "") + JM.esc(r.v.prix) + ' (Square, nouvel onglet)">' +
          '<span class="h5-price__num">' + String(i + 1).padStart(2, "0") + '</span>' +
          '<span class="h5-price__main"><span class="h5-price__cat">' + JM.esc(r.cat) + '</span><span class="h5-price__name">' + JM.title(r.s.nom) + '</span></span>' +
          '<span class="h5-price__dur">' + JM.esc(r.v.duree) + '</span>' +
          '<span class="h5-price__val">' + (r.multi ? '<small>dès</small> ' : "") + JM.esc(r.v.prix) + '</span>' +
          '<span class="h5-price__go">Réserver ' + JM.icon("external") + '</span>' +
        '</a></li>';
    }).join("");
    /* Aperçu photo qui suit la souris (ordinateur) */
    var fl = doc.getElementById("price-float");
    if (fl && fine && !reduce) {
      var fimg = fl.querySelector("img");
      var fx = 0, fy = 0, cx = 0, cy = 0, fr = null;
      var floop = function () {
        cx += (fx - cx) * 0.14; cy += (fy - cy) * 0.14;
        fl.style.transform = "translate3d(" + cx.toFixed(1) + "px," + cy.toFixed(1) + "px,0) rotate(" + ((fx - cx) * 0.04).toFixed(2) + "deg)";
        fr = (Math.abs(fx - cx) + Math.abs(fy - cy) > 0.4) ? requestAnimationFrame(floop) : null;
      };
      plist.addEventListener("mousemove", function (e) {
        fx = e.clientX; fy = e.clientY;
        if (!fr) fr = requestAnimationFrame(floop);
      });
      plist.addEventListener("mouseover", function (e) {
        var a = e.target.closest(".h5-price__link");
        if (!a) return;
        var src = a.getAttribute("data-img");
        if (fimg.getAttribute("src") !== src) fimg.src = src;
        fl.classList.add("is-on");
      });
      plist.addEventListener("mouseleave", function () { fl.classList.remove("is-on"); });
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

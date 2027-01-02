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

    /* (V7) le halo lumineux qui suit la souris est désormais global : main.js */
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
  var FEATURED = ["carre-french-classique", "amande-fleurs-chocolat-or", "amande-lignes-perles", "stiletto-leopard-or",
    "amande-leopard-noir", "french-emeraude-marbre", "amande-french-pois", "carre-french-fuchsia",
    "stiletto-rouge-flocons", "amande-french-blanche", "carre-rose-zebre", "stiletto-chrome-zebre",
    "court-corail-fleurs", "carre-french-citron-relief"];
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

  /* ---------- La carte des prestations (V7) ----------
     Une carte de soins façon menu de grande maison : une photographie qui
     change à chaque chapitre, les prestations, durées et tarifs réels, et une
     sélection qui ouvre directement le calendrier du parcours de réservation. */
  var carte = doc.getElementById("carte-page");
  if (carte && JM.reservation) {
    var CHAP = [
      { id: "poses", img: "jade-portrait/geste-pinceau-french" },
      { id: "manucures", img: "jade-portrait/geste-ciseaux" },
      { id: "deposes", img: "jade-portrait/geste-cliente-lampe" },
      { id: "supplements", img: "jade/amande-lignes-perles" },
      { id: "spray-tan", img: "realisations/spray-tan" }
    ];
    var ROM = ["I", "II", "III", "IV", "V", "VI"];
    var cats = {}; JM.reservation.catalogue.forEach(function (c) { cats[c.id] = c; });
    CHAP = CHAP.filter(function (c) { return cats[c.id]; });
    var BYVAR = {};
    JM.reservation.catalogue.forEach(function (c) { c.services.forEach(function (sv) { sv.variantes.forEach(function (v) { BYVAR[v.id] = { v: v, s: sv }; }); }); });

    var euros = function (c) { if (c == null) return "Prix variable"; if (c === 0) return "Offert"; return (c / 100).toLocaleString("fr-FR", { maximumFractionDigits: 2 }) + "\u00a0€"; };
    var duree = function (m) { var h = Math.floor(m / 60), r = m % 60; return h ? h + "\u00a0h" + (r ? "\u00a0" + (r < 10 ? "0" : "") + r : "") : r + "\u00a0min"; };
    var intro = function (t) {
      if (!t) return "";
      t = t.replace(/\s+/g, " ").trim();
      var mm = t.match(/^.*?\.(?=\s|$)/), first = mm ? mm[0] : t;
      if (first.length <= 150) return first;
      var cut = first.slice(0, 140); return cut.slice(0, cut.lastIndexOf(" ")) + "…";
    };
    var label = function (v, sv) {
      var n = v.nom;
      var base = sv.nom.replace(/\s*\(.*\)$/, "");
      if (n.toLowerCase().indexOf(base.toLowerCase()) === 0) n = n.slice(base.length).replace(/^[\s,:\-–]+/, "");
      if (!n) return "La prestation";
      return n.charAt(0).toUpperCase() + n.slice(1);
    };

    /* sélection partagée avec le parcours de réservation */
    var readSel = function () { try { var o = JSON.parse(sessionStorage.getItem("jm-bk") || "null"); return o && o.sel ? o.sel.filter(function (id) { return BYVAR[id]; }) : []; } catch (e) { return []; } };
    var writeSel = function (sel) {
      try { var o = JSON.parse(sessionStorage.getItem("jm-bk") || "null") || {}; o.sel = sel; o.slot = null; sessionStorage.setItem("jm-bk", JSON.stringify(o)); } catch (e) {}
    };
    var sel = readSel();

    var brand = doc.getElementById("carte-brand");
    if (brand) brand.innerHTML = JM.logoSVG("wide", "carte__logo");
    var chapters = doc.getElementById("carte-chapters");
    chapters.innerHTML = CHAP.map(function (c, i) {
      return '<button type="button" role="tab" class="carte__chap" id="carte-tab-' + c.id + '" data-chap="' + i + '" aria-selected="' + (i === 0) + '" aria-controls="carte-page">' +
        '<span class="carte__chap-n">' + ROM[i] + '</span><span class="carte__chap-t">' + JM.esc(cats[c.id].titre) + '</span></button>';
    }).join("");

    var current = -1;
    var render = function (i) {
      var c = cats[CHAP[i].id];
      var prices = []; c.services.forEach(function (sv) { sv.variantes.forEach(function (v) { if (v.prix) prices.push(v.prix); }); });
      var from = prices.length ? Math.min.apply(null, prices) : null;
      return '<div class="carte__cat"><span class="carte__cat-n">' + ROM[i] + '</span><h3 class="carte__cat-t">' + JM.esc(c.titre) + '</h3>' +
        (from ? '<span class="carte__cat-from">dès ' + euros(from) + '</span>' : "") + '</div>' +
        c.services.map(function (sv, k) {
          var single = sv.variantes.length === 1;
          return '<article class="carte__item" style="--k:' + k + '">' +
            '<h4 class="carte__name">' + JM.esc(sv.nom) + '</h4>' +
            (intro(sv.description) ? '<p class="carte__desc">' + JM.esc(intro(sv.description)) + '</p>' : "") +
            '<ul class="carte__opts">' + sv.variantes.map(function (v) {
              var on = sel.indexOf(v.id) > -1;
              return '<li><button type="button" class="carte__opt' + (on ? " is-on" : "") + '" data-var="' + v.id + '" aria-pressed="' + on + '">' +
                '<span class="carte__mark" aria-hidden="true"></span>' +
                '<span class="carte__vname">' + JM.esc(single ? (label(v, sv) === "La prestation" ? "La prestation" : label(v, sv)) : label(v, sv)) + '</span>' +
                '<span class="carte__dots" aria-hidden="true"></span>' +
                '<span class="carte__dur">' + duree(v.duree) + '</span>' +
                '<span class="carte__price">' + euros(v.prix) + '</span>' +
                '<span class="sr-only">' + (on ? ", sélectionnée" : "") + '</span></button></li>';
            }).join("") + '</ul></article>';
        }).join("");
    };

    var frame = doc.getElementById("carte-frame");
    var setPhoto = function (i) {
      var src = "assets/img/" + CHAP[i].img + ".webp";
      var cur = frame.querySelector(".carte__layer.is-in:last-child img");
      if (cur && cur.getAttribute("src") === src) return;
      var layer = doc.createElement("div");
      layer.className = "carte__layer";
      layer.innerHTML = '<img src="' + src + '" alt="" decoding="async">';
      frame.appendChild(layer);
      var go = function () { requestAnimationFrame(function () { layer.classList.add("is-in"); }); };
      var im = layer.querySelector("img");
      if (im.decode) im.decode().then(go, go); else go();
      setTimeout(function () { var ls = frame.querySelectorAll(".carte__layer"); for (var k = 0; k < ls.length - 1; k++) ls[k].remove(); }, 1600);
      doc.getElementById("carte-cap-n").textContent = ROM[i];
      doc.getElementById("carte-cap-t").textContent = cats[CHAP[i].id].titre;
    };

    var show = function (i, animate) {
      if (i === current) return;
      current = i;
      chapters.querySelectorAll(".carte__chap").forEach(function (b, k) { b.setAttribute("aria-selected", k === i); b.tabIndex = k === i ? 0 : -1; });
      carte.setAttribute("aria-labelledby", "carte-tab-" + CHAP[i].id);
      var swap = function () {
        carte.innerHTML = render(i);
        carte.classList.remove("is-out"); void carte.offsetWidth; carte.classList.add("is-in");
      };
      if (animate && !reduce) { carte.classList.remove("is-in"); carte.classList.add("is-out"); setTimeout(swap, 280); } else swap();
      if (animate) setPhoto(i);
    };

    var updateSel = function () {
      var box = doc.getElementById("carte-sel"), go = doc.getElementById("carte-go"), foot = doc.getElementById("carte-foot");
      if (!sel.length) {
        box.innerHTML = '<span class="carte__sel-empty">Aucune prestation sélectionnée</span>';
        go.classList.add("is-disabled"); go.setAttribute("aria-disabled", "true"); go.setAttribute("href", "reservation.html");
        foot.classList.remove("has-sel"); return;
      }
      var t = 0, m = 0, variable = false;
      sel.forEach(function (id) { var x = BYVAR[id].v; m += x.duree; if (x.prix == null) variable = true; else t += x.prix; });
      box.innerHTML = '<span class="carte__sel-n">' + sel.length + '</span><span class="carte__sel-t">prestation' + (sel.length > 1 ? "s" : "") + ' · ' + duree(m) + '</span>' +
        '<b class="carte__sel-p">' + (t ? euros(t) : "") + (variable ? (t ? " + " : "") + "prix variable" : "") + '</b>';
      go.classList.remove("is-disabled"); go.removeAttribute("aria-disabled"); go.setAttribute("href", "reservation.html#date");
      foot.classList.add("has-sel");
    };

    chapters.addEventListener("click", function (e) { var b = e.target.closest(".carte__chap"); if (b) show(+b.getAttribute("data-chap"), true); });
    chapters.addEventListener("keydown", function (e) {
      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
      var n = (current + (e.key === "ArrowRight" ? 1 : CHAP.length - 1)) % CHAP.length;
      show(n, true); chapters.querySelectorAll(".carte__chap")[n].focus(); e.preventDefault();
    });
    carte.addEventListener("click", function (e) {
      var b = e.target.closest(".carte__opt"); if (!b) return;
      var id = b.getAttribute("data-var"), k = sel.indexOf(id);
      if (k > -1) sel.splice(k, 1); else sel.push(id);
      var on = k === -1;
      b.classList.toggle("is-on", on); b.setAttribute("aria-pressed", on);
      b.querySelector(".sr-only").textContent = on ? ", sélectionnée" : "";
      writeSel(sel); updateSel();
    });
    doc.getElementById("carte-go").addEventListener("click", function (e) {
      if (!sel.length) { e.preventDefault(); var f = carte.querySelector(".carte__opt"); if (f) f.focus(); }
    });
    /* au retour sur la page (bouton précédent), la sélection reste juste */
    win.addEventListener("pageshow", function () { sel = readSel(); var keep = current; current = -1; show(keep < 0 ? 0 : keep, false); updateSel(); });
    show(0, false); updateSel();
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

/* ==========================================================================
   JOLIES MAINS — Visionneuse partagée (galerie, accueil)
   - La photo s'agrandit depuis sa vignette et y retourne à la fermeture
   - Téléphone : glisser à gauche / à droite pour changer de photo,
     glisser vers le bas pour fermer
   - Clavier : flèches, Échap · Réduction des animations respectée
   ========================================================================== */
(function () {
  "use strict";
  var JM = window.JM;
  var doc = document;
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

  function srcOf(it, small) {
    if (it.type === "video") return "assets/video/" + it.fichier + "-poster.webp";
    return "assets/img/" + (it.dossier || "realisations") + "/" + it.fichier + (small ? "-sm" : "") + ".webp";
  }
  JM.mediaSrc = srcOf;
  /* Dimensions réelles des photos (formats respectés dans les mosaïques) */
  JM.galerieDims = {"carre-long-pastel-fleurs": [700, 856], "amande-ocean-etoile-mer": [700, 865], "carre-french-fuchsia-marbre": [700, 844], "amande-rose-coquillages": [700, 864], "amande-french-or-liquide": [700, 857], "amande-strass-multicolores": [700, 901], "amande-nacre-or": [700, 878], "amande-french-jaune-coquillage": [700, 891], "carre-fuchsia-fleurettes": [700, 876], "amande-orange-pois-bleus": [700, 911], "court-volutes-acidulees": [700, 867], "stiletto-bord-de-mer": [700, 929], "amande-french-framboise": [700, 755], "amande-coquillage-rose-orange": [700, 918], "amande-french-fine": [700, 867], "amande-pastel-gouttes": [700, 929], "amande-rouge": [700, 869], "amande-french-jaune-etoiles": [700, 931], "carre-french-vert-marbre": [700, 861], "amande-citron-argent": [700, 920], "carre-french-courte": [700, 864], "amande-aura-pastel": [700, 925], "carre-long-toile": [700, 868], "amande-rose-soleil": [700, 941], "carre-french-or": [700, 861], "stiletto-fleurs-roses-3d": [700, 921], "carre-bordeaux-coeurs": [700, 869], "stiletto-lagon-or": [700, 928], "amande-coeurs-rouges": [700, 789], "stiletto-baiser-rouge": [700, 932], "amande-french-rose-coeurs": [700, 881], "amande-cerises-pois": [700, 922], "carre-french-neon-pois": [700, 867], "stiletto-kaki-or": [700, 929], "amande-french-blanche-longue": [700, 864], "amande-courte-lactee": [700, 910], "carre-french-peche": [700, 873], "stiletto-cristal": [700, 919], "amande-flammes-fuchsia": [700, 871], "stiletto-baby-boomer": [700, 918], "carre-fleurs-3d-bijoux": [700, 869], "amande-french-nacree": [700, 915], "amande-hibiscus-or": [700, 879], "amande-french-perle": [700, 912], "carre-french-paillettes": [700, 857], "amande-rose-lacte": [700, 927], "amande-camaieu-fuchsia": [700, 878], "amande-rouge-pois-etoiles": [700, 928], "carre-baby-boomer-long": [700, 867], "amande-fleur-bordeaux": [700, 917], "amande-coquillage-orange": [700, 863], "amande-soleil-orange": [700, 922], "amande-noeuds-roses": [700, 815], "amande-bleu-poudre": [700, 916], "amande-french-rouge": [700, 863], "amande-french-blanche-fleur": [700, 930], "amande-ecaille-or": [700, 815], "amande-tropicale-orchidee": [700, 921], "amande-bordeaux-ecaille": [700, 858], "carre-orange-tachete": [700, 854], "carre-french-naturelle": [700, 826], "carre-french-blanche": [700, 926], "amande-ecaille-cerclage": [700, 747], "carre-chrome-argent": [700, 686], "carre-french-rouge-flocons": [700, 874], "amande-rouge-paillettes-etoile": [700, 865], "amande-paillettes-argent": [700, 861], "amande-bordeaux-etoiles": [700, 871], "carre-cerises-noeuds": [700, 860], "amande-rouge-intense": [700, 795], "amande-prune-croco": [700, 860], "amande-french-rouge-noeuds": [700, 677], "amande-french-lactee": [700, 853], "amande-hibiscus-orange": [700, 869], "amande-french-leopard-fleur": [700, 757], "beaute-des-mains": [700, 700], "c-curve": [700, 700], "capsules-gel-chrome": [525, 700], "depose-gel": [570, 700], "depose-repose": [700, 700], "depose-semi-manucure": [700, 700], "formation-atelier": [522, 700], "gainage": [394, 700], "manucure-femme": [700, 700], "manucure-homme": [700, 700], "manucure-russe": [700, 700], "nail-art": [467, 700], "ongles-ronges": [700, 700], "pose-americaine": [525, 700], "pose-chablon": [365, 700], "remplissage-french": [525, 700], "semi-permanent-bordeaux": [525, 700], "semi-permanent-renforce": [467, 700], "amande-bordeaux-noeuds-argent": [640, 784], "french-carree-blanche": [640, 794], "stiletto-rose-vert-bijoux": [640, 788], "stiletto-rouge-flocons": [640, 793], "stiletto-croco-rouge": [640, 785], "amande-fleurs-chocolat-or": [640, 784], "stiletto-fleurs-tropicales": [640, 792], "stiletto-orchidee-rose": [640, 779], "stiletto-fleurs-3d": [640, 847], "carre-french-hibiscus": [640, 837], "amande-flammes-rouges": [640, 853], "amande-french-pois": [640, 838], "amande-french-pois-noir": [640, 856], "amande-french-bordeaux-pois": [640, 847], "stiletto-leopard-or": [640, 843], "stiletto-french-citron-fleur": [640, 839], "amande-pois-bordeaux-rose": [640, 854], "stiletto-myrtilles": [640, 797], "amande-nude-nacre": [640, 842], "stiletto-vagues-orange": [640, 843], "stiletto-french-bleu-fleur": [640, 832], "stiletto-fleurs-hawai": [640, 844], "stiletto-chrome-zebre": [640, 841], "amande-french-animal": [640, 851], "carre-french-cuivre-zebre": [640, 834], "stiletto-french-blanche": [640, 842], "carre-french-fuchsia": [700, 736], "carre-nude-volutes": [700, 849], "amande-laiteuse": [700, 850], "carre-french-classique": [700, 858], "french-emeraude-marbre": [700, 698], "court-bordeaux": [700, 866], "carre-french-sauge": [700, 869], "amande-french-blanche": [700, 868], "amande-leopard-noir": [700, 875], "carre-french-coeur": [700, 867], "court-corail-fleurs": [700, 843], "amande-french-vert-marguerites": [700, 682], "carre-rose-zebre": [700, 856], "carre-french-longue": [700, 875], "carre-french-pastel": [700, 686], "carre-french-citron-relief": [700, 869], "carre-rouge-vif": [700, 865], "amande-rose-fleurs": [700, 861], "amande-lignes-perles": [700, 870], "carre-blanc-lacte": [700, 858]};

  var lb, media, titleEl, subEl, countEl, stage;
  var list = [], pos = 0, items = [], originFor = null, opener = null, release = null, busy = false;

  function build() {
    lb = doc.getElementById("lightbox");
    if (!lb) {
      lb = doc.createElement("div");
      lb.className = "lightbox";
      lb.id = "lightbox";
      lb.setAttribute("role", "dialog");
      lb.setAttribute("aria-modal", "true");
      lb.setAttribute("aria-label", "Visionneuse");
      lb.setAttribute("aria-hidden", "true");
      lb.innerHTML =
        '<div class="lightbox__top"><span id="lb-count"></span>' +
          '<button class="lightbox__close" type="button" id="lb-close" aria-label="Fermer la visionneuse">' + JM.icon("close") + '<span class="lightbox__close-label">Fermer</span></button></div>' +
        '<div class="lightbox__stage" id="lb-stage">' +
          '<button class="lightbox__nav lightbox__nav--prev" type="button" id="lb-prev" aria-label="Réalisation précédente">' + JM.icon("arrowLeft") + '</button>' +
          '<div id="lb-media"></div>' +
          '<button class="lightbox__nav lightbox__nav--next" type="button" id="lb-next" aria-label="Réalisation suivante">' + JM.icon("arrow") + '</button>' +
        '</div>' +
        '<div class="lightbox__caption"><p class="lightbox__title" id="lb-title"></p><p class="lightbox__sub" id="lb-sub"></p>' +
          '<p class="lightbox__hint" aria-hidden="true">Glissez pour passer à la suivante · vers le bas pour fermer</p></div>';
      doc.body.appendChild(lb);
    } else {
      var cl = lb.querySelector(".lightbox__close");
      if (cl && !cl.querySelector(".lightbox__close-label")) cl.insertAdjacentHTML("beforeend", '<span class="lightbox__close-label">Fermer</span>');
      var cap = lb.querySelector(".lightbox__caption");
      if (cap && !cap.querySelector(".lightbox__hint")) cap.insertAdjacentHTML("beforeend", '<p class="lightbox__hint" aria-hidden="true">Glissez pour passer à la suivante · vers le bas pour fermer</p>');
    }
    media = doc.getElementById("lb-media");
    titleEl = doc.getElementById("lb-title");
    subEl = doc.getElementById("lb-sub");
    countEl = doc.getElementById("lb-count");
    stage = doc.getElementById("lb-stage");

    doc.getElementById("lb-close").addEventListener("click", close);
    doc.getElementById("lb-prev").addEventListener("click", function () { step(-1); });
    doc.getElementById("lb-next").addEventListener("click", function () { step(1); });
    lb.addEventListener("click", function (e) { if (e.target === lb || e.target === stage || e.target === media) close(); });
    doc.addEventListener("keydown", function (e) {
      if (!lb.classList.contains("is-open")) return;
      if (e.key === "Escape") close();
      else if (e.key === "ArrowRight") step(1);
      else if (e.key === "ArrowLeft") step(-1);
    });
    initSwipe();
  }

  function el() { return media.querySelector(".lightbox__media"); }

  function render() {
    var it = items[list[pos]];
    if (it.type === "video") {
      media.innerHTML = '<video class="lightbox__media" src="assets/video/' + it.fichier + '.mp4" poster="' + srcOf(it) + '" controls autoplay muted loop playsinline aria-label="' + JM.esc(it.titre) + '"></video>';
    } else {
      var w = it.w || 640, h = it.h || 800;
      media.innerHTML = '<img class="lightbox__media" src="' + srcOf(it, true) + '" width="' + w + '" height="' + h + '" alt="' + JM.esc(it.titre + " — " + it.legende) + '">';
      var full = new Image();
      var target = el();
      full.onload = function () { if (el() === target) target.src = full.src; };
      full.src = srcOf(it);
    }
    titleEl.textContent = it.titre;
    subEl.textContent = it.legende + (it.type === "video" ? " · vidéo" : "");
    countEl.textContent = String(pos + 1).padStart(2, "0") + " / " + String(list.length).padStart(2, "0");
  }

  /* Animation « depuis la vignette » (FLIP) */
  function flip(fromRect, toEl, reverse, done) {
    if (reduce || !fromRect || !toEl || toEl.tagName === "VIDEO") { if (done) done(); return; }
    var to = toEl.getBoundingClientRect();
    if (!to.width) { if (done) done(); return; }
    var s = fromRect.width / to.width;
    var dx = (fromRect.left + fromRect.width / 2) - (to.left + to.width / 2);
    var dy = (fromRect.top + fromRect.height / 2) - (to.top + to.height / 2);
    var t = "translate(" + dx + "px," + dy + "px) scale(" + s + ")";
    toEl.style.transformOrigin = "50% 50%";
    toEl.style.transition = "none";
    toEl.style.transform = reverse ? "none" : t;
    toEl.getBoundingClientRect();
    requestAnimationFrame(function () {
      toEl.style.transition = "transform 0.6s " + EASE;
      toEl.style.transform = reverse ? t : "none";
      var fin = false;
      function end() { if (fin) return; fin = true; if (done) done(); }
      toEl.addEventListener("transitionend", end, { once: true });
      setTimeout(end, 700);
    });
  }

  function originRect(idx) {
    var o = originFor ? originFor(idx) : null;
    if (!o) return null;
    var r = o.getBoundingClientRect();
    if (r.bottom < 0 || r.top > window.innerHeight || !r.width) return null;
    return r;
  }

  function open(index, visible, source, getOrigin) {
    if (!lb) build();
    items = source;
    originFor = getOrigin;
    list = visible;
    pos = Math.max(0, list.indexOf(index));
    opener = doc.activeElement;
    render();
    var from = originRect(list[pos]);
    lb.classList.add("is-open");
    lb.setAttribute("aria-hidden", "false");
    JM.lockScroll(true);
    release = JM.trapFocus(lb);
    flip(from, el(), false);
    setTimeout(function () { doc.getElementById("lb-close").focus({ preventScroll: true }); }, 60);
  }

  function close() {
    if (!lb || !lb.classList.contains("is-open") || busy) return;
    busy = true;
    var target = el();
    var from = originRect(list[pos]);
    lb.classList.add("is-closing");
    function finish() {
      lb.classList.remove("is-open", "is-closing");
      lb.setAttribute("aria-hidden", "true");
      media.innerHTML = "";
      JM.lockScroll(false);
      if (release) release();
      if (opener && opener.focus) opener.focus({ preventScroll: true });
      busy = false;
    }
    if (from && target) flip(from, target, true, finish);
    else setTimeout(finish, reduce ? 0 : 280);
  }

  function step(d) {
    if (list.length < 2) return;
    var cur = el();
    pos = (pos + d + list.length) % list.length;
    if (reduce || !cur) { render(); return; }
    cur.style.transition = "transform 0.28s " + EASE + ", opacity 0.28s";
    cur.style.transform = "translateX(" + (d > 0 ? -60 : 60) + "px)";
    cur.style.opacity = "0";
    setTimeout(function () {
      render();
      var n = el();
      if (!n) return;
      n.style.transition = "none";
      n.style.transform = "translateX(" + (d > 0 ? 60 : -60) + "px)";
      n.style.opacity = "0";
      n.getBoundingClientRect();
      n.style.transition = "transform 0.4s " + EASE + ", opacity 0.4s";
      n.style.transform = "none";
      n.style.opacity = "1";
    }, 200);
  }

  /* Gestes : suivre le doigt, puis changer de photo ou fermer */
  function initSwipe() {
    var x0 = null, y0 = null, dx = 0, dy = 0, axis = null;
    stage.addEventListener("touchstart", function (e) {
      if (e.touches.length !== 1) return;
      x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; dx = dy = 0; axis = null;
      var m = el(); if (m) m.style.transition = "none";
    }, { passive: true });
    stage.addEventListener("touchmove", function (e) {
      if (x0 === null) return;
      dx = e.touches[0].clientX - x0; dy = e.touches[0].clientY - y0;
      if (!axis && (Math.abs(dx) > 8 || Math.abs(dy) > 8)) axis = Math.abs(dx) > Math.abs(dy) ? "x" : "y";
      var m = el(); if (!m || reduce) return;
      if (axis === "x") m.style.transform = "translateX(" + dx + "px)";
      else if (axis === "y" && dy > 0) { m.style.transform = "translateY(" + dy + "px) scale(" + Math.max(0.85, 1 - dy / 900) + ")"; lb.style.setProperty("--lb-fade", String(Math.max(0.35, 1 - dy / 400))); }
    }, { passive: true });
    stage.addEventListener("touchend", function () {
      if (x0 === null) return;
      var m = el();
      lb.style.removeProperty("--lb-fade");
      if (axis === "x" && Math.abs(dx) > 55) step(dx < 0 ? 1 : -1);
      else if (axis === "y" && dy > 90) { if (m) { m.style.transition = ""; } close(); }
      else if (m) { m.style.transition = "transform 0.35s " + EASE; m.style.transform = "none"; }
      x0 = null;
    });
  }

  JM.viewer = { open: open, close: close };
})();

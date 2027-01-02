/* JOLIES MAINS — Lettrage en relief (V4)
   Lettres du logo officiel (assets/js/logo-data.js, tracé vectoriel du logo fourni)
   sculptées dans la matière chocolat : face du même ton que le fond, arête qui accroche
   la lumière (en haut à droite), paroi latérale et ombre portée (en bas à gauche).
   Les valeurs sont exprimées en pixels écran puis converties selon la taille affichée,
   pour garder un relief net sur ordinateur comme sur téléphone.

   Utilisation :
   - <span data-relief="logo"></span>              nom complet « JOLIES MAINS » + INSTITUT
   - <span class="bigletter" data-letter="J"></span>  lettre géante décorative (J, O, M…) */
(function () {
  "use strict";
  var JM = window.JM || (window.JM = {});
  var P = JM.logoPaths;
  if (!P) return;
  var NS = "http://www.w3.org/2000/svg";
  var T = 'transform="translate(0,372) scale(0.05,-0.05)"';
  var uid = 0;

  /* Correspondance lettre → tracé (ordre du logo : J O L I E S  M A I N S) */
  var LETTERS = { J: 0, O: 1, L: 2, I: 3, E: 4, S: 5, M: 6, A: 7, N: 9 };

  function paths(list) { return list.map(function (d) { return '<path d="' + d + '"/>'; }).join(""); }

  /* Filtre de relief. u = unités SVG par pixel affiché. */
  function filterMarkup(id, u, o) {
    var depth = o.depth, n = 7, walls = "", merge = "";
    for (var i = 1; i <= n; i++) {
      var t = i / n;
      walls += '<feOffset in="SourceAlpha" dx="' + (-depth * 0.62 * t * u).toFixed(2) + '" dy="' + (depth * t * u).toFixed(2) + '" result="w' + i + '"/>';
      merge += '<feMergeNode in="w' + i + '"/>';
    }
    return '<filter id="' + id + '" filterUnits="userSpaceOnUse" x="-3000" y="-3000" width="9000" height="9000" color-interpolation-filters="sRGB">' +
      /* ombre portée large et douce */
      '<feOffset in="SourceAlpha" dx="' + (-o.cast * 0.62 * u).toFixed(2) + '" dy="' + (o.cast * u).toFixed(2) + '" result="co"/>' +
      '<feGaussianBlur in="co" stdDeviation="' + (o.cast * 0.75 * u).toFixed(2) + '" result="cb"/>' +
      '<feFlood flood-color="#0B0503" flood-opacity="' + o.castOpacity + '"/><feComposite in2="cb" operator="in" result="cast"/>' +
      /* paroi latérale (épaisseur de la lettre) */
      walls + '<feMerge result="wallA">' + merge + '</feMerge>' +
      '<feFlood flood-color="' + o.wall + '"/><feComposite in2="wallA" operator="in" result="wall0"/>' +
      '<feGaussianBlur in="wall0" stdDeviation="' + (0.5 * u).toFixed(2) + '" result="wall"/>' +
      /* face, du même ton que la matière */
      '<feFlood flood-color="' + o.face + '"/><feComposite in2="SourceAlpha" operator="in" result="face"/>' +
      /* léger dégradé de lumière sur la face */
      '<feGaussianBlur in="SourceAlpha" stdDeviation="' + (o.bevel * u).toFixed(2) + '" result="bb"/>' +
      '<feDiffuseLighting in="bb" surfaceScale="' + (o.bevel * 0.9).toFixed(2) + '" diffuseConstant="1" lighting-color="#fff" result="lt"><feDistantLight azimuth="-45" elevation="38"/></feDiffuseLighting>' +
      '<feColorMatrix in="lt" type="matrix" values="0 0 0 0 1  0 0 0 0 0.9  0 0 0 0 0.8  ' + (o.sheen * 4) + ' 0 0 0 ' + (-o.sheen * 4 * 0.8).toFixed(3) + '" result="ltA"/>' +
      '<feComposite in="ltA" in2="SourceAlpha" operator="in" result="sheen"/>' +
      /* bord sombre côté ombre */
      '<feOffset in="SourceAlpha" dx="' + (1.8 * u).toFixed(2) + '" dy="' + (-1.8 * u).toFixed(2) + '" result="do"/>' +
      '<feComposite in="SourceAlpha" in2="do" operator="out" result="dA"/><feGaussianBlur in="dA" stdDeviation="' + (0.7 * u).toFixed(2) + '" result="dB"/>' +
      '<feFlood flood-color="#140B07" flood-opacity=".6"/><feComposite in2="dB" operator="in" result="dark"/>' +
      /* arête qui accroche la lumière */
      '<feOffset in="SourceAlpha" dx="' + (-o.rim * u).toFixed(2) + '" dy="' + (o.rim * 0.85 * u).toFixed(2) + '" result="ro"/>' +
      '<feComposite in="SourceAlpha" in2="ro" operator="out" result="rA"/><feGaussianBlur in="rA" stdDeviation="' + (o.rim * 0.38 * u).toFixed(2) + '" result="rB"/>' +
      '<feFlood flood-color="' + o.light + '" flood-opacity="' + o.rimOpacity + '"/><feComposite in2="rB" operator="in" result="rim"/>' +
      '<feMerge><feMergeNode in="cast"/><feMergeNode in="wall"/><feMergeNode in="face"/><feMergeNode in="sheen"/><feMergeNode in="dark"/><feMergeNode in="rim"/></feMerge>' +
      '</filter>';
  }

  /* Réglages : nom complet (lisible au premier regard) et lettres géantes (matière, profondeur) */
  var PRESET = {
    logo: { depth: 5, cast: 16, castOpacity: 0.78, wall: "#1F130D", face: "#4D352A", light: "#E6C9A6", rim: 2.2, rimOpacity: 0.9, bevel: 2.5, sheen: 0.22 },
    big:  { depth: 22, cast: 60, castOpacity: 0.85, wall: "#1D110C", face: "#45301F", light: "#D7B48E", rim: 4, rimOpacity: 0.32, bevel: 9, sheen: 0.1 }
  };

  /* même matière que le fond, à peine plus claire pour lire la face au soleil */
  function lighten(rgb, k) {
    var m = rgb.match(/\d+(\.\d+)?/g); if (!m) return rgb;
    var c = m.slice(0, 3).map(function (v) { return Math.round(+v + (255 - v) * k); });
    return "rgb(" + c.join(",") + ")";
  }

  function build(el) {
    var kind = el.getAttribute("data-relief") || "big";
    var id = "jm-relief-" + (++uid);
    var vb, body, inst = "";
    if (kind === "logo") {
      vb = [0, 0, 1728, 372];
      body = paths(P.main);
      inst = '<g class="relief__institut" ' + T + '>' + paths(P.institut) + '</g>';
    } else {
      var L = (el.getAttribute("data-letter") || "M").toUpperCase();
      var d = P.main[LETTERS[L] != null ? LETTERS[L] : 6];
      vb = [0, 0, 1728, 372]; // recadré sur la lettre ci-dessous (getBBox)
      body = '<path d="' + d + '"/>';
    }
    el.innerHTML = '<svg class="relief__svg" xmlns="' + NS + '" viewBox="' + vb.join(" ") + '" aria-hidden="true" focusable="false" preserveAspectRatio="xMidYMid meet">' +
      '<defs></defs><g class="relief__letters" filter="url(#' + id + ')"><g ' + T + '>' + body + '</g></g>' + inst + '</svg>';
    var svg = el.firstChild;
    if (kind !== "logo") {
      try {
        var b = svg.querySelector(".relief__letters g").getBBox(); // en unités du groupe transformé
        // getBBox du <g> transformé renvoie la boîte en unités locales du chemin : conversion
        var x = b.x * 0.05, w = b.width * 0.05, y = 372 - (b.y + b.height) * 0.05, h = b.height * 0.05;
        svg.setAttribute("viewBox", [x, y, w, h].map(function (v) { return v.toFixed(1); }).join(" "));
      } catch (e) { /* SVG non rendu : viewBox par défaut */ }
    }
    el._relief = { id: id, kind: kind, svg: svg };
    update(el);
  }

  function update(el) {
    var r = el._relief; if (!r) return;
    var vbw = r.svg.viewBox.baseVal.width;
    var w = r.svg.getBoundingClientRect().width || el.getBoundingClientRect().width || 1;
    var u = vbw / w;
    var preset = PRESET[r.kind === "logo" ? "logo" : "big"];
    if (r.kind !== "logo") {
      var host = el.parentNode, bg = "";
      while (host && host.nodeType === 1) { bg = getComputedStyle(host).backgroundColor; if (bg && bg !== "rgba(0, 0, 0, 0)" && bg !== "transparent") break; host = host.parentNode; }
      if (bg) preset = Object.assign({}, preset, { face: lighten(bg, 0.035) });
    }
    // petites tailles (téléphone) : relief un peu plus marqué pour garder des contours nets
    if (r.kind === "logo" && w < 520) preset = Object.assign({}, preset, { rim: 1.6, depth: 3.5, cast: 10, rimOpacity: 1, face: "#523A2E" });
    r.svg.querySelector("defs").innerHTML = filterMarkup(r.id, u, preset);
  }

  JM.relief = function (scope) {
    (scope || document).querySelectorAll("[data-relief]").forEach(function (el) { if (!el._relief) build(el); });
  };
  JM.relief();
  var t;
  window.addEventListener("resize", function () {
    clearTimeout(t);
    t = setTimeout(function () { document.querySelectorAll("[data-relief]").forEach(update); }, 150);
  });
})();

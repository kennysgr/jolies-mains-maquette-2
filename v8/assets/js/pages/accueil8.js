/* ==========================================================================
   JOLIES MAINS — Accueil V8 « Jade »
   - Couverture : les lettres montent, la photo de Jade se dévoile
   - Mon histoire : la photo épinglée change avec chaque moment du récit
   - Vidéos : lecture muette quand elles entrent dans l'écran, pause sinon
   ========================================================================== */
(function () {
  "use strict";
  var doc = document, win = window;
  var reduce = win.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var cover = doc.getElementById("couverture");
  if (cover) {
    var img = cover.querySelector(".jcover__frame img");
    var go = function () { if (!cover.classList.contains("is-in")) requestAnimationFrame(function () { cover.classList.add("is-in"); }); };
    if (img && img.decode) img.decode().then(go, go); else go();
    setTimeout(go, 900);
  }

  var frame = doc.getElementById("story-frame");
  if (frame && "IntersectionObserver" in win) {
    var imgs = frame.querySelectorAll(".story8__img");
    var cur = 0;
    var set = function (n) {
      if (n === cur) return;
      imgs.forEach(function (im, i) {
        im.classList.toggle("was-on", i === cur);
        im.classList.toggle("is-on", i === n);
        if (i !== cur && i !== n) im.classList.remove("was-on");
      });
      cur = n;
    };
    var io = new IntersectionObserver(function (en) {
      en.forEach(function (e) { if (e.isIntersecting) set(+e.target.getAttribute("data-step")); });
    }, { rootMargin: "-45% 0px -45% 0px" });
    doc.querySelectorAll(".moment[data-step]").forEach(function (m) { io.observe(m); });
  }

  var vids = doc.querySelectorAll("video[data-autoplay]");
  if (vids.length && "IntersectionObserver" in win) {
    var vo = new IntersectionObserver(function (en) {
      en.forEach(function (e) {
        var v = e.target;
        if (e.isIntersecting && !reduce) { v.preload = "auto"; var p = v.play(); if (p && p.catch) p.catch(function () {}); }
        else v.pause();
      });
    }, { threshold: 0.25 });
    vids.forEach(function (v) { if (reduce) v.removeAttribute("loop"); vo.observe(v); });
  }
})();

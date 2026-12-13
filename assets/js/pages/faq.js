/* JOLIES MAINS — FAQ (rendu depuis data/faq.js) */
(function () {
  "use strict";
  var JM = window.JM;
  var wrap = document.getElementById("faq");
  var nav = document.getElementById("faq-nav");
  var n = 0;

  function slug(s) { return s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""); }

  nav.innerHTML = JM.faq.map(function (g) {
    return '<a href="#' + slug(g.categorie) + '"><span>' + JM.esc(g.categorie) + '</span><span class="muted">' + g.questions.length + '</span></a>';
  }).join("");

  wrap.innerHTML = JM.faq.map(function (g) {
    return '<div class="faq-group" id="' + slug(g.categorie) + '">' +
      '<h2 class="faq-group__title">' + JM.esc(g.categorie) + '</h2>' +
      '<div class="accordion">' + g.questions.map(function (q) {
        n++;
        var body = q.r.map(function (part) {
          if (typeof part === "string") return "<p>" + JM.esc(part) + "</p>";
          if (part.liste) return "<ul>" + part.liste.map(function (li) { return "<li>" + JM.esc(li) + "</li>"; }).join("") + "</ul>";
          return "";
        }).join("");
        return '<div class="acc-item">' +
          '<h3 style="margin:0"><button class="acc-trigger" type="button" aria-expanded="false" aria-controls="faq-p' + n + '" id="faq-b' + n + '">' +
            '<span>' + JM.esc(q.q) + '</span><span class="acc-icon" aria-hidden="true"></span></button></h3>' +
          '<div class="acc-panel" id="faq-p' + n + '" role="region" aria-labelledby="faq-b' + n + '"><div><div class="acc-content">' + body + '</div></div></div>' +
        '</div>';
      }).join("") + '</div></div>';
  }).join("");

  wrap.addEventListener("click", function (e) {
    var b = e.target.closest(".acc-trigger");
    if (!b) return;
    var open = b.getAttribute("aria-expanded") === "true";
    b.setAttribute("aria-expanded", String(!open));
    document.getElementById(b.getAttribute("aria-controls")).classList.toggle("is-open", !open);
  });

  /* Ouvre la première question */
  var first = wrap.querySelector(".acc-trigger");
  if (first) first.click();
})();

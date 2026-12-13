/* JOLIES MAINS — Page Prestations (rendu depuis data/prestations.js) */
(function () {
  "use strict";
  var JM = window.JM;
  var ext = JM.icon("external");

  var nav = document.getElementById("cat-nav");
  var wrap = document.getElementById("categories");

  nav.innerHTML = JM.prestations.map(function (c) {
    return '<a class="chip" href="#' + c.id + '">' + JM.esc(c.titre) + '</a>';
  }).join("") + '<a class="chip" href="#actualite">Actualité &amp; carte cadeau</a>';

  function bookBtn(s, cls) {
    return '<a class="btn btn--sm ' + (cls || "") + '" href="' + JM.squareLink(s.squareId) + '" target="_blank" rel="noopener" ' +
      'aria-label="Réserver « ' + JM.esc(s.nom) + ' » sur Square (nouvel onglet)">Réserver ' + ext + '</a>';
  }

  function variants(s) {
    return '<div class="variants">' + s.variantes.map(function (v) {
      return '<div class="variant"><span class="variant__name">' + JM.esc(v.nom) + '</span>' +
        '<span class="variant__price">' + JM.esc(v.prix) + '</span>' +
        '<span class="variant__dur">' + JM.icon("clock") + JM.esc(v.duree) + '</span></div>';
    }).join("") + '</div>';
  }

  wrap.innerHTML = JM.prestations.map(function (c, ci) {
    var services = c.services.map(function (s) {
      if (s.image) {
        return '<article class="service" data-reveal>' +
          '<div class="media service__media">' + JM.img(s.image, s.nom, { small: true }) + '</div>' +
          '<div><h3 class="service__name">' + JM.esc(s.nom) + '</h3>' +
            (s.description ? '<p class="service__desc">' + JM.esc(s.description) + '</p>' : "") +
            '<div class="service__book">' + bookBtn(s) + '</div></div>' +
          '<div class="service__variants">' + variants(s) + '</div>' +
        '</article>';
      }
      return '<article class="service service--compact" data-reveal>' +
        '<div><h3 class="service__name">' + JM.esc(s.nom) + '</h3>' +
          '<div class="service__book" style="margin-top:1rem">' + bookBtn(s, "btn--ghost") + '</div></div>' +
        '<div class="service__variants">' + variants(s) + '</div>' +
      '</article>';
    }).join("");

    return '<section class="cat-section" id="' + c.id + '" aria-labelledby="t-' + c.id + '">' +
      '<div class="container">' +
        '<div class="cat-head" data-reveal>' +
          '<span class="cat-head__num">' + String(ci + 1).padStart(2, "0") + '</span>' +
          '<h2 class="cat-head__title" id="t-' + c.id + '">' + JM.esc(c.titre) +
            (c.aConfirmer ? ' <span class="badge badge--todo" style="vertical-align:middle">Affichage à confirmer</span>' : "") + '</h2>' +
          '<p class="cat-head__sub">' + JM.esc(c.accroche) + '</p>' +
        '</div>' +
        (c.id === "supplements" ? '<p class="muted" style="margin:-1rem 0 2rem;max-width:44em" data-reveal>Les suppléments s\'ajoutent à une prestation principale : sur Square, vous pouvez sélectionner plusieurs prestations lors d\'une même réservation.</p>' : "") +
        '<div>' + services + '</div>' +
      '</div></section>';
  }).join("");

  /* Actualité : offre saisonnière + carte cadeau */
  var A = JM.actualite;
  var extras = [];
  if (A.offre && A.offre.visible) {
    extras.push('<article class="extra-card extra-card--dark on-dark" data-reveal>' +
      '<span class="badge badge--soft" style="color:var(--rose-poudre);border-color:rgba(232,201,192,.4);align-self:flex-start">Offre saisonnière</span>' +
      '<h3 class="extra-card__title">' + JM.esc(A.offre.titre) + '</h3>' +
      '<p class="muted">' + JM.esc(A.offre.intro) + '</p>' +
      '<ul class="list-almond">' + A.offre.points.map(function (p) { return "<li>" + JM.esc(p) + "</li>"; }).join("") + '</ul>' +
      '<p class="muted small">' + JM.esc(A.offre.note) + '</p>' +
      '<div class="btn-row"><a class="btn btn--light btn--sm" href="' + JM.squareLink(A.offre.squareId) + '" target="_blank" rel="noopener" aria-label="Voir l\'offre de Noël sur Square (nouvel onglet)">Voir l\'offre sur Square ' + ext + '</a></div>' +
    '</article>');
  }
  extras.push('<article class="extra-card" data-reveal data-reveal-delay="1">' +
    '<span class="badge badge--real" style="align-self:flex-start">Achat en ligne</span>' +
    '<h3 class="extra-card__title">' + JM.esc(A.carteCadeau.titre) + '</h3>' +
    '<p class="muted">' + JM.esc(A.carteCadeau.texte) + '</p>' +
    '<div class="btn-row"><a class="btn btn--sm" href="' + JM.site.square.carteCadeau + '" target="_blank" rel="noopener" aria-label="Acheter une carte cadeau sur Square (nouvel onglet)">Offrir une carte cadeau ' + ext + '</a></div>' +
  '</article>');
  document.getElementById("extras").innerHTML = extras.join("");

  /* Onglet actif selon la section visible */
  var chips = nav.querySelectorAll(".chip");
  var sections = Array.prototype.map.call(chips, function (ch) { return document.querySelector(ch.getAttribute("href")); });
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var idx = sections.indexOf(en.target);
        chips.forEach(function (c, i) {
          var on = i === idx;
          c.classList.toggle("is-active", on);
          if (on) {
            c.setAttribute("aria-current", "true");
            var navEl = nav;
            var left = c.offsetLeft - navEl.clientWidth / 2 + c.clientWidth / 2;
            navEl.scrollTo({ left: left, behavior: "smooth" });
          } else { c.removeAttribute("aria-current"); }
        });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    sections.forEach(function (s) { if (s) io.observe(s); });
  }

  /* Décalage pour l'ancre d'arrivée (barre de catégories collante) */
  document.documentElement.style.scrollPaddingTop = "calc(var(--header-h) + 80px)";
  if (location.hash) {
    var target = document.querySelector(location.hash);
    if (target) setTimeout(function () { target.scrollIntoView(); }, 50);
  }

  JM.reveal();
})();

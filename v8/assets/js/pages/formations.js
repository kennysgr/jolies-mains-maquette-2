/* JOLIES MAINS — Page Formations (rendu depuis data/formations.js) */
(function () {
  "use strict";
  var JM = window.JM;
  var C = JM.formationsCommun;

  var ICONS = [
    '<svg viewBox="0 0 34 34" fill="none" stroke="currentColor" stroke-width="1"><circle cx="11" cy="12" r="4"/><circle cx="23" cy="12" r="4"/><path d="M3 28c1-5 4-8 8-8s7 3 8 8M15 28c1-5 4-8 8-8s7 3 8 8"/></svg>',
    '<svg viewBox="0 0 34 34" fill="none" stroke="currentColor" stroke-width="1"><path d="M5 30V14L17 5l12 9v16z"/><path d="M13 30v-9h8v9"/></svg>',
    '<svg viewBox="0 0 34 34" fill="none" stroke="currentColor" stroke-width="1"><path d="M17 3c6 4 9 11 8 18-.7 5-4 9-8 9s-7.3-4-8-9C8 14 11 7 17 3Z"/></svg>',
    '<svg viewBox="0 0 34 34" fill="none" stroke="currentColor" stroke-width="1"><rect x="5" y="7" width="24" height="18"/><circle cx="17" cy="16" r="4"/><path d="M13 25l-2 6 6-3 6 3-2-6"/></svg>',
    '<svg viewBox="0 0 34 34" fill="none" stroke="currentColor" stroke-width="1"><path d="M5 8h24v15H14l-6 5v-5H5z"/><path d="M11 14h12M11 18h8"/></svg>'
  ];

  document.getElementById("profiles").innerHTML = C.pourQui.map(function (p, i) {
    return '<div class="profile" data-reveal data-reveal-delay="' + i + '"><span class="profile__num">0' + (i + 1) + '</span><p class="profile__text">' + JM.esc(p) + '</p></div>';
  }).join("");

  document.getElementById("included").innerHTML = C.inclus.map(function (it, i) {
    return '<div class="included__item" data-reveal data-reveal-delay="' + Math.min(i, 4) + '"><span class="included__icon" aria-hidden="true">' + ICONS[i % ICONS.length] + '</span>' +
      '<h3 class="included__title">' + JM.esc(it.titre) + '</h3><p class="included__text">' + JM.esc(it.texte) + '</p></div>';
  }).join("");

  function card(f, i) {
    var next = f.sessions[0];
    return '<article class="f-card" data-reveal data-reveal-delay="' + i + '">' +
      '<a class="media media--zoom f-card__media" href="formation.html?id=' + f.id + '" tabindex="-1" aria-hidden="true">' + JM.img(f.image, "", { small: true }) + '</a>' +
      '<div class="f-card__body">' +
        '<div class="f-card__tags"><span class="badge badge--soft">' + f.niveau + '</span><span class="badge badge--soft">' + f.duree + '</span></div>' +
        '<h4 class="f-card__title"><a href="formation.html?id=' + f.id + '">' + JM.esc(f.titre) + '</a></h4>' +
        '<p class="f-card__text">' + JM.esc(f.accroche) + '</p>' +
        '<div class="f-card__facts">' +
          '<div><p class="fact__label">Tarif</p><p class="fact__value">' + (f.prix ? JM.esc(f.prix) : '<span class="todo">À venir</span>') + '</p></div>' +
          '<div><p class="fact__label">Prochaine session</p><p class="fact__value">' + (next ? JM.esc(JM.shortDate(next.date)) + (next.exemple ? ' <span class="muted small">(ex.)</span>' : "") : '<span class="todo">À venir</span>') + '</p></div>' +
        '</div>' +
        '<div class="f-card__actions">' +
          '<a class="btn btn--ghost btn--sm" href="formation.html?id=' + f.id + '">Programme</a>' +
          '<button class="btn btn--sm" type="button" data-book="' + f.id + '">Réserver ma place</button>' +
        '</div>' +
      '</div></article>';
  }

  document.getElementById("cards-debutante").innerHTML = JM.formations.filter(function (f) { return f.niveau === "Débutante"; }).map(card).join("");
  document.getElementById("cards-perfectionnement").innerHTML = JM.formations.filter(function (f) { return f.niveau === "Perfectionnement"; }).map(card).join("");

  var call = JM.bookingUrl(JM.infoFormation.squareId);
  ["info-call", "info-call-2"].forEach(function (id) {
    var a = document.getElementById(id);
    if (a) { a.href = call; a.removeAttribute("target"); a.removeAttribute("rel"); a.setAttribute("aria-label", "Réserver un appel d'information gratuit"); var ic = a.querySelector("svg"); if (ic) ic.remove(); }
  });

  JM.reveal();
})();

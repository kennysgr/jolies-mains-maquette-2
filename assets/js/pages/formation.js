/* JOLIES MAINS — Fiche détaillée d'une formation (formation.html?id=…) */
(function () {
  "use strict";
  var JM = window.JM;
  var params = new URLSearchParams(location.search);
  var f = JM.formationById(params.get("id"));
  var root = document.getElementById("formation-root");

  if (!f) {
    document.title = "Formation introuvable — Jolies Mains";
    root.innerHTML = '<header class="page-hero page-hero--dark"><div class="container">' +
      '<p class="eyebrow">Formations</p><h1 class="h1 page-hero__title">Formation <span class="italic">introuvable</span></h1>' +
      '<p class="lead muted">Cette formation n\'existe pas ou a été renommée.</p>' +
      '<div class="btn-row" style="margin-top:2rem"><a class="btn btn--light" href="formations.html">Voir toutes les formations</a></div></div></header>';
    renderOthers(null);
    return;
  }

  document.title = f.titre + " — Formations Jolies Mains";
  var C = JM.formationsCommun;

  var sessions = f.sessions.map(function (se, i) {
    return '<div class="choice"><div class="choice__box" style="grid-template-columns:1fr auto">' +
      '<span><span class="choice__title">' + JM.esc(se.date) + '</span>' +
      '<span class="choice__sub">' + (se.places != null ? se.places + " place" + (se.places > 1 ? "s" : "") + " disponible" + (se.places > 1 ? "s" : "") : "Places : à définir") +
      (se.exemple ? ' · <span class="badge badge--todo" style="margin-left:.3rem">Date d\'exemple</span>' : "") + '</span></span>' +
      '<button class="btn btn--sm" type="button" data-book="' + f.id + '" data-session="' + i + '">Réserver</button>' +
      '</div></div>';
  }).join("");

  root.innerHTML =
    '<header class="page-hero page-hero--dark">' +
      '<div class="container page-hero__grid">' +
        '<div>' +
          '<nav class="breadcrumb" aria-label="Fil d\'Ariane"><a href="index.html">Accueil</a><span class="breadcrumb__sep" aria-hidden="true"></span><a href="formations.html">Formations</a><span class="breadcrumb__sep" aria-hidden="true"></span><span>' + JM.esc(f.niveau) + '</span></nav>' +
          '<p class="eyebrow" data-reveal>Formation ' + JM.esc(f.niveau.toLowerCase()) + ' · ' + JM.esc(f.duree) + '</p>' +
          '<h1 class="h1 page-hero__title" data-reveal>' + JM.esc(f.titre) + '</h1>' +
          '<p class="lead muted" data-reveal>' + JM.esc(f.accroche) + '</p>' +
        '</div>' +
        '<div class="page-hero__visual" data-reveal="img">' + JM.img(f.image, "", { eager: true }) + '</div>' +
      '</div>' +
    '</header>' +

    '<section class="section"><div class="container detail">' +
      '<div>' +
        '<p class="eyebrow" data-reveal>La formation</p>' +
        '<p class="lead" style="margin-bottom:3rem;max-width:none" data-reveal>' + JM.esc(f.description) + '</p>' +

        '<h2 class="h3" style="margin-bottom:1.4rem" data-reveal>Au programme</h2>' +
        '<ol class="programme" data-reveal>' + f.programme.map(function (p) { return "<li>" + JM.esc(p) + "</li>"; }).join("") + '</ol>' +
        (f.programmeComplet ? "" :
          '<div class="notice" style="margin-top:1.4rem" data-reveal>' + JM.icon("info") + '<span>Points issus de la présentation de la formatrice. <span class="todo">Programme détaillé à compléter par l\'institut.</span></span></div>') +

        '<h2 class="h3" style="margin:4rem 0 1.4rem" data-reveal>Inclus</h2>' +
        '<ul class="list-almond" data-reveal>' + C.inclus.map(function (it) { return "<li><strong>" + JM.esc(it.titre) + "</strong> — " + JM.esc(it.texte) + "</li>"; }).join("") + '</ul>' +

        '<h2 class="h3" style="margin:4rem 0 1.4rem" id="sessions" data-reveal>Prochaines sessions</h2>' +
        '<div class="sessions" data-reveal>' + sessions + '</div>' +
        '<p class="muted small" style="margin-top:1rem" data-reveal>Les dates affichées sont des exemples pour la démonstration : les sessions réelles seront communiquées par l\'institut.</p>' +
      '</div>' +

      '<aside class="detail__aside" aria-label="Réservation">' +
        '<div class="buy-card">' +
          '<span class="badge badge--demo" style="justify-self:start">Réservation en démonstration</span>' +
          '<p class="buy-card__price">' + (f.prix ? JM.esc(f.prix) : '<span class="todo">Tarif communiqué prochainement</span>') + '</p>' +
          '<div class="buy-card__facts">' +
            fact("Durée", f.duree + " (" + f.squareDuree + ")") +
            fact("Format", f.format) +
            fact("Lieu", "Institut Jolies Mains, Rennes") +
            fact("Places", f.places ? f.places + " par session" : "Petit comité") +
            fact("Certificat", "Oui, en fin de formation") +
          '</div>' +
          '<button class="btn btn--block" type="button" data-book="' + f.id + '">Réserver ma place</button>' +
          '<a class="btn btn--ghost btn--block btn--sm" href="' + JM.squareLink(JM.infoFormation.squareId) + '" target="_blank" rel="noopener" aria-label="Réserver un appel d\'information gratuit sur Square (nouvel onglet)">Appel d\'information gratuit ' + JM.icon("external") + '</a>' +
        '</div>' +
      '</aside>' +
    '</div></section>';

  function fact(k, v) { return '<div class="buy-card__fact"><span>' + k + '</span><span>' + JM.esc(v) + '</span></div>'; }

  renderOthers(f);

  function renderOthers(cur) {
    var others = JM.formations.filter(function (o) { return !cur || o.id !== cur.id; });
    document.getElementById("others").innerHTML = others.map(function (o, i) {
      return '<a class="f-row" href="formation.html?id=' + o.id + '">' +
        '<span class="numeral">' + String(i + 1).padStart(2, "0") + '</span>' +
        '<span class="f-row__title">' + JM.esc(o.titre) + '</span>' +
        '<span class="f-row__meta f-row__meta--level">' + o.niveau + '</span>' +
        '<span class="f-row__meta">' + o.duree + '</span>' +
        '<span class="f-row__arrow">' + JM.icon("arrow") + '</span></a>';
    }).join("");
  }

  JM.reveal();
})();

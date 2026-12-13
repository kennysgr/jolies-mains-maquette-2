/* ==========================================================================
   JOLIES MAINS — Parcours de réservation d'une formation (DÉMONSTRATION)
   --------------------------------------------------------------------------
   Aucune donnée n'est envoyée ni enregistrée, aucun paiement n'est effectué.
   Le site définitif remplacera ce module par un vrai système d'inscription
   et de paiement (voir maquette.html).
   Utilisation : JM.booking.open("debutante-gel", indexSessionFacultatif)
   ========================================================================== */
(function () {
  "use strict";
  var JM = window.JM;
  var STEPS = ["Session", "Coordonnées", "Récapitulatif", "Paiement"];
  var state = { f: null, session: null, step: 0, data: {} };
  var modal, body, foot, title, stepsEl, stepLabel, btnPrev, btnNext;

  function build() {
    modal = document.createElement("div");
    modal.className = "modal";
    modal.id = "booking-modal";
    modal.setAttribute("aria-hidden", "true");
    modal.innerHTML =
      '<div class="modal__backdrop" data-close></div>' +
      '<div class="modal__dialog" role="dialog" aria-modal="true" aria-labelledby="bk-title" tabindex="-1">' +
        '<div class="modal__head"><div style="flex:1;min-width:0">' +
          '<span class="badge badge--demo" style="margin-bottom:.8rem">Démonstration · aucune inscription réelle</span>' +
          '<h2 class="modal__title" id="bk-title"></h2>' +
          '<div class="steps" aria-hidden="true">' + STEPS.map(function () { return '<span class="steps__item"></span>'; }).join("") + '</div>' +
          '<p class="steps-label" id="bk-step-label" aria-live="polite"></p>' +
        '</div><button class="modal__close" type="button" data-close aria-label="Fermer">' + JM.icon("close") + '</button></div>' +
        '<form class="modal__body" id="bk-body" novalidate></form>' +
        '<div class="modal__foot" id="bk-foot">' +
          '<button class="btn btn--ghost btn--sm" type="button" id="bk-prev">' + JM.icon("arrowLeft") + ' Retour</button>' +
          '<button class="btn btn--sm" type="button" id="bk-next">Continuer ' + JM.icon("arrow") + '</button>' +
        '</div>' +
      '</div>';
    document.body.appendChild(modal);
    body = modal.querySelector("#bk-body");
    foot = modal.querySelector("#bk-foot");
    title = modal.querySelector("#bk-title");
    stepsEl = modal.querySelectorAll(".steps__item");
    stepLabel = modal.querySelector("#bk-step-label");
    btnPrev = modal.querySelector("#bk-prev");
    btnNext = modal.querySelector("#bk-next");
    btnPrev.addEventListener("click", function () { save(); go(state.step - 1); });
    btnNext.addEventListener("click", next);
    body.addEventListener("submit", function (e) { e.preventDefault(); next(); });
  }

  function priceLabel(f) { return f.prix ? f.prix : "Tarif communiqué prochainement"; }

  function field(name, label, type, opts) {
    opts = opts || {};
    var v = JM.esc(state.data[name] || "");
    var input;
    if (type === "select") {
      input = '<select class="select" id="bk-' + name + '" name="' + name + '"' + (opts.required ? " required" : "") + '>' +
        '<option value="">Sélectionner…</option>' + opts.options.map(function (o) {
          return '<option' + (state.data[name] === o ? " selected" : "") + '>' + JM.esc(o) + '</option>';
        }).join("") + '</select>';
    } else if (type === "textarea") {
      input = '<textarea class="textarea" id="bk-' + name + '" name="' + name + '" rows="3" placeholder="' + (opts.placeholder || "") + '">' + v + '</textarea>';
    } else {
      input = '<input class="input" id="bk-' + name + '" name="' + name + '" type="' + type + '" value="' + v + '"' +
        (opts.required ? " required" : "") + (opts.autocomplete ? ' autocomplete="' + opts.autocomplete + '"' : "") +
        (opts.placeholder ? ' placeholder="' + opts.placeholder + '"' : "") +
        (opts.extra || "") + '>';
    }
    return '<div class="field' + (opts.full ? " full" : "") + '"><label for="bk-' + name + '">' + label + (opts.required ? ' <span class="req" aria-hidden="true">*</span>' : "") + '</label>' + input + '<span class="field__error" role="alert"></span></div>';
  }

  function render() {
    var f = state.f, s = state.step, html = "";
    if (s === 0) {
      html = '<fieldset class="field-group" data-required-group data-msg="Veuillez choisir une session.">' +
        '<legend>Choisissez votre session</legend><div class="choice-list">' +
        f.sessions.map(function (se, i) {
          return '<label class="choice"><input type="radio" name="session" value="' + i + '"' + (state.session === i ? " checked" : "") + '>' +
            '<span class="choice__box"><span class="choice__radio" aria-hidden="true"></span>' +
            '<span><span class="choice__title">' + JM.esc(se.date) + '</span><span class="choice__sub">' + f.duree + ' · à l\'institut, Rennes</span></span>' +
            '<span class="choice__aside">' + (se.exemple ? '<span class="badge badge--todo">Date d\'exemple</span>' : "") +
            '<span>' + (se.places != null ? se.places + " place" + (se.places > 1 ? "s" : "") + " restante" + (se.places > 1 ? "s" : "") : "Places : à définir") + '</span></span></span></label>';
        }).join("") + '</div><span class="field__error" role="alert"></span></fieldset>' +
        '<p class="notice" style="margin-top:1.6rem">' + JM.icon("info") + '<span>Les dates et le nombre de places affichés sont des <strong>exemples</strong> : les sessions réelles seront communiquées par l\'institut.</span></p>';
    } else if (s === 1) {
      html = '<div class="form-grid">' +
        field("prenom", "Prénom", "text", { required: true, autocomplete: "given-name" }) +
        field("nom", "Nom", "text", { required: true, autocomplete: "family-name" }) +
        field("email", "E-mail", "email", { required: true, autocomplete: "email" }) +
        field("tel", "Téléphone", "tel", { required: true, autocomplete: "tel" }) +
        field("situation", "Votre situation", "select", { required: true, full: true, options: ["Je débute complètement", "Je pratique en loisir", "Je suis en activité", "Je prépare une reconversion"] }) +
        field("message", "Un mot pour la formatrice (facultatif)", "textarea", { full: true, placeholder: "Vos attentes, vos questions…" }) +
        '</div><p class="field__hint" style="margin-top:1.2rem">Démonstration : les informations saisies ne quittent pas votre navigateur et sont effacées à la fermeture.</p>';
    } else if (s === 2) {
      var se = f.sessions[state.session];
      html = '<dl class="recap">' +
        row("Formation", f.titre) + row("Session", se.date + (se.exemple ? " (exemple)" : "")) +
        row("Durée", f.duree + " · " + f.format) +
        row("Participante", state.data.prenom + " " + state.data.nom) +
        row("Contact", state.data.email + " · " + state.data.tel) +
        '<div class="recap__row recap__row--total"><dt>Tarif</dt><dd>' + JM.esc(priceLabel(f)) + '</dd></div>' +
        '</dl>' +
        '<div class="field" style="margin-top:1.6rem"><label class="checkbox"><input type="checkbox" name="cgv" required data-msg="Merci d\'accepter les conditions pour continuer."' + (state.data.cgv ? " checked" : "") + '>' +
        '<span>J\'accepte les conditions générales de vente des formations <span class="muted">(document à rédiger pour le site définitif)</span>.</span></label><span class="field__error" role="alert"></span></div>';
    } else if (s === 3) {
      html = '<div class="notice notice--demo" style="margin-bottom:1.6rem">' + JM.icon("lock") + '<span><strong>Paiement simulé.</strong> Ne saisissez pas de vraie carte bancaire : aucun paiement n\'est effectué. Utilisez le bouton ci-dessous pour remplir une carte de test.</span></div>' +
        '<div class="card-mock" aria-hidden="true"><span class="card-mock__chip"></span><span class="card-mock__num" id="bk-card-preview">•••• •••• •••• ••••</span>' +
        '<span class="card-mock__row"><span id="bk-name-preview">Titulaire</span><span id="bk-exp-preview">MM/AA</span></span></div>' +
        '<div class="form-grid">' +
          field("cardname", "Titulaire de la carte", "text", { required: true, full: true, autocomplete: "off" }) +
          field("cardnum", "Numéro de carte", "text", { required: true, full: true, autocomplete: "off", placeholder: "4242 4242 4242 4242", extra: ' inputmode="numeric" maxlength="19" data-digits="16" data-msg-format="Le numéro doit comporter 16 chiffres."' }) +
          field("cardexp", "Expiration", "text", { required: true, autocomplete: "off", placeholder: "MM/AA", extra: ' inputmode="numeric" maxlength="5" data-digits="4" data-msg-format="Format attendu : MM/AA."' }) +
          field("cardcvc", "Cryptogramme", "text", { required: true, autocomplete: "off", placeholder: "123", extra: ' inputmode="numeric" maxlength="3" data-digits="3" data-msg-format="3 chiffres attendus."' }) +
        '</div>' +
        '<button type="button" class="link-arrow" id="bk-fill" style="margin-top:1.6rem">Remplir avec une carte de test</button>';
    } else if (s === 4) {
      var se2 = f.sessions[state.session];
      html = '<div class="success">' +
        '<div class="success__icon">' + JM.icon("check") + '</div>' +
        '<p class="success__title">Merci ' + JM.esc(state.data.prenom) + ',<br><span class="italic">votre réservation est simulée.</span></p>' +
        '<p class="muted">' + JM.esc(f.titre) + ' · ' + JM.esc(se2.date) + '</p>' +
        '<div class="notice notice--demo">' + JM.icon("info") + '<span><strong>Ceci est une démonstration.</strong> Aucune place n\'a été réservée, aucune inscription n\'a été enregistrée et aucun paiement n\'a été effectué. Dans le site définitif, ce parcours déclenchera un paiement sécurisé, un e-mail de confirmation et la mise à jour automatique des places disponibles.</span></div>' +
        '</div>';
    }
    body.innerHTML = html;

    // Progression
    stepsEl.forEach(function (el, i) {
      el.classList.toggle("is-done", i < s);
      el.classList.toggle("is-current", i === s);
    });
    stepLabel.textContent = s < 4 ? "Étape " + (s + 1) + " sur 4 — " + STEPS[s] : "Confirmation";
    btnPrev.style.visibility = s === 0 || s === 4 ? "hidden" : "visible";
    if (s === 3) btnNext.innerHTML = "Simuler le paiement " + JM.icon("lock");
    else if (s === 4) btnNext.innerHTML = "Fermer";
    else btnNext.innerHTML = "Continuer " + JM.icon("arrow");

    if (s === 0) {
      body.querySelectorAll('input[name="session"]').forEach(function (r) {
        r.addEventListener("change", function () { state.session = +r.value; });
      });
    }
    if (s === 3) bindCard();
    body.scrollTop = 0;
    var first = body.querySelector("input, select, textarea");
    if (first && s > 0 && s < 4) setTimeout(function () { first.focus(); }, 60);
  }

  function row(k, v) { return '<div class="recap__row"><dt>' + k + '</dt><dd>' + JM.esc(v) + '</dd></div>'; }

  function bindCard() {
    var num = body.querySelector("#bk-cardnum"), exp = body.querySelector("#bk-cardexp"),
        cvc = body.querySelector("#bk-cardcvc"), name = body.querySelector("#bk-cardname");
    function upd() {
      var d = num.value.replace(/\D/g, "").slice(0, 16);
      num.value = d.replace(/(\d{4})(?=\d)/g, "$1 ");
      var e = exp.value.replace(/\D/g, "").slice(0, 4);
      exp.value = e.length > 2 ? e.slice(0, 2) + "/" + e.slice(2) : e;
      cvc.value = cvc.value.replace(/\D/g, "").slice(0, 3);
      body.querySelector("#bk-card-preview").textContent = (d + "••••••••••••••••").slice(0, 16).replace(/(.{4})(?=.)/g, "$1 ");
      body.querySelector("#bk-exp-preview").textContent = exp.value || "MM/AA";
      body.querySelector("#bk-name-preview").textContent = name.value || "Titulaire";
    }
    [num, exp, cvc, name].forEach(function (i) { i.addEventListener("input", upd); });
    body.querySelector("#bk-fill").addEventListener("click", function () {
      name.value = (state.data.prenom + " " + state.data.nom).trim();
      num.value = "4242424242424242"; exp.value = "1229"; cvc.value = "123";
      upd();
      body.querySelectorAll(".has-error").forEach(function (f) { f.classList.remove("has-error"); });
      body.querySelectorAll(".field__error").forEach(function (e) { e.textContent = ""; });
    });
    upd();
  }

  function save() {
    body.querySelectorAll("input, select, textarea").forEach(function (i) {
      if (i.name === "session" || /^card/.test(i.name)) return;
      state.data[i.name] = i.type === "checkbox" ? i.checked : i.value.trim();
    });
  }

  function next() {
    if (state.step === 4) { JM.modal.close(modal); return; }
    if (!JM.validate(body)) return;
    save();
    if (state.step === 3) {
      btnNext.setAttribute("disabled", "");
      btnNext.innerHTML = "Traitement simulé…";
      setTimeout(function () { btnNext.removeAttribute("disabled"); go(4); }, 900);
      return;
    }
    go(state.step + 1);
  }

  function go(n) {
    state.step = Math.max(0, Math.min(4, n));
    render();
  }

  JM.booking = {
    open: function (id, sessionIndex) {
      var f = JM.formationById(id);
      if (!f) return;
      if (!modal) build();
      state = { f: f, session: typeof sessionIndex === "number" ? sessionIndex : null, step: 0, data: {} };
      title.textContent = f.titre;
      render();
      JM.modal.open(modal);
    }
  };

  /* Boutons déclencheurs : <button data-book="id-formation" data-session="0"> */
  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-book]");
    if (!b) return;
    e.preventDefault();
    var s = b.getAttribute("data-session");
    JM.booking.open(b.getAttribute("data-book"), s !== null ? +s : undefined);
  });
})();

/* ==========================================================================
   JOLIES MAINS — Parcours de réservation intégré
   1. Prestations  2. Date & heure  3. Coordonnées  4. Récapitulatif  → Confirmation
   L'interface ne dépend que du fournisseur JM.booking.actif() :
   démonstration aujourd'hui, API Square demain, sans changer cette page.
   ========================================================================== */
(function () {
  "use strict";
  var JM = window.JM, doc = document, win = window;
  var P = JM.booking.actif();
  var R = JM.reservation, regles = R.regles || {};
  var CATS = [], BYVAR = {}, BYSVC = {};
  var STEPS = ["prestations", "date", "coordonnees", "recapitulatif", "confirmation"];
  var $ = function (id) { return doc.getElementById(id); };
  var esc = JM.esc || function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };

  var st = { sel: [], slot: null, day: null, month: null, cat: null, open: null, cliente: {}, step: "prestations" };
  var dispo = null, dispoKey = "", loading = false;

  /* ---------- Formats ---------- */
  var MOIS = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];
  var JOURS = ["dimanche", "lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi"];
  function euros(c) {
    if (c == null) return "Prix variable";
    if (c === 0) return "Gratuit";
    return (c / 100).toLocaleString("fr-FR", { minimumFractionDigits: c % 100 ? 2 : 0, maximumFractionDigits: 2 }) + "\u00a0€";
  }
  function duree(m) { var h = Math.floor(m / 60), r = m % 60; return h ? h + "\u00a0h" + (r ? "\u00a0" + (r < 10 ? "0" : "") + r : "") : r + "\u00a0min"; }
  function heure(d) { return d.getHours() + "\u00a0h\u00a0" + (d.getMinutes() < 10 ? "0" : "") + d.getMinutes(); }
  function jourLong(d) { var j = JOURS[d.getDay()]; return j.charAt(0).toUpperCase() + j.slice(1) + " " + d.getDate() + " " + MOIS[d.getMonth()] + " " + d.getFullYear(); }
  var MOIS_C = ["janv.", "févr.", "mars", "avr.", "mai", "juin", "juil.", "août", "sept.", "oct.", "nov.", "déc."];
  function jourCourt(d) { return JOURS[d.getDay()].slice(0, 3) + ". " + d.getDate() + " " + MOIS_C[d.getMonth()]; }
  function cle(d) { return d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate(); }
  function prixService(s) {
    var p = s.variantes.map(function (v) { return v.prix; });
    return p.every(function (x) { return x === p[0]; }) ? euros(p[0]) : "Prix variable";
  }
  function dureeService(s) {
    var d = s.variantes.map(function (v) { return v.duree; });
    return d.every(function (x) { return x === d[0]; }) ? duree(d[0]) : "dès " + duree(Math.min.apply(null, d));
  }
  function totals() {
    var t = 0, m = 0, variable = false;
    st.sel.forEach(function (id) { var v = BYVAR[id]; if (!v) return; m += v.v.duree; if (v.v.prix == null) variable = true; else t += v.v.prix; });
    return { prix: t, duree: m, variable: variable };
  }
  function thumb(s, cls) {
    return s.image
      ? '<span class="' + cls + '"><img src="assets/img/realisations/' + s.image + '-sm.webp" alt="" loading="lazy" decoding="async"></span>'
      : '<span class="' + cls + ' is-mono" aria-hidden="true">' + esc(s.nom.replace(/^Supplément\s+/i, "").charAt(0)) + '</span>';
  }

  /* ---------- Mémoire de la session (un rechargement ne perd rien) ---------- */
  function save() { try { sessionStorage.setItem("jm-bk", JSON.stringify({ sel: st.sel, slot: st.slot && st.slot.getTime(), cliente: st.cliente })); } catch (e) {} }
  function load() {
    try {
      var o = JSON.parse(sessionStorage.getItem("jm-bk") || "null"); if (!o) return;
      st.sel = (o.sel || []).filter(function (id) { return BYVAR[id]; });
      if (o.slot && o.slot > Date.now()) { st.slot = new Date(o.slot); st.day = new Date(st.slot); st.day.setHours(0, 0, 0, 0); }
      st.cliente = o.cliente || {};
    } catch (e) {}
  }

  /* ---------- 1. Prestations ---------- */
  function renderCats() {
    $("bk-cats").innerHTML = CATS.map(function (c) {
      var n = c.services.reduce(function (a, s) { return a + s.variantes.filter(function (v) { return st.sel.indexOf(v.id) > -1; }).length; }, 0);
      return '<button type="button" role="tab" class="bk-cat" data-cat="' + c.id + '" aria-selected="' + (c.id === st.cat) + '">' + esc(c.titre) +
        (n ? '<span class="bk-cat__n">' + n + '</span>' : "") + '</button>';
    }).join("");
  }
  function renderServices(animate) {
    var c = CATS.filter(function (x) { return x.id === st.cat; })[0]; if (!c) return;
    var box = $("bk-services");
    box.innerHTML = (c.id === "supplements" ? '<p class="bk-hint">Les suppléments s\'ajoutent à une prestation principale.</p>' : "") +
      c.services.map(function (s, i) {
        var open = st.open === s.id;
        return '<article class="bk-svc' + (open ? " is-open" : "") + '" data-svc="' + s.id + '" style="--k:' + i + '">' +
          '<button type="button" class="bk-svc__head" aria-expanded="' + open + '" aria-controls="bk-b-' + s.id + '">' +
            thumb(s, "bk-svc__img") +
            '<span class="bk-svc__main"><span class="bk-svc__name">' + esc(s.nom) + '</span>' +
            '<span class="bk-svc__meta">' + prixService(s) + ' <i>·</i> ' + dureeService(s) + '</span></span>' +
            '<span class="bk-svc__chev" aria-hidden="true"></span>' +
          '</button>' +
          '<div class="bk-svc__body" id="bk-b-' + s.id + '"><div class="bk-svc__inner">' +
            (s.description ? '<p class="bk-svc__desc">' + esc(s.description).replace(/\n/g, "<br>") + '</p>' : "") +
            '<ul class="bk-vars">' + s.variantes.map(function (v) {
              var on = st.sel.indexOf(v.id) > -1;
              return '<li class="bk-var' + (on ? " is-on" : "") + '"><span class="bk-var__name">' + esc(v.nom) + '</span>' +
                '<span class="bk-var__dur">' + duree(v.duree) + '</span><span class="bk-var__price">' + euros(v.prix) + '</span>' +
                '<button type="button" class="bk-add" data-var="' + v.id + '" aria-pressed="' + on + '" aria-label="' + (on ? "Retirer " : "Ajouter ") + esc(v.nom) + '">' +
                '<span class="bk-add__a">Ajouter</span><span class="bk-add__b">Ajoutée</span></button></li>';
            }).join("") + '</ul>' +
          '</div></div></article>';
      }).join("");
    if (animate) { box.classList.remove("is-swap"); void box.offsetWidth; box.classList.add("is-swap"); }
  }
  function toggleVar(id, btn) {
    var i = st.sel.indexOf(id);
    if (i > -1) st.sel.splice(i, 1); else st.sel.push(id);
    var on = i === -1;
    btn.setAttribute("aria-pressed", on);
    btn.setAttribute("aria-label", (on ? "Retirer " : "Ajouter ") + BYVAR[id].v.nom);
    btn.closest(".bk-var").classList.toggle("is-on", on);
    st.slot = null; dispo = null; /* la durée change : les créneaux sont recalculés */
    renderCats(); renderSummary(on ? id : null); save();
  }

  /* ---------- 2. Date & heure ---------- */
  function fetchDispo() {
    var t = totals(), key = st.sel.join(",");
    if (dispo && dispoKey === key) return Promise.resolve(dispo);
    loading = true;
    var debut = new Date(), fin = new Date(Date.now() + (regles.horizonJours || 60) * 864e5);
    return P.disponibilites({ variantes: st.sel.slice(), duree: t.duree, debut: debut, fin: fin }).then(function (list) {
      var map = {}; list.forEach(function (s) { (map[cle(s.debut)] = map[cle(s.debut)] || []).push(s.debut); });
      dispo = map; dispoKey = key; loading = false; return map;
    }, function () { loading = false; dispo = {}; return dispo; });
  }
  function renderDate() {
    $("bk-cal").innerHTML = '<div class="bk-loading"><span></span></div>';
    $("bk-slots").innerHTML = "";
    fetchDispo().then(function () {
      var keys = Object.keys(dispo).sort(function (a, b) { return dispo[a][0] - dispo[b][0]; });
      if (!st.month) { var f = keys.length ? dispo[keys[0]][0] : new Date(); st.month = new Date(f.getFullYear(), f.getMonth(), 1); }
      if (!st.day && keys.length) { st.day = new Date(dispo[keys[0]][0]); st.day.setHours(0, 0, 0, 0); }
      $("bk-next-days").innerHTML = keys.length ? '<p class="bk-next__label">Prochaines disponibilités</p><div class="bk-next__row">' + keys.slice(0, 4).map(function (k) {
        var d = dispo[k][0];
        return '<button type="button" class="bk-next__chip" data-day="' + k + '"><span>' + jourCourt(d) + '</span><b>' + heure(d) + '</b></button>';
      }).join("") + '</div>' : "";
      renderCal(); renderSlots();
    });
  }
  function renderCal() {
    var m = st.month, y = m.getFullYear(), mo = m.getMonth();
    var first = new Date(y, mo, 1), start = (first.getDay() + 6) % 7, days = new Date(y, mo + 1, 0).getDate();
    var today = new Date(); today.setHours(0, 0, 0, 0);
    var maxD = new Date(Date.now() + (regles.horizonJours || 60) * 864e5);
    var minMonth = new Date(today.getFullYear(), today.getMonth(), 1), maxMonth = new Date(maxD.getFullYear(), maxD.getMonth(), 1);
    var h = '<div class="bk-cal__head"><button type="button" class="bk-cal__nav" data-month="-1" aria-label="Mois précédent"' + (m <= minMonth ? " disabled" : "") + '><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M10 3L5 8l5 5"/></svg></button>' +
      '<p class="bk-cal__title" aria-live="polite">' + MOIS[mo].charAt(0).toUpperCase() + MOIS[mo].slice(1) + ' <span>' + y + '</span></p>' +
      '<button type="button" class="bk-cal__nav" data-month="1" aria-label="Mois suivant"' + (m >= maxMonth ? " disabled" : "") + '><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M6 3l5 5-5 5"/></svg></button></div>' +
      '<div class="bk-cal__grid" role="grid"><div class="bk-cal__dow" role="row">' + ["L", "M", "M", "J", "V", "S", "D"].map(function (d, i) { return '<span role="columnheader" aria-label="' + ["lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi", "dimanche"][i] + '">' + d + '</span>'; }).join("") + '</div><div class="bk-cal__days">';
    for (var i = 0; i < start; i++) h += '<span class="bk-day is-empty"></span>';
    for (var dnum = 1; dnum <= days; dnum++) {
      var d = new Date(y, mo, dnum), k = cle(d), slots = dispo[k] || [];
      var open = !!JM.booking.plages(d), past = d < today || d > maxD;
      var cls = "bk-day" + (slots.length ? " is-free" : "") + (!open ? " is-closed" : "") + (past ? " is-past" : "") +
        (open && !past && !slots.length ? " is-full" : "") + (st.day && cle(st.day) === k ? " is-sel" : "") + (cle(today) === k ? " is-today" : "");
      var lab = jourLong(d) + (slots.length ? ", " + slots.length + " créneaux" : (open && !past ? ", complet" : ", indisponible"));
      h += '<button type="button" class="' + cls + '" data-day="' + k + '" style="--k:' + (start + dnum) + '" aria-label="' + lab + '"' + (past || !open ? " disabled" : "") + (st.day && cle(st.day) === k ? ' aria-pressed="true"' : "") + '><span>' + dnum + '</span></button>';
    }
    h += '</div></div><p class="bk-cal__legend"><span class="is-free">Disponible</span><span class="is-full">Complet</span></p>';
    $("bk-cal").innerHTML = h;
  }
  function renderSlots() {
    var box = $("bk-slots");
    if (!st.day) { box.innerHTML = '<p class="bk-slots__empty">Aucune disponibilité dans les ' + (regles.horizonJours || 60) + ' prochains jours.</p>'; return; }
    var list = dispo[cle(st.day)] || [];
    var head = '<p class="bk-slots__day">' + jourLong(st.day) + '</p>';
    if (!list.length) {
      box.innerHTML = head + '<div class="bk-slots__empty"><p>Cette journée est complète.</p><button type="button" class="btn btn--ghost btn--sm" data-wait-day="' + cle(st.day) + '">Être prévenue si une place se libère</button></div>';
      return;
    }
    var groups = [["Matin", list.filter(function (d) { return d.getHours() < 12; })], ["Après-midi", list.filter(function (d) { return d.getHours() >= 12; })]];
    box.innerHTML = head + groups.filter(function (g) { return g[1].length; }).map(function (g) {
      return '<div class="bk-slots__group"><p class="bk-slots__label">' + g[0] + '</p><div class="bk-slots__grid">' + g[1].map(function (d, i) {
        var on = st.slot && st.slot.getTime() === d.getTime();
        return '<button type="button" class="bk-slot' + (on ? " is-sel" : "") + '" data-slot="' + d.getTime() + '" aria-pressed="' + !!on + '" style="--k:' + i + '">' + heure(d) + '</button>';
      }).join("") + '</div></div>';
    }).join("") + '<p class="bk-slots__note">Réservation possible au moins ' + (regles.delaiMinimumHeures || 24) + '&nbsp;h à l\'avance, jusqu\'à ' + (regles.horizonJours || 60) + '&nbsp;jours.</p>';
    box.classList.remove("is-swap"); void box.offsetWidth; box.classList.add("is-swap");
  }

  /* ---------- 3. Coordonnées ---------- */
  function policy() {
    var t = [];
    if (regles.carteRequise) t.push("Une carte bancaire est demandée pour garantir votre rendez-vous.");
    if (regles.absenceFrais) t.push("En cas d'annulation moins de " + regles.absenceDelaiHeures + "\u00a0h avant le rendez-vous ou d'absence, des frais de " + euros(regles.absenceFrais) + " peuvent être appliqués.");
    if (regles.typeReservation === "request") t.push("Votre réservation est une demande&nbsp;: l'institut la confirme.");
    return t.join(" ");
  }
  function fillForm() {
    var c = st.cliente;
    ["prenom", "nom", "email", "tel", "note"].forEach(function (k) { var el = $("bk-" + k); if (el && c[k]) el.value = c[k]; });
    $("bk-policy").innerHTML = policy();
  }
  function setErr(el, msg) { var f = el.closest(".field"); if (f) { f.classList.toggle("has-error", !!msg); var e = f.querySelector(".field__error"); if (e) e.textContent = msg || ""; } el.setAttribute("aria-invalid", msg ? "true" : "false"); }
  function validForm() {
    var ok = true, first = null;
    function chk(id, test, msg) { var el = $(id), bad = !test(el.value.trim()); setErr(el, bad ? msg : ""); if (bad) { ok = false; first = first || el; } }
    chk("bk-prenom", function (v) { return v.length > 0; }, "Indiquez votre prénom.");
    chk("bk-nom", function (v) { return v.length > 0; }, "Indiquez votre nom.");
    chk("bk-email", function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v); }, "Indiquez une adresse e-mail valide.");
    chk("bk-tel", function (v) { return v.replace(/[^\d]/g, "").length >= 9; }, "Indiquez un numéro de téléphone valide.");
    var cons = $("bk-consent"); $("bk-consent-err").textContent = cons.checked ? "" : "Merci de cocher cette case pour continuer.";
    cons.closest(".choice").classList.toggle("has-error", !cons.checked);
    if (!cons.checked) { ok = false; first = first || cons; }
    if (first) first.focus();
    st.cliente = { prenom: $("bk-prenom").value.trim(), nom: $("bk-nom").value.trim(), email: $("bk-email").value.trim(), tel: $("bk-tel").value.trim(), note: $("bk-note").value.trim() };
    save();
    return ok;
  }

  /* ---------- 4. Récapitulatif ---------- */
  function renderRecap() {
    var t = totals(), end = new Date(st.slot.getTime() + t.duree * 6e4), c = st.cliente;
    $("bk-recap").innerHTML =
      '<div class="bk-recap__block"><div class="bk-recap__top"><p class="bk-recap__label">Prestations</p><button type="button" class="bk-edit" data-goto="prestations">Modifier</button></div>' +
        '<ul class="bk-recap__list">' + st.sel.map(function (id) { var x = BYVAR[id]; return '<li>' + thumb(x.s, "bk-recap__img") + '<span><b>' + esc(x.v.nom) + '</b><small>' + duree(x.v.duree) + '</small></span><em>' + euros(x.v.prix) + '</em></li>'; }).join("") + '</ul></div>' +
      '<div class="bk-recap__block"><div class="bk-recap__top"><p class="bk-recap__label">Date &amp; heure</p><button type="button" class="bk-edit" data-goto="date">Modifier</button></div>' +
        '<p class="bk-recap__big">' + jourLong(st.slot) + '</p><p class="bk-recap__sub">' + heure(st.slot) + ' – ' + heure(end) + ' · ' + duree(t.duree) + ' · Jolies Mains, ' + esc(JM.site.adresse.rue) + ', Rennes</p></div>' +
      '<div class="bk-recap__block"><div class="bk-recap__top"><p class="bk-recap__label">Vos coordonnées</p><button type="button" class="bk-edit" data-goto="coordonnees">Modifier</button></div>' +
        '<p class="bk-recap__sub">' + esc(c.prenom + " " + c.nom) + '<br>' + esc(c.email) + ' · ' + esc(c.tel) + (c.note ? '<br><i>« ' + esc(c.note) + ' »</i>' : "") + '</p></div>' +
      '<div class="bk-recap__total"><span>Total</span><b>' + (t.prix || !t.variable ? euros(t.prix) : "") + (t.variable ? (t.prix ? " + " : "") + "prix variable" : "") + '</b></div>' +
      '<p class="bk-recap__policy">' + policy() + '</p>' +
      '<div class="bk-demo bk-demo--inline"><span class="badge badge--demo">Démonstration</span><p>Le bouton ci-dessous simule l\'envoi. <strong>Aucun rendez-vous ne sera enregistré</strong> dans le planning de l\'institut.</p></div>';
  }

  /* ---------- Confirmation ---------- */
  function confirm() {
    var btn = $("bk-continue"); btn.disabled = true; btn.classList.add("is-busy"); btn.textContent = "Envoi…";
    var payload = { variantes: st.sel.slice(), debut: st.slot, cliente: st.cliente, note: st.cliente.note };
    P.reserver(payload).then(function (res) {
      btn.disabled = false; btn.classList.remove("is-busy");
      var demo = res.statut === "demo";
      $("bk-t5").innerHTML = (demo ? "Merci, " : "Demande envoyée, ") + esc(st.cliente.prenom) + '<span class="italic">.</span>';
      var first = BYVAR[st.sel[0]];
      $("bk-done-body").innerHTML = demo
        ? '<div class="bk-demo bk-demo--strong"><span class="badge badge--demo">Démonstration</span><p><strong>Aucun rendez-vous n\'a été enregistré</strong> et aucun message n\'a été envoyé. Une fois le site relié au planning Square de l\'institut, cette étape transmettra votre demande à Jade, qui la confirmera.</p></div>' +
          '<p class="bk-done__recap">Votre simulation&nbsp;: <b>' + esc(first.v.nom) + (st.sel.length > 1 ? " + " + (st.sel.length - 1) + " autre" + (st.sel.length > 2 ? "s" : "") : "") + '</b>, ' + jourLong(st.slot).toLowerCase() + ' à ' + heure(st.slot) + '.</p>' +
          '<div class="btn-row bk-done__ctas"><a class="btn btn--bordeaux" href="' + JM.squareLink(first.s.id) + '" target="_blank" rel="noopener">Réserver réellement sur Square</a><a class="btn btn--ghost" href="index.html">Retour à l\'accueil</a></div>'
        : '<p class="bk-done__recap">Votre demande pour le ' + jourLong(st.slot).toLowerCase() + ' à ' + heure(st.slot) + ' a bien été transmise à l\'institut. Vous recevrez un e-mail dès sa confirmation.</p><div class="btn-row bk-done__ctas"><a class="btn btn--ghost" href="index.html">Retour à l\'accueil</a></div>';
      try { sessionStorage.removeItem("jm-bk"); } catch (e) {}
      show("confirmation");
    }, function () {
      btn.disabled = false; btn.classList.remove("is-busy"); btn.textContent = "Confirmer la demande";
      alert("La réservation n'a pas pu aboutir. Merci de réessayer ou d'appeler l'institut au " + JM.site.telephone + ".");
    });
  }

  /* ---------- Résumé ---------- */
  function renderSummary(added) {
    var t = totals();
    $("bk-sum-list").innerHTML = st.sel.length ? st.sel.map(function (id) {
      var x = BYVAR[id];
      return '<li' + (id === added ? ' class="is-new"' : "") + '><span>' + esc(x.v.nom) + '</span><em>' + euros(x.v.prix) + '</em>' +
        (st.step === "prestations" ? '<button type="button" class="bk-sum__rm" data-rm="' + id + '" aria-label="Retirer ' + esc(x.v.nom) + '">×</button>' : "") + '</li>';
    }).join("") : '<li class="bk-sum__empty">Aucune prestation pour le moment.</li>';
    $("bk-sum-dur").textContent = st.sel.length ? duree(t.duree) : "—";
    $("bk-sum-total").textContent = !st.sel.length ? "—" : (t.prix || !t.variable ? euros(t.prix) : "") + (t.variable ? (t.prix ? " + " : "") + "variable" : "");
    $("bk-sum-when").innerHTML = st.slot ? '<span>' + jourLong(st.slot) + '</span><b>' + heure(st.slot) + '</b>' : "";
    $("bk-sum").dataset.count = st.sel.length;
    $("bk-sum").classList.toggle("has-items", st.sel.length > 0);
    var c = $("bk-continue"), b = $("bk-back");
    var label = { prestations: "Suivant", date: "Suivant", coordonnees: "Vérifier", recapitulatif: "Confirmer la demande" }[st.step] || "Suivant";
    c.textContent = label;
    c.disabled = (st.step === "prestations" && !st.sel.length) || (st.step === "date" && !st.slot);
    b.hidden = st.step === "prestations";
    if (added) { var s = $("bk-sum"); s.classList.remove("is-pulse"); void s.offsetWidth; s.classList.add("is-pulse"); }
  }

  /* ---------- Étapes ---------- */
  function allowed(step) {
    if (step === "prestations") return true;
    if (!st.sel.length) return false;
    if (step === "date") return true;
    if (!st.slot) return false;
    if (step === "coordonnees") return true;
    return !!(st.cliente.prenom && st.cliente.email);
  }
  function show(step) {
    st.step = step;
    var idx = STEPS.indexOf(step);
    doc.querySelectorAll(".bk-panel").forEach(function (p) {
      var on = p.getAttribute("data-panel") === step;
      if (on && p.hidden) { p.hidden = false; p.classList.remove("is-in"); void p.offsetWidth; p.classList.add("is-in"); }
      else if (!on) p.hidden = true;
    });
    doc.querySelectorAll("#bk-steps li").forEach(function (li, i) {
      li.classList.toggle("is-current", i === idx); li.classList.toggle("is-done", i < idx);
      var b = li.querySelector("button"); b.disabled = !(i < idx) || step === "confirmation";
      if (i === idx) b.setAttribute("aria-current", "step"); else b.removeAttribute("aria-current");
    });
    doc.body.classList.toggle("bk-is-done", step === "confirmation");
    if (step === "prestations") { renderCats(); renderServices(); }
    if (step === "date") renderDate();
    if (step === "coordonnees") fillForm();
    if (step === "recapitulatif") renderRecap();
    renderSummary();
    var top = doc.querySelector(".bk-layout").getBoundingClientRect().top + win.scrollY - 100;
    if (win.scrollY > top) win.scrollTo({ top: top, behavior: JM.reduced ? "auto" : "smooth" });
  }
  function go(step) {
    if (!allowed(step)) step = STEPS.filter(allowed).pop();
    if (location.hash.slice(1) !== step) location.hash = step; else show(step);
  }
  win.addEventListener("hashchange", function () {
    var s = location.hash.slice(1);
    if (STEPS.indexOf(s) === -1) s = "prestations";
    if (s === "confirmation" && st.step !== "confirmation") s = "recapitulatif";
    if (!allowed(s)) { go(s); return; }
    show(s);
  });

  /* ---------- Événements ---------- */
  doc.addEventListener("click", function (e) {
    var t = e.target.closest("button, a"); if (!t) return;
    if (t.matches(".bk-cat")) {
      st.cat = t.getAttribute("data-cat"); st.open = null;
      var c = CATS.filter(function (x) { return x.id === st.cat; })[0]; if (c && c.services.length) st.open = c.services[0].id;
      renderCats(); renderServices(true); return;
    }
    if (t.matches(".bk-svc__head")) {
      var art = t.closest(".bk-svc"), id = art.getAttribute("data-svc"), open = !art.classList.contains("is-open");
      doc.querySelectorAll(".bk-svc.is-open").forEach(function (a) { if (a !== art) { a.classList.remove("is-open"); a.querySelector(".bk-svc__head").setAttribute("aria-expanded", "false"); } });
      art.classList.toggle("is-open", open); t.setAttribute("aria-expanded", open); st.open = open ? id : null; return;
    }
    if (t.matches(".bk-add")) { toggleVar(t.getAttribute("data-var"), t); return; }
    if (t.matches(".bk-sum__rm")) {
      var rid = t.getAttribute("data-rm"), b = doc.querySelector('.bk-add[data-var="' + rid + '"]');
      if (b) toggleVar(rid, b); else { st.sel.splice(st.sel.indexOf(rid), 1); st.slot = null; dispo = null; renderCats(); renderSummary(); save(); }
      return;
    }
    if (t.matches("[data-month]")) { st.month = new Date(st.month.getFullYear(), st.month.getMonth() + (+t.getAttribute("data-month")), 1); renderCal(); return; }
    if (t.matches(".bk-day, .bk-next__chip")) {
      var p = t.getAttribute("data-day").split("-"); st.day = new Date(+p[0], +p[1] - 1, +p[2]);
      st.month = new Date(st.day.getFullYear(), st.day.getMonth(), 1);
      renderCal(); renderSlots();
      if (win.innerWidth < 900) $("bk-slots").scrollIntoView({ behavior: JM.reduced ? "auto" : "smooth", block: "start" });
      return;
    }
    if (t.matches(".bk-slot")) { st.slot = new Date(+t.getAttribute("data-slot")); renderSlots(); renderSummary(); save(); return; }
    if (t.matches("[data-goto]")) { go(t.getAttribute("data-goto")); return; }
    if (t.id === "bk-continue") {
      if (st.step === "prestations") go("date");
      else if (st.step === "date") go("coordonnees");
      else if (st.step === "coordonnees") { if (validForm()) go("recapitulatif"); }
      else if (st.step === "recapitulatif") confirm();
      return;
    }
    if (t.id === "bk-back") { history.length > 1 ? history.back() : go(STEPS[Math.max(0, STEPS.indexOf(st.step) - 1)]); return; }
    if (t.id === "bk-wait-open" || t.matches("[data-wait-day]")) { openWait(t.getAttribute("data-wait-day")); return; }
    if (t.matches(".bk-sum__card") || t.closest(".bk-sum__toggle")) return;
  });
  /* Téléphone : toucher le résumé l'ouvre en panneau */
  $("bk-sum").addEventListener("click", function (e) {
    if (win.innerWidth >= 900 || e.target.closest("button")) return;
    this.classList.toggle("is-open");
  });

  /* ---------- Liste d'attente ---------- */
  var waitRelease = null, waitOpener = null;
  function openWait(dayKey) {
    var sheet = $("bk-wait"), days = [], d = new Date(); d.setHours(0, 0, 0, 0);
    for (var i = 1; days.length < 12 && i < 40; i++) { var x = new Date(d); x.setDate(d.getDate() + i); if (JM.booking.plages(x)) days.push(x); }
    $("bk-wait-days").innerHTML = days.map(function (x) {
      var k = cle(x);
      return '<label class="bk-chip"><input type="checkbox" name="jours" value="' + k + '"' + (k === dayKey ? " checked" : "") + '><span>' + jourCourt(x) + '</span></label>';
    }).join("");
    if (st.cliente.prenom) $("bw-prenom").value = st.cliente.prenom;
    if (st.cliente.email) $("bw-email").value = st.cliente.email;
    $("bk-wait-form").hidden = false; $("bk-wait-done").hidden = true;
    waitOpener = doc.activeElement;
    sheet.hidden = false; requestAnimationFrame(function () { sheet.classList.add("is-open"); });
    JM.lockScroll && JM.lockScroll(true);
    waitRelease = JM.trapFocus ? JM.trapFocus(sheet) : null;
    setTimeout(function () { var f = sheet.querySelector("input"); if (f) f.focus(); }, 80);
  }
  function closeWait() {
    var sheet = $("bk-wait"); if (sheet.hidden) return;
    sheet.classList.remove("is-open");
    setTimeout(function () { sheet.hidden = true; }, JM.reduced ? 0 : 450);
    JM.lockScroll && JM.lockScroll(false);
    if (waitRelease) waitRelease();
    if (waitOpener && waitOpener.focus) waitOpener.focus();
  }
  $("bk-wait").addEventListener("click", function (e) { if (e.target.closest("[data-close]")) closeWait(); });
  doc.addEventListener("keydown", function (e) { if (e.key === "Escape") closeWait(); });
  $("bk-wait-form").addEventListener("submit", function (e) {
    e.preventDefault();
    var jours = [].slice.call(doc.querySelectorAll('#bk-wait-days input:checked')).map(function (i) { return i.value; });
    var ok = true;
    var daysBox = $("bk-wait-days"); daysBox.classList.toggle("has-error", !jours.length); if (!jours.length) ok = false;
    var pn = $("bw-prenom"), em = $("bw-email");
    setErr(pn, pn.value.trim() ? "" : "Indiquez votre prénom."); if (!pn.value.trim()) ok = false;
    var emOk = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(em.value.trim()); setErr(em, emOk ? "" : "Indiquez une adresse e-mail valide."); if (!emOk) ok = false;
    if (!ok) return;
    var moment = (doc.querySelector('#bk-wait-moment input:checked') || {}).value;
    P.listeAttente({ variantes: st.sel.slice(), jours: jours, moment: moment, cliente: { prenom: pn.value.trim(), email: em.value.trim() } }).then(function (res) {
      $("bk-wait-form").hidden = true;
      var box = $("bk-wait-done"); box.hidden = false;
      box.innerHTML = '<svg class="bk-done__mark bk-done__mark--sm" viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="56"/><path d="M38 62l15 15 30-34"/></svg>' +
        (res.statut === "demo"
          ? '<p class="bk-wait__ok">C\'est noté, ' + esc(pn.value.trim()) + '.</p><div class="bk-demo bk-demo--inline"><span class="badge badge--demo">Démonstration</span><p><strong>Aucune inscription n\'a été enregistrée.</strong> Dans la version connectée, vous seriez prévenue par e-mail dès qu\'une place se libère sur l\'un des jours choisis.</p></div>'
          : '<p class="bk-wait__ok">C\'est noté&nbsp;: vous serez prévenue par e-mail dès qu\'une place se libère.</p>') +
        '<button type="button" class="btn btn--ghost btn--sm" data-close>Fermer</button>';
      box.querySelector("[data-close]").focus();
    });
  });

  /* ---------- Démarrage ---------- */
  P.catalogue().then(function (cats) {
    CATS = cats;
    CATS.forEach(function (c) { c.services.forEach(function (s) { BYSVC[s.id] = { s: s, c: c }; s.variantes.forEach(function (v) { BYVAR[v.id] = { v: v, s: s, c: c }; }); }); });
    load();
    var q = new URLSearchParams(location.search), pre = q.get("prestation");
    if (pre && BYSVC[pre]) { st.cat = BYSVC[pre].c.id; st.open = pre; }
    else if (pre && BYVAR[pre]) { st.cat = BYVAR[pre].c.id; st.open = BYVAR[pre].s.id; if (st.sel.indexOf(pre) === -1) st.sel.push(pre); }
    if (!st.cat) { st.cat = CATS[0].id; st.open = CATS[0].services[0].id; }
    var real = doc.querySelector('[data-site="square-real"]'); if (real) real.href = pre && BYSVC[pre] ? JM.squareLink(pre) : JM.site.square.accueil;
    var h = location.hash.slice(1);
    if (STEPS.indexOf(h) > 0 && allowed(h) && h !== "confirmation") show(h);
    else { if (location.hash && h !== "prestations") history.replaceState(null, "", location.pathname + location.search + "#prestations"); show("prestations"); }
    if (pre) setTimeout(function () { var el = doc.querySelector('.bk-svc[data-svc="' + st.open + '"]'); if (el && el.getBoundingClientRect().top > win.innerHeight * 0.8) el.scrollIntoView({ block: "center", behavior: "auto" }); }, 400);
  });
})();

/* JOLIES MAINS — Coaching privé : formulaire de demande de devis (DÉMONSTRATION) */
(function () {
  "use strict";
  var JM = window.JM;
  var form = document.getElementById("devis-form");
  var card = document.getElementById("devis-card");
  var villeField = document.getElementById("ville-field");
  var ville = document.getElementById("d-ville");
  var formHTML = card.innerHTML;

  function bind() {
    form = document.getElementById("devis-form");
    villeField = document.getElementById("ville-field");
    ville = document.getElementById("d-ville");

    form.querySelectorAll('input[name="lieu"]').forEach(function (r) {
      r.addEventListener("change", function () {
        var away = form.querySelector('input[name="lieu"]:checked').value === "En déplacement";
        villeField.hidden = !away;
        if (away) ville.setAttribute("required", ""); else { ville.removeAttribute("required"); ville.value = ""; }
      });
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!JM.validate(form)) return;
      var fd = new FormData(form);
      var get = function (k) { return (fd.get(k) || "").toString().trim(); };
      var all = function (k) { return fd.getAll(k).join(", "); };
      var btn = form.querySelector('button[type="submit"]');
      btn.setAttribute("disabled", "");
      btn.textContent = "Envoi simulé…";

      setTimeout(function () {
        var rows = [
          ["Nom", get("prenom") + " " + get("nom")],
          ["Contact", get("email") + " · " + get("tel")],
          ["Niveau", get("niveau")],
          ["Objectifs", all("objectifs")],
          ["Techniques", all("techniques") || "—"],
          ["Durée", get("jours")],
          ["Lieu", get("lieu") + (get("ville") ? " — " + get("ville") : "")],
          ["Période", get("periode") || "—"]
        ];
        card.innerHTML =
          '<div class="success" tabindex="-1" id="devis-success">' +
            '<div class="success__icon">' + JM.icon("check") + '</div>' +
            '<p class="success__title">Merci ' + JM.esc(get("prenom")) + ',<br><span class="italic">votre demande est prête.</span></p>' +
            '<dl class="recap" style="text-align:left;margin-top:1.6rem">' + rows.map(function (r) {
              return '<div class="recap__row"><dt>' + r[0] + '</dt><dd>' + JM.esc(r[1]) + '</dd></div>';
            }).join("") + '</dl>' +
            '<div class="notice notice--demo">' + JM.icon("info") + '<span><strong>Ceci est une démonstration :</strong> la demande n\'a pas été envoyée et aucune donnée n\'a été enregistrée. Dans le site définitif, l\'institut la recevra par e-mail et vous recontactera pour établir votre devis.</span></div>' +
            '<div class="btn-row" style="justify-content:center;margin-top:2rem">' +
              '<button class="btn btn--ghost btn--sm" type="button" id="devis-reset">Nouvelle demande</button>' +
              '<a class="btn btn--sm" href="formations.html">Voir les formations de groupe</a>' +
            '</div>' +
          '</div>';
        var ok = document.getElementById("devis-success");
        ok.focus({ preventScroll: true });
        card.scrollIntoView({ behavior: "smooth", block: "start" });
        document.getElementById("devis-reset").addEventListener("click", function () {
          card.innerHTML = formHTML;
          bind();
          card.querySelector("input").focus();
        });
      }, 900);
    });
  }

  bind();
  JM.reveal();
})();

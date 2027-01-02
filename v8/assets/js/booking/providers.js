/* ==========================================================================
   JOLIES MAINS — Fournisseurs de réservation
   --------------------------------------------------------------------------
   L'interface (assets/js/pages/reservation.js) ne parle qu'à ce contrat :

     catalogue()                         → Promise<[catégories]>
     disponibilites({ variantes, duree, debut, fin })
                                         → Promise<[{ debut: Date }]>
     reserver({ variantes, debut, cliente, note })
                                         → Promise<{ statut, reference? }>
     listeAttente({ variantes, jours, moment, cliente })
                                         → Promise<{ statut }>

   - JM.booking.demo   : données Square réelles pour les prestations, créneaux
                         FICTIFS, n'enregistre rien (statut "demo").
   - JM.booking.square : appelle le relais sécurisé qui parle à l'API Square
                         (le jeton Square ne doit jamais être dans le site).
   Le choix se fait dans assets/js/data/site.js → JM.site.reservation.mode.
   ========================================================================== */
(function () {
  "use strict";
  var JM = window.JM = window.JM || {};
  JM.booking = JM.booking || {};
  var R = JM.reservation || {};
  var regles = R.regles || {};

  /* ---------- Horaires d'ouverture (depuis JM.site.horaires) ---------- */
  var JOURS = ["Dimanche", "Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi"];
  function plages(date) {
    var h = (JM.site.horaires || []).filter(function (x) { return x.jour === JOURS[date.getDay()]; })[0];
    if (!h || h.ferme) return null;
    var m = h.heures.match(/(\d{1,2})h(\d{2})\s*[–-]\s*(\d{1,2})h(\d{2})/);
    if (!m) return null;
    return { debut: +m[1] * 60 + +m[2], fin: +m[3] * 60 + +m[4] };
  }
  JM.booking.plages = plages;

  /* Générateur pseudo-aléatoire stable par date : la démonstration affiche
     toujours les mêmes créneaux « occupés » pour un jour donné. */
  function graine(str) { var h = 2166136261; for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return function () { h = Math.imul(h ^ (h >>> 15), 2246822507); h = Math.imul(h ^ (h >>> 13), 3266489909); h ^= h >>> 16; return (h >>> 0) / 4294967296; }; }
  function cle(d) { return d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate(); }

  /* ---------- Fournisseur de démonstration ---------- */
  JM.booking.demo = {
    nom: "demo",
    catalogue: function () { return Promise.resolve(R.catalogue || []); },
    disponibilites: function (q) {
      var out = [], now = new Date();
      var min = new Date(now.getTime() + (regles.delaiMinimumHeures || 24) * 3600e3);
      var max = new Date(now.getTime() + (regles.horizonJours || 60) * 864e5);
      var d = new Date(q.debut); d.setHours(0, 0, 0, 0);
      var fin = new Date(q.fin);
      var duree = Math.max(15, q.duree || 30);
      while (d <= fin) {
        var p = plages(d);
        if (p) {
          var rnd = graine("jm" + cle(d));
          /* quelques rendez-vous déjà pris (fictifs), parfois une journée complète */
          var occupe = [], plein = rnd() < 0.12;
          var t = p.debut;
          while (t < p.fin) { var len = [60, 75, 90, 120][Math.floor(rnd() * 4)]; if (rnd() < 0.42) occupe.push([t, t + len]); t += len + 30 * Math.floor(rnd() * 2); }
          for (var s = p.debut; s + duree <= p.fin; s += 30) {
            if (plein) break;
            var e = s + duree, libre = true;
            for (var k = 0; k < occupe.length; k++) if (s < occupe[k][1] && e > occupe[k][0]) { libre = false; break; }
            if (!libre) continue;
            var dt = new Date(d); dt.setHours(Math.floor(s / 60), s % 60, 0, 0);
            if (dt >= min && dt <= max) out.push({ debut: dt });
          }
        }
        d.setDate(d.getDate() + 1);
      }
      return new Promise(function (res) { setTimeout(function () { res(out); }, 260); });
    },
    reserver: function () { return new Promise(function (res) { setTimeout(function () { res({ statut: "demo" }); }, 900); }); },
    listeAttente: function () { return new Promise(function (res) { setTimeout(function () { res({ statut: "demo" }); }, 700); }); }
  };

  /* ---------- Fournisseur Square (via le relais sécurisé) ----------
     Prêt pour la connexion : il suffit de déployer le relais décrit dans
     docs/connexion-square.md puis de passer JM.site.reservation.mode à
     "square" et d'indiquer son adresse dans "relais". */
  function relais(chemin, corps) {
    var base = (JM.site.reservation || {}).relais;
    if (!base) return Promise.reject(new Error("Relais Square non configuré"));
    return fetch(base.replace(/\/$/, "") + chemin, corps ? { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(corps) } : {})
      .then(function (r) { if (!r.ok) throw new Error("Square : " + r.status); return r.json(); });
  }
  JM.booking.square = {
    nom: "square",
    catalogue: function () { return relais("/catalogue"); },
    disponibilites: function (q) {
      return relais("/disponibilites", {
        locationId: R.squareLocationId, variantes: q.variantes,
        debut: new Date(q.debut).toISOString(), fin: new Date(q.fin).toISOString()
      }).then(function (list) { return list.map(function (x) { return { debut: new Date(x.debut) }; }); });
    },
    reserver: function (b) {
      return relais("/reservations", {
        locationId: R.squareLocationId, variantes: b.variantes, debut: new Date(b.debut).toISOString(),
        cliente: b.cliente, note: b.note || "", cleIdempotence: (window.crypto && crypto.randomUUID) ? crypto.randomUUID() : String(Date.now())
      });
    },
    listeAttente: function (w) { return relais("/liste-attente", w); }
  };

  JM.booking.actif = function () {
    var conf = JM.site.reservation || {};
    return conf.mode === "square" && conf.relais ? JM.booking.square : JM.booking.demo;
  };
})();

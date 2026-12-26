/* ==========================================================================
   JOLIES MAINS — Informations générales de l'institut
   --------------------------------------------------------------------------
   Modifiez ce fichier pour mettre à jour les coordonnées, horaires et liens
   affichés sur l'ensemble du site (en-tête, pied de page, contact…).
   Source : fiche publique Square de l'institut (relevée le 13/12/2026).
   ========================================================================== */
window.JM = window.JM || {};

JM.site = {
  nom: "Jolies Mains",
  signature: "Haute onglerie & transmission",
  ville: "Rennes",

  // À compléter : prénom de la fondatrice tel qu'elle souhaite l'afficher.
  // Laisser vide ("") tant qu'il n'est pas communiqué.
  fondatrice: "Jade",

  adresse: {
    rue: "37 rue de la Motte Baril",
    codePostal: "35000",
    ville: "Rennes",
    itineraire: "https://www.google.com/maps/search/?api=1&query=37+rue+de+la+Motte+Baril+35000+Rennes",
    carteEmbed: "https://maps.google.com/maps?q=37%20rue%20de%20la%20Motte%20Baril%2C%2035000%20Rennes&z=16&output=embed"
  },

  telephone: "07 66 61 42 34",
  telephoneLien: "tel:+33766614234",
  email: "contact.joliesmains@gmail.com",

  instagram: {
    compte: "@institut_joliesmains",
    url: "https://www.instagram.com/institut_joliesmains/"
  },

  // Lien principal de réservation (liste de toutes les prestations sur Square)
  square: {
    accueil: "https://book.squareup.com/appointments/9p1neoun1b1fpg/location/L7FYDMC87MAEY/services",
    // Lien d'une prestation précise : base + identifiant Square de la prestation
    prestationBase: "https://book.squareup.com/appointments/9p1neoun1b1fpg/location/L7FYDMC87MAEY/services/",
    carteCadeau: "https://app.squareup.com/gift/MLAJ5XC5EGNK7/order"
  },

  // Horaires (jours dans l'ordre d'affichage). "ferme: true" pour un jour fermé.
  horaires: [
    { jour: "Lundi", heures: "14h00 – 19h00" },
    { jour: "Mardi", heures: "9h30 – 19h00" },
    { jour: "Mercredi", heures: "9h30 – 19h00" },
    { jour: "Jeudi", heures: "9h30 – 19h00" },
    { jour: "Vendredi", heures: "9h30 – 19h00" },
    { jour: "Samedi", heures: "9h30 – 13h00" },
    { jour: "Dimanche", heures: "Fermé", ferme: true }
  ]
};

/* Construit le lien Square d'une prestation à partir de son identifiant. */
JM.squareLink = function (id) {
  return id ? JM.site.square.prestationBase + id : JM.site.square.accueil;
};

/* --------------------------------------------------------------------------
   Réservation intégrée au site
   - mode "demo"   : parcours complet, créneaux fictifs, rien n'est enregistré.
   - mode "square" : le parcours interroge l'API Square via un petit relais
                     sécurisé (adresse dans "relais"). Voir docs/connexion-square.md.
   Tant que la connexion n'est pas autorisée par l'institut, laisser "demo".
   -------------------------------------------------------------------------- */
JM.site.reservation = {
  mode: "demo",
  relais: ""
};

/* Lien vers le parcours de réservation du site (optionnellement une prestation). */
JM.bookingUrl = function (serviceId) {
  return "reservation.html" + (serviceId ? "?prestation=" + encodeURIComponent(serviceId) : "");
};

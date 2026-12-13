/* ==========================================================================
   JOLIES MAINS — Boutique digitale (PROJET FUTUR — DÉMONSTRATION)
   --------------------------------------------------------------------------
   ⚠ Tous les produits ci-dessous sont des EXEMPLES FICTIFS destinés à
   illustrer le futur fonctionnement de la boutique. Titres, contenus et prix
   sont indicatifs et seront définis avec la cliente.
   ========================================================================== */
window.JM = window.JM || {};

JM.boutique = [
  {
    id: "fondamentaux-gel",
    type: "eBook",
    titre: "Les fondamentaux du gel",
    sousTitre: "Le guide de référence pour débuter",
    prix: 29,
    couverture: { fond: "#2A1C16", texte: "#E8E0D5", accent: "#B5AA9C", motif: "amande" },
    resume: "Un eBook illustré pour comprendre les bases du travail du gel : matériel, préparation de l'ongle, gestes clés et erreurs à éviter.",
    contenu: ["Format eBook (PDF protégé)", "Lecture en ligne dans votre espace", "Mises à jour incluses"],
    sommaire: ["Introduction", "Le matériel essentiel", "La préparation de l'ongle", "Les gestes clés", "Les erreurs à éviter"]
  },
  {
    id: "americaine-pas-a-pas",
    type: "eBook + vidéos",
    titre: "La pose américaine, pas à pas",
    sousTitre: "eBook accompagné de vidéos",
    prix: 59,
    couverture: { fond: "#5C1A24", texte: "#F7F3EE", accent: "#E8C9C0", motif: "ligne" },
    resume: "La méthode détaillée en images, complétée par des vidéos de démonstration à regarder à votre rythme.",
    contenu: ["eBook (PDF protégé)", "Vidéos de démonstration", "Accès illimité depuis votre espace"],
    sommaire: ["Préparer l'ongle", "Choisir sa capsule", "La pose", "Les finitions", "L'entretien"]
  },
  {
    id: "atelier-rentabilite",
    type: "Formation en ligne",
    titre: "Rapidité & rentabilité",
    sousTitre: "L'atelier en ligne",
    prix: 149,
    couverture: { fond: "#B5AA9C", texte: "#2A1C16", accent: "#5C1A24", motif: "cercle" },
    resume: "Une formation intégralement en ligne, organisée en modules vidéo, pour optimiser votre organisation et votre temps en prestation.",
    contenu: ["Modules vidéo", "Fiches pratiques à télécharger", "Suivi de progression"],
    sommaire: ["Bienvenue", "Organiser son poste", "Gagner du temps", "Fixer ses tarifs", "Conclusion"]
  },
  {
    id: "guide-tarifs",
    type: "Contenu pédagogique",
    titre: "Fixer ses prix sereinement",
    sousTitre: "Fiches & modèles",
    prix: 19,
    couverture: { fond: "#E8E0D5", texte: "#2A1C16", accent: "#4B3429", motif: "grille" },
    resume: "Des fiches pratiques et des modèles pour construire une grille tarifaire cohérente avec votre marché.",
    contenu: ["Fiches pratiques (PDF)", "Modèles à compléter", "Accès depuis votre espace"],
    sommaire: ["Comprendre ses coûts", "Analyser son marché", "Construire sa grille", "Communiquer ses prix"]
  }
];

/* Contenu de démonstration de l'espace élève (lecteur et cours vidéo) */
JM.espaceDemo = {
  cours: {
    titre: "Rapidité & rentabilité — l'atelier en ligne",
    modules: [
      { titre: "Bienvenue", lecons: [
        { titre: "Présentation de la formation", video: "atelier-formation", duree: "0:08" },
        { titre: "Comment suivre ce cours", video: "pose-americaine", duree: "0:08" }
      ] },
      { titre: "Organiser son poste", lecons: [
        { titre: "Préparer son espace de travail", video: "chrome", duree: "0:08" },
        { titre: "Les gestes à optimiser", video: "french", duree: "0:08" }
      ] },
      { titre: "Fixer ses tarifs", lecons: [
        { titre: "Se positionner sur son marché", video: "atelier-formation", duree: "0:08" }
      ] }
    ]
  },
  ebook: {
    titre: "Les fondamentaux du gel",
    pages: [
      { chapitre: "Introduction", texte: ["Bienvenue dans ce guide.", "Texte d'exemple : le contenu pédagogique de cet eBook sera entièrement rédigé par la formatrice. Cette page illustre uniquement la future liseuse protégée."] },
      { chapitre: "Chapitre 1 — Le matériel essentiel", texte: ["Texte d'exemple.", "Chaque page pourra contenir du texte, des photos et des schémas. Un filigrane personnalisé au nom de l'acheteuse pourra dissuader le partage du contenu."] },
      { chapitre: "Chapitre 2 — La préparation de l'ongle", texte: ["Texte d'exemple.", "La liseuse permet de naviguer de page en page, de reprendre la lecture là où elle s'est arrêtée et de consulter le sommaire."] },
      { chapitre: "Chapitre 3 — Les gestes clés", texte: ["Texte d'exemple.", "Dans le site définitif, l'accès sera réservé aux clientes ayant acheté le produit, via un compte sécurisé."] }
    ]
  }
};

JM.produitById = function (id) {
  return JM.boutique.find(function (p) { return p.id === id; });
};

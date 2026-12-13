/* ==========================================================================
   JOLIES MAINS — Formations de groupe & coaching privé
   --------------------------------------------------------------------------
   Contenus issus de la présentation vidéo de la cliente (Reel Instagram
   « mes formations ») et des durées indiquées sur Square.

   À COMPLÉTER PAR LA CLIENTE (les emplacements s'affichent automatiquement) :
   - prix      : ex. "590 €". Laisser null → « Tarif communiqué prochainement ».
   - sessions  : dates réelles. Tant que "exemple: true", la session est
                 affichée comme une date d'exemple (démonstration).
   - places    : nombre de places par session (null = non communiqué).
   ========================================================================== */
window.JM = window.JM || {};

JM.formationsCommun = {
  inclus: [
    { titre: "En petit comité", texte: "Des groupes volontairement restreints pour un accompagnement attentif." },
    { titre: "En présentiel, à l'institut", texte: "Toutes les formations se déroulent directement à l'institut, à Rennes." },
    { titre: "Pratique sur modèles", texte: "Pour mettre en application, concrètement, tout ce que vous apprenez." },
    { titre: "Certificat de formation", texte: "Remis à la fin de votre formation." },
    { titre: "Suivi après la formation", texte: "Un groupe WhatsApp et un suivi personnel : l'accompagnement ne s'arrête pas le dernier jour." }
  ],
  pourQui: [
    "Apprendre à réaliser vos propres ongles",
    "Ouvrir votre institut et vous lancer à votre compte",
    "Développer une activité déjà existante",
    "Gagner en compétences en tant que professionnelle"
  ]
};

JM.formations = [
  {
    id: "debutante-gel",
    niveau: "Débutante",
    titre: "Formation Débutante Gel",
    duree: "3 jours",
    format: "Groupe · présentiel",
    squareDuree: "21 h",
    image: "formation-atelier",
    accroche: "Maîtriser le travail du gel, des bases aux techniques essentielles.",
    description: "Vous n'avez jamais touché une ponceuse de votre vie, ou vous souhaitez apprendre les bases de l'onglerie ? Pendant ces trois jours, nous voyons plusieurs techniques et toutes les bases nécessaires pour maîtriser le travail du gel. L'objectif : vous transmettre les bonnes bases, les bonnes techniques, et vous permettre de pratiquer un maximum.",
    programme: [
      "La pose demi-capsule gel",
      "Le gainage sur ongle naturel",
      "La technique du chablon",
      "Les bases et techniques nécessaires pour maîtriser le travail du gel",
      "Pratique sur modèles"
    ],
    programmeComplet: false,
    prix: null,
    places: null,
    sessions: [
      { date: "Lundi 8 – mercredi 10 mars 2027", places: 4, exemple: true },
      { date: "Lundi 12 – mercredi 14 avril 2027", places: 2, exemple: true }
    ]
  },
  {
    id: "debutante-americaine",
    niveau: "Débutante",
    titre: "Formation Débutante Pose américaine",
    duree: "2 jours",
    format: "Groupe · présentiel",
    squareDuree: "14 h",
    image: "pose-americaine",
    accroche: "Apprendre la pose américaine (Gel X) pas à pas.",
    description: "La deuxième porte d'entrée dans le métier. Une formation de deux jours pour apprendre les bases de l'onglerie à travers la pose américaine, avec, bien évidemment, la pratique sur modèles pour mettre en application tout ce que vous apprenez.",
    programme: [
      "Les bases de l'onglerie",
      "La pose américaine / Gel X",
      "Pratique sur modèles"
    ],
    programmeComplet: false,
    prix: null,
    places: null,
    sessions: [
      { date: "Lundi 22 – mardi 23 mars 2027", places: 3, exemple: true },
      { date: "Lundi 26 – mardi 27 avril 2027", places: 4, exemple: true }
    ]
  },
  {
    id: "glow-up",
    niveau: "Perfectionnement",
    titre: "Formule Glow Up",
    duree: "1 jour",
    format: "Groupe · présentiel",
    squareDuree: "7 h",
    image: "remplissage-french",
    accroche: "Une journée complète : votre image, votre technique, votre bilan.",
    description: "Une journée assez complète, puisqu'on ne travaille pas uniquement la technique. Nous commençons par un audit de vos réseaux sociaux, suivi d'un shooting photo avec un photographe professionnel pour mettre en valeur votre travail et votre image professionnelle. La deuxième partie de la journée est consacrée à la technique, en travaillant sur les points que vous souhaitez améliorer ou corriger. L'idéal pour faire un bilan global.",
    programme: [
      "Audit de vos réseaux sociaux",
      "Shooting photo avec un photographe professionnel",
      "Technique : travail des points à améliorer ou à corriger",
      "Bilan global"
    ],
    programmeComplet: true,
    prix: null,
    places: null,
    sessions: [
      { date: "Lundi 15 mars 2027", places: 5, exemple: true },
      { date: "Lundi 17 mai 2027", places: 5, exemple: true }
    ]
  },
  {
    id: "rapidite-rentabilite",
    niveau: "Perfectionnement",
    titre: "Module Rapidité & Rentabilité",
    duree: "1 jour",
    format: "Groupe · présentiel",
    squareDuree: "7 h",
    image: "capsules-gel-chrome",
    accroche: "Gagner du temps, optimiser votre organisation, travailler plus efficacement.",
    description: "L'objectif de cette journée : vous aider à gagner du temps dans vos prestations, à optimiser votre organisation et à travailler plus efficacement. Nous pratiquons, revoyons certains gestes et partageons énormément de petites astuces pour vous permettre d'être plus rapide et plus rentable dans votre travail. Nous parlons également de votre placement tarifaire sur le marché.",
    programme: [
      "Organisation et gain de temps en prestation",
      "Pratique et correction des gestes",
      "Astuces pour gagner en rapidité et en rentabilité",
      "Votre placement tarifaire sur le marché"
    ],
    programmeComplet: true,
    prix: null,
    places: null,
    sessions: [
      { date: "Lundi 29 mars 2027", places: 4, exemple: true },
      { date: "Lundi 31 mai 2027", places: 5, exemple: true }
    ]
  },
  {
    id: "multitechnique",
    niveau: "Perfectionnement",
    titre: "Perfectionnement multitechnique",
    duree: "2 jours",
    format: "Groupe · présentiel",
    squareDuree: "14 h",
    image: "semi-permanent-bordeaux",
    accroche: "Apprendre de nouvelles techniques et élargir vos prestations.",
    description: "Idéale si vous souhaitez apprendre de nouvelles techniques, enrichir vos compétences et élargir vos prestations. Nous prenons le temps de voir les techniques ensemble et surtout de pratiquer un maximum sur modèles. Une formation qui vous permet vraiment d'aller plus loin dans votre perfectionnement.",
    programme: [
      "Découverte et approfondissement de nouvelles techniques",
      "Pratique intensive sur modèles",
      "Élargissement de votre carte de prestations"
    ],
    programmeComplet: false,
    prix: null,
    places: null,
    sessions: [
      { date: "Lundi 19 – mardi 20 avril 2027", places: 3, exemple: true },
      { date: "Lundi 7 – mardi 8 juin 2027", places: 5, exemple: true }
    ]
  }
];

/* Rendez-vous téléphonique d'information — prestation gratuite réelle sur Square */
JM.infoFormation = {
  squareId: "TCMYZF5WLHR2X5BFRZ5VI7FP",
  duree: "30 min",
  prix: "Gratuit"
};

/* Coaching privé — facturé à la journée, sur devis (aucun prix affiché) */
JM.coaching = {
  squareDuree: "7 h par journée"
};

/* "Lundi 8 – mercredi 10 mars 2027" → "8 – 10 mars 2027" */
JM.shortDate = function (d) {
  return String(d).replace(/\b(lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche)\s+/gi, "");
};

JM.formationById = function (id) {
  return JM.formations.find(function (f) { return f.id === id; });
};

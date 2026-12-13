/* ==========================================================================
   JOLIES MAINS — Prestations
   --------------------------------------------------------------------------
   Données relevées sur la page de réservation Square de l'institut
   (13/12/2026) : noms, descriptions, tarifs et durées sont ceux de Square.
   Seules l'orthographe et la typographie ont été harmonisées.

   - "squareId" : identifiant de la prestation sur Square. Le bouton
     « Réserver » ouvre directement cette prestation sur Square.
   - "image"    : photo affichée (dossier assets/img/realisations/).
   - Pour modifier un tarif, changez simplement la ligne "prix".
   ========================================================================== */
window.JM = window.JM || {};

JM.prestations = [
  {
    id: "poses",
    titre: "Poses complètes",
    accroche: "L'architecture de l'ongle, du naturel sublimé à l'extension sculptée.",
    services: [
      {
        nom: "Semi-permanent",
        squareId: "MOLUMZ4WLYNVJYF5BCO2ZHEU",
        image: "semi-permanent-bordeaux",
        description: "Le vernis semi-permanent tient sur une longue durée et est bien plus résistant qu'un vernis à ongles classique.",
        variantes: [
          { nom: "Couleur simple", prix: "45 €", duree: "1 h" },
          { nom: "Dépose / repose", prix: "50 €", duree: "1 h" }
        ]
      },
      {
        nom: "Semi-permanent renforcé",
        squareId: "6FR7UKW4MWV67KYG5ZL6PPWD",
        image: "semi-permanent-renforce",
        description: "Comme le semi-permanent classique, mais avec une base composée de fibres qui le rend plus résistant. Il tient sur une longue durée. La base étant légèrement plus épaisse, le résultat final l'est également.",
        variantes: [
          { nom: "Couleur simple", prix: "50 €", duree: "1 h" },
          { nom: "Dépose / repose", prix: "55 €", duree: "1 h" }
        ]
      },
      {
        nom: "Pose américaine / Gel X",
        squareId: "OATWASA5UFRZOLAH5UCYVFCF",
        image: "pose-americaine",
        description: "La pose américaine, aussi appelée Gel X, consiste à déposer une capsule en gel sur l'intégralité de l'ongle, ensuite recouverte du vernis ou du nail art de votre choix.",
        variantes: [
          { nom: "Pose américaine / Gel X", prix: "60 €", duree: "1 h 15" },
          { nom: "Effet repousse naturelle", prix: "65 €", duree: "1 h 15" }
        ]
      },
      {
        nom: "Gainage",
        squareId: "LB5OMX5JKXJIX6JL7POL7BYR",
        image: "gainage",
        description: "Le gainage est une technique qui consiste à appliquer du gel sur l'ongle naturel.",
        variantes: [
          { nom: "Gainage", prix: "63 €", duree: "1 h 15" }
        ]
      },
      {
        nom: "Remplissage gel",
        squareId: "EORAVSYEZJGHGJDJW6QCX7GH",
        image: "remplissage-french",
        description: "Entretien de votre pose en gel. Un supplément de 5 € est à prévoir lorsque la pose provient d'une autre prothésiste.",
        variantes: [
          { nom: "Taille S / M", prix: "65 €", duree: "1 h 30" },
          { nom: "Taille L", prix: "70 €", duree: "1 h 30" },
          { nom: "Taille XL", prix: "75 €", duree: "1 h 30" },
          { nom: "Taille XXL", prix: "80 €", duree: "2 h" }
        ]
      },
      {
        nom: "Pose capsules + gel",
        squareId: "TGJA3IO45N3QDYA7XSPG3LN3",
        image: "capsules-gel-chrome",
        description: "Extension d'ongles réalisée avec une demi-capsule et une consolidation en gel.",
        variantes: [
          { nom: "Couleur simple", prix: "68 €", duree: "1 h 45" }
        ]
      },
      {
        nom: "Pose chablon",
        squareId: "LI5MS3N76OLPOIVQ5RBLM2J2",
        image: "pose-chablon",
        description: "Extension d'ongles en gel sculptée sur chablon. Le pinch de l'ongle permet d'obtenir une jolie C-curve, pour un ongle bien fin.",
        variantes: [
          { nom: "Couleur simple", prix: "75 €", duree: "2 h" },
          { nom: "Pinché, couleur simple", prix: "85 €", duree: "2 h" }
        ]
      }
    ]
  },

  {
    id: "manucures",
    titre: "Manucures",
    accroche: "Le soin des mains, dans le détail.",
    services: [
      {
        nom: "Manucure femme",
        squareId: "GIGSS3DS3YYGETJC47CMVX6M",
        image: "manucure-femme",
        description: "",
        variantes: [{ nom: "Manucure", prix: "20 €", duree: "30 min" }]
      },
      {
        nom: "Manucure homme",
        squareId: "LEAZYZJ4ZJERMM55UY6A4GPH",
        image: "manucure-homme",
        description: "",
        variantes: [{ nom: "Manucure", prix: "20 €", duree: "45 min" }]
      },
      {
        nom: "Beauté des mains",
        squareId: "FFWHNFEOAUMOHKBEJ6KNZCN4",
        image: "beaute-des-mains",
        description: "Prestation comprenant la manucure, un gommage des mains ainsi qu'un masque et un massage hydratant.",
        variantes: [{ nom: "Soin complet", prix: "30 €", duree: "1 h" }]
      }
    ]
  },

  {
    id: "deposes",
    titre: "Déposes",
    accroche: "Retirer en douceur, préserver l'ongle naturel.",
    services: [
      {
        nom: "Dépose avec repose gel",
        squareId: "LU7DCGCF7MSDQNN6K3PEMCJZ",
        image: "depose-repose",
        description: "",
        variantes: [
          { nom: "Repose gel ou capsules américaines", prix: "15 €", duree: "30 min" },
          { nom: "Pose d'une autre prothésiste", prix: "20 €", duree: "30 min" }
        ]
      },
      {
        nom: "Dépose gel",
        squareId: "NESZHYD6AHSE3FZUHYFPA4Y7",
        image: "depose-gel",
        description: "",
        variantes: [
          { nom: "Dépose", prix: "25 €", duree: "30 min" },
          { nom: "Dépose + manucure", prix: "30 €", duree: "45 min" }
        ]
      },
      {
        nom: "Dépose semi-permanent + manucure",
        squareId: "VRYF4XDTC43CIABHNZFH62II",
        image: "depose-semi-manucure",
        description: "",
        variantes: [{ nom: "Dépose + manucure", prix: "20 €", duree: "30 min" }]
      }
    ]
  },

  {
    id: "supplements",
    titre: "Nail art & suppléments",
    accroche: "Les finitions qui signent une pose.",
    services: [
      {
        nom: "Nail art",
        squareId: "B6GNR5LR33D4WGLPJDWCJCU7",
        image: "nail-art",
        description: "Du détail discret à la composition sur mesure, en quatre niveaux.",
        variantes: [
          { nom: "Niveau 1 — Cat eyes, chrome, petits bijoux, nail art simple sur quelques doigts", prix: "5 €", duree: "5 min" },
          { nom: "Niveau 2 — French, baby boomer, nail art simple sur 2 doigts", prix: "10 €", duree: "15 min" },
          { nom: "Niveau 3 — Dessins, bijoux, compositions", prix: "15 à 45 €", duree: "30 min" },
          { nom: "Niveau 4 — Grand nail art", prix: "Sur devis (Instagram)", duree: "1 h" }
        ]
      },
      {
        nom: "Supplément taille",
        squareId: "7LZ5NMIYGYDIPKY6ISEFUFFN",
        image: "",
        description: "",
        variantes: [
          { nom: "Taille M-L", prix: "2 €", duree: "5 min" },
          { nom: "Taille L", prix: "5 €", duree: "5 min" },
          { nom: "Taille XL", prix: "10 €", duree: "15 min" },
          { nom: "Taille XXL", prix: "15 €", duree: "45 min" },
          { nom: "Taille XXXL", prix: "20 €", duree: "30 min" }
        ]
      },
      {
        nom: "Supplément ongles rongés (pour le chablon)",
        squareId: "KZQKBRRH535N3NOZVUW6D34M",
        image: "",
        description: "",
        variantes: [{ nom: "Supplément", prix: "10 €", duree: "30 min" }]
      },
      {
        nom: "Supplément ongle pinché au chablon (C-curve)",
        squareId: "XJQC7JMNYYWX62SJYGWMZFBF",
        image: "",
        description: "",
        variantes: [{ nom: "Supplément", prix: "10 €", duree: "30 min" }]
      },
      {
        nom: "Supplément manucure russe",
        squareId: "XHGM6CENXQWX3ZJ2C76W4JUS",
        image: "",
        description: "",
        variantes: [{ nom: "Supplément", prix: "15 € (prix variable)", duree: "15 min" }]
      },
      {
        nom: "Supplément soir / jour férié",
        squareId: "XKTAAK4V32OGYHQMECQTLG4Z",
        image: "",
        description: "",
        variantes: [{ nom: "Supplément", prix: "10 €", duree: "5 min" }]
      }
    ]
  },

  {
    id: "spray-tan",
    titre: "Spray tan",
    accroche: "Un hâle naturel, en trente minutes.",
    // À confirmer avec la cliente : souhaite-t-elle afficher cette prestation ?
    aConfirmer: true,
    services: [
      {
        nom: "Spray tan",
        squareId: "G7ITQ66CYZEG6J55JMCOQUQD",
        image: "spray-tan",
        description: "",
        variantes: [
          { nom: "Corps et visage", prix: "29 €", duree: "30 min" },
          { nom: "Corps", prix: "26 €", duree: "30 min" },
          { nom: "Jambes entières", prix: "20 €", duree: "30 min" },
          { nom: "Visage, décolleté et bras", prix: "20 €", duree: "30 min" },
          { nom: "Visage / décolleté", prix: "18 €", duree: "30 min" }
        ]
      }
    ]
  }
];

/* Actualité (catégorie « Actualité » sur Square) */
JM.actualite = {
  // Offre saisonnière publiée sur Square. Passer "visible" à false pour la masquer.
  offre: {
    visible: true,
    titre: "Offre de Noël",
    squareId: "ZD7E4QNRZKKYBXLZ4LJKGSIX",
    intro: "Lors de votre rendez-vous, nous convenons ensemble de ce que vous souhaitez :",
    points: [
      "Nail art de niveau 1 : offert",
      "Nail art de niveau 2 : à moitié prix (par exemple, votre French à 5 € au lieu de 10 €)",
      "Nail art de niveau 3 : –50 % sur la totalité du tarif de votre nail art"
    ],
    note: "Vous ne souhaitez pas de nail art ? Une réduction de 5 € s'applique sur votre prestation."
  },
  carteCadeau: {
    titre: "Carte cadeau",
    texte: "Un choix flexible, facile à offrir. La carte cadeau s'achète en ligne sur la plateforme sécurisée Square."
  }
};

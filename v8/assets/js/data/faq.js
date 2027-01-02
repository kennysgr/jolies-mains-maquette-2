/* ==========================================================================
   JOLIES MAINS — Questions fréquentes
   --------------------------------------------------------------------------
   Pour ajouter une question : copiez un bloc { ... } dans la bonne catégorie,
   puis modifiez "q" (la question) et "r" (la réponse). La réponse peut
   contenir plusieurs paragraphes : utilisez un tableau de textes.
   ========================================================================== */
window.JM = window.JM || {};

JM.faq = [
  {
    categorie: "Techniques & prestations",
    questions: [
      {
        q: "Quelle technique choisir ?",
        r: [
          "Le choix de la technique dépend avant tout de l'état de vos ongles et du résultat que vous recherchez : longueur, finesse, tenue, rendu naturel ou plus travaillé.",
          "En cas d'hésitation, une orientation personnalisée vous est proposée lors de votre rendez-vous afin de déterminer ensemble la technique la plus adaptée à vos ongles et à vos envies."
        ]
      },
      {
        q: "Prenez-vous en charge les ongles rongés ?",
        r: [
          "Oui. Plusieurs solutions existent selon vos ongles et vos objectifs :",
          { liste: [
            "la pose américaine classique ;",
            "la pose américaine effet naturel ;",
            "une reconstruction progressive, avec un gainage sur le long terme."
          ] }
        ]
      },
      {
        q: "Faites-vous du nail art ou uniquement des poses simples ?",
        r: [
          "Les deux. Des poses simples et naturelles aux nail arts les plus élaborés, chaque envie trouve sa place.",
          "Le nail art est proposé en quatre niveaux, du simple détail (chrome, cat eyes, petits bijoux) à la composition sur mesure, réalisée sur devis."
        ]
      },
      {
        q: "Réalisez-vous le remplissage d'une pose faite ailleurs ?",
        r: [
          "Oui. Un supplément de 5 € est à prévoir lorsque la pose provient d'une autre prothésiste."
        ]
      }
    ]
  },
  {
    categorie: "Rendez-vous",
    questions: [
      {
        q: "Comment prendre rendez-vous ?",
        r: [
          "Les rendez-vous se prennent en ligne, sur la plateforme de réservation sécurisée Square. Depuis la page Prestations, chaque bouton « Réserver » ouvre directement la prestation choisie."
        ]
      },
      {
        q: "Proposez-vous des cartes cadeaux ?",
        r: [
          "Oui. La carte cadeau s'achète en ligne sur Square et constitue un choix flexible, facile à offrir."
        ]
      }
    ]
  },
  {
    categorie: "Formations",
    questions: [
      {
        q: "Les formations sont-elles ouvertes à tout le monde ?",
        r: [
          "Oui, il n'y a pas de profil type. Vous pouvez avoir envie d'apprendre à faire vos propres ongles, avoir le projet d'ouvrir votre institut, développer une activité existante ou simplement gagner en compétences en tant que professionnelle.",
          "Le plus important : votre envie d'apprendre, d'évoluer et de vous donner les moyens d'atteindre vos objectifs."
        ]
      },
      {
        q: "Où se déroulent les formations ?",
        r: [
          "Toutes les formations se déroulent en présentiel, directement à l'institut, à Rennes. Pour les coachings privés, un déplacement est également possible si besoin."
        ]
      },
      {
        q: "Je ne sais pas quelle formation choisir, comment faire ?",
        r: [
          "Un rendez-vous téléphonique gratuit est proposé pour échanger sur votre niveau, vos envies et vos objectifs, et vous orienter vers la formation la plus adaptée."
        ]
      }
    ]
  }
];

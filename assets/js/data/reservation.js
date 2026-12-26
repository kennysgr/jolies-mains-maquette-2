/* ==========================================================================
   JOLIES MAINS — Catalogue de réservation
   --------------------------------------------------------------------------
   Généré à partir de la page de réservation Square de l'institut (relevé du
   26/12/2026, identique au relevé du 13/12/2026). Noms, tarifs et durées sont
   ceux de Square ; seules l'orthographe et la typographie ont été harmonisées.

   - "id" des variantes : identifiants Square (item_variation). Ce sont eux
     qu'utilisera la connexion à l'API Square (voir docs/connexion-square.md).
   - "prix" : en centimes ; null = « prix variable » sur Square.
   - "duree" : en minutes.
   - "regles" : réglages réels de la réservation en ligne sur Square.
   ========================================================================== */
window.JM = window.JM || {};
JM.reservation = JM.reservation || {};
JM.reservation.squareLocationId = "L7FYDMC87MAEY";
JM.reservation.regles = {
  "delaiMinimumHeures": 24,
  "horizonJours": 60,
  "listeAttente": true,
  "plusieursPrestations": true,
  "typeReservation": "request",
  "carteRequise": true,
  "absenceFrais": 2500,
  "absenceDelaiHeures": 48,
  "annulationEnLigne": true,
  "fuseau": "Europe/Paris"
};
JM.reservation.catalogue = [
  {
    "id": "poses",
    "titre": "Poses complètes",
    "services": [
      {
        "id": "MOLUMZ4WLYNVJYF5BCO2ZHEU",
        "nom": "Semi-permanent",
        "image": "semi-permanent-bordeaux",
        "description": "Le vernis semi permanent tient sur une longue durée et est bien plus résistant qu'un vernis à ongles classique.",
        "variantes": [
          {
            "id": "GWT4TP7YTQK42CK6JOZ3F3EA",
            "nom": "Semi-permanent couleur simple",
            "prix": 4500,
            "duree": 60
          },
          {
            "id": "37H3PILJLEA7KZE5U3TORSBA",
            "nom": "Semi-permanent dépose / repose",
            "prix": 5000,
            "duree": 60
          }
        ]
      },
      {
        "id": "6FR7UKW4MWV67KYG5ZL6PPWD",
        "nom": "Semi-permanent renforcé",
        "image": "semi-permanent-renforce",
        "description": "Le vernis semi permanent renforcé est comme le vernis semi permanent classique cependant la base utilisée est composée de fibre se qui le rend plus résistant. Il tient sur une longue durée et est bien plus résistant. La base est légèrement plus épaisse, résultat final est donc légèrement plus épais que le semi permanent classique.",
        "variantes": [
          {
            "id": "MSRC3VTII4C56EE54VLJAX6Q",
            "nom": "Semi-permanent renforcé couleur simple",
            "prix": 5000,
            "duree": 60
          },
          {
            "id": "ZSDPG24DDS54IJQGKJ6N7755",
            "nom": "Semi-permanent renforcé dépose / repose",
            "prix": 5500,
            "duree": 60
          }
        ]
      },
      {
        "id": "OATWASA5UFRZOLAH5UCYVFCF",
        "nom": "Pose américaine / Gel X",
        "image": "pose-americaine",
        "description": "La pose Américaine aussi appelé Gel X consiste à déposer une capsule en gel sur l'intégralité de l'ongle qui est ensuite recouverte avec le vernis ou nail art de votre choix",
        "variantes": [
          {
            "id": "IZ6L6J5IXFGCIJLAS455QSEW",
            "nom": "Pose américaine / Gel X",
            "prix": 6000,
            "duree": 75
          },
          {
            "id": "3ICUBARUFUROGU2YI3O5QD5X",
            "nom": "Pose américaine / Gel X, effet repousse naturelle",
            "prix": 6500,
            "duree": 75
          }
        ]
      },
      {
        "id": "LB5OMX5JKXJIX6JL7POL7BYR",
        "nom": "Gainage",
        "image": "gainage",
        "description": "Le gainage est une technique qui consiste à appliquer du gel sur l'ongle naturel.",
        "variantes": [
          {
            "id": "45H7DBEI75MTY5EOJIVMFEFH",
            "nom": "Gainage",
            "prix": 6300,
            "duree": 75
          }
        ]
      },
      {
        "id": "EORAVSYEZJGHGJDJW6QCX7GH",
        "nom": "Remplissage gel",
        "image": "remplissage-french",
        "description": "Un supplément de 5€ est à prévoir lorsque la pose provient d'une autre prothésiste",
        "variantes": [
          {
            "id": "SJRVWGT5KPPOZA2DOSLGQJI5",
            "nom": "Remplissage gel S / M",
            "prix": 6500,
            "duree": 90
          },
          {
            "id": "7EEJ7QG46UBAPSXTRSKAUSBS",
            "nom": "Remplissage gel L",
            "prix": 7000,
            "duree": 90
          },
          {
            "id": "ST2ZYB24BUNQ4L4HWALUNUEL",
            "nom": "Remplissage gel XL",
            "prix": 7500,
            "duree": 90
          },
          {
            "id": "TRCXQGIBYMUTPW3KPZPYC5FN",
            "nom": "Remplissage gel XXL",
            "prix": 8000,
            "duree": 120
          }
        ]
      },
      {
        "id": "TGJA3IO45N3QDYA7XSPG3LN3",
        "nom": "Pose capsules + gel",
        "image": "capsules-gel-chrome",
        "description": "La pose capsules consiste à faire une extension d'ongles avec une demi capsule et une consolidation en gel",
        "variantes": [
          {
            "id": "SQVFW6MTRYSNSNYWBOVGNMOF",
            "nom": "Pose capsules gel couleur simple",
            "prix": 6800,
            "duree": 105
          }
        ]
      },
      {
        "id": "LI5MS3N76OLPOIVQ5RBLM2J2",
        "nom": "Pose chablon",
        "image": "pose-chablon",
        "description": "La pose au Chablon consiste à faire une extension d'ongles en gel, le fait de pincher l'ongle permet d'avoir un jolie C-Curve afin d'avoir un ongle bien fin.",
        "variantes": [
          {
            "id": "GLGA72CE54LCPKKIFHJMSQ4H",
            "nom": "Pose chablon couleur simple",
            "prix": 7500,
            "duree": 120
          },
          {
            "id": "BTVZB3X5QTWVKVHJRG3IC2VN",
            "nom": "Pose chablon pinché couleur simple",
            "prix": 8500,
            "duree": 120
          }
        ]
      }
    ]
  },
  {
    "id": "manucures",
    "titre": "Manucures",
    "services": [
      {
        "id": "FFWHNFEOAUMOHKBEJ6KNZCN4",
        "nom": "Beauté des mains",
        "image": "beaute-des-mains",
        "description": "Prestation comprenant la manucure, un gommage des mains ainsi qu'un masque et un massage hydratant.",
        "variantes": [
          {
            "id": "ZXFZ6XT3QBNPQE34P6Q7YP46",
            "nom": "Beauté des mains",
            "prix": 3000,
            "duree": 60
          }
        ]
      },
      {
        "id": "GIGSS3DS3YYGETJC47CMVX6M",
        "nom": "Manucure femme",
        "image": "manucure-femme",
        "description": "",
        "variantes": [
          {
            "id": "6JPIJ3CEHW7TVYIIEAACVEHT",
            "nom": "Manucure femme",
            "prix": 2000,
            "duree": 30
          }
        ]
      },
      {
        "id": "LEAZYZJ4ZJERMM55UY6A4GPH",
        "nom": "Manucure homme",
        "image": "manucure-homme",
        "description": "",
        "variantes": [
          {
            "id": "RZ3PFGNE5D5KYEKKOJ7HYXQ5",
            "nom": "Manucure homme",
            "prix": 2000,
            "duree": 45
          }
        ]
      }
    ]
  },
  {
    "id": "deposes",
    "titre": "Déposes",
    "services": [
      {
        "id": "LU7DCGCF7MSDQNN6K3PEMCJZ",
        "nom": "Dépose avec repose gel",
        "image": "depose-repose",
        "description": "",
        "variantes": [
          {
            "id": "OX2STAI3242NMRZWRE44VG5H",
            "nom": "Dépose avec repose gel ou capsules américaines",
            "prix": 1500,
            "duree": 30
          },
          {
            "id": "FXGFSUFUSGVMBI6TUQW2BFV2",
            "nom": "Dépose avec repose gel extérieur (pose d'une autre prothésiste)",
            "prix": 2000,
            "duree": 30
          }
        ]
      },
      {
        "id": "NESZHYD6AHSE3FZUHYFPA4Y7",
        "nom": "Dépose gel",
        "image": "depose-gel",
        "description": "",
        "variantes": [
          {
            "id": "NDP2MKG6RNLU3OVJHXHVPLK6",
            "nom": "Dépose",
            "prix": 2500,
            "duree": 30
          },
          {
            "id": "CIO3RFFHX7CZTP7WBJS4G2MB",
            "nom": "Dépose + manucure",
            "prix": 3000,
            "duree": 45
          }
        ]
      },
      {
        "id": "VRYF4XDTC43CIABHNZFH62II",
        "nom": "Dépose semi-permanent + manucure",
        "image": "depose-semi-manucure",
        "description": "",
        "variantes": [
          {
            "id": "S22TCU75J4SYU4WDC5HI7BX5",
            "nom": "Dépose semi-permanent + manucure",
            "prix": 2000,
            "duree": 30
          }
        ]
      }
    ]
  },
  {
    "id": "supplements",
    "titre": "Suppléments",
    "services": [
      {
        "id": "B6GNR5LR33D4WGLPJDWCJCU7",
        "nom": "Nail art",
        "image": "nail-art",
        "description": "",
        "variantes": [
          {
            "id": "H5ODR4GYKQXZMHWX7JWNVZSW",
            "nom": "Nail art niveau 1 : cat eyes, chrome, petits bijoux, nail art simple sur quelques doigts",
            "prix": 500,
            "duree": 5
          },
          {
            "id": "TGXK6LOT7GCOIXUW6QX3GD6P",
            "nom": "Nail art niveau 2 : french, baby boomer, nail art simple sur 2 doigts",
            "prix": 1000,
            "duree": 15
          },
          {
            "id": "5LJVOQQCGWU7PMINX4XIFAOS",
            "nom": "Nail art niveau 3 : dessins, bijoux, compositions",
            "prix": null,
            "duree": 30
          },
          {
            "id": "JO5U42ZNT6KDX2UEYJH7AU3G",
            "nom": "Nail art niveau 4 : gros nail art sur devis",
            "prix": null,
            "duree": 60
          }
        ]
      },
      {
        "id": "KZQKBRRH535N3NOZVUW6D34M",
        "nom": "Supplément ongles rongés (pour le chablon)",
        "image": "ongles-ronges",
        "description": "",
        "variantes": [
          {
            "id": "WXKH5P2KVI6XCKVLGITMUV52",
            "nom": "Supplément ongles rongés (pour le chablon)",
            "prix": 1000,
            "duree": 30
          }
        ]
      },
      {
        "id": "XHGM6CENXQWX3ZJ2C76W4JUS",
        "nom": "Supplément manucure russe",
        "image": "manucure-russe",
        "description": "",
        "variantes": [
          {
            "id": "ZT4HFBTT6ORJ24OBE66RC37G",
            "nom": "Supplément manucure russe",
            "prix": 1500,
            "duree": 15
          }
        ]
      },
      {
        "id": "XJQC7JMNYYWX62SJYGWMZFBF",
        "nom": "Supplément ongle pinché au chablon (C-curve)",
        "image": "c-curve",
        "description": "",
        "variantes": [
          {
            "id": "KDSFLINXKLJ7MZ76FI73X56X",
            "nom": "Supplément ongle pinché au chablon (C-curve)",
            "prix": 1000,
            "duree": 30
          }
        ]
      },
      {
        "id": "7LZ5NMIYGYDIPKY6ISEFUFFN",
        "nom": "Supplément taille",
        "image": "",
        "description": "",
        "variantes": [
          {
            "id": "FV3CJHQZ4K4LPTI5JOJMDMHE",
            "nom": "Taille M-L",
            "prix": 200,
            "duree": 5
          },
          {
            "id": "N6FMICVDG3DUAQZREDMIW63P",
            "nom": "Taille L",
            "prix": 500,
            "duree": 5
          },
          {
            "id": "QPLNW7HBMZKZJA5B6QAPA4TT",
            "nom": "Taille XL",
            "prix": 1000,
            "duree": 15
          },
          {
            "id": "VSYV2RGH55I7UOFKGO6GYLH5",
            "nom": "Taille XXL",
            "prix": 1500,
            "duree": 45
          },
          {
            "id": "KGK2TQIFMSO3KWSJG3YCWQCV",
            "nom": "Taille XXXL",
            "prix": 2000,
            "duree": 30
          }
        ]
      },
      {
        "id": "XKTAAK4V32OGYHQMECQTLG4Z",
        "nom": "Supplément soir / jour férié",
        "image": "",
        "description": "",
        "variantes": [
          {
            "id": "32XLA2RLKQJPZALUBDCS7ARH",
            "nom": "Supplément soir / jour férié",
            "prix": 1000,
            "duree": 5
          }
        ]
      }
    ]
  },
  {
    "id": "spray-tan",
    "titre": "Spray tan",
    "services": [
      {
        "id": "G7ITQ66CYZEG6J55JMCOQUQD",
        "nom": "Spray tan",
        "image": "spray-tan",
        "description": "",
        "variantes": [
          {
            "id": "K76CFIMQYS6K63HZGMFSC4F7",
            "nom": "Spray tan corps et visage",
            "prix": 2900,
            "duree": 30
          },
          {
            "id": "HIVVP7WJZ2IDKI6ZPM6V6QH2",
            "nom": "Spray tan corps",
            "prix": 2600,
            "duree": 30
          },
          {
            "id": "CGGWWJ6GS4LY2Q3IE6LY4DJ2",
            "nom": "Spray tan jambes entières",
            "prix": 2000,
            "duree": 30
          },
          {
            "id": "BZOL3R5AIMDTM27ABV3ONKCJ",
            "nom": "Spray tan visage, décolleté et bras",
            "prix": 2000,
            "duree": 30
          },
          {
            "id": "2JC3CSTZAN73LJOB4ZZFTZTA",
            "nom": "Spray tan visage / décolleté",
            "prix": 1800,
            "duree": 30
          }
        ]
      }
    ]
  },
  {
    "id": "formations",
    "titre": "Formations",
    "services": [
      {
        "id": "JW66YDNU2O2A2LNR4ZTOMTVH",
        "nom": "Formations",
        "image": "formation-atelier",
        "description": "Découvrez mes différentes formations et accompagnements :\n• Coachings privés\n• 2 formules de coaching débutante en groupe\n• 3 formules de coaching perfectionnement en groupe\nChaque formule dispose de son propre tarif.\nPour toute demande d'informations complémentaires ou pour effectuer une réservation, merci de me contacter directement par message privé ou par téléphone.\nAu plaisir de vous accompagner dans votre apprentissage et votre perfectionnement !",
        "variantes": [
          {
            "id": "QYXVAYQRISBAVHVP3OFJQKDE",
            "nom": "Formation coaching privé",
            "prix": null,
            "duree": 420
          },
          {
            "id": "VBK6DUDAZWS5LDISCCDAQLF6",
            "nom": "Formation Débutante Pose américaine : groupe",
            "prix": null,
            "duree": 840
          },
          {
            "id": "47SQLHXRDH7KBACBWC6GTIFM",
            "nom": "Formation Débutante Gel : groupe",
            "prix": null,
            "duree": 1260
          },
          {
            "id": "KTHOKUGE5ZWNSJS5NXGMR4KT",
            "nom": "Formation Glow Up : perfectionnement, groupe",
            "prix": null,
            "duree": 420
          },
          {
            "id": "QAZBQOJSD5TSVT2ADBAWIKAP",
            "nom": "Formation Rapidité et Rentabilité : perfectionnement, groupe",
            "prix": null,
            "duree": 420
          },
          {
            "id": "PQH45A4N474XRLDMRDGUV3Y2",
            "nom": "Formation Perfectionnement multitechnique : groupe",
            "prix": null,
            "duree": 840
          }
        ]
      },
      {
        "id": "TCMYZF5WLHR2X5BFRZ5VI7FP",
        "nom": "Information formation : rendez-vous téléphonique",
        "image": "rendez-vous-telephonique",
        "description": "Besoin d'informations sur mes formations ?\nTu souhaites réserver une formation, mais tu as encore quelques questions ? Tu aimerais en savoir davantage sur mes programmes ou trouver la formation la plus adaptée à tes besoins ?\nJe te propose de prendre directement rendez-vous avec moi pour un échange téléphonique personnalisé.\nIl te suffit de cliquer sur le lien ci-dessous pour choisir un créneau selon tes disponibilités, afin que nous puissions convenir ensemble d'un rendez-vous.\nJe serai ravie de prendre le temps d'échanger avec toi, de répondre à toutes tes questions et de t'accompagner dans ta recherche de formation pour trouver celle qui correspondra le mieux à tes envies et à tes objectifs.\nAu plaisir d'échanger prochainement avec toi !",
        "variantes": [
          {
            "id": "2WHT5PHU4AJM6EFTB7Z52CNS",
            "nom": "Information formation : rendez-vous téléphonique",
            "prix": 0,
            "duree": 30
          }
        ]
      }
    ]
  },
  {
    "id": "actualite",
    "titre": "Actualité",
    "services": [
      {
        "id": "ZD7E4QNRZKKYBXLZ4LJKGSIX",
        "nom": "Offre de Noël",
        "image": "",
        "description": "Lors de ton rendez-vous, on se met d'accord pour savoir ce que tu souhaites\n- nails art 1: offert\n- nail art 2 : a moitie prix\n(Exemple tu payes ta French 5€ au lieu de 10€)\n- nail art 3 : -50% (tu as une réduction de 50% sur la totalité du tarif de ton Nail art)\nSi tu ne veux pas du tout de Nails art t'inquiète pas, je pense aussi à toi tu auras une réduction de 5€ sur ta prestation",
        "variantes": [
          {
            "id": "P2QPHPKVTMBETQEX343XOUWU",
            "nom": "Offre de Noël",
            "prix": 0,
            "duree": 5
          }
        ]
      },
      {
        "id": "EJ7QKNXLZWSBWDZIFHOV72NY",
        "nom": "Carte cadeau",
        "image": "",
        "description": "La carte cadeau offre un choix flexible et constitue une option facile à offrir. Pour accéder au site de réservation et acheter la carte, copiez-collez le lien ci-dessous dessous dans votre navigateur.\nhttps://app.squareup.com/gift/MLAJ5XC5EGNK7/order",
        "variantes": [
          {
            "id": "KRQTI26RMPUN6OPS5UVQGWIS",
            "nom": "Carte cadeau",
            "prix": null,
            "duree": 5
          }
        ]
      }
    ]
  }
];

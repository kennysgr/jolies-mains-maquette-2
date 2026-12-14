/* ==========================================================================
   JOLIES MAINS — Galerie
   --------------------------------------------------------------------------
   Visuels provisoires : photos actuellement publiées par l'institut sur sa
   page Square. Elles seront remplacées par le futur shooting professionnel.

   Pour ajouter une photo :
     1. Déposez deux versions dans assets/img/jade/ (ou realisations/) :
        nom.webp (grande, ~1400 px) et nom-sm.webp (miniature, ~700 px).
     2. Ajoutez une ligne ci-dessous : { type: "photo", dossier: "jade", fichier: "nom", ... }
        (sans « dossier », la photo est cherchée dans assets/img/realisations/)
   Pour une vidéo : déposez nom.mp4 et nom-poster.webp dans assets/video/.

   Catégories disponibles : poses, naturel, nailart, technique, video
   ========================================================================== */
window.JM = window.JM || {};

JM.galerieCategories = [
  { id: "tout", label: "Tout" },
  { id: "poses", label: "Poses" },
  { id: "naturel", label: "Naturel" },
  { id: "nailart", label: "Nail art" },
  { id: "technique", label: "Technique" },
  { id: "video", label: "Vidéos" }
];

JM.galerie = [
  /* Réalisations de Jade (photos transmises le 14/12/2026) */
  { type: "photo", dossier: "jade", fichier: "amande-bordeaux-noeuds-argent", titre: "Amande, french lie-de-vin", legende: "Strass et nœuds argentés", categories: ["nailart", "poses"] },
  { type: "photo", dossier: "jade", fichier: "french-carree-blanche", titre: "French carrée", legende: "Blanc franc sur nude", categories: ["poses", "naturel"] },
  { type: "photo", dossier: "jade", fichier: "stiletto-rose-vert-bijoux", titre: "Stiletto bijou", legende: "Rose, vert chromé, perles et cœurs", categories: ["nailart", "poses"] },
  { type: "photo", dossier: "jade", fichier: "stiletto-rouge-flocons", titre: "Stiletto hivernal", legende: "Rouge, flocons et nœuds de perles", categories: ["nailart", "poses"] },
  { type: "photo", dossier: "jade", fichier: "stiletto-croco-rouge", titre: "Stiletto croco", legende: "Effet croco et french rouge", categories: ["nailart", "poses"] },
  { type: "photo", dossier: "jade", fichier: "amande-fleurs-chocolat-or", titre: "Amande florale", legende: "Fleurs chocolat et reliefs dorés", categories: ["nailart", "poses"] },
  { type: "photo", dossier: "jade", fichier: "stiletto-fleurs-tropicales", titre: "Stiletto tropical", legende: "Fleurs peintes et billes dorées", categories: ["nailart", "poses"] },
  { type: "photo", dossier: "jade", fichier: "stiletto-orchidee-rose", titre: "Stiletto orchidée", legende: "Fleur 3D, rose et jaune", categories: ["nailart", "poses"] },
  { type: "photo", dossier: "jade", fichier: "stiletto-fleurs-3d", titre: "Stiletto fleurs 3D", legende: "Couleurs pastel et papillons", categories: ["nailart", "poses"] },
  { type: "photo", dossier: "jade", fichier: "carre-french-hibiscus", titre: "French carrée hibiscus", legende: "Volutes et fleurs peintes", categories: ["nailart", "poses"] },
  { type: "photo", dossier: "jade", fichier: "amande-flammes-rouges", titre: "Amande flammes", legende: "Rouge et strass rouges", categories: ["nailart", "poses"] },
  { type: "photo", dossier: "jade", fichier: "amande-french-pois", titre: "French à pois", legende: "Noir et blanc", categories: ["nailart", "poses"] },
  { type: "photo", dossier: "jade", fichier: "amande-french-pois-noir", titre: "French à pois noire", legende: "Pointes noires, pois blancs", categories: ["nailart", "poses"] },
  { type: "photo", dossier: "jade", fichier: "amande-french-bordeaux-pois", titre: "French bordeaux à pois", legende: "Pointes lie-de-vin", categories: ["nailart", "poses"] },
  { type: "photo", dossier: "jade", fichier: "stiletto-leopard-or", titre: "Stiletto bijoux", legende: "Léopard, rouge, perles et or", categories: ["nailart", "poses"] },
  { type: "photo", dossier: "jade", fichier: "stiletto-french-citron-fleur", titre: "French jaune pâle", legende: "Fleur 3D et perles", categories: ["nailart", "poses"] },
  { type: "photo", dossier: "jade", fichier: "amande-pois-bordeaux-rose", titre: "French à pois duo", legende: "Bordeaux et rose", categories: ["nailart", "poses"] },
  { type: "photo", dossier: "jade", fichier: "stiletto-myrtilles", titre: "Stiletto myrtilles", legende: "Pois et fruits peints", categories: ["nailart", "poses"] },
  { type: "photo", dossier: "jade", fichier: "amande-nude-nacre", titre: "Amande nude nacrée", legende: "Effet laiteux", categories: ["poses", "naturel"] },
  { type: "photo", dossier: "jade", fichier: "stiletto-vagues-orange", titre: "Stiletto vagues", legende: "Orange, rose et strass", categories: ["nailart", "poses"] },
  { type: "photo", dossier: "jade", fichier: "stiletto-french-bleu-fleur", titre: "French bleu ciel", legende: "Fleur 3D et perles", categories: ["nailart", "poses"] },
  { type: "photo", dossier: "jade", fichier: "stiletto-fleurs-hawai", titre: "Stiletto floral", legende: "Dégradés et fleurs peintes", categories: ["nailart", "poses"] },
  { type: "photo", dossier: "jade", fichier: "stiletto-chrome-zebre", titre: "Stiletto chrome", legende: "Reliefs argentés, zèbre et écaille", categories: ["nailart", "poses"] },
  { type: "photo", dossier: "jade", fichier: "amande-french-animal", titre: "French animale", legende: "Vache, zèbre, croco, écaille", categories: ["nailart", "poses"] },
  { type: "photo", dossier: "jade", fichier: "carre-french-cuivre-zebre", titre: "French carrée cuivre", legende: "Zèbre et argent", categories: ["nailart", "poses"] },
  { type: "photo", dossier: "jade", fichier: "stiletto-french-blanche", titre: "Stiletto french blanche", legende: "Nacré, pointes blanches", categories: ["poses", "naturel"] },
  /* Photos publiées sur la page Square de l'institut */
  { type: "photo", fichier: "pose-americaine", titre: "Pose américaine", legende: "Amande, nude laiteux", categories: ["poses"] },
  { type: "photo", fichier: "nail-art", titre: "Nail art", legende: "Composition graphique", categories: ["nailart"] },
  { type: "photo", fichier: "gainage", titre: "Gainage", legende: "Sur ongle naturel", categories: ["naturel"] },
  { type: "video", fichier: "pose-americaine", titre: "Pose américaine", legende: "Aperçu vidéo provisoire", categories: ["video", "poses"] },
  { type: "photo", fichier: "semi-permanent-bordeaux", titre: "Semi-permanent", legende: "Bordeaux profond", categories: ["poses"] },
  { type: "photo", fichier: "remplissage-french", titre: "French", legende: "Remplissage gel", categories: ["poses", "nailart"] },
  { type: "photo", fichier: "pose-chablon", titre: "Pose chablon", legende: "Extension sculptée", categories: ["technique"] },
  { type: "photo", fichier: "semi-permanent-renforce", titre: "Semi-permanent renforcé", legende: "Rose poudré", categories: ["naturel", "poses"] },
  { type: "video", fichier: "chrome", titre: "Effet chrome", legende: "Aperçu vidéo provisoire", categories: ["video", "nailart"] },
  { type: "photo", fichier: "capsules-gel-chrome", titre: "Capsules + gel", legende: "Finition chrome", categories: ["poses", "nailart"] },
  { type: "photo", fichier: "c-curve", titre: "C-curve", legende: "Ongle pinché au chablon", categories: ["technique"] },
  { type: "photo", fichier: "depose-gel", titre: "Rendu naturel", legende: "Rose transparent", categories: ["naturel"] },
  { type: "photo", fichier: "manucure-russe", titre: "Manucure russe", legende: "Précision des cuticules", categories: ["technique"] },
  { type: "photo", fichier: "depose-repose", titre: "Repose gel", legende: "Naturel lumineux", categories: ["naturel"] },
  { type: "video", fichier: "french", titre: "French", legende: "Aperçu vidéo provisoire", categories: ["video", "nailart"] },
  { type: "photo", fichier: "manucure-femme", titre: "Manucure", legende: "Le geste", categories: ["technique"] },
  { type: "photo", fichier: "depose-semi-manucure", titre: "Manucure", legende: "Ongles naturels", categories: ["naturel"] },
  { type: "photo", fichier: "manucure-homme", titre: "Manucure homme", legende: "Soin des mains", categories: ["naturel"] },
  { type: "photo", fichier: "ongles-ronges", titre: "Ongles rongés", legende: "Avant reconstruction", categories: ["technique"] },
  { type: "video", fichier: "atelier-formation", titre: "En formation", legende: "Aperçu vidéo provisoire", categories: ["video", "technique"] },
  { type: "photo", fichier: "beaute-des-mains", titre: "Beauté des mains", legende: "Gommage & massage", categories: ["naturel"] }
];

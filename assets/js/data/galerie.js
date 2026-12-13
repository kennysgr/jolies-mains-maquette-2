/* ==========================================================================
   JOLIES MAINS — Galerie
   --------------------------------------------------------------------------
   Visuels provisoires : photos actuellement publiées par l'institut sur sa
   page Square. Elles seront remplacées par le futur shooting professionnel.

   Pour ajouter une photo :
     1. Déposez deux versions dans assets/img/realisations/ :
        nom.webp (grande, ~1400 px) et nom-sm.webp (miniature, ~700 px).
     2. Ajoutez une ligne ci-dessous : { type: "photo", fichier: "nom", ... }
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

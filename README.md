# Institut Jolies Mains — maquette

Maquette fonctionnelle du futur site de l'**Institut Jolies Mains** (prothésie ongulaire et formations, Rennes).
Site 100 % statique (HTML, CSS, JavaScript), sans serveur ni outil de compilation, publié avec **GitHub Pages**.

> Maquette de démonstration : elle n'est pas indexée par les moteurs de recherche (`noindex` et `robots.txt`).
> La réservation des prestations se fait désormais **sur le site** (`reservation.html`), en **démonstration** : prestations, tarifs et durées sont réels (Square), les créneaux sont fictifs et aucun rendez-vous n'est enregistré. La page de réservation Square réelle reste accessible depuis le parcours, et la carte cadeau ouvre toujours Square. Tout le reste (réservation de formation, devis, boutique, espace élève) est **simulé** : rien n'est envoyé, payé ni enregistré ailleurs que dans le navigateur.

## Pages

| Fichier | Contenu |
|---|---|
| `index.html` | Accueil |
| `maison.html` | L'institut et l'histoire de la fondatrice |
| `prestations.html` | Prestations et tarifs (chaque « Réserver » ouvre le parcours du site) |
| `reservation.html` | Parcours de réservation intégré (démonstration) : prestations → date et heure → coordonnées → récapitulatif |
| `formations.html` / `formation.html?id=…` | Formations de groupe, avec une fiche par formule |
| `coaching.html` | Coaching privé et formulaire de devis (démo) |
| `galerie.html` | Galerie filtrable avec visionneuse |
| `boutique.html` | Boutique digitale (démo : panier et paiement simulés) |
| `espace-eleve.html` | Espace élève (démo : bibliothèque, liseuse, lecteur vidéo) |
| `faq.html`, `contact.html`, `mentions-legales.html` | FAQ, contact, mentions légales (à compléter) |
| `maquette.html` | Notes de maquette : réel / démo, contenus attendus |

## Version 8 — « Jade » (direction actuelle)

- Refonte visuelle complète, inspirée des grandes maisons et des magazines de haute couture : le site est centré sur Jade et raconté à la première personne.
- Palette beige et taupe clairs, touches de chocolat ; typographies Italiana, Manrope et Cormorant Garamond (OFL, hébergées dans `assets/fonts/`). Nouvelle feuille `assets/css/v8.css`, chargée en dernier sur toutes les pages.
- Accueil : couverture avec le portrait de Jade, manifeste, « Mon histoire » (photo épinglée qui suit le récit), réalisations, « Mes clientes » (vidéo), la carte des prestations avec les prix Square, l'institut, « Transmettre » (formations et coaching), venir à l'institut.
- Page « Mon histoire » (`maison.html`) : texte officiel inchangé, mis en page comme une lettre, avec les portraits de Jade et les photos de l'institut.
- Médias reçus : 29 photos dans `assets/img/jade-portrait/`, 2 vidéos (`geste-manucure`, `supports-formation`).
- Toutes les fonctionnalités sont conservées (réservation de démonstration, galerie, formations, coaching, boutique et espace élève de démonstration, FAQ, contact).
- Point de restauration de la V7 : branche `v7-stable`.

## Version 7 — carte éditoriale et galerie complète

- **Halo lumineux** qui suit la souris sur tout le site (désactivé au toucher et en mouvement réduit) ; reflet et ligne lumineuse retirés de la photo des mains.
- **Mains détourées** plus nettement, une partie de la manche est conservée.
- **Typographie unique** sur tout le site : Imbue (titres, accents, monogramme) et Jost (texte courant).
- **Dates retirées** (« Mars 2023 », « Novembre 2023 »…) partout sauf dans la section L'Institut ; animation d'ouverture supprimée.
- **« Choisissez, réservez » en carte de luxe** : photo d'ongles à côté, chapitres, catégories, noms, durées et prix réels Square ; la sélection mène au choix de la date dans le parcours de réservation (démonstration).
- **Galerie** : toutes les photos et vidéos de réalisations reçues de Jade sont intégrées (doublons écartés), avec titres et légendes descriptifs.
- Point de restauration de la V6 : branche `v6-stable`.

## Version 6 — réservation intégrée

- **Parcours de réservation sur le site** (`reservation.html`) :
  - choix des prestations par catégorie, avec variantes, prix et durées réels, bouton « Ajouter » puis « Suivant » ;
  - calendrier sur mesure, prochaines disponibilités, créneaux du matin et de l'après-midi, liste d'attente ;
  - coordonnées, récapitulatif avec les règles réelles du compte Square, confirmation.

  Les créneaux sont **fictifs** et aucun rendez-vous n'est enregistré : c'est indiqué à chaque étape.
- **Prête pour Square.** La structure technique (`assets/js/booking/providers.js`, réglage `JM.site.reservation` dans `site.js`) permet de brancher l'API Square plus tard sans refaire l'interface. Voir `docs/connexion-square.md`.
- **Accueil.**
  - Mains redétourées : manche supprimée entre le pouce et l'index, bords nets, image agrandie et éclaircie sans retoucher les ongles.
  - Nouvelle ouverture « dévoilement » : un filet se trace, les lettres s'élèvent, les mains apparaissent sous une arche, puis un reflet satiné passe sur les ongles. Le logo et les mains ne bougent plus au défilement, et le texte d'accroche ne disparaît plus.
- **Réalisations.** Curseur « Voir » à ressort (étirement selon la vitesse, rebond d'une photo à l'autre), zoom plus marqué au survol.
- **Tarifs de l'accueil.** Aperçu photo en forme d'ongle amande : chaque photo se pose de bas en haut comme un vernis, et un filet suit la photo. La capsule « Réserver » reste visible sur chaque ligne.

## Version 5 — haute couture

Nouvelle direction artistique complète, contenus et fonctionnalités inchangés.

- Palette beige lumineux (`#F2E9E0`) et chocolat (`#3A2219`) ; plus de bordeaux ni d'effet gravé.
- Accueil : mains détourées (`assets/img/v5/mains.webp`) au premier plan, devant le logo
  « JOLIES MAINS » en très grand ; sur téléphone le logo passe sur deux lignes.
- Typographie : Bodoni Moda variable (taille optique, OFL) pour les titres, Jost pour le texte.
- Animations : apparition du logo lettre par lettre, parallaxe des mains à la souris et au
  défilement, manifeste qui s'allume mot à mot, réalisations en défilement horizontal,
  survol des tarifs avec aperçu photo, menu plein écran, rideau chocolat entre les pages,
  curseur personnalisé (souris uniquement). Tout est désactivé si l'appareil demande moins
  d'animations.
- Styles : `assets/css/v5.css` (remplace `v4.css`, conservé mais inutilisé).
- Point de restauration de la version précédente : branche `v4-stable`.

## Version 2

- Styles V2 dans `assets/css/v2.css`, chargé après `style.css` sur toutes les pages.
- Accueil raccourci : ouverture avec le sélecteur « Je suis cliente / Je veux me former », classeurs vers chaque univers, cartes « L'essentiel », réalisations et contact.
- Barre de navigation avec les rubriques principales et un bouton « Réserver » toujours visible ; menu complet (L'institut, Boutique…) derrière « Menu ».
- Pied de page avec le grand « Jolies Mains ».
- FAQ avec recherche et filtres par catégorie.
- Point de restauration de la V1 : branche `v1-stable` du dépôt.

## Version 4 — chocolat, relief et verre

- Styles V4 dans `assets/css/v4.css`, chargé après `v2.css` sur toutes les pages (à la place de `v3.css`, conservé dans le dépôt).
- Fond chocolat chaud (nuances qui varient d'une section à l'autre), barre de navigation beige nude, texte beige, bordeaux réservé au bouton « Réserver ».
- Logo vectorisé à partir du logo officiel : `assets/img/ui/logo-jolies-mains.svg` et `assets/js/logo-data.js` (tracés lettre par lettre).
- Relief sculpté dans la matière du fond (`assets/js/relief.js`, filtre SVG) : « JOLIES MAINS » en entier sur l'accueil et dans le pied de page, lettres géantes recadrées en arrière-plan des sections (J, O, M… attribuées dans `main.js`, `PAGE_LETTER`).
- Photos en rectangles légèrement arrondis dans un cadre de verre (bords givrés, reflet qui glisse au survol), format d'origine conservé dans la galerie.
- Catégories du menu en capsules de verre ; page active teintée ; menu déroulant sur téléphone.
- L'Institut : le lieu, puis une section distincte « À propos de la fondatrice » (`maison.html#fondatrice`) avec le texte « Mon histoire ».
- Avis clientes masqués tant qu'aucun avis réel n'est fourni ; le badge flottant de démonstration est retiré (les démonstrations restent signalées sur place et dans le pied de page).
- Animations coupées en mode « réduire les animations » ; tout le contenu reste visible si une animation ne se lance pas.
- Point de restauration de la V3 : branche `v3-stable` du dépôt.

## Version 3 — nouvelle direction artistique

- Styles V3 dans `assets/css/v3.css`, chargé après `v2.css` sur toutes les pages (le retirer rétablit l'apparence V2).
- Palette : ivoire dominant, chocolat pour les sections de profondeur, bordeaux lie-de-vin pour la réservation, taupe pour les transitions.
- Logo officiel « JOLIES MAINS INSTITUT » détouré (`assets/img/ui/logo-jolies-mains.png`), affiché gravé ton sur ton sur l'accueil (filtre SVG), révélé par une lumière rasante à l'ouverture.
- Plaque de verre translucide sur l'accueil, sphères ambre et or, parallaxe légère, reflets sur les boutons ; tout est coupé en mode « réduire les animations ».
- Menu en verre fumé, visionneuse photo commune (`assets/js/viewer.js`) : ouverture depuis la vignette, balayage sur téléphone, glisser vers le bas pour fermer.
- Point de restauration de la V2 : branche `v2-stable` du dépôt.

## Modifier les contenus

Tous les textes et toutes les données se modifient dans `assets/js/data/`, sans toucher au code :

- `site.js` : coordonnées, horaires, liens Square / Instagram, prénom de la fondatrice ;
- `prestations.js` : catégories, prestations, prix, durées et identifiant Square de chaque prestation ;
- `formations.js` : formules, programmes, **tarifs (`prix`)**, **places (`places`)** et **sessions** ;
- `faq.js` : questions et réponses (ajouter un objet `{ question, reponse }` suffit) ;
- `galerie.js` : photos et vidéos de la galerie ;
- `boutique.js` : produits d'exemple et contenus de l'espace élève de démonstration.

Lien de réservation d'une prestation : `https://book.squareup.com/appointments/9p1neoun1b1fpg/location/L7FYDMC87MAEY/services/{IDENTIFIANT}`.

## Remplacer les photos

- Photos envoyées par Jade : `assets/img/jade/` (grand `nom.webp` et petit `nom-sm.webp`, 640 px). Pour ajouter un nouvel envoi, déposez les deux fichiers puis ajoutez une entrée dans `assets/js/data/galerie.js` avec `dossier: "jade"` : la photo apparaît automatiquement dans la galerie. Les photos déjà présentes sont conservées.
- Photos publiées sur Square : `assets/img/realisations/` ; chaque visuel existe en grand (`nom.webp`, 1400 px maximum) et en petit (`nom-sm.webp`, 700 px maximum). Pour remplacer une photo, gardez le même nom de fichier.
- Les emplacements « Photo à venir » (portrait, studio, institut…) sont des blocs `placeholder` dans les pages HTML : remplacez-les par une balise `<img>`.
- Vidéos : `assets/video/` (MP4 et image d'aperçu `-poster.webp`).

## Tester en local

```bash
python3 -m http.server 8000
```

Puis ouvrir `http://localhost:8000/`.

## Publier sur GitHub Pages

1. Pousser le contenu de ce dossier sur la branche `main` du dépôt `jolies-mains-maquette-2`.
2. Dans le dépôt : **Settings → Pages → Build and deployment → Source : Deploy from a branch**, branche `main`, dossier `/ (root)`.
3. Après une à deux minutes, le site est en ligne à `https://<compte>.github.io/jolies-mains-maquette-2/`.

Tous les chemins sont relatifs : le site fonctionne dans ce sous-dossier sans réglage. Seul `404.html` contient `<base href="/jolies-mains-maquette-2/">` ; il faudra l'adapter si le dépôt est renommé.

## Crédits

Polices Bodoni Moda, Cormorant Garamond et Jost (SIL Open Font License, hébergées dans `assets/fonts/`).
Photos : visuels publiés par l'institut sur sa page de réservation, à remplacer par le futur shooting.

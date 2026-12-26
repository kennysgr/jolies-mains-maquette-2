# Connecter la réservation du site au planning Square

État actuel : **mode démonstration**.

| Élément | En démonstration |
|---|---|
| Prestations, tarifs, durées | Réels, relevés sur la page de réservation Square publique de l'institut le 26/12/2026 |
| Créneaux affichés | **Fictifs**, calculés à partir des horaires d'ouverture |
| Demandes de rendez-vous | Rien n'est enregistré |
| Liste d'attente | Rien n'est enregistré |
| Cartes bancaires | Aucune n'est demandée |

Aucune connexion au compte Square de l'institut n'a été faite. Elle demande l'accord et les accès de Jade.

## Pourquoi un relais est nécessaire

Le site est statique, hébergé sur GitHub Pages. Or l'API Square s'utilise avec un **jeton d'accès secret**, et ce jeton ne doit jamais apparaître dans le code d'une page web, parce que n'importe qui pourrait le lire.

Il faut donc un petit service intermédiaire, le « relais ». C'est lui qui garde le jeton et qui parle à Square à la place du site :

```
Navigateur (site)  →  relais sécurisé (jeton Square)  →  API Square
```

L'hébergement du relais reste à décider avec l'institut. La contrainte actuelle de la maquette est de ne rien déployer hors de GitHub Pages, donc rien n'a été déployé.

## Ce qui est déjà prêt dans le site

- `assets/js/booking/providers.js` définit le contrat que suit l'interface (`catalogue`, `disponibilites`, `reserver`, `listeAttente`), avec deux fournisseurs :
  - `JM.booking.demo` : celui qui tourne aujourd'hui ;
  - `JM.booking.square` : il appelle le relais aux adresses `/catalogue`, `/disponibilites`, `/reservations` et `/liste-attente`.
- `assets/js/data/site.js`, dans le bloc `JM.site.reservation`, contient deux réglages :
  - `mode` : il faut le passer à `"square"` ;
  - `relais` : il faut y indiquer l'adresse du relais.

  Aucune page n'a besoin d'être modifiée.
- Le catalogue (`assets/js/data/reservation.js`) contient déjà les identifiants Square réels de chaque prestation et de chaque variante, ainsi que l'identifiant de l'établissement (`L7FYDMC87MAEY`).

## Correspondance avec l'API Square (à valider lors de la mise en place)

| Relais | API Square |
|---|---|
| `GET /catalogue` | Catalog API : `SearchCatalogItems` (prestations réservables), éventuellement `ListCatalog` |
| `POST /disponibilites` | Bookings API : `POST /v2/bookings/availability/search` (location, variantes, période) |
| `POST /reservations` | Customers API : retrouver la cliente par e-mail ou la créer, puis Bookings API : `POST /v2/bookings` avec une clé d'idempotence |
| `POST /liste-attente` | À vérifier : la liste d'attente de Square Rendez-vous ne semble pas exposée par l'API publique. Solution de repli : envoyer un e-mail ou une notification à l'institut. |

## Points à vérifier avec Jade avant la connexion

1. **Autorisation.** Elle crée une application sur le portail développeur Square, ou elle autorise une application via OAuth. Permissions nécessaires : `APPOINTMENTS_READ`, `APPOINTMENTS_WRITE`, `CUSTOMERS_READ`, `CUSTOMERS_WRITE`, `ITEMS_READ`.
2. **Abonnement.** Certaines fonctions de réservation par API dépendent de l'offre Square Rendez-vous souscrite. C'est à confirmer sur son compte.
3. **Garantie par carte.** Son compte exige une carte enregistrée et applique 25 € de frais en cas d'absence ou d'annulation à moins de 48 h. Par l'API, la carte doit être saisie avec le module sécurisé de Square (Web Payments SDK). Le site ne doit jamais manipuler de numéro de carte.
4. **Demandes à confirmer.** Son compte fonctionne en « demande de réservation » : l'institut confirme sous 48 h. Il faut vérifier comment ce mode se traduit côté API, puis adapter le message de confirmation.
5. **Règles reprises dans l'interface.** Réservation au moins 24 h à l'avance, jusqu'à 60 jours, annulation en ligne possible. Les relever à nouveau au moment de la connexion.

## Tests avant d'activer

- Utiliser d'abord l'environnement de test de Square (« sandbox »), jamais le planning réel.
- Vérifier qu'aucun rendez-vous de test n'apparaît dans l'agenda de l'institut.
- Retirer les mentions « Démonstration » seulement une fois la connexion validée par Jade.

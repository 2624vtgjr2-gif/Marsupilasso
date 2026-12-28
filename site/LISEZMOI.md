# Espace BDE Marsupil'asso, v0

Site statique (HTML/CSS/JS, aucun serveur), pensé **mobile d'abord**.
Ouvrir `index.html` dans un navigateur pour le voir.

| Fichier | Rôle |
|---|---|
| `index.html` | Accueil de l'espace BDE (cartes vers chaque section) |
| `annuaire.html` + `js/annuaire.js` | Annuaire 🔒 en 2 onglets : Membres (rôle, mail, Facebook) / Contacts prestataires trouvés dans le drive |
| `drives.html` | **Espace membres** 🔒 : drive de cours + drive de campagne, ouverts avec le code de la liste |
| `js/coffre.js`, `js/verrou.js`, `outils/coffre.html` | Chiffrement de l'espace membres (drives, dernier CR, annuaire) / page pour modifier contenu et code |
| `automatisations/DernierCR.gs` | Appli web Apps Script : renvoie toujours vers le CR le plus récent du dossier Réunions |
| `dons/` | **Cagnotte en direct** : écran à projeter + page téléphone avec le bouton Lydia. Les montants se saisissent dans la feuille Google indiquée dans `dons/donnees.js`. `dons/?demo` montre un exemple |
| `automatisations/CagnotteLydia.gs` | Script de la feuille de la cagnotte : additionne les mails de participation Lydia, total à jour chaque minute sans saisie |
| `js/config.js` | **Le seul fichier à remplir** : formulaire, Google Sheet, bloc chiffré de l'espace membres |
| `css/style.css` | Charte provisoire jaune/violet (variables en tête du fichier) |
| `automatisations/Code.gs` | Script Google Apps Script (mails, form, sheets) |

## Brancher en 4 étapes

1. **Espace membres** : ouvrir `outils/coffre.html`, saisir les liens Drive et un code, cliquer « Générer », coller le bloc dans `js/config.js`.
   Les liens sont chiffrés (AES-256) : sans le code, ils sont illisibles même dans le code source. Le code est mémorisé sur le téléphone après la 1re saisie.
   Deux verrous : le code cache les liens, et **Google Drive** vérifie le compte. Partage chaque dossier nommément avec les membres et désactive « Tous les utilisateurs disposant du lien ».
2. **Dernier CR automatique** : suivre l'en-tête de `automatisations/DernierCR.gs`, puis coller l'URL /exec dans `dernierCR.url` via `outils/coffre.html`.
3. *(Optionnel, plus tard)* **Google Sheet "BDE - Annuaire"** avec un onglet `Membres` et ces colonnes en ligne 1 :
   `prenom, nom, role, pole, promo, email, telephone, instagram, photo, visible`
   (`visible` = `non` pour masquer quelqu'un).
3. **Publier l'onglet** : Fichier > Partager > Publier sur le web > onglet `Membres` > format CSV. Coller l'URL dans `annuaireCsvUrl`.
   ⚠️ Tout ce qui est publié est lisible par n'importe qui ayant l'URL. Ne mets pas les numéros de téléphone si le site est public.
4. **Google Form "Ma fiche membre"** relié à la Sheet (questions : Prénom, Nom, Rôle, Pôle, Promo, Adresse e-mail, Téléphone, Instagram, Photo (lien)). Coller son lien dans `formulaireMembreUrl`.

## Automatisations (Apps Script)

Dans la Sheet : Extensions > Apps Script, coller `automatisations/Code.gs`, remplir `CONFIG`, puis créer les déclencheurs indiqués en haut du fichier.

| Fonction | Ce qu'elle fait | Déclenchement |
|---|---|---|
| `surReponseFormulaire` | Ajoute / met à jour la fiche dans `Membres` + mail de bienvenue | À chaque réponse au Form |
| `envoyerMailing` | Mail personnalisé (`{{prenom}}`) à chaque ligne de l'onglet `Envois`, note « envoyé » | Menu 🐾 BDE |
| `creerBR` | Copie le modèle de BR dans le dossier BR, daté du jour, et envoie le lien au bureau | Menu 🐾 BDE |
| `rappelReunion` | Crée le BR + rappel de réunion au bureau | Chaque semaine |
| `alerteDevis` | Mail au bureau si un devis est « en attente » depuis plus de 7 jours | Chaque jour |

Quota d'envoi Gmail gratuit : environ 100 mails/jour par compte (le script s'arrête avant de le dépasser).

## Hypothèses à valider
- Tout tourne sur un compte Google du BDE (Drive, Sheets, Forms, Gmail).
- L'annuaire est celui des **membres de la liste**, pas de tous les étudiants.
- Les pôles : Bureau, Événementiel, Communication, Partenariats (exemples, ils viennent de la Sheet).
- Le site sera hébergé gratuitement (GitHub Pages ou Netlify) ; rien à installer.

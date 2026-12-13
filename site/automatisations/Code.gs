/**
 * Automatisations Marsupil'asso (Google Apps Script)
 * À coller dans la Google Sheet "BDE - Annuaire" : Extensions > Apps Script.
 *
 * Onglets attendus dans la Sheet :
 *  - "Membres"  : prenom | nom | role | pole | promo | email | telephone | instagram | photo | visible
 *  - "Réponses" : créé automatiquement par le Google Form "Ma fiche membre"
 *  - "Envois"   : email | prenom | sujet | message | statut   (mailing groupé)
 *  - "Devis"    : date | prestataire | objet | montant | statut | lien   (suivi trésorerie)
 *
 * Déclencheurs à créer (horloge à gauche > Ajouter un déclencheur) :
 *  - surReponseFormulaire : "Depuis une feuille de calcul" > "Lors de l'envoi du formulaire"
 *  - rappelReunion        : "Basé sur le temps" > "Hebdomadaire" (ex. lundi 9 h)
 *  - alerteDevis          : "Basé sur le temps" > "Quotidien"
 */

const CONFIG = {
  nomAsso: "Marsupil'asso",
  mailBureau: "A_REMPLIR@exemple.fr",      // adresse qui reçoit les alertes
  lienSite: "A_REMPLIR",                    // URL du site une fois en ligne
  dossierBR: "A_REMPLIR_ID_DOSSIER_DRIVE",  // ID du dossier "BR de réunion"
  modeleBR: "A_REMPLIR_ID_GOOGLE_DOC"       // ID d'un Google Doc modèle de BR
};

/* Menu dans la Sheet pour lancer les actions à la main */
function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu("🐾 BDE")
    .addItem("Envoyer le mailing (onglet Envois)", "envoyerMailing")
    .addItem("Créer le BR de la prochaine réunion", "creerBR")
    .addToUi();
}

/* 1. Formulaire "Ma fiche membre" -> met à jour l'onglet Membres + mail de bienvenue */
function surReponseFormulaire(e) {
  const r = e.namedValues; // clés = intitulés des questions du Form
  const val = (q) => (r[q] && r[q][0] || "").trim();
  const fiche = {
    prenom: val("Prénom"), nom: val("Nom"), role: val("Rôle"), pole: val("Pôle"),
    promo: val("Promo"), email: val("Adresse e-mail") || val("Email"),
    telephone: val("Téléphone"), instagram: val("Instagram"), photo: val("Photo (lien)")
  };
  if (!fiche.email) return;

  const feuille = SpreadsheetApp.getActive().getSheetByName("Membres");
  const donnees = feuille.getDataRange().getValues();
  const entetes = donnees[0].map(String);
  const colEmail = entetes.indexOf("email");
  const ligne = entetes.map((h) => (h === "visible" ? "oui" : fiche[h] || ""));

  const existante = donnees.findIndex((l, i) => i > 0 && String(l[colEmail]).toLowerCase() === fiche.email.toLowerCase());
  if (existante > 0) {
    feuille.getRange(existante + 1, 1, 1, ligne.length).setValues([ligne]);
  } else {
    feuille.appendRow(ligne);
    MailApp.sendEmail({
      to: fiche.email,
      subject: `Bienvenue dans la ${CONFIG.nomAsso} 🐾`,
      htmlBody: `<p>Salut ${fiche.prenom} !</p>
        <p>Ta fiche est en ligne dans l'annuaire : <a href="${CONFIG.lienSite}/annuaire.html">voir l'annuaire</a>.</p>
        <p>Pour la modifier, renvoie simplement le formulaire avec la même adresse mail.</p>
        <p>Houba ! 💛💜</p>`
    });
  }
}

/* 2. Mailing groupé : une ligne = un mail personnalisé, statut rempli après envoi */
function envoyerMailing() {
  const feuille = SpreadsheetApp.getActive().getSheetByName("Envois");
  const [entetes, ...lignes] = feuille.getDataRange().getValues();
  const c = (n) => entetes.indexOf(n);
  let envoyes = 0;
  lignes.forEach((l, i) => {
    if (!l[c("email")] || l[c("statut")]) return;
    if (MailApp.getRemainingDailyQuota() < 1) return;
    const message = String(l[c("message")]).replace(/{{prenom}}/g, l[c("prenom")]);
    MailApp.sendEmail({ to: l[c("email")], subject: l[c("sujet")], htmlBody: message.replace(/\n/g, "<br>") });
    feuille.getRange(i + 2, c("statut") + 1).setValue("envoyé " + new Date().toLocaleString("fr-FR"));
    envoyes++;
  });
  SpreadsheetApp.getUi().alert(`${envoyes} mail(s) envoyé(s). Quota restant aujourd'hui : ${MailApp.getRemainingDailyQuota()}.`);
}

/* 3. BR de réunion : copie le modèle dans le dossier BR, daté, et prévient le bureau */
function creerBR() {
  const date = Utilities.formatDate(new Date(), "Europe/Paris", "yyyy-MM-dd");
  const copie = DriveApp.getFileById(CONFIG.modeleBR)
    .makeCopy(`BR réunion ${date}`, DriveApp.getFolderById(CONFIG.dossierBR));
  MailApp.sendEmail(CONFIG.mailBureau, `BR réunion ${date} prêt`, `Le BR est à remplir ici : ${copie.getUrl()}`);
  return copie.getUrl();
}

/* Rappel hebdomadaire : crée le BR et rappelle la réunion au bureau */
function rappelReunion() {
  const url = creerBR();
  MailApp.sendEmail(CONFIG.mailBureau, "📅 Réunion BDE cette semaine",
    `Pensez à l'ordre du jour ! Le BR de la réunion est déjà créé : ${url}`);
}

/* 4. Devis : alerte si un devis est "en attente" depuis plus de 7 jours */
function alerteDevis() {
  const feuille = SpreadsheetApp.getActive().getSheetByName("Devis");
  const [entetes, ...lignes] = feuille.getDataRange().getValues();
  const c = (n) => entetes.indexOf(n);
  const limite = Date.now() - 7 * 24 * 3600 * 1000;
  const enRetard = lignes.filter((l) =>
    String(l[c("statut")]).toLowerCase() === "en attente" && l[c("date")] instanceof Date && l[c("date")].getTime() < limite);
  if (!enRetard.length) return;
  const liste = enRetard.map((l) => `• ${l[c("prestataire")]} : ${l[c("objet")]} (${l[c("montant")]} €) ${l[c("lien")]}`).join("\n");
  MailApp.sendEmail(CONFIG.mailBureau, `💶 ${enRetard.length} devis en attente depuis plus de 7 jours`, liste);
}

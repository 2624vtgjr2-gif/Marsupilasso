/**
 * Cagnotte de la soirée libre : total Lydia automatique (Google Apps Script)
 *
 * Lydia envoie un mail au créateur de la cagnotte à chaque participation.
 * Chaque minute, ce script additionne ces mails et écrit le total dans la case
 * « Total Lydia (€) ». La page site/dons/ le relit toutes les 10 secondes.
 *
 * Mise en place (5 min, avec le compte Google qui REÇOIT les mails de Lydia) :
 *  1. Dans Lydia : activer les notifications par mail pour chaque participation à la cagnotte.
 *  2. Dans la feuille « Cagnotte soirée libre » : Extensions > Apps Script,
 *     remplacer tout le contenu par ce fichier, enregistrer.
 *  3. Recharger la feuille : un menu « 🐾 Cagnotte » apparaît. Cliquer « Démarrer » et
 *     autoriser (Google prévient que l'appli n'est pas validée : c'est normal, c'est la tienne).
 *  4. Faire un don de 1 € pour vérifier, puis « Remettre à zéro » avant la soirée.
 *
 * Secours : « Arrêter », puis taper le total à la main dans la case.
 * Le script ne fait que LIRE les mails de Lydia. Aucun nom n'est copié dans la feuille.
 */
const EXPEDITEUR = "lydia.me";
const DUREE_MAX_H = 12; // s'arrête tout seul au bout de 12 h

function onOpen() {
  SpreadsheetApp.getUi().createMenu("🐾 Cagnotte")
    .addItem("Démarrer le total automatique", "demarrer")
    .addItem("Vérifier maintenant", "actualiser")
    .addItem("Arrêter (saisie à la main)", "arreter")
    .addSeparator()
    .addItem("Remettre à zéro (efface les dons de test)", "remettreAZero")
    .addToUi();
}

function demarrer() {
  arreter();
  const p = PropertiesService.getDocumentProperties();
  if (!p.getProperty("debut")) p.setProperty("debut", String(Date.now()));
  p.setProperty("demarre", String(Date.now()));
  ScriptApp.newTrigger("actualiser").timeBased().everyMinutes(1).create();
  actualiser();
}

function arreter() {
  ScriptApp.getProjectTriggers().filter((t) => t.getHandlerFunction() === "actualiser")
    .forEach((t) => ScriptApp.deleteTrigger(t));
}

function remettreAZero() {
  const p = PropertiesService.getDocumentProperties();
  const demarre = p.getProperty("demarre");
  p.deleteAllProperties();
  p.setProperty("debut", String(Date.now()));
  if (demarre) p.setProperty("demarre", demarre);
  const f = ongletDons_();
  if (f.getLastRow() > 1) f.getRange(2, 1, f.getLastRow() - 1, 3).clearContent();
  caseTotal_().setValue("0");
}

function actualiser() {
  const verrou = LockService.getDocumentLock();
  if (!verrou.tryLock(5000)) return; // une vérification est déjà en cours
  try {
    const p = PropertiesService.getDocumentProperties();
    if (Date.now() - Number(p.getProperty("demarre") || 0) > DUREE_MAX_H * 3600000) arreter();
    const debut = Number(p.getProperty("debut") || Date.now());
    const f = ongletDons_();
    const lignes = f.getLastRow() > 1 ? f.getRange(2, 1, f.getLastRow() - 1, 3).getValues() : [];
    const connus = new Set(lignes.map((l) => l[0]));

    // Gmail regroupe parfois plusieurs dons du même montant dans une conversation :
    // on relit une conversation seulement si elle a grossi depuis la dernière fois.
    const recherche = `from:${EXPEDITEUR} after:${Math.floor(debut / 1000)}`;
    for (let i = 0; ; i += 100) {
      const fils = GmailApp.search(recherche, i, 100);
      fils.forEach((fil) => {
        const cle = "fil_" + fil.getId(), n = String(fil.getMessageCount());
        if (p.getProperty(cle) === n) return;
        fil.getMessages().forEach((m) => {
          if (connus.has(m.getId()) || m.getDate().getTime() < debut) return;
          const montant = montantDuDon_(m.getSubject(), m.getPlainBody());
          if (!montant) return;
          const ligne = [m.getId(), m.getDate(), montant];
          f.appendRow(ligne); lignes.push(ligne); connus.add(m.getId());
        });
        p.setProperty(cle, n);
      });
      if (fils.length < 100) break;
    }
    const total = lignes.reduce((s, l) => s + (Number(l[2]) || 0), 0);
    if (lignes.length) caseTotal_().setValue(total.toFixed(2).replace(".", ","));
  } finally {
    verrou.releaseLock();
  }
}

/* Montant d'un mail de participation, ou 0 si ce n'est pas un don à la cagnotte. */
function montantDuDon_(sujet, corps) {
  if (/^\s*[-−–]/.test(sujet)) return 0;                         // « - 10,00 € » : argent envoyé
  const texte = sujet + "\n" + corps;
  if (!/cagnotte|money pot/i.test(texte)) return 0;               // paiement personnel
  if (/retrait|retiré|vidé|fermé|rembours/i.test(sujet)) return 0;
  const lire = (t) => {
    const r = /(\d[\d\s\u00a0\u202f.]*(?:,\d{1,2})?)\s*€/.exec(t);
    return r ? Number(r[1].replace(/[\s\u00a0\u202f]/g, "").replace(/\.(?=\d{3}(\D|$))/g, "").replace(",", ".")) || 0 : 0;
  };
  return lire(sujet) || lire(corps);
}

function ongletDons_() {
  const c = SpreadsheetApp.getActive();
  let f = c.getSheetByName("dons");
  if (!f) { f = c.insertSheet("dons"); f.appendRow(["mail", "heure", "montant"]); f.hideSheet(); }
  return f;
}

function caseTotal_() {
  return SpreadsheetApp.getActive().getSheetByName("Cagnotte").getRange("B2");
}

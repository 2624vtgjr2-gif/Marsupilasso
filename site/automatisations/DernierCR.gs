/**
 * Raccourci « Dernier CR de réunion » (Google Apps Script, application web)
 *
 * Renvoie toujours vers le Google Doc le plus récent du dossier « Réunions »
 * du drive de campagne. Rien à mettre à jour à la main.
 *
 * Mise en place (5 min, avec un compte qui a accès au dossier Réunions) :
 *  1. script.google.com > Nouveau projet > coller ce fichier.
 *  2. Déployer > Nouveau déploiement > type « Application Web ».
 *     - Exécuter en tant que : Moi
 *     - Qui a accès : Tout le monde
 *  3. Autoriser l'accès au Drive, puis copier l'URL qui finit par /exec.
 *  4. Ouvrir site/outils/coffre.html, coller cette URL dans "dernierCR" > "url", générer, recoller dans config.js.
 *
 * Seul le LIEN du CR est donné : le Doc reste protégé par le partage Google Drive.
 */
const DOSSIER_REUNIONS = "1PjMVF8c9Af-jQqnXLQzk-pCaZQ2chaCI";

function dernierCR_() {
  const fichiers = DriveApp.getFolderById(DOSSIER_REUNIONS).getFilesByType(MimeType.GOOGLE_DOCS);
  let plusRecent = null;
  while (fichiers.hasNext()) {
    const f = fichiers.next();
    if (!/^\s*(CR|BR|compte)/i.test(f.getName())) continue; // ignore les autres docs du dossier
    if (!plusRecent || f.getDateCreated() > plusRecent.getDateCreated()) plusRecent = f;
  }
  return plusRecent;
}

function doGet() {
  const f = dernierCR_();
  if (!f) return HtmlService.createHtmlOutput("<p>Aucun CR trouvé dans le dossier Réunions.</p>");
  const url = f.getUrl();
  const nom = f.getName().replace(/[<>&"]/g, "");
  return HtmlService.createHtmlOutput(
    `<meta name="viewport" content="width=device-width, initial-scale=1">
     <p style="font-family:sans-serif;font-size:18px;text-align:center;margin-top:40px">
       📝 <a href="${url}" target="_top">Ouvrir « ${nom} »</a></p>
     <script>window.top.location.href = ${JSON.stringify(url)};</script>`
  ).setTitle("Dernier CR").setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

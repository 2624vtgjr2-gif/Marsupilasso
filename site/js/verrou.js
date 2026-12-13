/* Verrou commun aux pages réservées aux membres.
   La page contient : <form id="verrou">…<input id="code">…<p id="erreur" hidden></form> et <div id="contenu" hidden>.
   Usage : Verrou.ouvrir((donnees) => { … remplir la page … }); */
(function () {
  const CLE = "marsu-code";

  async function lire(code) {
    return Coffre.dechiffrer(code, BDE_CONFIG.coffreMembres);
  }

  /* Pour les pages publiques : renvoie les données si le code est déjà mémorisé, sinon null */
  async function siDejaOuvert() {
    const garde = localStorage.getItem(CLE);
    if (!garde) return null;
    try { return await lire(garde); } catch (e) { localStorage.removeItem(CLE); return null; }
  }

  function ouvrir(afficher) {
    const verrou = document.getElementById("verrou");
    const contenu = document.getElementById("contenu");
    const erreur = document.getElementById("erreur");
    const champ = document.getElementById("code");

    async function essayer(code, saisi) {
      try {
        const donnees = await lire(code);
        localStorage.setItem(CLE, code);
        afficher(donnees);
        verrou.hidden = true; contenu.hidden = false; erreur.hidden = true;
      } catch (e) {
        localStorage.removeItem(CLE);
        if (saisi) { erreur.hidden = false; champ.select(); }
      }
    }

    verrou.addEventListener("submit", (e) => { e.preventDefault(); essayer(champ.value, true); });
    const sortir = document.getElementById("sortir");
    if (sortir) sortir.addEventListener("click", () => { localStorage.removeItem(CLE); location.reload(); });
    const garde = localStorage.getItem(CLE);
    if (garde) essayer(garde, false);
  }

  /* Lien vers le dernier CR : l'appli Apps Script si elle est branchée, sinon le dernier CR connu */
  function lienDernierCR(d) {
    const cr = d.dernierCR || {};
    return cr.url
      ? { titre: "Dernier CR de réunion", description: "Toujours le plus récent du dossier Réunions.", icone: "📝", url: cr.url }
      : { titre: "Dernier CR : " + ((cr.secours && cr.secours.titre) || "?"), description: "Mis à jour à la main tant que le raccourci automatique n'est pas branché.", icone: "📝", url: cr.secours && cr.secours.url };
  }

  window.Verrou = { ouvrir, siDejaOuvert, lienDernierCR };
})();

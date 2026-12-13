/* Coffre de l'espace membres : chiffre / déchiffre les liens avec le code de la liste.
   AES-GCM 256 bits, clé dérivée du code par PBKDF2-SHA256 (250 000 tours).
   Sans le bon code, les liens ne sont PAS lisibles dans le code source du site. */
(function (racine) {
  const ITERATIONS = 250000;
  const enc = new TextEncoder();
  const versB64 = (buf) => btoa(String.fromCharCode(...new Uint8Array(buf)));
  const depuisB64 = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));

  async function cle(code, sel) {
    const base = await crypto.subtle.importKey("raw", enc.encode(code.trim().toLowerCase()), "PBKDF2", false, ["deriveKey"]);
    return crypto.subtle.deriveKey(
      { name: "PBKDF2", salt: sel, iterations: ITERATIONS, hash: "SHA-256" },
      base, { name: "AES-GCM", length: 256 }, false, ["encrypt", "decrypt"]);
  }

  async function chiffrer(code, objet) {
    const sel = crypto.getRandomValues(new Uint8Array(16));
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const donnees = await crypto.subtle.encrypt({ name: "AES-GCM", iv }, await cle(code, sel), enc.encode(JSON.stringify(objet)));
    return { sel: versB64(sel), iv: versB64(iv), donnees: versB64(donnees) };
  }

  /* Renvoie l'objet, ou lève une erreur si le code est faux */
  async function dechiffrer(code, coffre) {
    const brut = await crypto.subtle.decrypt(
      { name: "AES-GCM", iv: depuisB64(coffre.iv) },
      await cle(code, depuisB64(coffre.sel)), depuisB64(coffre.donnees));
    return JSON.parse(new TextDecoder().decode(brut));
  }

  racine.Coffre = { chiffrer, dechiffrer };
})(typeof window !== "undefined" ? window : globalThis);

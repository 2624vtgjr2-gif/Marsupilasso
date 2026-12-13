/* Fonctions partagées entre les pages */
(function () {
  const C = window.BDE_CONFIG;

  window.estConfigure = (url) => !!url && url !== "A_REMPLIR";

  window.echapper = (s) =>
    String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* Carte de lien (drive, formulaire…) */
  window.carteLien = (item, style) => {
    const ok = estConfigure(item.url);
    const balise = ok ? "a" : "div";
    const attrs = ok ? ` href="${echapper(item.url)}" target="_blank" rel="noopener"` : "";
    return `<${balise} class="carte ${style || ""}"${attrs}>
      <div class="icone" aria-hidden="true">${item.icone || "🔗"}</div>
      <h3>${echapper(item.titre)}</h3>
      <p>${echapper(item.description)}</p>
      <span class="lien ${ok ? "" : "a-configurer"}">${ok ? "Ouvrir →" : "Lien à configurer dans js/config.js"}</span>
    </${balise}>`;
  };

  document.querySelectorAll("[data-nom-asso]").forEach((el) => (el.textContent = C.nomAsso));
})();

/* Annuaire (réservé aux membres) : onglet Membres + onglet Contacts externes.
   Les données viennent du coffre chiffré (js/config.js > coffreMembres). */
(function () {
  const recherche = document.getElementById("recherche");
  const filtre = document.getElementById("filtre");
  const vues = { membres: document.getElementById("vue-membres"), contacts: document.getElementById("vue-contacts") };
  const onglets = { membres: document.getElementById("onglet-membres"), contacts: document.getElementById("onglet-contacts") };
  let donnees = { membres: [], contacts: [] };
  let vue = "membres";
  let groupe = "";

  const normaliser = (s) => String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  const tel = (t) => t.replace(/\s/g, "");
  const groupeDe = (x) => (vue === "membres" ? x.pole : x.categorie);

  function boutons(x) {
    const b = [
      x.email && `<a href="mailto:${echapper(x.email)}">✉️ Mail</a>`,
      x.telephone && `<a href="tel:${echapper(tel(x.telephone))}">📞 Appeler</a>`,
      x.facebook && `<a href="${echapper(x.facebook)}" target="_blank" rel="noopener">👍 Facebook</a>`,
      x.site && `<a href="${echapper(x.site)}" target="_blank" rel="noopener">🌐 Site</a>`
    ].filter(Boolean).join("");
    return b ? `<div class="contacts">${b}</div>` : `<div class="contacts vide-contact">Coordonnées à compléter</div>`;
  }

  /* "slash" : rôles secondaires (/prev, /modo, /DD…), texte "prev, modo" ou liste */
  function slashs(m) {
    const l = (Array.isArray(m.slash) ? m.slash : String(m.slash || "").split(/[,;\s]+/))
      .map((x) => x.replace(/^\//, "").trim()).filter(Boolean);
    return l.length ? `<div class="slashs">${l.map((x) => `<span class="slash">/${echapper(x)}</span>`).join("")}</div>` : "";
  }

  function carteMembre(m) {
    const ini = (m.prenom || "?").slice(0, 2).toUpperCase();
    return `<article class="carte membre">
      <div class="avatar" aria-hidden="true">${echapper(ini)}</div>
      <h3>${echapper(m.prenom)}${m.surnom ? ` <span class="surnom">${echapper(m.surnom)}</span>` : ""}</h3>
      <div class="role">${echapper(m.role)}${m.aVerifier ? ` <span title="À vérifier : ${echapper(m.aVerifier)}">⚠️</span>` : ""}</div>
      ${slashs(m)}
      <div>${m.pole ? `<span class="badge">${echapper(m.pole)}</span>` : ""}${m.email ? ` <span class="source">${echapper(m.email)}</span>` : ""}</div>
      ${boutons(m)}
    </article>`;
  }

  function carteContact(c) {
    const ini = (c.nom || "?").replace(/^(L'|Le |La )/i, "").slice(0, 2).toUpperCase();
    return `<article class="carte membre contact">
      <div class="avatar violet" aria-hidden="true">${echapper(ini)}</div>
      <h3>${echapper(c.nom)}</h3>
      <div class="role">${echapper(c.objet)}</div>
      <div><span class="badge">${echapper(c.categorie)}</span>${c.telephone ? ` <span class="source">${echapper(c.telephone)}</span>` : ""}${c.email ? ` <span class="source">${echapper(c.email)}</span>` : ""}</div>
      ${c.note ? `<p class="note">💡 ${echapper(c.note)}</p>` : ""}
      ${boutons(c)}
      ${c.source ? `<p class="source">Trouvé dans : ${echapper(c.source)}</p>` : ""}
    </article>`;
  }

  function afficher() {
    const q = normaliser(recherche.value);
    const res = (donnees[vue] || []).filter((x) => correspond(x) &&
      (!q || normaliser(Object.values(x).join(" ")).includes(q)));
    vues[vue].innerHTML = res.length
      ? res.map(vue === "membres" ? carteMembre : carteContact).join("")
      : `<p class="vide">Rien ne correspond. 🐾</p>`;
  }

  /* Filtres des membres : 4 pôles, puis /prev et /modo, puis les Bibus */
  const FILTRES_MEMBRES = ["Bureau", "Relations Internes", "Relations Externes", "Kfet", "/prev", "/modo", "Bibus"];
  const aSlash = (x, s) => (Array.isArray(x.slash) ? x.slash : String(x.slash || "").split(/[,;\s]+/))
    .some((v) => normaliser(v.replace(/^\//, "")) === normaliser(s));
  const correspond = (x) => !groupe || (groupe.startsWith("/") ? aSlash(x, groupe.slice(1)) : groupeDe(x) === groupe);

  function remplirFiltre() {
    const presents = new Set((donnees[vue] || []).map(groupeDe).filter(Boolean));
    const groupes = vue === "membres"
      ? [...FILTRES_MEMBRES.filter((g) => g.startsWith("/") || presents.has(g)), ...[...presents].filter((g) => !FILTRES_MEMBRES.includes(g))]
      : [...presents];
    filtre.innerHTML = ["", ...groupes].map((g) =>
      `<button type="button" data-g="${echapper(g)}" aria-pressed="${g === groupe}">${g ? echapper(g) : "Tous"}</button>`).join("");
  }

  function changerVue(v) {
    vue = v; groupe = "";
    Object.keys(vues).forEach((k) => { vues[k].hidden = k !== v; onglets[k].setAttribute("aria-selected", k === v); });
    recherche.value = "";
    recherche.placeholder = v === "membres" ? "Chercher un prénom, un rôle…" : "Chercher un prestataire, un objet…";
    remplirFiltre(); afficher();
  }

  filtre.addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    groupe = b.dataset.g; remplirFiltre(); afficher();
  });
  recherche.addEventListener("input", afficher);
  onglets.membres.addEventListener("click", () => changerVue("membres"));
  onglets.contacts.addEventListener("click", () => changerVue("contacts"));

  Verrou.ouvrir((d) => {
    donnees = { membres: d.membres || [], contacts: d.contacts || [] };
    changerVue(location.hash === "#contacts" ? "contacts" : "membres");
  });
})();

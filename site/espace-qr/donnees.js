/* =====================================================================
   ESPACE QR CODE · DONNÉES À MODIFIER
   Tout le contenu de la page est ici. Pas besoin de toucher index.html.
   (Contenu d'exemple : plan, horaires et activités sont provisoires.)
   ===================================================================== */
window.MARSU = {

  evenement: {
    nom: "Direction Palombie",
    date: "2027-01-18",          // AAAA-MM-JJ : le jour J, l'heure réelle est utilisée
    sousTitre: "Soirée libre L1 · de 18h à 22h"
  },

  /* Planning évolutif depuis Google Sheets (optionnel).
     Fichier > Partager > Publier sur le Web > feuille "direct" > format CSV,
     puis colle le lien ici. Laisse vide pour utiliser la liste "direct" plus bas. */
  sheetCsv: "",

  /* ZONES DU PLAN (d'après les croquis d'Ethan). Grille 300 x 380 par étage.
     etage : "rdc" ou "1er". Un bloc plus haut que large affiche son nom à la verticale. */
  zones: [
    { id: "allee",     nom: "Allée des molécules", etage: "rdc", x: 12,  y: 12,  w: 128, h: 356 },
    { id: "kfet",      nom: "Kfet",                etage: "rdc", x: 152, y: 12,  w: 64,  h: 180 },
    { id: "godechot",  nom: "Godechot",            etage: "rdc", x: 226, y: 12,  w: 62,  h: 180 },
    { id: "hall",      nom: "Hall",                etage: "rdc", x: 152, y: 202, w: 136, h: 76  },
    { id: "mousseron", nom: "Mousseron",           etage: "rdc", x: 166, y: 288, w: 122, h: 80  },
    { id: "bausch",    nom: "Bausch",              etage: "1er", x: 12,  y: 12,  w: 58,  h: 356 },
    { id: "sorolla",   nom: "Sorolla",             etage: "1er", x: 82,  y: 12,  w: 86,  h: 356 },
    { id: "turner",    nom: "Turner",              etage: "1er", x: 180, y: 12,  w: 50,  h: 356 },
    { id: "turing",    nom: "Turing",              etage: "1er", x: 240, y: 12,  w: 48,  h: 356 }
  ],

  /* PLANNING FIXE : le programme officiel annoncé à l'avance.
     "id" sert à le modifier depuis le planning évolutif. */
  fixe: [
    { id: "accueil",   debut: "18:00", fin: "18:30", titre: "Accueil et bracelets",       zone: "hall",    desc: "Récupère ton bracelet et le plan de la soirée." },
    { id: "buvette",   debut: "18:00", fin: "22:00", titre: "Buvette et snacks",          zone: "kfet",   desc: "Ouverte toute la soirée." },
    { id: "jeux",      debut: "18:30", fin: "21:30", titre: "Jeux en libre accès",        zone: "turing",   desc: "Jeux de société et jeux géants : passe quand tu veux." },
    { id: "blindtest", debut: "18:45", fin: "19:30", titre: "Blind test",                 zone: "sorolla",   desc: "Par équipes, lots pour le podium." },
    { id: "chasse",    debut: "19:30", fin: "21:00", titre: "Chasse au trésor",           zone: "hall",     desc: "Départ du hall, suis les QR codes dans tout le campus." },
    { id: "dj",        debut: "20:00", fin: "22:00", titre: "DJ set",                     zone: "allee", desc: "Jusqu'à la fin de la soirée." },
    { id: "podium",    debut: "21:30", fin: "22:00", titre: "Résultats et remise des lots", zone: "mousseron", desc: "Blind test et chasse au trésor." }
  ],

  /* PLANNING ÉVOLUTIF : ajoute une ligne à chaque changement pendant l'événement.
     heure : moment où l'info apparaît sur la page
     type  : "info"     = simple annonce
             "urgent"   = annonce mise en avant
             "modif"    = change une activité du planning fixe (activite = son id ;
                          debut / fin / zone facultatifs ; annule: true pour l'annuler)
             "ajout"    = nouvelle activité (titre, debut, fin, zone obligatoires)
     texte : le message affiché */
  direct: [
    { heure: "18:10", type: "info",   texte: "Les équipes du blind test s'inscrivent à l'accueil.", zone: "hall" },
    { heure: "18:40", type: "modif",  activite: "blindtest", debut: "19:00", fin: "19:45", texte: "Le blind test est décalé à 19h." },
    { heure: "18:50", type: "ajout",  titre: "Atelier maquillage jaune et noir", debut: "19:00", fin: "20:30", zone: "bausch", texte: "Nouveau : atelier maquillage en Bausch !" },
    { heure: "19:20", type: "urgent", texte: "Clés de voiture trouvées, à récupérer à l'accueil.", zone: "hall" },
    { heure: "20:40", type: "modif",  activite: "chasse", fin: "21:15", texte: "Chasse au trésor prolongée jusqu'à 21h15." }
  ]
};

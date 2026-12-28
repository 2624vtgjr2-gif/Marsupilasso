/* =====================================================================
   ESPACE QR CODE · DONNÉES À MODIFIER
   Tout le contenu de la page est ici. Pas besoin de toucher index.html.
   (Programme v4 du 28/12, plan décidé par la liste. « mystere » = nom affiché avant le début, le vrai titre se révèle à l'heure dite ;
    lieuVisible: true garde le lieu visible pendant le mystère.)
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
    { id: "turing",    nom: "Turing",              etage: "1er", x: 240, y: 12,  w: 48,  h: 356 },
    /* Lieux hors plan : etage "autre" = listés sous le plan. */
    { id: "loges",     nom: "Salles 7 et 8 (loges)",   etage: "autre" }
  ],

  /* PLANNING FIXE : le programme officiel annoncé à l'avance.
     "id" sert à le modifier depuis le planning évolutif. */
  fixe: [
    { id: "chasse",     debut: "18:00", fin: "21:30", titre: "L'Expédition Palombie",      zone: "hall",      desc: "La chasse au trésor de la soirée : scanne l'affiche du Hall, réussis les défis, trouve les QR cachés à l'étage et récolte les 10 lettres du mot secret. Les plus rapides cassent les piñatas à la finale." },
    { id: "gonflables", debut: "18:00", fin: "21:00", titre: "L'Arène du Jaguar",          zone: "allee",     desc: "Le taureau mécanique et la balayette radioactive. Tiens le plus longtemps possible !" },
    { id: "slackline",  debut: "18:00", fin: "21:30", titre: "La Liane de Palombie",       zone: "allee",     desc: "Traverse la slackline avec l'œuf de Marsupilami dans une cuillère." },
    { id: "tatouage",   debut: "18:00", fin: "21:30", titre: "Les Tatouages de la tribu",  zone: "kfet",      desc: "Tatouages et paillettes fluo aux couleurs de la Palombie." },
    { id: "creatif",    debut: "18:00", fin: "21:30", titre: "L'Atelier BD des explorateurs", zone: "kfet",   desc: "Dessine ta case de la grande BD « Le Marsupilami en Palombie »." },
    { id: "pots",       debut: "18:00", fin: "21:30", titre: "Le Jardin de Palombie",      zone: "kfet",      desc: "Décore ton pot de terre, plante ta graine et repars avec ton bout de Palombie." },
    { id: "photobooth", debut: "18:00", fin: "21:30", titre: "Le Marsu-Maton",             zone: "hall",      desc: "Le photobooth de la Palombie. La Houba Cam se promène aussi dans l'école : si elle passe près de toi…" },
    { id: "doublage",   debut: "18:00", fin: "21:30", titre: "Les Voix de la Palombie",    zone: "mousseron", desc: "Double une scène de dessin animé avec tes potes, en rythme avec l'image." },
    { id: "gages",      debut: "18:30", fin: "21:30", titre: "Les Gages de la tribu",      zone: "allee",     mystere: "Une rumeur à la File du Festin…", teaser: "Il paraît qu'on pourra bientôt envoyer ses potes en mission. Révélation à 18h30.", lieuVisible: true,
      desc: "1 € pour envoyer un pote en mission (taureau mécanique, Houba Cam, scène d'In ze Boîte…). 2 € pour racheter son gage. Tout l'argent va à l'association soutenue ce soir." },
    { id: "inzeboite",  debut: "18:30", fin: "21:30", titre: "In ze Boîte, édition Palombie", zone: "godechot", desc: "Le jeu télé en équipes : quiz dans Godechot, puis l'équipe gagnante guide au talkie-walkie son candidat, les yeux bandés, dans un parcours d'obstacles en Sorolla, en direct sur l'écran." },
    { id: "parcours",   debut: "18:30", fin: "21:30", titre: "Le parcours à l'aveugle d'In ze Boîte", zone: "sorolla", desc: "La deuxième manche d'In ze Boîte : le candidat avance les yeux bandés, guidé à distance par son équipe depuis Godechot." },
    { id: "repas",      debut: "19:00", fin: "20:45", titre: "Le Festin du Jaguar",        zone: "allee",     desc: "Fajitas poulet ou falafels avec sauces maison, banana bread, cookies colorés. À boire : le Marsu tacheté (Passoa et jus d'orange) et la Potion de Palombie (virgin mojito)." },
    { id: "spectacle",  debut: "20:00", fin: "21:30", titre: "Le Carnaval de Palombie",    zone: "hall",      mystere: "Un spectacle venu de très loin", teaser: "20h dans le Hall. On ne vous dit rien de plus…", lieuVisible: true,
      desc: "Spectacle de danse, puis initiation pour tout le monde (avec une pause au milieu)." },
    { id: "finale",     debut: "21:30", fin: "21:45", titre: "Le Grand Houba final",       zone: "kfet",      mystere: "Le Grand Houba final", teaser: "Tout le monde à la Kfet à 21h30. Ceux qui ont ouvert le coffre auront un avantage…", lieuVisible: true,
      desc: "Piñatas pour les 3 premiers coffres ouverts, tirage des lots, Houba Cam et total des dons. Puis on range et départ pour l'after à 22h." }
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
    /* Annonces programmées : elles apparaissent toutes seules à l'heure dite.
       Le jour J, ajoute les vraies annonces ici ou dans le Google Sheet. */
    { heure: "18:00", type: "info",   texte: "L'Expédition Palombie est ouverte ! Scanne l'affiche du Hall pour commencer.", zone: "hall" },
    { heure: "18:30", type: "info",   texte: "Révélation : les Gages de la tribu sont ouverts. Envoie tes potes en mission pour la bonne cause !", zone: "allee" },
    { heure: "18:45", type: "info",   texte: "Indice : deux QR sont cachés à l'étage. Ouvre l'œil…" },
    { heure: "19:00", type: "info",   texte: "Le Festin du Jaguar est servi !", zone: "allee" },
    { heure: "19:50", type: "urgent", texte: "Dans 10 minutes, quelque chose de spécial dans le Hall…", zone: "hall" },
    { heure: "20:30", type: "info",   texte: "Le Festin ferme dans 15 minutes : dernières fajitas !", zone: "allee" },
    { heure: "21:00", type: "info",   texte: "L'Arène du Jaguar ferme. Les autres stands restent ouverts jusqu'à 21h30.", zone: "allee" },
    { heure: "21:20", type: "urgent", texte: "Les stands ferment dans 10 minutes. Tout le monde à la Kfet à 21h30 pour le Grand Houba final !", zone: "kfet" },
    { heure: "21:45", type: "info",   texte: "Merci la tribu ! On range tous ensemble, puis direction l'after." }
  ]
};

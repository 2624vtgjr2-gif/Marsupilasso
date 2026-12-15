/* =====================================================================
   ESPACE QR CODE · DONNÉES À MODIFIER
   Tout le contenu de la page est ici. Pas besoin de toucher index.html.
   (Programme v3 du 15/12. « mystere » = nom affiché avant le début, le vrai titre se révèle à l'heure dite ;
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
    { id: "chasse",     debut: "18:00", fin: "21:30", titre: "L'Expédition Palombie",      zone: "hall",      desc: "La chasse au trésor de la soirée : scanne l'affiche du Hall, réussis les défis, trouve les QR cachés et récolte les 10 lettres du mot secret. Les plus rapides auront une surprise à la finale." },
    { id: "gonflables", debut: "18:00", fin: "21:15", titre: "L'Arène du Jaguar",          zone: "allee",     desc: "Le Jaguar mécanique, la Liane folle et le Choc des Marsus." },
    { id: "slackline",  debut: "18:00", fin: "21:30", titre: "La Liane de Palombie",       zone: "allee",     desc: "Traverse la slackline avec l'œuf de Marsupilami dans une cuillère." },
    { id: "tatouage",   debut: "18:00", fin: "21:30", titre: "Les Tatouages de la tribu",  zone: "allee",     desc: "Tatouages et paillettes fluo aux couleurs de la Palombie." },
    { id: "creatif",    debut: "18:00", fin: "21:30", titre: "L'Atelier des explorateurs", zone: "kfet",      desc: "Ajoute ta case à la grande fresque BD « Le Marsupilami en Palombie », ou fabrique ton bracelet de perles. La fresque sera dévoilée à la finale." },
    { id: "photobooth", debut: "18:00", fin: "21:30", titre: "Le Marsu-Maton",             zone: "hall",      desc: "Passe ta tête dans le Marsupilami. La Houba Cam se promène aussi dans l'école : si elle passe près de toi…" },
    { id: "cine",       debut: "18:00", fin: "21:30", titre: "Ciné Palombie",              zone: "mousseron", desc: "Dessins animés en continu pour souffler un peu. Ouvre bien l'œil…" },
    { id: "gages",      debut: "18:30", fin: "21:30", titre: "Les Gages de la tribu",      zone: "allee",     mystere: "Une rumeur à la File du Festin…", teaser: "Il paraît qu'on pourra bientôt envoyer ses potes en mission. Révélation à 18h30.", lieuVisible: true,
      desc: "1 € pour envoyer un pote sur le Jaguar mécanique, à la Houba Cam ou sur la scène d'In ze Boîte. 2 € pour racheter son gage. Tout l'argent va à l'association soutenue ce soir." },
    { id: "inzeboite",  debut: "18:30", fin: "21:30", titre: "In ze Boîte, édition Palombie", zone: "godechot", desc: "Le jeu télé en équipes : quiz dans Godechot, puis l'équipe gagnante guide au talkie-walkie son candidat, les yeux bandés, dans un parcours d'obstacles à l'étage, en direct sur l'écran. Une partie toutes les 30 à 40 min, pause pendant le Carnaval." },
    { id: "repas",      debut: "19:00", fin: "20:45", titre: "Le Festin du Jaguar",        zone: "allee",     desc: "Fajitas poulet ou végé (falafels), banana bread, cookies colorés. À boire : le Marsu tacheté et la Potion de Palombie. Mimes, Time's Up et apéro dans la File du Festin." },
    { id: "defile",     debut: "20:05", fin: "20:15", titre: "Le défilé du Carnaval",      zone: "allee",     mystere: "??? Tendez l'oreille", teaser: "Vers 20h, quelque chose va traverser l'école. Restez près de l'Allée…",
      desc: "Suis les tambours de la tribu de l'Allée jusqu'au Hall : le Carnaval commence !" },
    { id: "spectacle",  debut: "20:15", fin: "21:00", titre: "Le Carnaval de Palombie",    zone: "hall",      mystere: "Un spectacle venu de très loin", teaser: "20h15 dans le Hall. On ne vous dit rien de plus…", lieuVisible: true,
      desc: "Passion Samba : danseuses et capoeiriste en costume, show puis initiation pour tout le monde !" },
    { id: "finale",     debut: "21:30", fin: "21:45", titre: "Le Grand Houba final",       zone: "hall",      mystere: "Le Grand Houba final", teaser: "Tout le monde dans le Hall à 21h30. Ceux qui ont ouvert le coffre auront un avantage…", lieuVisible: true,
      desc: "Houba Cam en direct, fresque dévoilée, piñatas pour les 3 premiers coffres ouverts, tirage des lots et total des dons. Puis on range tous ensemble et départ pour l'after à 22h." }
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
    { heure: "18:45", type: "info",   texte: "Indice : trois QR sont cachés dans l'école. L'un d'eux ne se montre que quelques secondes…" },
    { heure: "19:00", type: "info",   texte: "Le Festin du Jaguar est servi !", zone: "allee" },
    { heure: "19:55", type: "urgent", texte: "Tendez l'oreille… quelque chose approche de l'Allée.", zone: "allee" },
    { heure: "20:30", type: "info",   texte: "Le Festin ferme dans 15 minutes : dernières fajitas !", zone: "allee" },
    { heure: "21:20", type: "urgent", texte: "Les stands ferment dans 10 minutes. Tout le monde au Hall à 21h30 pour le Grand Houba final !", zone: "hall" },
    { heure: "21:45", type: "info",   texte: "Merci la tribu ! On range tous ensemble, puis direction l'after." }
  ]
};

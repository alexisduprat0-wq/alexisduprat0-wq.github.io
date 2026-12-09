// Catalogue : pour ajouter un tableur, ajouter un objet ici (aucun autre fichier à toucher).
// prix: 0 = gratuit. lien: URL d'achat/copie (Google Sheets /copy, Gumroad, etc.). image: fichier du dossier (facultatif).
window.PRODUITS = [
  {
    id: "lol",
    nom: "Analyse LoL",
    accroche: "Tes ranked League of Legends passées au microscope.",
    description: "Un tableur Google Sheets : tu tapes ton Riot ID (Pseudo#TAG) et ta région, tes stats et les conseils du coach s'affichent tout seuls.",
    prix: 0,
    lien: "https://docs.google.com/spreadsheets/d/1gtTliOeG3DBOZd8vgTfc4b8fpvzc-m2sOlma0etCKsE/copy",
    image: "accueil.jpg",
    points: [
      "Vue d'ensemble, pool de champions et rôles",
      "Objectifs (premier sang, tour, grubs, héraut, dragons, baron) et leur effet sur ton winrate",
      "Côté bleu ou rouge, tendances d'or, de farm et de vision",
      "Historique, records personnels et conseils du coach calculés sur tes propres parties"
    ],
    mention: "Le tableur ne montre que tes propres données. Il ne classe ni ne juge les autres joueurs."
  }
];

// Exercice 6 - sort() sans modifier l'original
import { livres } from "./data/livres.js";

const parAnnee = [...livres].sort((a, b) => a.annee - b.annee);
console.log(parAnnee.slice(0, 3).map((livre) => `${livre.annee} ${livre.titre}`));

const parTitre = [...livres].sort((a, b) =>
  a.titre.localeCompare(b.titre, "fr"),
);
console.log(parTitre.slice(0, 3).map((livre) => livre.titre));
console.log("Original inchangé, 1er livre :", livres[0].titre);

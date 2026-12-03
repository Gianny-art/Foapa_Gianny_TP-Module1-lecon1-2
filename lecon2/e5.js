// Exercice 5 - reduce()
import { livres } from "./data/livres.js";

const totalPrix = livres.reduce((somme, livre) => somme + (livre.prix ?? 0), 0);
console.log("Valeur du catalogue :", totalPrix, "FCFA");

const parCategorie = livres.reduce((accumulateur, livre) => {
  accumulateur[livre.categorie] =
    (accumulateur[livre.categorie] ?? 0) + 1;
  return accumulateur;
}, {});
console.log("Par catégorie :", parCategorie);

const plusRecent = livres.reduce((maximum, livre) =>
  livre.annee > maximum.annee ? livre : maximum,
);
console.log("Le plus récent :", plusRecent.titre, plusRecent.annee);

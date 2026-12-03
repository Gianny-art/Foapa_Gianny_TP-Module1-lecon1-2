// Exercice 2 - filter()
import { livres } from "./data/livres.js";

const apres1960 = livres.filter((livre) => livre.annee > 1960);
console.log("Après 1960 :", apres1960.map((livre) => livre.titre));

const empruntes = livres.filter((livre) => !livre.disponible);
console.log("Empruntés :", empruntes.length);

const romansDispo = livres.filter(
  (livre) => livre.categorie === "Roman" && livre.disponible,
);
console.log("Romans disponibles :", romansDispo.length);

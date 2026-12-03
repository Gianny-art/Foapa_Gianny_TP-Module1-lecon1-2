// Exercice 1 - map()
import { livres } from "./data/livres.js";

const titres = livres.map((livre) => livre.titre);
console.log(titres.length, "titres, le premier :", titres[0]);

const etiquettes = livres.map((livre) => `${livre.titre} (${livre.annee})`);
console.log(etiquettes.slice(0, 3));

const avecTTC = livres.map((livre) => ({
  ...livre,
  prixTTC: livre.prix === null ? null : Math.round(livre.prix * 1.1925),
}));

console.log(avecTTC[0].prixTTC, avecTTC[6].prixTTC);
console.log("Original intact ?", !("prixTTC" in livres[0]));

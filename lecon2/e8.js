// Exercice 8 - Spread, rest et immutabilité
import { livres } from "./data/livres.js";

const nouveau = {
  id: 9,
  titre: "Le Pagne noir",
  auteur: "Bernard Dadié",
  annee: 1955,
  categorie: "Conte",
  prix: 2900,
  disponible: true,
};

const apresAjout = [...livres, nouveau];
const apresModif = livres.map((livre) =>
  livre.id === 3 ? { ...livre, disponible: true } : livre,
);
const apresSuppression = livres.filter((livre) => livre.id !== 2);

console.log(livres.length, apresAjout.length, apresSuppression.length);
console.log(livres[2].disponible, apresModif[2].disponible);

function somme(...nombres) {
  return nombres.reduce((total, nombre) => total + nombre, 0);
}

console.log(somme(1, 2, 3), somme(...[10, 20, 30]));

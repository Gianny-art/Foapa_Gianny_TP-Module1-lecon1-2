// Exercice 3 - find() et findIndex()
import { livres } from "./data/livres.js";

const livre4 = livres.find((livre) => livre.id === 4);
console.log(livre4?.titre);

const introuvable = livres.find((livre) => livre.id === 99);
console.log(introuvable);
console.log(introuvable?.titre ?? "Livre introuvable");
console.log("Position du livre #6 :", livres.findIndex((livre) => livre.id === 6));
console.log("Position du livre #99 :", livres.findIndex((livre) => livre.id === 99));

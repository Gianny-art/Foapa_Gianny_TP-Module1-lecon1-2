// Exercice 4 - some() et every()
import { livres } from "./data/livres.js";

console.log("Au moins un livre emprunté ?", livres.some((livre) => !livre.disponible));
console.log("Tous ont un prix ?", livres.every((livre) => typeof livre.prix === "number"));
console.log("Tous publiés avant 2000 ?", livres.every((livre) => livre.annee < 2000));
console.log("Un livre de poésie ?", livres.some((livre) => livre.categorie === "Poésie"));

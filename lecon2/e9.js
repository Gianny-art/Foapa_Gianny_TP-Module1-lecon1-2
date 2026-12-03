// Exercice 9 - Promesses, then() et async/await
import { livres } from "./data/livres.js";

const attendre = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const chargerLivres = () => attendre(100).then(() => livres);

console.log("A. Début du script");
chargerLivres().then((data) =>
  console.log(`C. then : ${data.length} livres reçus`),
);
console.log("B. Fin du script (le chargement continue en arrière-plan)");

await attendre(200);
const data = await chargerLivres();
console.log(`D. await : ${data.length} livres reçus`);

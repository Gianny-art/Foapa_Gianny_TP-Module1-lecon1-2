// Exercice 7 - Destructuration
import { livres } from "./data/livres.js";

const livre = livres[3];
const { titre, auteur, annee } = livre;
const { categorie: genre, editeur = "Non renseigné" } = livre;

console.log(titre, "|", auteur, "|", annee);
console.log(genre, "|", editeur);

const afficher = ({ titre: nom, auteur: aut }) => `${nom} - ${aut}`;
console.log(afficher(livres[0]));

const [premier, deuxieme, ...autres] = livres;
console.log(premier.id, deuxieme.id, autres.length);

let a = 1;
let b = 2;
[a, b] = [b, a];
console.log(a, b);

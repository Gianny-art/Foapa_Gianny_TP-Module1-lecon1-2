// Exercice 5 - Template literals
const ANNEE_COURANTE = 2026;
const livre = {
  titre: "Une si longue lettre",
  auteur: "Mariama Ba",
  annee: 1979,
  prix: 3200,
};

const ligne = "Titre : " + livre.titre + " de " + livre.auteur + " (" + livre.annee + ")";

const fiche = `Titre   : ${livre.titre}
Auteur  : ${livre.auteur}
Annee   : ${livre.annee} (${ANNEE_COURANTE - livre.annee} ans)
Prix    : ${livre.prix} FCFA`;

console.log(ligne);
console.log(fiche);

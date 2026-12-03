// Exercice 2 - Associations HTTP
const situations = [
  ["Liste des livres", "GET", "200"],
  ["Ajout reussi", "POST", "201"],
  ["Consultation du livre n°99", "GET", "404"],
  ["Suppression sans contenu", "DELETE", "204"],
  ["Panne du serveur", "GET", "500"],
];

for (const [situation, methode, statut] of situations) {
  console.log(`${situation} -> ${methode} / ${statut}`);
}

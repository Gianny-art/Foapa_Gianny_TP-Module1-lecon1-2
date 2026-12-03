// Exercice 1 - Quiz diagnostique
const reponses = [
  "Le navigateur (client)",
  "GET",
  "404 : ressource introuvable",
  '{"nom": "Awa"}',
  '{"b":1}',
  "Oui",
  "0 puis \"defaut\"",
  "8",
  "false",
  "Frontend",
];

reponses.forEach((reponse, index) => {
  console.log(`${index + 1}. ${reponse}`);
});

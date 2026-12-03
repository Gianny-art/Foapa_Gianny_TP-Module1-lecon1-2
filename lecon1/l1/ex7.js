// Exercice 7 - Lire un tableau JSON
const texte = `[
  { "id": 1, "titre": "Mission terminee", "annee": 1957 },
  { "id": 2, "titre": "Une vie de boy", "annee": 1956 },
  { "id": 3, "titre": "Les Soleils des independances", "annee": 1968 }
]`;

const livres = JSON.parse(texte);
console.log("Tableau ?", Array.isArray(livres), "- Nombre :", livres.length);

let apres1960 = 0;
for (const livre of livres) {
  console.log(`#${livre.id} ${livre.titre} (${livre.annee})`);
  if (livre.annee > 1960) {
    apres1960++;
  }
}
console.log(`Livres publies apres 1960 : ${apres1960}`);

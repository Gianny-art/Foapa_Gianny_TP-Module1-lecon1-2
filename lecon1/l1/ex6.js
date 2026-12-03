// Exercice 6 - Chainage optionnel et coalescence nulle
const livres = [
  { titre: "Mission terminee", auteur: { nom: "Mongo Beti" }, editeur: { nom: "Buchet/Chastel" } },
  { titre: "Une vie de boy", auteur: { nom: "Ferdinand Oyono" } },
  { titre: "Manuscrit sans titre" },
];

for (const livre of livres) {
  const auteur = livre.auteur?.nom ?? "Auteur inconnu";
  const editeur = livre.editeur?.nom ?? "Editeur non renseigne";
  console.log(`${livre.titre} | ${auteur} | ${editeur}`);
}

const stock = 0;
console.log("avec || :", stock || "Rupture");
console.log("avec ?? :", stock ?? "Rupture");

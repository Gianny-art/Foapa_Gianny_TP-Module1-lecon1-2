// Exercice 4 - Fonctions flechees et TVA
function prixTTCClassique(prixHT, tva) {
  if (tva === undefined) {
    tva = 0.1925;
  }
  return Math.round(prixHT * (1 + tva));
}

const prixTTC = (prixHT, tva = 0.1925) =>
  Math.round(prixHT * (1 + tva));

console.log(prixTTCClassique(10000));
console.log(prixTTC(10000));
console.log(prixTTC(5000, 0));
console.log(prixTTC(5000, 0.1));

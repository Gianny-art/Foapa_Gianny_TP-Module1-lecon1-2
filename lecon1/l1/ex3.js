// Exercice 3 - JSON invalide puis corrige
const jsonInvalide = `{
  'titre': "Les Soleils des independances",
  "auteur": "Ahmadou Kourouma",
  "annee": 1968,
}`;

const jsonCorrige = `{
  "titre": "Les Soleils des independances",
  "auteur": "Ahmadou Kourouma",
  "annee": 1968
}`;

function lireJSON(texte) {
  try {
    return { ok: true, donnees: JSON.parse(texte) };
  } catch (erreur) {
    return { ok: false, type: erreur.name };
  }
}

const resultatInvalide = lireJSON(jsonInvalide);
const resultatCorrige = lireJSON(jsonCorrige);

console.log("Erreurs : clé avec guillemets simples et virgule finale");
console.log("JSON invalide ->", resultatInvalide.ok, resultatInvalide.type);
console.log(
  "JSON corrige ->",
  resultatCorrige.ok,
  resultatCorrige.donnees.titre,
  resultatCorrige.donnees.annee,
);

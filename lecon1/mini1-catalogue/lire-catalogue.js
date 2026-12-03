/**
 * Lecteur de catalogue JSON - Bibliotheque ISTILE (Lecon 1)
 * Lancement : node lire-catalogue.js
 */
const fs = require("fs");
const path = require("path");

const ANNEE_COURANTE = 2026;

function analyserCatalogue(texte) {
  try {
    const donnees = JSON.parse(texte);
    if (!Array.isArray(donnees)) {
      return { ok: false, erreur: "Le catalogue doit etre un tableau de livres." };
    }
    return { ok: true, livres: donnees };
  } catch {
    return { ok: false, erreur: "Le contenu n'est pas un JSON valide." };
  }
}

function chargerCatalogue(chemin) {
  try {
    const texte = fs.readFileSync(chemin, "utf-8");
    return analyserCatalogue(texte);
  } catch {
    return { ok: false, erreur: `Fichier introuvable : ${path.basename(chemin)}` };
  }
}

const formaterPrix = (prix) =>
  typeof prix === "number" ? `${prix} FCFA` : "Prix non communique";

const afficherFiche = (livre) => `[${livre.id}] ${livre.titre}
  Auteur    : ${livre.auteur}
  Parution  : ${livre.annee} (${ANNEE_COURANTE - livre.annee} ans)
  categorie : ${livre.categorie}
  Prix      : ${formaterPrix(livre.prix)}
  Statut    : ${livre.disponible ? "Disponible" : "Emprunte"}`;

function calculerStatistiques(livres) {
  let sommePrix = 0;
  let nbAvecPrix = 0;
  let disponibles = 0;
  let plusAncien = livres[0];

  for (const livre of livres) {
    if (typeof livre.prix === "number") {
      sommePrix += livre.prix;
      nbAvecPrix++;
    }
    if (livre.disponible) {
      disponibles++;
    }
    if (livre.annee < plusAncien.annee) {
      plusAncien = livre;
    }
  }

  return {
    total: livres.length,
    disponibles,
    prixMoyen: nbAvecPrix > 0 ? Math.round(sommePrix / nbAvecPrix) : 0,
    plusAncien,
  };
}

const resultat = chargerCatalogue(path.join(__dirname, "catalogue.json"));

if (!resultat.ok) {
  console.error(`Erreur : ${resultat.erreur}`);
  process.exit(1);
}

console.log("=== CATALOGUE DE LA BIBLIOTHEQUE ISTILE ===\n");
for (const livre of resultat.livres) {
  console.log(afficherFiche(livre));
  console.log("");
}

const stats = calculerStatistiques(resultat.livres);
console.log("=== STATISTIQUES ===");
console.log(`Livres au catalogue : ${stats.total}`);
console.log(`Livres disponibles : ${stats.disponibles}`);
console.log(`Prix moyen          : ${stats.prixMoyen} FCFA`);
console.log(`Livre le plus ancien: ${stats.plusAncien.titre} (${stats.plusAncien.annee})`);

console.log("\n=== TESTS DE ROBUSTESSE ===");
console.log(chargerCatalogue(path.join(__dirname, "inexistant.json")).erreur);
console.log(analyserCatalogue("{ ceci n'est pas du JSON").erreur);
console.log(analyserCatalogue('{"titre": "Pas un tableau"}').erreur);

import { livres as donneesInitiales } from "../data/livres.js";

const attendre = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/** Simule GET /livres : renvoie une copie apres un delai. */
export async function getLivres({ delai = 150, echec = false } = {}) {
  await attendre(delai);
  if (echec) {
    throw new Error("Service indisponible (erreur 503 simulée)");
  }
  return donneesInitiales.map((livre) => ({ ...livre }));
}

/** Simule GET /livres/:id ; rejette si le livre n'existe pas. */
export async function getLivreParId(id, options = {}) {
  const liste = await getLivres(options);
  const livre = liste.find((element) => element.id === id);
  if (!livre) {
    throw new Error(`Livre #${id} introuvable (erreur 404 simulée)`);
  }
  return livre;
}

const normaliser = (texte) =>
  texte.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();

/** Recherche insensible a la casse et aux accents dans le titre ou l'auteur. */
export function rechercherLivres(liste, terme) {
  const texte = normaliser(terme.trim());
  if (texte === "") return liste;
  return liste.filter(
    (livre) =>
      normaliser(livre.titre).includes(texte) ||
      normaliser(livre.auteur).includes(texte),
  );
}

/** Filtre une liste par categorie. */
export const filtrerParCategorie = (liste, categorie) =>
  categorie === "Toutes"
    ? liste
    : liste.filter((livre) => livre.categorie === categorie);

/** Ajoute un livre sans modifier la liste d'origine. */
export function ajouterLivre(liste, nouveau) {
  const prochainId =
    liste.reduce((maximum, livre) => Math.max(maximum, livre.id), 0) + 1;
  return [
    ...liste,
    { disponible: true, prix: null, ...nouveau, id: prochainId },
  ];
}

/** Modifie un livre sans modifier la liste d'origine. */
export const modifierLivre = (liste, id, changements) =>
  liste.map((livre) =>
    livre.id === id ? { ...livre, ...changements, id } : livre,
  );

/** Supprime un livre sans modifier la liste d'origine. */
export const supprimerLivre = (liste, id) =>
  liste.filter((livre) => livre.id !== id);

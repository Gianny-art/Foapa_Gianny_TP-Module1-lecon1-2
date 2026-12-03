/** Calcule les statistiques d'une liste de livres. */
export function calculerStatistiques(livres) {
  if (livres.length === 0) {
    return {
      total: 0,
      disponibles: 0,
      prixMoyen: 0,
      parCategorie: {},
      plusAncien: null,
    };
  }

  const avecPrix = livres.filter((livre) => typeof livre.prix === "number");
  const sommePrix = avecPrix.reduce((somme, livre) => somme + livre.prix, 0);

  return {
    total: livres.length,
    disponibles: livres.filter((livre) => livre.disponible).length,
    prixMoyen:
      avecPrix.length > 0 ? Math.round(sommePrix / avecPrix.length) : 0,
    parCategorie: livres.reduce(
      (accumulateur, { categorie }) => ({
        ...accumulateur,
        [categorie]: (accumulateur[categorie] ?? 0) + 1,
      }),
      {},
    ),
    plusAncien: livres.reduce((minimum, livre) =>
      livre.annee < minimum.annee ? livre : minimum,
    ),
  };
}

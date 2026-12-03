// Exercice 10 - Promise.all, try/catch/finally
import { livres } from "./data/livres.js";

const attendre = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const chargerLivres = () => attendre(80).then(() => livres);
const chargerCategories = () =>
  attendre(50).then(() => ["Roman", "Poésie", "Théâtre"]);
const chargerAvis = async () => {
  await attendre(30);
  throw new Error("Service des avis indisponible");
};

try {
  console.log("[CHARGEMENT] en cours...");
  const [liste, categories] = await Promise.all([
    chargerLivres(),
    chargerCategories(),
  ]);
  console.log(`[SUCCÈS] ${liste.length} livres, ${categories.length} catégories`);
  await chargerAvis();
  console.log("Cette ligne n'est jamais atteinte");
} catch (erreur) {
  console.log(`[ERREUR] ${erreur.message}`);
} finally {
  console.log("[FIN] chargement terminé (succès ou échec)");
}

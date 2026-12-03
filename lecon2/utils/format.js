export const formaterPrix = (prix) =>
  typeof prix === "number" ? `${prix} FCFA` : "Prix non communiqué";

export default function titreEnMajuscules(titre) {
  return titre.toUpperCase();
}

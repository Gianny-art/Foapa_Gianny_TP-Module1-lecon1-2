// Exercice 8 - Serialiser avec JSON.stringify
const livre = {
  id: 4,
  titre: "Une si longue lettre",
  noteInterne: "a verifier",
  prix: undefined,
  edite: new Date("1979-01-01T00:00:00Z"),
};

console.log(JSON.stringify(livre));
console.log(JSON.stringify(livre, null, 2));

const publique = JSON.stringify(livre, (cle, valeur) =>
  cle === "noteInterne" ? undefined : valeur
);
console.log(publique);

const copie = JSON.parse(JSON.stringify(livre));
console.log(typeof livre.edite, "->", typeof copie.edite);

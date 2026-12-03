# Mini-bibliotheque - Module de donnees (ISTILE, Lecon 2)

## Objectif
Module JavaScript ES qui simule une API de livres : chargement asynchrone,
recherche, filtre, CRUD immuable, validation et statistiques.

## Prerequis
Node.js LTS.

## Lancement
```powershell
cd module1/lecon2/bibliotheque-js
npm start
npm run verify
```

## Architecture
- `data/` : jeu de donnees initial.
- `services/` : API simulee et fonctions pures.
- `utils/` : format, statistiques et validation.
- `index.js` : demonstration des etats chargement, succes et erreur.
- `verification.js` : huit controles automatiques.

## Choix techniques
Les fonctions pure utilisent spread, map et filter pour ne jamais modifier
les donnees d'origine. Les erreurs sont gerees par des promesses rejetees
et des blocs try/catch. La recherche normalise les accents.

## Limites
- Donnees uniquement en memoire.
- Aucun reseau reel : les delais sont simules avec setTimeout.
- Validation limitee aux champs titre, auteur, annee et prix.

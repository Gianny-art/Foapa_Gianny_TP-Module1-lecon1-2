# Lecteur de catalogue - Bibliotheque ISTILE

## Objectif
Lire le fichier `catalogue.json`, afficher une fiche par livre et calculer les statistiques demandees dans la Lecon 1.

## Prerequis
- Node.js (version LTS)
- Verification : `node -v`

## Lancement
```text
cd module1/lecon1/mini1-catalogue
node lire-catalogue.js
```

## Structure
- `catalogue.json` : donnees du catalogue
- `lire-catalogue.js` : chargement, affichage, statistiques et tests de robustesse
- `README.md` : documentation du projet

## Choix techniques
- Module `fs` pour lire le fichier.
- Module `path` pour construire le chemin.
- `JSON.parse` avec gestion des erreurs.
- Prix absent (`null`) affiche "Prix non communique" et ignore dans la moyenne.
- Fonctions courtes, const/let, fonctions flechees et templates literals.

## Limites
- Interface console uniquement.
- Catalogue en lecture seule.
- Prix et statuts fictifs.

## Source des donnees
Catalogue d'oeuvres litteraires africaines avec donnees simulees pour l'exercice.

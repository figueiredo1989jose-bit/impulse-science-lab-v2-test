# IMPULSE SCIENCE LAB V2.0 — RC1

Dossier unique de livraison candidate — 30 décembre 2026.

## Statut
Cette archive contient le code RC1, inchangé par rapport à la version candidate de test. Elle n'est pas une certification scientifique ni une validation sur iPhone. La V1.4 publiée n'a pas été modifiée par cette préparation.

## Fichiers à conserver ensemble
- index.html : application et visuels locaux incorporés
- manifest.webmanifest : configuration PWA
- sw.js : service worker et cache
- icon-192.png, icon-512.png : icônes

## Tester sans remplacer la V1.4
Décompresser l'archive. Publier les cinq fichiers techniques à la racine d'un dépôt GitHub Pages de test distinct, ou sur un serveur HTTPS de test. Ne pas remplacer les fichiers du dépôt de production avant validation. Le site doit servir les fichiers via HTTP(S), pas simplement ouvrir index.html depuis Fichiers sur iPhone. Une ouverture locale ne valide pas l'installation ou le cache.

Sur iPhone, ouvrir l'URL de test dans Safari. Vérifier Accueil, Parcours, Recherche, Laboratoire et Profil. Tester un chapitre dans les trois modes, un quiz, un favori, les dix simulateurs, l'atlas et les flashcards. Dans le menu de partage Safari, ajouter le site à l'écran d'accueil. Ouvrir l'application, enregistrer une progression et relancer. Après chargement complet et activation du cache, tester le mode avion puis le retour en ligne. Tester l'export JSON et sa restauration avec des données de test. Les liens scientifiques externes exigent une connexion.

## Avant la publication définitive
Conserver une copie des fichiers de la V1.4 (notamment index.html et sw.js) et du commit actuel. La RC1 reprend la clé de stockage de progression de la V1.4, mais la conservation des données lors d'une mise à jour réelle n'est pas garantie sans test. Ne pas effacer les données Safari ni supprimer l'application installée pour effectuer la mise à jour. Les données de test d'une adresse différente ne sont pas automatiquement transférées vers la production. Après validation explicite, remplacer les cinq fichiers techniques à la racine du dépôt de production dans un seul commit. Vérifier de nouveau le site et l'application installée.

## Limites connues
- Test réel Safari/iPhone, installation PWA, cache hors ligne et persistance à effectuer.
- Contrôle scientifique exhaustif des contenus, flashcards et visuels anatomiques restant.
- Bibliothèque HD partielle : les images individuelles manquantes ne sont pas présentées comme intégrées. Les ressources scientifiques externes peuvent être indisponibles hors ligne.
- Le contenu sert à l'apprentissage et ne constitue pas un diagnostic ou une prescription individualisée.

## Vérification du dossier
Manifeste JSON lisible, icônes PNG aux dimensions déclarées, syntaxe JavaScript contrôlée, index identique à la RC1. Empreintes SHA-256 des fichiers techniques :
- `index.html` : `799c32c8e3a010483cd83e8809248051bf9ad75d06c110c9c173c881baedc215`
- `manifest.webmanifest` : `5b471ab916b80e0ec7082f27fcb225f0262c0813de62572468373c69fd49e300`
- `sw.js` : `89811eaa5e81ce0d1e2b132b701b954e2fe7453b7abd0f95aadf88bb60ed09ec`
- `icon-192.png` : `e6ef1d838c2f7628c0f4a05f95bfa945f60d7db762ce184c8a18ce58721f1108`
- `icon-512.png` : `aba0a494b57f79f5079a394a2db12f3bf470577a9e8f9edb18961b05e14bb8b3`

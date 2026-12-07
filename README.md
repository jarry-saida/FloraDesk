# 🌿 FloraDesk

## 1. Présentation du projet

**FloraDesk** est une application web de gestion d'inventaire destinée à une pépinière spécialisée dans la culture et la vente de plantes ornementales, aromatiques et fruitières.

L'objectif est de digitaliser la gestion quotidienne du stock, de faciliter le suivi des plantes et d'améliorer l'organisation de l'inventaire.

L'application propose une interface intuitive et responsive permettant de gérer les plantes, de suivre les quantités disponibles et de consulter les informations météorologiques de différentes villes du Maroc.

## 2. Technologies et outils utilisés

- **HTML5 :** Structure de l'application.
- **Tailwind CSS :** Création d'une interface moderne et responsive.
- **JavaScript Vanilla (ES6+) :** Gestion de la logique métier et manipulation du DOM.
- **Axios :** Gestion des requêtes HTTP et communication avec les API.
- **Open-Meteo API :** Récupération des données météorologiques.
- **JSON :** Organisation et stockage des données.
- **Git & GitHub :** Gestion des versions du projet.
- **Visual Studio Code :** Environnement de développement.

## 3. Structure des fichiers

```text
FloraDesk/
│
├── API/
│   └── weatherApi.js
│
├── data/
│   ├── plants.js
│   └── villesMaroc.js
│
├── ui/
│   ├── Inventaire.js
│   └── weather.js
│
├── index.html
├── main.js
├── style.css
├── output.css
│
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

### Description des dossiers et fichiers

- **API/**

  - `weatherApi.js` : Gestion des requêtes vers l'API météorologique avec Axios.

- **data/**

  - `plants.js` : Données relatives aux plantes.
  - `villesMaroc.js` : Liste des villes marocaines disponibles.

- **ui/**

  - `Inventaire.js` : Gestion de l'affichage et des interactions de l'inventaire.
  - `weather.js` : Gestion de l'interface du widget météo.

- `index.html` : Structure principale de l'application.

- `main.js` : Point d'entrée JavaScript et coordination des fonctionnalités.

- `style.css` : Styles CSS personnalisés.

- `output.css` : Fichier CSS généré avec Tailwind CSS.

- `package.json` : Configuration du projet et liste des dépendances.

- `package-lock.json` : Verrouillage des versions des dépendances.

- `.gitignore` : Fichiers et dossiers exclus du suivi Git.

- `README.md` : Documentation du projet.

## 4. Fonctionnalités de l'application

### Tableau de bord

- Affichage des indicateurs clés (KPIs).
- Suivi du nombre de références en stock.
- Calcul de la quantité totale des plantes.
- Calcul de la valeur financière de l'inventaire.

### Gestion de l'inventaire

- Affichage des plantes sous forme de cartes.
- Ajout de nouvelles plantes.
- Modification des informations d'une plante.
- Suppression d'une plante avec confirmation.
- Signalement visuel des stocks critiques lorsque la quantité est inférieure ou égale à 5.

### Recherche, filtrage et tri

- Recherche dynamique par nom de plante.
- Filtrage par catégorie.
- Tri des plantes selon différents critères.
- Affichage d'un message lorsqu'aucun résultat ne correspond.

### Widget météo

- Recherche et sélection d'une ville marocaine.
- Récupération des données météorologiques avec Axios.
- Consultation de la température et des conditions météorologiques.
- Affichage de conseils d'entretien adaptés à la météo.
- Gestion des états de chargement et des erreurs.

---

**FloraDesk – Simplifier la gestion de votre pépinière 🌱**

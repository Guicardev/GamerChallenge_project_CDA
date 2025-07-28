# 🎮 Le Codex du Geek

Site web dédié à la culture geek, centré initialement sur les jeux vidéo : tests, critiques, news et futures sorties. Le projet s’étendra plus tard aux domaines du cinéma, séries, animation et littérature (romans, mangas, webtoons...).

## 🚀 Fonctionnalités

- 🕹️ Tests et critiques de jeux (articles + vidéos)
- 🗂️ Archive avec filtres (nom, genre, plateforme)
- 💬 Commentaires sous chaque test
- 📅 Section "Futures sorties"
- 🔎 Recherche avancée
- 📚 Prochainement : cinéma, animation, séries, littérature

## 🛠️ Stack Technique

### Front-End

- React (JS/TS)
- Vite
- React Router
- Tailwind / DaisyUI / Pico / Bulma
- JWT pour l’auth

### Back-End

- Node.js + Express
- Sequelize (ORM)
- PostgreSQL ou MySQL

## 📁 Structure du projet

/client -> Front (React)
/server -> Back (Express + Sequelize)

## ▶️ Lancer le projet

```bash
# Installer les dépendances
cd client && npm install
cd ../server && npm install

# Créer .env dans /server avec :
# DB_NAME=... | DB_USER=... | DB_PASS=... | JWT_SECRET=...

# Lancer le front
cd client && npm run dev

# Lancer le back
cd ../server && npm run start
```

## 🧑‍💻 Conventions Git

### Branches

- `main` : version stable / production
- `dev` : développement global
- `feature/<nom>` : ajout d’une nouvelle fonctionnalité
- `fix/<nom>` : correction de bug
- `refactor/<nom>` : amélioration ou nettoyage de code

### Conventions de commit

Format recommandé :
<type>: message clair et concis

Exemples :

- `feat: ajout du système de filtres`
- `fix: bug d'affichage des commentaires`
- `refactor: nettoyage du composant Header`

# OU

# 🧱 Hercule-Work-Project

> Projet fictif réalisé dans le cadre d’un exercice pratique de mise en page web afin de perfectionner quelques notions.

> L’objectif : explorer les bases du HTML, CSS, responsive design et interactions JavaScript simples.

---

## 🛍️ Présentation

Le projet **Hercule-Work** met en valeur les célèbres 12 travaux d’Hercule dans un site vitrine au style clair, structuré et adaptatif.

Il comprend :

- Une navigation fixe sur la gauche
- Un affichage principal des travaux sous forme de cartes avec une petite animation de contour
- Des interactions dynamiques en JavaScript (mode nuit, animation, barre de recherche dynamique, contour...)

---

## 💻 Version Desktop

- **Sidebar fixe** avec barre de recherche, bouton de thème et navigation.
- **Contenu centré** avec titres et image principale.
- **Grille de cartes** pour les travaux d’Hercule, avec boutons interactifs.
- **Footer simple et contrasté**.

---

## 📱 Version Mobile

- Navigation transformée en **menu horizontal fluide**.
- **Disposition verticale** pour une lecture facile.
- Éléments centrés et adaptés à des écrans étroits.

---

## 🌗 Fonctionnalités JavaScript

- 🔘 **Bouton "Mode nuit"** avec inversion dynamique des couleurs.
- 🔍 **Filtre de recherche** sur les travaux.
- ✨ **Animations au survol** pour dynamiser les cartes.

---

## 🔧 Stack utilisée

- **HTML5** sémantique
- **CSS3** avec media queries
- **Reset CSS** personnalisé (inspiré de Eric Meyer)
- **JavaScript Vanilla** (aucune librairie utilisé sur le projet)
- **Police** : [Asap](https://fonts.google.com/specimen/Asap)

---

## ⚠️ Remarques

> Ce projet est purement fictif dans le cadre d'apprentissage sur :

- La structuration HTML/CSS
- Le responsive design
- Les interactions utilisateur simples en JS
- Une approche propre du code et du style

---

## 📁 Structure du projet

```bash
hercule-work/
├── html/
│   ├── index.html
├── css/
│   ├── reset.css
│   └── styles.css
├── js/
│   └── app.js (qui regroupe tout le Javascript)
├── img/
│   ├── lion.jpg
│   ├── hydre.jpg
│   └── ...
└── README.md
```

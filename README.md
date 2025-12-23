# 🧠 Memory Game Pro

Un jeu de mémoire moderne et interactif développé avec **Vue.js 3** et l'**API Composition**.

![Vue.js](https://img.shields.io/badge/Vue.js-3.x-4FC08D?style=flat-square&logo=vue.js)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=flat-square&logo=javascript)
![CSS3](https://img.shields.io/badge/CSS3-Modern-1572B6?style=flat-square&logo=css3)

## 🎮 Démo

👉 [Jouer maintenant](https://votre-username.github.io/memory-game)

## ✨ Fonctionnalités

- **2 Modes de jeu** : Solo et VS (2 joueurs)
- **4 Niveaux de difficulté** : Facile, Moyen, Difficile, Expert
- **5 Thèmes de cartes** : Animaux, Nourriture, Sports, Tech, Nature
- **Système de score** avec combos et bonus temps
- **Classement persistant** (LocalStorage)
- **Système d'indices** pour aider les joueurs
- **Thème Dark/Light** personnalisable
- **Sons interactifs** (Web Audio API)
- **Design responsive** mobile-first
- **Animations fluides** CSS3

## 🛠️ Technologies

| Technologie | Utilisation |
|-------------|-------------|
| Vue.js 3 | Framework réactif (Composition API) |
| JavaScript ES6+ | Modules, Classes, Async |
| CSS3 | Variables, Grid, Flexbox, Animations |
| Web Audio API | Génération de sons procéduraux |
| LocalStorage | Persistance des données |

## 📁 Architecture

```
memory-game/
├── index.html          # Point d'entrée
├── style.css           # Styles globaux
├── app.js              # Orchestrateur Vue.js
└── src/
    ├── constants.js    # Configuration et données
    ├── audio.js        # Gestion des sons
    ├── storage.js      # Persistance localStorage
    ├── utils.js        # Fonctions utilitaires
    ├── useCards.js     # Composable - Cartes
    ├── useGameLogic.js # Composable - Logique de jeu
    ├── useLeaderboard.js # Composable - Classement
    ├── useSettings.js  # Composable - Paramètres
    └── useUI.js        # Composable - Interface
```

## 🚀 Installation

```bash
# Cloner le repository
git clone https://github.com/votre-username/memory-game.git

# Accéder au dossier
cd memory-game

# Lancer un serveur local (choisir une option)
npx serve .
# ou
python -m http.server 3000
# ou
php -S localhost:3000
```

Ouvrir http://localhost:3000 dans votre navigateur.

## 📦 Déploiement

### GitHub Pages

1. Push le code sur GitHub
2. Aller dans Settings > Pages
3. Source: Deploy from a branch
4. Branch: main, folder: / (root)
5. Save

### Vercel / Netlify

1. Connecter le repository GitHub
2. Deploy automatique

## 🎯 Compétences démontrées

- **Architecture modulaire** avec séparation des responsabilités
- **Composition API Vue.js 3** (ref, computed, watch, lifecycle hooks)
- **State management** local sans Vuex/Pinia
- **Design patterns** : Factory, Singleton, Observer
- **CSS moderne** : Variables, Grid, Animations, Responsive
- **Web APIs** : Audio, LocalStorage
- **Clean Code** : Nommage explicite, fonctions pures, DRY

## 📄 Licence

MIT © 2024

---

Développé avec ❤️ par [Votre Nom]

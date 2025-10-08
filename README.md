# WEBSK Platform

[![CI](https://github.com/SKDesing/websk-platform/workflows/CI/badge.svg)](https://github.com/SKDesing/websk-platform/actions)

Plateforme moderne développée avec Next.js 14, TypeScript et Tailwind CSS.

## 🚀 Démarrage rapide

```bash
npm install
npm run dev
```

L'application sera disponible sur [http://localhost:7010](http://localhost:7010)

## 📦 Scripts disponibles

- `npm run dev` - Démarrer en mode développement
- `npm run build` - Build de production
- `npm run start` - Démarrer en mode production
- `npm run lint` - Linter le code
- `npm test` - Lancer les tests
- `npm run storybook` - Démarrer Storybook

## 🏗️ Architecture

```
src/
├── app/                 # Pages Next.js (App Router)
├── components/
│   ├── layout/         # Header, Footer
│   └── ui/
│       └── base/       # Composants de base réutilisables
├── lib/
│   ├── hooks/          # Hooks personnalisés
│   ├── utils/          # Utilitaires
│   └── animations/     # Animations
└── styles/             # Styles globaux
```

## 🎨 Design System

- **Couleurs** : Palette WEBSK (bleu, orange, vert, violet)
- **Composants** : Bibliothèque de composants réutilisables
- **Dark Mode** : Support complet du mode sombre
- **Responsive** : Mobile-first design

## 🧪 Tests & Qualité

- **ESLint** : Configuration Next.js
- **Jest** : Tests unitaires
- **Testing Library** : Tests de composants
- **CI/CD** : GitHub Actions

## 📚 Documentation

- Storybook pour la documentation des composants
- Tests automatisés sur chaque PR
- Architecture modulaire et scalable
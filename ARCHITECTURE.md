# Architecture WEBSK Platform

## 🏗️ Vue d'ensemble

Architecture moderne basée sur Next.js 14 avec App Router, TypeScript et Tailwind CSS.

## 📁 Structure des dossiers

```
src/
├── app/                    # Pages Next.js (App Router)
│   ├── layout.tsx         # Layout principal
│   ├── page.tsx           # Page d'accueil
│   ├── services/          # Page services
│   └── pricing/           # Page tarifs
├── components/
│   ├── layout/            # Composants de layout
│   │   ├── Header.tsx     # En-tête avec navigation
│   │   └── Footer.tsx     # Pied de page
│   └── ui/
│       └── base/          # Composants de base du design system
│           ├── Button.tsx # Bouton modulaire
│           ├── ThemeToggle.tsx # Toggle dark/light mode
│           └── index.ts   # Exports
├── lib/
│   ├── hooks/             # Hooks personnalisés
│   │   └── useTheme.ts    # Gestion des thèmes
│   ├── utils/             # Utilitaires
│   │   └── cn.ts          # Merge classes CSS
│   └── animations/        # Animations (à développer)
└── styles/                # Styles globaux
```

## 🎨 Design System

### Couleurs WEBSK
- **Bleu** : `#009cde` (primaire)
- **Orange** : `#ff6b35` (secondaire)
- **Vert** : `#00c896` (succès)
- **Violet** : `#8b5cf6` (accent)

### Composants de base
- `Button` : 3 variants (primary, secondary, outline) × 3 tailles (sm, md, lg)
- `ThemeToggle` : Switch dark/light mode avec persistance

## 🧪 Tests

- **Jest** + **Testing Library** pour les tests unitaires
- **Coverage** : Composants UI testés à 100%
- **CI/CD** : Tests automatiques sur chaque PR

## 🚀 Déploiement

- **Build** : Next.js optimisé (97.9 kB First Load JS)
- **CI/CD** : GitHub Actions (lint → test → build)
- **Hébergement** : Prêt pour Vercel/Netlify

## 📈 Évolutivité

Architecture préparée pour :
- Monorepo (Turborepo/Nx)
- Storybook (documentation composants)
- Backend API (Next.js API routes)
- Base de données (Prisma)
- Authentification (NextAuth.js)
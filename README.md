# WEBSK Platform - Clone Freepik

Plateforme de ressources graphiques premium avec intégration Stripe et PayPal.

## 🚀 Fonctionnalités

- ✅ Interface moderne inspirée de Freepik
- ✅ Recherche avec suggestions en temps réel
- ✅ Grille Masonry responsive
- ✅ Système d'abonnements (Stripe + PayPal)
- ✅ Authentification utilisateur
- ✅ Design system complet avec Tailwind CSS
- ✅ Icônes Heroicons + PayPal custom

## 🛠️ Technologies

- **Frontend**: Next.js 14, React 18, TypeScript
- **Styling**: Tailwind CSS
- **Paiements**: Stripe + PayPal
- **Icônes**: Heroicons v2
- **Images**: Next.js Image Optimization

## 📦 Installation

```bash
# Cloner le projet
git clone <votre-repo>
cd websk-platform

# Installer les dépendances
npm install

# Configurer les variables d'environnement
cp .env.local.example .env.local

# Lancer en développement
npm run dev
```

## 🔧 Configuration

### Variables d'environnement (.env.local)

```env
# Stripe
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_SECRET_KEY=sk_test_...

# PayPal
NEXT_PUBLIC_PAYPAL_CLIENT_ID=...
PAYPAL_CLIENT_SECRET=...

# Base de données
DATABASE_URL=mongodb://localhost:27017/websk
```

## 📁 Structure du projet

```
src/
├── app/                 # Pages Next.js 14 (App Router)
├── components/
│   ├── layout/         # Header, Footer
│   ├── ui/             # SearchBar, ImageCard, MasonryGrid
│   ├── payment/        # Stripe, PayPal
│   └── icons/          # Icônes personnalisées
├── lib/                # Configurations
├── utils/              # Fonctions utilitaires
└── types/              # Types TypeScript
```

## 🎨 Design System

### Couleurs
- **Primary**: Bleu (#0ea5e9)
- **Secondary**: Vert (#10b981)
- **Dark**: Gris foncé (#0f172a)

### Polices
- **Titres**: Poppins
- **Texte**: Inter

## 🚀 Déploiement

```bash
# Build de production
npm run build

# Démarrer en production
npm start
```

## 📋 TODO

- [ ] Intégration backend Node.js/Express
- [ ] Base de données MongoDB/PostgreSQL
- [ ] Système d'upload de fichiers
- [ ] Webhooks Stripe/PayPal
- [ ] Tests unitaires
- [ ] Documentation API

## 🤝 Contribution

1. Fork le projet
2. Créer une branche (`git checkout -b feature/nouvelle-fonctionnalite`)
3. Commit (`git commit -m 'Ajouter nouvelle fonctionnalité'`)
4. Push (`git push origin feature/nouvelle-fonctionnalite`)
5. Ouvrir une Pull Request

## 📄 Licence

Ce projet est sous licence MIT.

---

**WEBSK** - Agence de développement et Web Marketing
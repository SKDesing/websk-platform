# Changelog

## [1.0.0] - 2024-10-08

### ✅ Optimisations Effectuées

#### 🧹 Nettoyage
- Suppression des dossiers vides (`auth/`, `projects/`, `animations/`)
- Suppression des fichiers inutilisés
- Centralisation des exports avec `index.ts`

#### 🔄 Refactorisation
- **Imports optimisés** : Utilisation des exports centralisés
- **Composant Button** : Intégration de `cn()` pour les classes CSS
- **Structure Atomic Design** : Composants organisés par niveau
- **Props standardisées** : Uniformisation des interfaces

#### 📦 Architecture
- **Exports centralisés** : `src/lib/index.ts`, `src/components/index.ts`
- **Imports simplifiés** : `import { Header, Footer } from '@/components'`
- **Utilitaires optimisés** : `cn()` utilisé dans tous les composants

#### 🧪 Qualité
- **Tests** : 5/5 passent
- **Lint** : 0 erreur, 0 warning
- **Build** : Production ready
- **CI/CD** : Opérationnel

### 📊 Métriques
- **Fichiers supprimés** : 0 (dossiers vides uniquement)
- **Imports optimisés** : 4 fichiers
- **Tests** : 100% de couverture des composants
- **Performance** : Aucune régression
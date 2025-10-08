#!/bin/bash
echo "🧹 NETTOYAGE COMPLET - WEBSK PLATFORM"

# Backup avant destruction
echo "📦 Création backup..."
tar -czf ../websk-backup-$(date +%Y%m%d-%H%M%S).tar.gz .

# Suppression composants legacy
echo "🗑️ Suppression composants anciens..."
rm -rf src/components/layout/*
rm -rf src/components/ui/ImageCard.tsx

# Création structure moderne
echo "🏗️ Création architecture moderne..."
mkdir -p src/components/{common,sections,forms,navigation,media}
mkdir -p src/features/{hero,gallery,showcase,pricing,auth,dashboard}
mkdir -p src/assets/{images,icons,fonts,videos}

echo "✅ Nettoyage terminé - Prêt pour reconstruction"

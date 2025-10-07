import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { SearchBar } from '@/components/ui/SearchBar';
import { MasonryGrid } from '@/components/ui/MasonryGrid';
import Link from 'next/link';
import Image from 'next/image';
import { 
  SparklesIcon, 
  PhotoIcon, 
  CubeIcon, 
  SwatchIcon,
  ArrowRightIcon,
  PlayIcon
} from '@heroicons/react/24/outline';

// Mock data avec des données plus réalistes
const mockItems = Array.from({ length: 24 }).map((_, i) => ({
  id: `item-${i}`,
  url: `https://picsum.photos/400/${400 + (i % 4) * 100}?random=${i + 100}`,
  title: [
    'Logo moderne pour entreprise tech',
    'Illustration vectorielle abstraite',
    'Template de présentation business',
    'Icônes minimalistes pour app mobile',
    'Bannière publicitaire créative',
    'Mockup de carte de visite élégante',
    'Infographie colorée et moderne',
    'Pattern géométrique sans couture',
  ][i % 8],
  type: (['vector', 'photo', 'psd', 'icon'] as const)[Math.floor(Math.random() * 4)],
  likes: Math.floor(Math.random() * 2000) + 100,
  downloads: Math.floor(Math.random() * 10000) + 500,
  views: Math.floor(Math.random() * 50000) + 1000,
  isPremium: Math.random() > 0.6,
  user: {
    name: [
      'Marie Dubois', 'Alex Martin', 'Sophie Laurent', 'Thomas Bernard',
      'Emma Rousseau', 'Lucas Moreau', 'Chloé Petit', 'Hugo Durand'
    ][i % 8],
    avatar: `https://i.pravatar.cc/100?img=${(i % 20) + 1}`,
    isPro: Math.random() > 0.7,
  },
  tags: [
    ['business', 'logo', 'corporate'],
    ['abstract', 'colorful', 'modern'],
    ['presentation', 'template', 'slides'],
    ['icons', 'mobile', 'ui'],
    ['banner', 'advertising', 'creative'],
    ['mockup', 'business-card', 'branding'],
    ['infographic', 'data', 'chart'],
    ['pattern', 'geometric', 'seamless'],
  ][i % 8],
}));

const categories = [
  {
    name: 'Vecteurs',
    icon: SparklesIcon,
    count: '12M+',
    color: 'bg-websk-blue',
    description: 'Illustrations vectorielles',
    href: '/vectors'
  },
  {
    name: 'Photos',
    icon: PhotoIcon,
    count: '8M+',
    color: 'bg-websk-green',
    description: 'Photos haute qualité',
    href: '/photos'
  },
  {
    name: 'PSD',
    icon: CubeIcon,
    count: '2M+',
    color: 'bg-websk-purple',
    description: 'Templates Photoshop',
    href: '/psd'
  },
  {
    name: 'Icônes',
    icon: SwatchIcon,
    count: '500K+',
    color: 'bg-websk-orange',
    description: 'Icônes et symboles',
    href: '/icons'
  },
];

const collections = [
  {
    title: 'Noël 2024',
    description: 'Designs festifs pour les fêtes',
    image: 'https://picsum.photos/400/300?random=christmas',
    count: '2,500+ assets',
    href: '/collections/christmas-2024'
  },
  {
    title: 'Business & Corporate',
    description: 'Ressources professionnelles',
    image: 'https://picsum.photos/400/300?random=business',
    count: '5,000+ assets',
    href: '/collections/business'
  },
  {
    title: 'Tendances 2024',
    description: 'Les designs les plus populaires',
    image: 'https://picsum.photos/400/300?random=trends',
    count: '1,200+ assets',
    href: '/collections/trends-2024'
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Header />

      <main>
        {/* Hero Section */}
        <section className="gradient-hero py-16 lg:py-24">
          <div className="container text-center">
            <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 mb-6 text-balance">
              Millions de ressources graphiques
              <span className="block text-websk-blue">à portée de clic</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto text-balance">
              Vecteurs, photos, PSD et icônes pour donner vie à vos projets créatifs.
              Rejoignez des millions de designers qui nous font confiance.
            </p>
            
            {/* Search bar */}
            <div className="max-w-2xl mx-auto mb-8">
              <SearchBar />
            </div>

            {/* Quick stats */}
            <div className="flex flex-wrap justify-center gap-8 text-sm text-gray-600">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-websk-blue rounded-full"></div>
                <span>22M+ ressources</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-websk-green rounded-full"></div>
                <span>Nouveautés quotidiennes</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-websk-orange rounded-full"></div>
                <span>Licence commerciale</span>
              </div>
            </div>
          </div>
        </section>

        {/* Categories Section */}
        <section className="py-16 bg-white">
          <div className="container">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Explorez par catégorie
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Trouvez exactement ce que vous cherchez dans nos collections organisées
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {categories.map((category, index) => {
                const IconComponent = category.icon;
                return (
                  <Link
                    key={index}
                    href={category.href}
                    className="group p-6 bg-white rounded-2xl shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1"
                  >
                    <div className={`w-12 h-12 ${category.color} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                      <IconComponent className="h-6 w-6 text-white" />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-1">
                      {category.name}
                    </h3>
                    <p className="text-sm text-gray-600 mb-2">
                      {category.description}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-gray-900">
                        {category.count}
                      </span>
                      <ArrowRightIcon className="h-4 w-4 text-gray-400 group-hover:text-websk-blue group-hover:translate-x-1 transition-all" />
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        {/* Featured Collections */}
        <section className="py-16 bg-gray-50">
          <div className="container">
            <div className="flex items-center justify-between mb-12">
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-2">
                  Collections en vedette
                </h2>
                <p className="text-gray-600">
                  Découvrez nos sélections thématiques
                </p>
              </div>
              <Link
                href="/collections"
                className="btn btn-outline hidden sm:inline-flex"
              >
                Voir toutes les collections
                <ArrowRightIcon className="h-4 w-4 ml-2" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {collections.map((collection, index) => (
                <Link
                  key={index}
                  href={collection.href}
                  className="group bg-white rounded-2xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300"
                >
                  <div className="relative h-48 overflow-hidden">
                    <Image
                      src={collection.image}
                      alt={collection.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                    <div className="absolute bottom-4 left-4 text-white">
                      <p className="text-sm opacity-90">{collection.count}</p>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-websk-blue transition-colors">
                      {collection.title}
                    </h3>
                    <p className="text-gray-600 text-sm">
                      {collection.description}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Trending Assets */}
        <section className="py-16 bg-white">
          <div className="container">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Tendances du moment
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Les ressources les plus populaires de la semaine, sélectionnées par notre communauté
              </p>
            </div>

            <MasonryGrid items={mockItems} />

            <div className="text-center mt-12">
              <Link
                href="/search"
                className="btn btn-primary text-lg px-8 py-3"
              >
                Découvrir plus de contenus
                <ArrowRightIcon className="h-5 w-5 ml-2" />
              </Link>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-gradient-to-r from-websk-blue to-websk-blue-dark">
          <div className="container text-center text-white">
            <h2 className="text-3xl font-bold mb-4">
              Prêt à créer quelque chose d'incroyable ?
            </h2>
            <p className="text-xl opacity-90 mb-8 max-w-2xl mx-auto">
              Rejoignez des millions de créatifs qui utilisent WEBSK pour leurs projets
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/auth/register"
                className="btn bg-white text-websk-blue hover:bg-gray-100 text-lg px-8 py-3"
              >
                Commencer gratuitement
              </Link>
              <Link
                href="/pricing"
                className="btn border-2 border-white text-white hover:bg-white hover:text-websk-blue text-lg px-8 py-3"
              >
                Voir les tarifs Premium
              </Link>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-16 bg-gray-50">
          <div className="container">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
              <div>
                <div className="text-3xl font-bold text-websk-blue mb-2">22M+</div>
                <div className="text-gray-600">Ressources disponibles</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-websk-green mb-2">150K+</div>
                <div className="text-gray-600">Nouveautés par mois</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-websk-orange mb-2">5M+</div>
                <div className="text-gray-600">Utilisateurs actifs</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-websk-purple mb-2">200+</div>
                <div className="text-gray-600">Pays desservis</div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
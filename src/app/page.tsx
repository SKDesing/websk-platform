import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { SearchBar } from '@/components/ui/SearchBar';
import { MasonryGrid } from '@/components/ui/MasonryGrid';
import Link from 'next/link';

const mockItems = Array.from({ length: 20 }).map((_, i) => ({
  id: `item-${i}`,
  url: `https://picsum.photos/300/${300 + (i % 3) * 50}?random=${i + 100}`,
  title: `Design ${i + 1} - Ressource WEBSK`,
  type: ['vector', 'photo', 'psd'][Math.floor(Math.random() * 3)],
  likes: Math.floor(Math.random() * 1000),
  downloads: Math.floor(Math.random() * 5000),
  user: {
    name: `Designer${i}`,
    avatar: `https://i.pravatar.cc/30?img=${i}`,
  },
}));

const categories = [
  { name: 'Vecteurs', icon: '📐', count: 12000 },
  { name: 'Photos', icon: '📸', count: 8500 },
  { name: 'PSD', icon: '🖥️', count: 4200 },
  { name: 'Illustrations', icon: '✏️', count: 6800 },
  { name: 'Icônes', icon: '⚙️', count: 3200 },
  { name: 'Arrières-plans', icon: '🎨', count: 5600 },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <main className="container mx-auto px-4 py-8">
        {/* Hero Section */}
        <section className="text-center py-12 bg-gradient-to-r from-primary-500/10 to-secondary-500/10 rounded-xl mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Téléchargez des <span className="text-primary-600">millions</span> de ressources graphiques
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Vecteurs, photos, PSD et plus pour vos projets créatifs et professionnels.
          </p>
          <div className="max-w-2xl mx-auto">
            <SearchBar />
          </div>
        </section>

        {/* Categories */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold mb-6">Parcourez par catégorie</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {categories.map((category, index) => (
              <Link
                key={index}
                href={`/category/${category.name.toLowerCase()}`}
                className="bg-white p-4 rounded-lg shadow-sm hover:shadow-md transition-shadow flex flex-col items-center text-center"
              >
                <div className="text-2xl mb-2">{category.icon}</div>
                <h3 className="font-medium">{category.name}</h3>
                <p className="text-sm text-gray-500">{category.count} fichiers</p>
              </Link>
            ))}
          </div>
        </section>

        {/* Featured Content */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold mb-6">Contenu en vedette</h2>
          <MasonryGrid items={mockItems} />
        </section>

        {/* CTA Section */}
        <section className="py-12 bg-dark-800 text-white rounded-xl text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Devenez contributeur</h2>
          <p className="text-xl mb-6 max-w-2xl mx-auto">
            Gagnez de l'argent en partageant vos créations avec la communauté WEBSK.
          </p>
          <Link
            href="/contribute"
            className="inline-block bg-secondary-500 px-6 py-3 rounded-lg text-lg font-semibold hover:bg-secondary-600"
          >
            Commencer à vendre
          </Link>
        </section>
      </main>

      <Footer />
    </div>
  );
}
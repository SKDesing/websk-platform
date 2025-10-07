'use client';

import { useSearchParams } from 'next/navigation';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { SearchBar } from '@/components/ui/SearchBar';
import { MasonryGrid } from '@/components/ui/MasonryGrid';

export default function SearchPage() {
  const searchParams = useSearchParams();
  const query = searchParams.get('q') || '';

  const mockResults = Array.from({ length: 30 }).map((_, i) => ({
    id: `result-${i}`,
    url: `https://picsum.photos/300/${300 + (i % 4) * 40}?random=${i + 200}`,
    title: `${query} - Résultat ${i + 1}`,
    type: ['vector', 'photo', 'psd'][Math.floor(Math.random() * 3)],
    likes: Math.floor(Math.random() * 1000),
    downloads: Math.floor(Math.random() * 5000),
    user: {
      name: `Artiste${i}`,
      avatar: `https://i.pravatar.cc/30?img=${i + 20}`,
    },
  }));

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold mb-4">
          Résultats pour : <span className="text-primary-600">{query || 'Toutes les ressources'}</span>
        </h1>
        <SearchBar />
        
        <div className="flex gap-8 my-6">
          <div className="w-64 hidden lg:block">
            <div className="bg-white p-4 rounded-lg shadow-sm">
              <h3 className="font-semibold mb-4">Filtres</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Type</label>
                  <select className="w-full p-2 border rounded">
                    <option>Tous</option>
                    <option>Vecteurs</option>
                    <option>Photos</option>
                    <option>PSD</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Orientation</label>
                  <select className="w-full p-2 border rounded">
                    <option>Tous</option>
                    <option>Horizontale</option>
                    <option>Verticale</option>
                    <option>Carrée</option>
                  </select>
                </div>
              </div>
            </div>
          </div>
          
          <div className="flex-1">
            <MasonryGrid items={mockResults} />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
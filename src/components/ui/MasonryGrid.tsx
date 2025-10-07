'use client';

import { useEffect, useState } from 'react';
import { ImageCard } from './ImageCard';

interface MasonryGridProps {
  items: Array<{
    id: string;
    url: string;
    title: string;
    type: 'vector' | 'photo' | 'psd' | 'icon';
    likes: number;
    downloads: number;
    views: number;
    isPremium: boolean;
    user: {
      name: string;
      avatar: string;
      isPro: boolean;
    };
    tags: string[];
  }>;
  loading?: boolean;
}

export const MasonryGrid = ({ items, loading = false }: MasonryGridProps) => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <MasonryGridSkeleton />;
  }

  if (loading) {
    return <MasonryGridSkeleton />;
  }

  if (items.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="w-24 h-24 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
          <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
        </div>
        <h3 className="text-lg font-medium text-gray-900 mb-2">Aucun résultat trouvé</h3>
        <p className="text-gray-500 max-w-md mx-auto">
          Essayez de modifier vos filtres ou utilisez des mots-clés différents pour votre recherche.
        </p>
      </div>
    );
  }

  return (
    <div className="w-full">
      {/* Grid container */}
      <div className="masonry-grid">
        {items.map((item) => (
          <ImageCard key={item.id} item={item} />
        ))}
      </div>

      {/* Load more indicator */}
      {loading && (
        <div className="flex justify-center py-8">
          <div className="loading-spinner h-8 w-8"></div>
        </div>
      )}
    </div>
  );
};

// Skeleton loader pour le chargement
const MasonryGridSkeleton = () => {
  const skeletonItems = Array.from({ length: 12 }, (_, i) => ({
    id: `skeleton-${i}`,
    height: Math.floor(Math.random() * 200) + 200, // Hauteurs variables
  }));

  return (
    <div className="masonry-grid">
      {skeletonItems.map((item) => (
        <div key={item.id} className="masonry-item">
          <div className="card bg-white rounded-xl overflow-hidden">
            {/* Image skeleton */}
            <div 
              className="skeleton w-full"
              style={{ height: `${item.height}px` }}
            />
            
            {/* Content skeleton */}
            <div className="p-4 space-y-3">
              {/* Title */}
              <div className="skeleton h-4 w-3/4 rounded" />
              
              {/* Author */}
              <div className="flex items-center gap-2">
                <div className="skeleton w-6 h-6 rounded-full" />
                <div className="skeleton h-3 w-20 rounded" />
              </div>
              
              {/* Stats */}
              <div className="flex gap-4">
                <div className="skeleton h-3 w-8 rounded" />
                <div className="skeleton h-3 w-8 rounded" />
                <div className="skeleton h-3 w-8 rounded" />
              </div>
              
              {/* Tags */}
              <div className="flex gap-1">
                <div className="skeleton h-5 w-12 rounded-full" />
                <div className="skeleton h-5 w-16 rounded-full" />
                <div className="skeleton h-5 w-10 rounded-full" />
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export { MasonryGridSkeleton };
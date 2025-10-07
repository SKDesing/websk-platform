'use client';

import { ImageCard } from './ImageCard';

interface MasonryGridProps {
  items: Array<{
    id: string;
    url: string;
    title: string;
    type: string;
    likes: number;
    downloads: number;
    user: {
      name: string;
      avatar: string;
    };
  }>;
}

export const MasonryGrid = ({ items }: MasonryGridProps) => {
  return (
    <div className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 xl:columns-5 gap-4">
      {items.map((item) => (
        <div key={item.id} className="break-inside-avoid mb-4">
          <ImageCard item={item} />
        </div>
      ))}
    </div>
  );
};
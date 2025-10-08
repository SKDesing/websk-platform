import React from 'react';

interface ImageCardProps {
  src: string;
  alt: string;
  title: string;
  author?: string;
}

export const ImageCard: React.FC<ImageCardProps> = ({ src, alt, title, author }) => {
  return (
    <div className="group relative overflow-hidden rounded-lg bg-white shadow-sm hover:shadow-lg transition-shadow">
      <div className="aspect-square overflow-hidden">
        <img 
          src={src} 
          alt={alt}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </div>
      <div className="p-3">
        <h3 className="font-medium text-sm text-gray-900 truncate">{title}</h3>
        {author && (
          <p className="text-xs text-gray-500 mt-1">{author}</p>
        )}
      </div>
    </div>
  );
};
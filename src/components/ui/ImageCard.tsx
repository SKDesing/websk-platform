'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { 
  HeartIcon, 
  ArrowDownTrayIcon, 
  BookmarkIcon,
  EyeIcon,
  ShareIcon
} from '@heroicons/react/24/outline';
import { HeartIcon as HeartSolidIcon } from '@heroicons/react/24/solid';

interface ImageCardProps {
  item: {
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
  };
}

export const ImageCard = ({ item }: ImageCardProps) => {
  const [isLiked, setIsLiked] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  const handleLike = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsLiked(!isLiked);
  };

  const handleSave = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsSaved(!isSaved);
  };

  const handleDownload = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    // Logique de téléchargement
    console.log('Download:', item.id);
  };

  const handleShare = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    // Logique de partage
    console.log('Share:', item.id);
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'vector':
        return 'bg-websk-blue text-white';
      case 'photo':
        return 'bg-websk-green text-white';
      case 'psd':
        return 'bg-websk-purple text-white';
      case 'icon':
        return 'bg-websk-orange text-white';
      default:
        return 'bg-gray-500 text-white';
    }
  };

  return (
    <div className="masonry-item">
      <Link href={`/asset/${item.id}`} className="card-asset block">
        {/* Image container */}
        <div className="relative aspect-square overflow-hidden">
          {/* Skeleton loader */}
          {!imageLoaded && (
            <div className="absolute inset-0 bg-gray-200 animate-pulse" />
          )}
          
          {/* Image */}
          <Image
            src={item.url}
            alt={item.title}
            fill
            className={`object-cover transition-all duration-300 group-hover:scale-105 ${
              imageLoaded ? 'opacity-100' : 'opacity-0'
            }`}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            onLoad={() => setImageLoaded(true)}
          />

          {/* Premium badge */}
          {item.isPremium && (
            <div className="absolute top-3 left-3">
              <span className="badge-premium text-xs font-semibold px-2 py-1">
                Premium
              </span>
            </div>
          )}

          {/* Type badge */}
          <div className="absolute top-3 right-3">
            <span className={`badge text-xs font-medium px-2 py-1 ${getTypeColor(item.type)}`}>
              {item.type.toUpperCase()}
            </span>
          </div>

          {/* Overlay avec actions */}
          <div className="card-overlay">
            <div className="flex items-center gap-2">
              {/* Like button */}
              <button
                onClick={handleLike}
                className={`p-2 rounded-full transition-all ${
                  isLiked 
                    ? 'bg-red-500 text-white' 
                    : 'bg-white/90 text-gray-700 hover:bg-white'
                }`}
                title={isLiked ? 'Retirer des favoris' : 'Ajouter aux favoris'}
              >
                {isLiked ? (
                  <HeartSolidIcon className="h-4 w-4" />
                ) : (
                  <HeartIcon className="h-4 w-4" />
                )}
              </button>

              {/* Save button */}
              <button
                onClick={handleSave}
                className={`p-2 rounded-full transition-all ${
                  isSaved 
                    ? 'bg-websk-blue text-white' 
                    : 'bg-white/90 text-gray-700 hover:bg-white'
                }`}
                title={isSaved ? 'Retirer de la collection' : 'Ajouter à la collection'}
              >
                <BookmarkIcon className="h-4 w-4" />
              </button>

              {/* Download button */}
              <button
                onClick={handleDownload}
                className="p-2 bg-websk-green text-white rounded-full hover:bg-websk-green/90 transition-all"
                title="Télécharger"
              >
                <ArrowDownTrayIcon className="h-4 w-4" />
              </button>

              {/* Share button */}
              <button
                onClick={handleShare}
                className="p-2 bg-white/90 text-gray-700 rounded-full hover:bg-white transition-all"
                title="Partager"
              >
                <ShareIcon className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Card content */}
        <div className="p-4">
          {/* Title */}
          <h3 className="text-sm font-medium text-gray-900 line-clamp-2 mb-2 group-hover:text-websk-blue transition-colors">
            {item.title}
          </h3>

          {/* Author */}
          <div className="flex items-center gap-2 mb-3">
            <div className="w-6 h-6 rounded-full overflow-hidden bg-gray-200">
              <Image
                src={item.user.avatar}
                alt={item.user.name}
                width={24}
                height={24}
                className="w-full h-full object-cover"
              />
            </div>
            <span className="text-xs text-gray-600 truncate">
              {item.user.name}
              {item.user.isPro && (
                <span className="ml-1 text-websk-orange">★</span>
              )}
            </span>
          </div>

          {/* Stats */}
          <div className="flex items-center justify-between text-xs text-gray-500">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1">
                <HeartIcon className="h-3 w-3" />
                <span>{item.likes.toLocaleString()}</span>
              </div>
              <div className="flex items-center gap-1">
                <ArrowDownTrayIcon className="h-3 w-3" />
                <span>{item.downloads.toLocaleString()}</span>
              </div>
              <div className="flex items-center gap-1">
                <EyeIcon className="h-3 w-3" />
                <span>{item.views.toLocaleString()}</span>
              </div>
            </div>
          </div>

          {/* Tags */}
          {item.tags && item.tags.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-1">
              {item.tags.slice(0, 3).map((tag, index) => (
                <span
                  key={index}
                  className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-full"
                >
                  {tag}
                </span>
              ))}
              {item.tags.length > 3 && (
                <span className="text-xs text-gray-400">
                  +{item.tags.length - 3}
                </span>
              )}
            </div>
          )}
        </div>
      </Link>
    </div>
  );
};
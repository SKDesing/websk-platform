'use client';

import { HeartIcon, ArrowDownTrayIcon, UserIcon } from '@heroicons/react/24/outline';
import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

interface ImageCardProps {
  item: {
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
  };
}

export const ImageCard = ({ item }: ImageCardProps) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="relative mb-6 cursor-pointer group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative overflow-hidden rounded-lg aspect-square">
        <Image
          src={item.url}
          alt={item.title}
          width={300}
          height={300}
          className="w-full h-full object-cover"
          loading="lazy"
        />

        {isHovered && (
          <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center gap-4">
            <button className="flex items-center gap-1 px-3 py-1.5 bg-white text-dark-900 rounded-full hover:bg-gray-100 transition">
              <HeartIcon className="h-4 w-4" />
              <span>{item.likes}</span>
            </button>
            <Link
              href={`/download/${item.id}`}
              className="flex items-center gap-1 px-3 py-1.5 bg-primary-600 text-white rounded-full hover:bg-primary-700 transition"
            >
              <ArrowDownTrayIcon className="h-4 w-4" />
              <span>Télécharger</span>
            </Link>
          </div>
        )}
      </div>

      <div className="mt-2">
        <h3 className="text-sm font-medium truncate">{item.title}</h3>
        <div className="flex items-center gap-2 mt-1 text-xs text-gray-500">
          <div className="flex items-center gap-1">
            <UserIcon className="h-3 w-3" />
            <span>{item.user.name}</span>
          </div>
          <span>•</span>
          <span className="capitalize">{item.type}</span>
        </div>
        <div className="flex gap-2 mt-1">
          <span className="text-xs text-gray-400">{item.downloads} téléchargements</span>
        </div>
      </div>
    </div>
  );
};
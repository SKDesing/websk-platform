'use client';

import React from 'react';
import { Header, Footer } from '@/components';
import GalleryGrid from '../../features/gallery/GalleryGrid';
import type { GalleryItem } from '@/types/gallery';

const allProjects: GalleryItem[] = Array.from({ length: 24 }).map((_, i) => ({
  id: `project-${i}`,
  thumbnail: `https://picsum.photos/600/338?random=${i + 100}`,
  title: [
    'AURA OSINT Intelligence Platform',
    'E-commerce React Dashboard',
    'Mobile Banking App UI/UX',
    'AI-Powered Analytics Tool',
    'Blockchain Wallet Interface',
    'Social Media Management Platform',
    'Real Estate CRM System',
    'Healthcare Management App',
    'Educational Learning Platform',
    'Fintech Trading Interface',
    'IoT Device Control Panel',
    'Cybersecurity Monitoring Tool'
  ][i % 12],
  views: [3417, 2856, 4571, 1923, 3845, 2134, 4892, 3267, 1789, 4156, 2943, 3678][i % 12],
  likes: [234, 189, 456, 123, 345, 167, 523, 298, 145, 387, 267, 412][i % 12],
  author: {
    name: 'WEBSK Team',
    avatar: '/favicon.ico'
  },
  tags: [
    ['React', 'TypeScript', 'OSINT'],
    ['Next.js', 'E-commerce', 'Stripe'],
    ['React Native', 'UI/UX', 'Banking']
  ][i % 3]
}));

export default function RealisationsPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <section className="bg-gradient-to-r from-websk-blue to-websk-blue-dark py-16">
          <div className="container mx-auto px-4 text-center text-white">
            <h1 className="text-4xl lg:text-5xl font-bold mb-6">Nos Réalisations</h1>
            <p className="text-xl opacity-90 max-w-2xl mx-auto">
              Découvrez notre portfolio de projets innovants.
            </p>
          </div>
        </section>
        <section className="py-16">
          <GalleryGrid items={allProjects} />
        </section>
      </main>
      <Footer />
    </div>
  );
}
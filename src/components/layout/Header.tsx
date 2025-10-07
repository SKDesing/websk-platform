'use client';

import { useState } from 'react';
import { Bars3Icon, XMarkIcon, ShoppingCartIcon, UserIcon } from '@heroicons/react/24/outline';
import Link from 'next/link';
import Image from 'next/image';

export const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="bg-dark-900 text-white">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-10 h-10 bg-primary-500 rounded-lg flex items-center justify-center">
            <span className="text-xl font-bold">W</span>
          </div>
          <span className="text-xl font-bold">WEBSK</span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          <Link href="/search" className="hover:text-primary-500">Rechercher</Link>
          <Link href="/categories" className="hover:text-primary-500">Catégories</Link>
          <Link href="/pricing" className="hover:text-primary-500">Tarifs</Link>
          <Link href="/auth/login" className="hover:text-primary-500">Connexion</Link>
          <Link
            href="/auth/register"
            className="bg-primary-500 px-4 py-2 rounded hover:bg-primary-600"
          >
            Inscription
          </Link>
          <Link href="/cart">
            <ShoppingCartIcon className="h-6 w-6 hover:text-primary-500" />
          </Link>
        </nav>

        <button
          className="md:hidden"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <XMarkIcon className="h-6 w-6" /> : <Bars3Icon className="h-6 w-6" />}
        </button>
      </div>

      {isOpen && (
        <div className="md:hidden bg-dark-800 py-2 px-4">
          <Link href="/search" className="block py-2 hover:text-primary-500">Rechercher</Link>
          <Link href="/categories" className="block py-2 hover:text-primary-500">Catégories</Link>
          <Link href="/pricing" className="block py-2 hover:text-primary-500">Tarifs</Link>
          <Link href="/auth/login" className="block py-2 hover:text-primary-500">Connexion</Link>
        </div>
      )}
    </header>
  );
};
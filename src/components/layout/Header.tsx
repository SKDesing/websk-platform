'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { 
  MagnifyingGlassIcon, 
  Bars3Icon, 
  XMarkIcon,
  UserIcon,
  ShoppingCartIcon,
  HeartIcon,
  BellIcon
} from '@heroicons/react/24/outline';
import { SearchBar } from '../ui/SearchBar';

export const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);

  return (
    <header className="header-sticky">
      <div className="container">
        {/* Top bar */}
        <div className="hidden lg:flex items-center justify-between py-2 text-sm border-b border-gray-100">
          <div className="flex items-center gap-6">
            <Link href="/vectors" className="nav-link">Vecteurs</Link>
            <Link href="/photos" className="nav-link">Photos</Link>
            <Link href="/psd" className="nav-link">PSD</Link>
            <Link href="/icons" className="nav-link">Icônes</Link>
            <Link href="/ai-images" className="nav-link">Images IA</Link>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/sell" className="nav-link">Vendre du contenu</Link>
            <Link href="/pricing" className="text-websk-orange font-semibold hover:text-websk-orange/80">
              Devenir Premium
            </Link>
          </div>
        </div>

        {/* Main header */}
        <div className="flex items-center justify-between py-4">
          {/* Logo */}
          <Link href="/" className="flex-shrink-0">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-websk-blue rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">W</span>
              </div>
              <span className="text-xl font-bold text-gray-700">WEBSK</span>
            </div>
          </Link>

          {/* Search bar - Desktop */}
          <div className="hidden md:block flex-1 max-w-2xl mx-8">
            <SearchBar />
          </div>

          {/* Right section */}
          <div className="flex items-center gap-4">
            {/* Navigation links - Desktop */}
            <nav className="hidden lg:flex items-center gap-6">
              <Link href="/collections" className="nav-link">Collections</Link>
              <Link href="/blog" className="nav-link">Blog</Link>
            </nav>

            {/* User actions */}
            <div className="flex items-center gap-2">
              {/* Notifications */}
              <button className="p-2 text-gray-500 hover:text-websk-blue transition-colors">
                <BellIcon className="h-5 w-5" />
              </button>

              {/* Favorites */}
              <button className="p-2 text-gray-500 hover:text-websk-blue transition-colors">
                <HeartIcon className="h-5 w-5" />
              </button>

              {/* Cart */}
              <button className="p-2 text-gray-500 hover:text-websk-blue transition-colors relative">
                <ShoppingCartIcon className="h-5 w-5" />
                <span className="absolute -top-1 -right-1 bg-websk-orange text-white text-xs rounded-full h-4 w-4 flex items-center justify-center">
                  2
                </span>
              </button>

              {/* User menu */}
              <div className="relative">
                <button
                  onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                  className="flex items-center gap-2 p-2 text-gray-700 hover:text-websk-blue transition-colors"
                >
                  <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
                    <UserIcon className="h-4 w-4" />
                  </div>
                  <span className="hidden lg:block text-sm font-medium">Mon compte</span>
                </button>

                {/* User dropdown */}
                {isUserMenuOpen && (
                  <div className="absolute right-0 top-full mt-2 w-64 bg-white rounded-xl shadow-lg border border-gray-200 py-2 z-50">
                    <div className="px-4 py-3 border-b border-gray-100">
                      <p className="text-sm font-medium text-gray-900">Connectez-vous</p>
                      <p className="text-xs text-gray-500">Accédez à vos téléchargements et collections</p>
                    </div>
                    <div className="py-2">
                      <Link
                        href="/auth/login"
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                      >
                        Se connecter
                      </Link>
                      <Link
                        href="/auth/register"
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                      >
                        Créer un compte
                      </Link>
                    </div>
                    <div className="border-t border-gray-100 py-2">
                      <Link
                        href="/pricing"
                        className="block px-4 py-2 text-sm text-websk-orange font-medium hover:bg-websk-orange/5"
                      >
                        Devenir Premium
                      </Link>
                    </div>
                  </div>
                )}
              </div>

              {/* Mobile menu button */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="md:hidden p-2 text-gray-500 hover:text-websk-blue"
              >
                {isMobileMenuOpen ? (
                  <XMarkIcon className="h-6 w-6" />
                ) : (
                  <Bars3Icon className="h-6 w-6" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Search bar - Mobile */}
        <div className="md:hidden pb-4">
          <SearchBar />
        </div>
      </div>

      {/* Mobile menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200">
          <div className="container py-4">
            <nav className="space-y-4">
              <div className="space-y-2">
                <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wide">Contenu</h3>
                <Link href="/vectors" className="block py-2 text-gray-600 hover:text-websk-blue">
                  Vecteurs
                </Link>
                <Link href="/photos" className="block py-2 text-gray-600 hover:text-websk-blue">
                  Photos
                </Link>
                <Link href="/psd" className="block py-2 text-gray-600 hover:text-websk-blue">
                  PSD
                </Link>
                <Link href="/icons" className="block py-2 text-gray-600 hover:text-websk-blue">
                  Icônes
                </Link>
              </div>
              
              <div className="space-y-2 pt-4 border-t border-gray-200">
                <Link href="/collections" className="block py-2 text-gray-600 hover:text-websk-blue">
                  Collections
                </Link>
                <Link href="/blog" className="block py-2 text-gray-600 hover:text-websk-blue">
                  Blog
                </Link>
                <Link href="/sell" className="block py-2 text-gray-600 hover:text-websk-blue">
                  Vendre du contenu
                </Link>
              </div>

              <div className="pt-4 border-t border-gray-200">
                <Link
                  href="/pricing"
                  className="block w-full text-center bg-websk-orange text-white py-3 rounded-lg font-semibold hover:bg-websk-orange/90"
                >
                  Devenir Premium
                </Link>
              </div>
            </nav>
          </div>
        </div>
      )}

      {/* Overlay pour fermer les menus */}
      {(isMobileMenuOpen || isUserMenuOpen) && (
        <div
          className="fixed inset-0 bg-black/20 z-40"
          onClick={() => {
            setIsMobileMenuOpen(false);
            setIsUserMenuOpen(false);
          }}
        />
      )}
    </header>
  );
};
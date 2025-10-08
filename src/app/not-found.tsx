import Link from 'next/link';
import { HomeIcon } from '@heroicons/react/24/outline';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-websk-blue to-websk-purple flex items-center justify-center px-4">
      <div className="text-center text-white">
        <h1 className="text-9xl font-bold mb-4">404</h1>
        <h2 className="text-3xl font-semibold mb-6">Page non trouvée</h2>
        <p className="text-xl mb-8 opacity-90">
          La page que vous cherchez n'existe pas ou a été déplacée.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 bg-white text-websk-blue px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors"
        >
          <HomeIcon className="h-5 w-5" />
          Retour à l'accueil
        </Link>
      </div>
    </div>
  );
}
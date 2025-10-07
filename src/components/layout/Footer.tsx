import Link from 'next/link';

export const Footer = () => {
  return (
    <footer className="bg-dark-900 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-lg font-semibold mb-4">WEBSK</h3>
            <p className="text-gray-400">
              Plateforme de ressources graphiques pour créatifs et entreprises.
            </p>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">Ressources</h3>
            <ul className="space-y-2">
              <li><Link href="/blog" className="text-gray-400 hover:text-white">Blog</Link></li>
              <li><Link href="/tutorials" className="text-gray-400 hover:text-white">Tutoriels</Link></li>
              <li><Link href="/contribute" className="text-gray-400 hover:text-white">Devenir contributeur</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Légal</h3>
            <ul className="space-y-2">
              <li><Link href="/terms" className="text-gray-400 hover:text-white">CGU</Link></li>
              <li><Link href="/privacy" className="text-gray-400 hover:text-white">Confidentialité</Link></li>
              <li><Link href="/licenses" className="text-gray-400 hover:text-white">Licences</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Contact</h3>
            <address className="not-italic text-gray-400">
              <p>Email: contact@websk.com</p>
              <p>Tél: +33 1 23 45 67 89</p>
            </address>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
          <p>© {new Date().getFullYear()} WEBSK. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
};
import { Header, Footer } from '@/components';
import Link from 'next/link';
import { 
  SparklesIcon, 
  PhotoIcon, 
  CubeIcon, 
  SwatchIcon,
  ArrowRightIcon
} from '@heroicons/react/24/outline';

const categories = [
  {
    name: 'Vecteurs',
    icon: SparklesIcon,
    count: '12M+',
    color: 'bg-websk-blue',
    description: 'Illustrations vectorielles',
    href: '/vectors'
  },
  {
    name: 'Photos',
    icon: PhotoIcon,
    count: '8M+',
    color: 'bg-websk-green',
    description: 'Photos haute qualité',
    href: '/photos'
  },
  {
    name: 'PSD',
    icon: CubeIcon,
    count: '2M+',
    color: 'bg-websk-purple',
    description: 'Templates Photoshop',
    href: '/psd'
  },
  {
    name: 'Icônes',
    icon: SwatchIcon,
    count: '500K+',
    color: 'bg-websk-orange',
    description: 'Icônes et symboles',
    href: '/icons'
  },
];



export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Header />

      <main>
        {/* Hero Section */}
        <section className="gradient-hero py-16 lg:py-24">
          <div className="container text-center">
            <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 mb-6 text-balance">
              Millions de ressources graphiques
              <span className="block text-websk-blue">à portée de clic</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto text-balance">
              Vecteurs, photos, PSD et icônes pour donner vie à vos projets créatifs.
              Rejoignez des millions de designers qui nous font confiance.
            </p>
            
            {/* Search bar */}
            <div className="max-w-2xl mx-auto mb-8">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Rechercher des vecteurs, photos, icônes..."
                  className="w-full px-6 py-4 text-lg border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-websk-blue focus:border-transparent shadow-lg"
                />
                <button className="absolute right-2 top-2 bg-websk-blue text-white px-6 py-2 rounded-full hover:bg-websk-blue-dark transition-colors">
                  Rechercher
                </button>
              </div>
            </div>

            {/* Quick stats */}
            <div className="flex flex-wrap justify-center gap-8 text-sm text-gray-600">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-websk-blue rounded-full"></div>
                <span>22M+ ressources</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-websk-green rounded-full"></div>
                <span>Nouveautés quotidiennes</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-websk-orange rounded-full"></div>
                <span>Licence commerciale</span>
              </div>
            </div>
          </div>
        </section>

        {/* Categories Section */}
        <section className="py-16 bg-white">
          <div className="container">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Explorez par catégorie
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Trouvez exactement ce que vous cherchez dans nos collections organisées
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {categories.map((category, index) => {
                const IconComponent = category.icon;
                return (
                  <Link
                    key={index}
                    href={category.href}
                    className="group p-6 bg-white rounded-2xl shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1"
                  >
                    <div className={`w-12 h-12 ${category.color} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                      <IconComponent className="h-6 w-6 text-white" />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-1">
                      {category.name}
                    </h3>
                    <p className="text-sm text-gray-600 mb-2">
                      {category.description}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-gray-900">
                        {category.count}
                      </span>
                      <ArrowRightIcon className="h-4 w-4 text-gray-400 group-hover:text-websk-blue group-hover:translate-x-1 transition-all" />
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>



        {/* Trending Assets */}
        <section className="py-16 bg-white">
          <div className="container">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Nos Réalisations
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Découvrez quelques-uns de nos projets récents
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
                <div className="w-12 h-12 bg-websk-blue rounded-lg mb-4"></div>
                <h3 className="font-semibold text-gray-900 mb-2">E-commerce Platform</h3>
                <p className="text-gray-600 text-sm mb-4">Plateforme complète avec paiements intégrés</p>
                <span className="text-websk-blue font-medium text-sm">React • Next.js</span>
              </div>
              <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
                <div className="w-12 h-12 bg-websk-green rounded-lg mb-4"></div>
                <h3 className="font-semibold text-gray-900 mb-2">Mobile App</h3>
                <p className="text-gray-600 text-sm mb-4">Application mobile cross-platform</p>
                <span className="text-websk-green font-medium text-sm">React Native</span>
              </div>
              <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
                <div className="w-12 h-12 bg-websk-orange rounded-lg mb-4"></div>
                <h3 className="font-semibold text-gray-900 mb-2">Marketing Campaign</h3>
                <p className="text-gray-600 text-sm mb-4">Stratégie digitale complète</p>
                <span className="text-websk-orange font-medium text-sm">SEO • Social Media</span>
              </div>
            </div>

            <div className="text-center mt-12">
              <Link
                href="/services"
                className="btn btn-primary text-lg px-8 py-3"
              >
                Voir nos services
                <ArrowRightIcon className="h-5 w-5 ml-2" />
              </Link>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-gradient-to-r from-websk-blue to-websk-blue-dark">
          <div className="container text-center text-white">
            <h2 className="text-3xl font-bold mb-4">
              Prêt à créer quelque chose d'incroyable ?
            </h2>
            <p className="text-xl opacity-90 mb-8 max-w-2xl mx-auto">
              Rejoignez des millions de créatifs qui utilisent WEBSK pour leurs projets
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/auth/register"
                className="btn bg-white text-websk-blue hover:bg-gray-100 text-lg px-8 py-3"
              >
                Commencer gratuitement
              </Link>
              <Link
                href="/pricing"
                className="btn border-2 border-white text-white hover:bg-white hover:text-websk-blue text-lg px-8 py-3"
              >
                Voir les tarifs Premium
              </Link>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-16 bg-gray-50">
          <div className="container">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
              <div>
                <div className="text-3xl font-bold text-websk-blue mb-2">22M+</div>
                <div className="text-gray-600">Ressources disponibles</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-websk-green mb-2">150K+</div>
                <div className="text-gray-600">Nouveautés par mois</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-websk-orange mb-2">5M+</div>
                <div className="text-gray-600">Utilisateurs actifs</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-websk-purple mb-2">200+</div>
                <div className="text-gray-600">Pays desservis</div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
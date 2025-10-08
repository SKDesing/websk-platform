import { Header, Footer } from '@/components';
import { CheckIcon } from '@heroicons/react/24/outline';

const plans = [
  {
    name: 'Starter',
    price: '99€',
    period: '/mois',
    description: 'Parfait pour les petites entreprises',
    features: [
      'Site web responsive',
      'Design moderne',
      'SEO de base',
      'Support email',
      'Hébergement inclus'
    ],
    popular: false
  },
  {
    name: 'Professional',
    price: '299€',
    period: '/mois',
    description: 'Pour les entreprises en croissance',
    features: [
      'Application web complète',
      'Dashboard admin',
      'API personnalisée',
      'Support prioritaire',
      'Analytics avancées',
      'Intégrations tierces'
    ],
    popular: true
  },
  {
    name: 'Enterprise',
    price: 'Sur devis',
    period: '',
    description: 'Solutions sur mesure',
    features: [
      'Architecture personnalisée',
      'Développement dédié',
      'Support 24/7',
      'Formation équipe',
      'Maintenance incluse',
      'SLA garantie'
    ],
    popular: false
  }
];

export default function Pricing() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      <main className="py-16">
        <div className="container">
          <div className="text-center mb-16">
            <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 mb-6">
              Nos <span className="text-websk-blue">Tarifs</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Des solutions adaptées à tous les budgets et besoins
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {plans.map((plan, index) => (
              <div key={index} className={`relative bg-white rounded-2xl shadow-card hover:shadow-card-hover transition-all duration-300 ${plan.popular ? 'ring-2 ring-websk-blue' : ''}`}>
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-websk-blue text-white px-4 py-2 rounded-full text-sm font-semibold">
                      Populaire
                    </span>
                  </div>
                )}
                
                <div className="p-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                  <p className="text-gray-600 mb-6">{plan.description}</p>
                  
                  <div className="mb-8">
                    <span className="text-4xl font-bold text-gray-900">{plan.price}</span>
                    <span className="text-gray-600">{plan.period}</span>
                  </div>

                  <ul className="space-y-4 mb-8">
                    {plan.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-3">
                        <CheckIcon className="h-5 w-5 text-websk-green" />
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <button className={`w-full py-3 px-6 rounded-lg font-semibold transition-colors ${
                    plan.popular 
                      ? 'bg-websk-blue text-white hover:bg-websk-blue-dark' 
                      : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                  }`}>
                    {plan.name === 'Enterprise' ? 'Nous contacter' : 'Commencer'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
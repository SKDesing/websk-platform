import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { StripeCheckoutButton } from '@/components/payment/StripeCheckoutButton';

const pricingPlans = [
  {
    name: 'Basic',
    price: '9,99€',
    priceId: 'price_basic',
    features: [
      '10 téléchargements/mois',
      'Accès aux ressources standard',
      'Support par email',
      'Utilisation commerciale',
    ],
  },
  {
    name: 'Pro',
    price: '29,99€',
    priceId: 'price_pro',
    features: [
      'Téléchargements illimités',
      'Accès aux ressources premium',
      'Support prioritaire',
      'Licence étendue',
      'Pas de watermark',
    ],
  },
  {
    name: 'Enterprise',
    price: '99,99€',
    priceId: 'price_enterprise',
    features: [
      'Téléchargements illimités',
      'Accès complet + exclusivités',
      'Support 24/7',
      'Licence multi-utilisateurs (5)',
      'Intégration API',
      'Gestionnaire de compte dédié',
    ],
  },
];

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">Nos Abonnements</h1>
          <p className="text-lg text-gray-600">
            Choisissez le plan qui correspond à vos besoins. <strong>Annulez à tout moment.</strong>
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {pricingPlans.map((plan, index) => (
            <StripeCheckoutButton
              key={index}
              priceId={plan.priceId}
              planName={plan.name}
              price={plan.price}
              features={plan.features}
            />
          ))}
        </div>

        <div className="mt-12 text-center text-gray-500">
          <p>Besoin d'un plan personnalisé ? <a href="/contact" className="text-primary-600 hover:underline">Contactez-nous</a></p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
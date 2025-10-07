import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { PaymentMethodSelector } from '@/components/payment/PaymentMethodSelector';

const plans = {
  basic: {
    name: 'Basic',
    price: '9,99€',
    priceId: 'price_basic',
    paypalPlanId: 'plan_basic',
    features: [
      '10 téléchargements/mois',
      'Accès aux ressources standard',
      'Support par email',
      'Utilisation commerciale',
    ],
  },
  pro: {
    name: 'Pro',
    price: '29,99€',
    priceId: 'price_pro',
    paypalPlanId: 'plan_pro',
    features: [
      'Téléchargements illimités',
      'Accès aux ressources premium',
      'Support prioritaire',
      'Licence étendue',
    ],
  },
  enterprise: {
    name: 'Enterprise',
    price: '99,99€',
    priceId: 'price_enterprise',
    paypalPlanId: 'plan_enterprise',
    features: [
      'Téléchargements illimités',
      'Accès complet + exclusivités',
      'Support 24/7',
      'Licence multi-utilisateurs (5)',
    ],
  },
};

export default function CheckoutPage({ params }: { params: { plan: string } }) {
  const selectedPlan = plans[params.plan as keyof typeof plans];

  if (!selectedPlan) {
    return <div>Plan non trouvé</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl font-bold mb-2">Abonnement {selectedPlan.name}</h1>
          <p className="text-gray-600 mb-8">
            Complétez votre paiement pour accéder à tous les avantages du plan {selectedPlan.name}.
          </p>

          <PaymentMethodSelector plan={selectedPlan} />
        </div>
      </main>
      <Footer />
    </div>
  );
}
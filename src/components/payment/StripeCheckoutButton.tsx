'use client';

import { useState } from 'react';
import { ArrowRightIcon } from '@heroicons/react/24/solid';

interface StripeCheckoutButtonProps {
  priceId: string;
  planName: string;
  price: string;
  features: string[];
}

export const StripeCheckoutButton = ({
  priceId,
  planName,
  price,
  features,
}: StripeCheckoutButtonProps) => {
  const [isLoading, setIsLoading] = useState(false);

  const handleCheckout = async () => {
    setIsLoading(true);
    try {
      // Simulation d'appel API
      await new Promise(resolve => setTimeout(resolve, 2000));
      alert(`Redirection vers Stripe pour le plan ${planName}`);
    } catch (error) {
      alert('Une erreur est survenue. Veuillez réessayer.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="border rounded-lg p-6 bg-white shadow-sm hover:shadow-md transition-shadow">
      <h3 className="text-lg font-semibold mb-2">{planName}</h3>
      <div className="my-4">
        <span className="text-3xl font-bold">{price}</span>
        <span className="text-gray-500">/mois</span>
      </div>
      <ul className="space-y-2 mb-6">
        {features.map((feature, index) => (
          <li key={index} className="flex items-center gap-2">
            <ArrowRightIcon className="h-4 w-4 text-primary-500" />
            <span className="text-sm">{feature}</span>
          </li>
        ))}
      </ul>
      <button
        onClick={handleCheckout}
        disabled={isLoading}
        className={`w-full bg-primary-600 text-white py-2 px-4 rounded-lg hover:bg-primary-700 transition-colors ${
          isLoading ? 'opacity-50 cursor-not-allowed' : ''
        }`}
      >
        {isLoading ? 'Chargement...' : 'Choisir ce plan'}
      </button>
    </div>
  );
};
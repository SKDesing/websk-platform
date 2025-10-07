'use client';

import { useState } from 'react';
import { StripeCheckoutButton } from './StripeCheckoutButton';
import { PayPalButton } from './PayPalButton';
import { CreditCardIcon } from '@heroicons/react/24/outline';
import { PayPalIcon } from '../icons/PayPalIcon';

interface PaymentMethodSelectorProps {
  plan: {
    name: string;
    price: string;
    priceId: string;
    paypalPlanId: string;
    features: string[];
  };
}

export const PaymentMethodSelector = ({ plan }: PaymentMethodSelectorProps) => {
  const [selectedMethod, setSelectedMethod] = useState<'stripe' | 'paypal'>('stripe');

  return (
    <div className="max-w-2xl mx-auto bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-6">Choisissez votre méthode de paiement</h2>

      <div className="flex gap-4 mb-6">
        <button
          onClick={() => setSelectedMethod('stripe')}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg border ${
            selectedMethod === 'stripe' ? 'border-primary-500 bg-primary-50' : 'border-gray-300'
          }`}
        >
          <CreditCardIcon className="h-5 w-5" />
          <span>Carte Bancaire</span>
        </button>
        <button
          onClick={() => setSelectedMethod('paypal')}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg border ${
            selectedMethod === 'paypal' ? 'border-primary-500 bg-primary-50' : 'border-gray-300'
          }`}
        >
          <PayPalIcon className="h-5 w-5" />
          <span>PayPal</span>
        </button>
      </div>

      {selectedMethod === 'stripe' ? (
        <StripeCheckoutButton
          priceId={plan.priceId}
          planName={plan.name}
          price={plan.price}
          features={plan.features}
        />
      ) : (
        <div className="p-4 border rounded-lg">
          <PayPalButton
            planId={plan.paypalPlanId}
            planName={plan.name}
            price={plan.price}
          />
        </div>
      )}
    </div>
  );
};
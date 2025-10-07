'use client';

import { useState } from 'react';
import { PayPalIcon } from '../icons/PayPalIcon';

interface PayPalButtonProps {
  planId: string;
  planName: string;
  price: string;
}

export const PayPalButton = ({ planId, planName, price }: PayPalButtonProps) => {
  const [isLoading, setIsLoading] = useState(false);

  const handlePayPal = async () => {
    setIsLoading(true);
    try {
      // Simulation d'appel API PayPal
      await new Promise(resolve => setTimeout(resolve, 2000));
      alert(`Redirection vers PayPal pour le plan ${planName}`);
    } catch (error) {
      alert('Une erreur est survenue avec PayPal.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full">
      <button
        onClick={handlePayPal}
        disabled={isLoading}
        className={`w-full flex items-center justify-center gap-2 bg-yellow-400 hover:bg-yellow-500 text-black py-3 px-4 rounded-lg font-medium transition-colors ${
          isLoading ? 'opacity-50 cursor-not-allowed' : ''
        }`}
      >
        <PayPalIcon className="h-5 w-5" />
        {isLoading ? 'Chargement...' : 'Payer avec PayPal'}
      </button>
    </div>
  );
};
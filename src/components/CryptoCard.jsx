// src/components/CryptoCard.jsx
import { useCurrency } from '../context/CurrencyContext';

export default function CryptoCard({ name, price }) {
  const { currency } = useCurrency();

  const symbols = {
    usd: '$',
    inr: '₹',
    gbp: '£',
  };

  return (
    <div className="p-4 border rounded shadow hover:shadow-lg transition">
      <h2 className="text-xl font-semibold mb-2">{name.toUpperCase()}</h2>
      <p className="text-lg">
        {symbols[currency]} {price?.[currency] ?? 'N/A'}
      </p>
    </div>
  );
}

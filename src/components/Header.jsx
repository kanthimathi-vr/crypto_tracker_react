// src/components/Header.jsx
import { useCurrency } from '../context/CurrencyContext';

export default function Header() {
  const { currency, setCurrency } = useCurrency();

  return (
    <header className="flex justify-between items-center mb-6">
      <h1 className="text-2xl font-bold">Crypto Price Tracker</h1>
      <select
        value={currency}
        onChange={(e) => setCurrency(e.target.value)}
        className="border p-2 rounded"
      >
        <option value="usd">USD ($)</option>
        <option value="inr">INR (₹)</option>
        <option value="gbp">GBP (£)</option>
      </select>
    </header>
  );
}

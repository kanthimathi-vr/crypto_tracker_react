// src/App.jsx
import { useCurrency, CurrencyProvider } from './context/CurrencyContext';
import { useFetch } from './hooks/useFetch';
import Header from './components/Header';
import CryptoCard from './components/CryptoCard';

function AppContent() {
  const { currency } = useCurrency();
  const url = `https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,dogecoin&vs_currencies=usd,inr,gbp`;
  const { data, error, loading } = useFetch(url, 10000); // refresh every 10 seconds

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <Header />
      {loading && <p>Loading prices...</p>}
      {error && <p className="text-red-500">Error: {error}</p>}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
        {data && (
          <>
            <CryptoCard name="Bitcoin" price={data.bitcoin} />
            <CryptoCard name="Ethereum" price={data.ethereum} />
            <CryptoCard name="Dogecoin" price={data.dogecoin} />
          </>
        )}
      </div>
    </div>
  );
}

export default function App() {
  return (
    <CurrencyProvider>
      <AppContent />
    </CurrencyProvider>
  );
}

import React, { useState } from 'react';
import axios from 'axios';

const CurrencyConverter = () => {
  const [amount, setAmount] = useState('');
  const [data, setData] = useState(null);
  const [isLoading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleConvert = async () => {
    setLoading(true);
    setError('');
    setData(null);
    try {
      const response = await axios.get(`/api/currency?amount=${amount}`);
      setData(response.data);
    } catch {
      setError('Failed to convert currency.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2 className="text-xl font-semibold mb-2">Currency Converter (INR to USD/EUR)</h2>
      <input
        type="number"
        value={amount}
        onChange={e => setAmount(e.target.value)}
        placeholder="Enter amount in INR"
        className="border px-2 py-1 mr-2"
      />
      <button onClick={handleConvert} className="bg-blue-500 text-white px-3 py-1 rounded">
        Convert
      </button>
      {isLoading && <p>Converting...</p>}
      {error && <p className="text-red-600">{error}</p>}
      {data && (
        <p>
          USD: ${data.usd} <br />
          EUR: €{data.eur}
        </p>
      )}
    </div>
  );
};

export default CurrencyConverter;

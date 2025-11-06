import React, { useState, useEffect } from 'react';
import axios from 'axios';

const QuoteGenerator = () => {
  const [quote, setQuote] = useState('');
  const [isLoading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchQuote = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await axios.get('/api/quote');
      setQuote(response.data.quote);
    } catch {
      setError('Failed to fetch quote.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchQuote();
  }, []);

  return (
    <div>
      <h2 className="text-xl font-semibold mb-2">Motivational Quote</h2>
      {isLoading && <p>Loading...</p>}
      {error && <p className="text-red-600">{error}</p>}
      {!isLoading && !error && <blockquote className="italic">"{quote}"</blockquote>}
      <button onClick={fetchQuote} className="mt-4 bg-blue-500 text-white px-3 py-1 rounded">New Quote</button>
    </div>
  );
};

export default QuoteGenerator;

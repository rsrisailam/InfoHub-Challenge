import React, { useState } from 'react';
import WeatherModule from './components/WeatherModule';
import CurrencyConverter from './components/CurrencyConverter';
import QuoteGenerator from './components/QuoteGenerator';

const App = () => {
  const [activeTab, setActiveTab] = useState('Weather');

  return (
    <div className="max-w-xl mx-auto p-4">
      <nav className="flex justify-around mb-4">
        {['Weather', 'Currency', 'Quotes'].map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 rounded ${
              activeTab === tab ? 'bg-blue-500 text-white' : 'bg-gray-200'
            }`}
          >
            {tab}
          </button>
        ))}
      </nav>

      {activeTab === 'Weather' && <WeatherModule />}
      {activeTab === 'Currency' && <CurrencyConverter />}
      {activeTab === 'Quotes' && <QuoteGenerator />}
    </div>
  );
};

export default App;

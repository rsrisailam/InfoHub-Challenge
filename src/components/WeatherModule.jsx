import React, { useState, useEffect } from 'react';
import axios from 'axios';

const WeatherModule = () => {
  const [data, setData] = useState(null);
  const [isLoading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchWeather = async () => {
      setLoading(true);
      setError('');
      try {
        const response = await axios.get('/api/weather');
        setData(response.data);
      } catch {
        setError('Failed to load weather data.');
      } finally {
        setLoading(false);
      }
    };
    fetchWeather();
  }, []);

  if (isLoading) return <p>Loading weather...</p>;
  if (error) return <p className="text-red-600">{error}</p>;

  return (
    <div>
      <h2 className="text-xl font-semibold mb-2">Current Weather</h2>
      {data && (
        <p>
          Temperature: {data.temperature}°C<br />
          Condition: {data.condition}
        </p>
      )}
    </div>
  );
};

export default WeatherModule;

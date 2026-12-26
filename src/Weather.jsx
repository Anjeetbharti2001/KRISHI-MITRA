
import { useState } from 'react';


function getWeatherCondition(code) {
  if (code === 0) return 'Clear Sky ☀️';
  if (code === 1) return 'Mainly Clear 🌤️';
  if (code === 2) return 'Partly Cloudy ⛅';
  if (code === 3) return 'Cloudy ☁️';
  if (code === 45 || code === 48) return 'Fog 🌫️';
  if (code >= 51 && code <= 67) return 'Drizzle / Rain 🌧️';
  if (code >= 71 && code <= 77) return 'Snow ❄️';
  if (code >= 80 && code <= 82) return 'Rain Showers 🌦️';
  if (code >= 95) return 'Thunderstorm ⛈️';

  return 'Unknown Weather';
}


function getWeatherIcon(code) {
  if (code === 0) return '☀️';
  if (code === 1) return '🌤️';
  if (code === 2) return '⛅';
  if (code === 3) return '☁️';
  if (code === 45 || code === 48) return '🌫️';
  if (code >= 51 && code <= 67) return '🌧️';
  if (code >= 71 && code <= 77) return '❄️';
  if (code >= 80 && code <= 82) return '🌦️';
  if (code >= 95) return '⛈️';

  return '🌤️';
}



function Weather() {
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function searchWeather() {
    setLoading(true);
    if (!city.trim()) {
      setError('Please enter your city name');
      return;
    }

    setLoading(true);
    setError('');
    setWeather(null);

    try {
      // Step 1: Find city coordinates
      const cityResponse = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`
      );

      const cityData = await cityResponse.json();

      if (!cityData.results) {
        throw new Error('City not found');
      }

      const { latitude, longitude, name } = cityData.results[0];

      // Step 2: Get weather information
      const weatherResponse = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m&timezone=auto`
      );

      const weatherData = await weatherResponse.json();

      setWeather({
        city: name,
        temperature: weatherData.current.temperature_2m,
        humidity: weatherData.current.relative_humidity_2m,
        wind: weatherData.current.wind_speed_10m,
        feelsLike: weatherData.current.apparent_temperature,
        code: weatherData.current.weather_code
      });

    } catch (err) {
      setError(err.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="weather">
      <h2>🌤️ Weather Information</h2>

      <input
        type="text"
        placeholder="Enter your city"
        value={city}
        onChange={(e) => setCity(e.target.value)}
      />

      <button onClick={searchWeather} disabled={loading}>
        {loading ? 'Loading...' : 'Search Weather'}
      </button>

      {error && <p>{error}</p>}

      
{weather && (
  <div className="weather-result">

    <h3>📍 {weather.city}</h3>
    
    <div className="weather-icon">
       {getWeatherIcon(weather.code)}
    </div>

     
    <h2>{weather.temperature} °C</h2>

    <p>{getWeatherCondition(weather.code)}</p>

    <div className="weather-details">

      <div className="weather-box">
        <h4>💧 Humidity</h4>
        <p>{weather.humidity}%</p>
      </div>

      <div className="weather-box">
        <h4>💨 Wind Speed</h4>
        <p>{weather.wind} km/h</p>
      </div>

      <div className="weather-box">
        <h4>🌡️ Feels Like</h4>
        <p>{weather.feelsLike} °C</p>
      </div>

    </div>

  </div>
)}

    </div>
  );
}

export default Weather;

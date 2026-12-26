
import './App.css';
import Weather from './Weather';
import CropPrices from './CropPrices';
import AIChat from './AIChat';

function App() {

  function handleWeather() {
    alert("Weather Information Coming Soon!");
  }

  function handleCropPrices() {
    alert("Crop Prices Coming Soon!");
  }

  function handleAI() {
    alert("AI Assistant Coming Soon!");
  }

  return (
    <div className="app">

      <header>
        <h1>🌱 AI Farmer Assistant</h1>
        <p>Your Smart Farming Partner</p>
      </header>

      <main>
        <h2>Welcome, Farmer!</h2>
        <p>How can we help you today?</p>

        <div className="cards">

          <div className="card" onClick={handleWeather}>
            <h3>🌤️ Weather</h3>
            <p>Check weather information</p>
          </div>

          <div className="card" onClick={handleCropPrices}>
            <h3>🌾 Crop Prices</h3>
            <p>Check market prices</p>
          </div>

          <div className="card" onClick={handleAI}>
            <h3>🤖 AI Assistant</h3>
            <p>Ask your farming questions</p>
          </div>

        </div>
        <Weather />
        <CropPrices />
        <AIChat />
      </main>

    </div>
  );
}

export default App;

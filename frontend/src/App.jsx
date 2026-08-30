import { useState } from "react";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);

    const getWeather = async () => {
    const response = await fetch(`http://127.0.0.1:8000/weather/${city}`);
    const data = await response.json();
    setWeather(data);
  };

  return (
    <div>
      <h1>Weather Checker</h1>
            <input
        type="text"
        placeholder="Enter city"
        value={city}
        onChange={(e) => setCity(e.target.value)}
      />
      <button onClick={getWeather}>Get Weather</button>

      {weather && (
        <div>
          <p>City: {weather.city}</p>
          <p>Temperature: {weather.temperature}°C</p>
          <p>Condition: {weather.description}</p>
        </div>
      )}
    </div>
  );
}

export default App;
import { useState } from "react";

function App() {

  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");

  const API_KEY = import.meta.env.VITE_API_KEY;

  async function getWeather() {

    if (!city) return;

    try {

      setError("");

      const response = await fetch(
        `https://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${city}`
      );

      const data = await response.json();

      if (data.error) {

        setError(data.error.message);
        setWeather(null);

      } else {

        setWeather(data);

      }

    } catch {

      setError("Something went wrong");

    }
  }

  return (
    <div className="app">

      <h1>Weather App</h1>

      <div className="search-box">

        <input
          type="text"
          value={city}
          placeholder="Enter city name"
          onChange={(e) => setCity(e.target.value)}
        />

        <button onClick={getWeather}>
          Search
        </button>

      </div>

      {error && <p>{error}</p>}

      {weather && (

        <div className="weather-card">

          <img
            src={weather.current.condition.icon}
            alt=""
          />

          <h2>{weather.location.name}</h2>

          <h3>{weather.current.temp_c}°C</h3>

          <p>{weather.current.condition.text}</p>

          <p>
            Humidity: {weather.current.humidity}%
          </p>

          <p>
            Wind: {weather.current.wind_kph} km/h
          </p>

        </div>

      )}

    </div>
  );
}

export default App;
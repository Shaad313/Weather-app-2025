import React, { useState, useEffect } from "react";

function Weather() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");
  const [darkMode, setDarkMode] = useState(false);
  const apiKey = "09a3f98c4b1e4f2d6cd3e6dacccba0c2"; // 🔑 Replace with your API key

  // 🧠 Load last searched city + theme from localStorage
  useEffect(() => {
    const savedCity = localStorage.getItem("lastCity");
    const savedTheme = localStorage.getItem("darkMode");

    if (savedCity) {
      setCity(savedCity);
      fetchWeather(null, savedCity);
    }

    if (savedTheme === "true") {
      setDarkMode(true);
      document.body.classList.add("dark");
    }
  }, []);

  // 💾 Save city and theme to localStorage
  useEffect(() => {
    localStorage.setItem("darkMode", darkMode);
  }, [darkMode]);

  // 🌍 Fetch weather data
  const fetchWeather = async (e, customCity = null) => {
    if (e) e.preventDefault();
    setError("");
    setWeather(null);

    const searchCity = customCity || city.trim();
    if (searchCity === "") {
      setError("Please enter a city name");
      return;
    }

    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${searchCity}&appid=${apiKey}&units=metric`
      );

      if (!response.ok) throw new Error("City not found");

      const data = await response.json();
      setWeather(data);
      setCity("");
      localStorage.setItem("lastCity", searchCity);
    } catch (err) {
      setError(err.message);
    }
  };

  // 🌗 Toggle theme
  const toggleTheme = () => {
    setDarkMode(!darkMode);
    document.body.classList.toggle("dark");
  };

  return (
    <div className="weather-container">
      <div className="top-bar">
        <h2>🌦️ Weather App</h2>
        <button onClick={toggleTheme} className="theme-btn">
          {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
        </button>
      </div>

      <form onSubmit={fetchWeather}>
        <input
          type="text"
          placeholder="Enter city name..."
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
        <button type="submit">Search</button>
      </form>

      {error && <p className="error">{error}</p>}

      {weather && (
        <div className="weather-info">
          <h3>
            {weather.name}, {weather.sys.country}
          </h3>
          <img
            src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
            alt="weather icon"
          />
          <h2>{Math.round(weather.main.temp)}°C</h2>
          <p>{weather.weather[0].description}</p>
          <p>Humidity: {weather.main.humidity}%</p>
          <p>Wind: {weather.wind.speed} m/s</p>
        </div>
      )}
    </div>
  );
}

export default Weather;

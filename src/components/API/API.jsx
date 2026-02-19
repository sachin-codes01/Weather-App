import React, { useEffect, useState } from 'react';
import "./API.css";

const API = ({ setWeaterData }) => {
  const [city, setCity] = useState("");

  const apiKey = import.meta.env.VITE_WEATHER_API_KEY;

  const getWeather = async (cityName) => {
    try {
      const response = await fetch(
        `https://api.weatherapi.com/v1/forecast.json?key=${apiKey}&q=${cityName}&days=7&aqi=yes`
      );
      const data = await response.json();
      setWeaterData(data);
      console.log("Weather data:", data);
    } catch (error) {
      console.error("Error fetching weather:", error);
    }
  };

  useEffect(() => {
    getWeather("India");
  }, []);

  const handleSearch = () => {
    if (city.trim() !== "") {
      getWeather(city.trim());
      setCity("");
    }
  };

  return (
    <div className="search-wrapper">
      <div className="input-container">
        <img src="/images/icon-search.svg" alt="search" className="search-icon" />
        <input
          type="text"
          placeholder="Search for a city..."
          className="search-box"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSearch()}
        />
      </div>

      <button className="search-btn" onClick={handleSearch}>
        Search
      </button>
    </div>
  );
};

export default API;
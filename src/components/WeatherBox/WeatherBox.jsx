import React, { useState } from 'react';
import "./WeatherBox.css";

const WeatherBox = ({ weatherData }) => {
    const [selectedDayIndex, setSelectedDayIndex] = useState(0);
    const [showDays, setShowDays] = useState(false);
    const isLoading = !weatherData || !weatherData.current;

    const getWeatherIcon = (condition, hour = null) => {
        if (!condition) return "/images/icon-partly-cloudy.webp";

        const text = condition.toLowerCase().trim();
        const isNight = hour !== null && (hour < 6 || hour >= 18);

        // Clear / Sunny
        if (text.includes("clear") || text.includes("sunny")) {
            return isNight
                ? "/images/icons8-new-moon-50.png"
                : "/images/icon-sunny.webp";
        }

        // Cloudy / Partly Cloudy / Overcast
        if (text.includes("cloud") || text.includes("overcast")) {
            // If you DON'T have night cloudy image, use same icon for both
            return "/images/icon-partly-cloudy.webp";
        }

        // Rain / Drizzle
        if (text.includes("rain") || text.includes("drizzle")) {
            return isNight
                ? "/images/icons8-rainy-night-50.png"
                : "/images/icon-rain.webp";
        }

        // Thunder / Storm
        if (text.includes("storm") || text.includes("thunder")) {
            return isNight
                ? "/images/icon-storm-night.webp"
                : "/images/icon-storm.webp";
        }

        // Snow
        if (text.includes("snow") || text.includes("sleet")) {
            return isNight
                ? "/images/icon-snow-night.webp"
                : "/images/icon-snow.webp";
        }

        // Fog / Mist
        if (text.includes("mist") || text.includes("fog")) {
            return isNight
                ? "/images/icon-fog-night.webp"
                : "/images/icon-fog.webp";
        }

        // Final fallback
        return isNight
            ? "/images/icons8-new-moon-50.png"
            : "/images/icon-partly-cloudy.webp";
    };


    if (!weatherData) {
        return (
            <div className="loading-screen">
                <div className="loader"></div>
                <p>Loading weather data...</p>
            </div>
        );
    }

    return (
        <div className="container">
            <div className="left">
                <div className="main-card">
                    <div
                        className="main-content"
                        style={{
                            backgroundImage: "url('/images/bg-today-large.svg')",
                            backgroundSize: "cover",
                            backgroundPosition: "center",
                            backgroundRepeat: "no-repeat"
                        }}
                    >
                        <div>
                            <h2>
                                {isLoading
                                    ? "Loading location..."
                                    : `${weatherData.location.name}, ${weatherData.location.region}, ${weatherData.location.country}`}
                            </h2>
                            <p>
                                {weatherData?.location?.localtime &&
                                    new Date(weatherData.location.localtime.replace(" ", "T"))
                                        .toLocaleDateString("en-US", {
                                            weekday: "long",
                                            year: "numeric",
                                            month: "short",
                                            day: "numeric",
                                        })}
                            </p>
                        </div>
                        <h1>
                            {isLoading ? "Loading..." : `${weatherData.current.temp_c}° C`}
                        </h1>
                    </div>
                </div>

                <div className="stats">

                    <div className="stat">
                        Feels Like
                        <span>
                            {isLoading ? " ..." : ` ${weatherData.current.feelslike_c}° C`}
                        </span>
                    </div>

                    <div className="stat">
                        Humidity
                        <span>
                            {isLoading ? " ..." : ` ${weatherData.current.humidity}%`}
                        </span>
                    </div>

                    <div className="stat">
                        Wind
                        <span>
                            {isLoading ? " ..." : ` ${weatherData.current.wind_kph} km/h`}
                        </span>
                    </div>

                    <div className="stat">
                        Precipitation
                        <span>
                            {isLoading ? " ..." : ` ${weatherData.current.precip_mm} mm`}
                        </span>
                    </div>

                </div>

                <div className="daily">
                    <h3>Daily forecast</h3>
                    <div className="daily-grid">
                        {isLoading ? (
                            <p>Loading forecast...</p>
                        ) : (
                            weatherData.forecast.forecastday.map((day, index) => (
                                <div className="day" key={index}>
                                    {new Date(day.date).toLocaleDateString("en-US", { weekday: "short" })}
                                    <br />
                                    <img
                                        src={getWeatherIcon(day.day.condition.text)}
                                        alt={day.day.condition.text}
                                        className="daily-icon"
                                        onError={(e) => {
                                            e.target.src = "/images/icon-partly-cloudy.webp";
                                        }}
                                    />
                                    <br />
                                    <div className="weath">
                                        <span>{day.day.maxtemp_c}°</span>
                                        <span>{day.day.mintemp_c}°</span>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            </div>



            <div className="right">
                <div className="header">
                    {showDays && (
                        <div className="days-dropdown">
                            {weatherData?.forecast?.forecastday?.map((day, index) => (
                                <div
                                    key={index}
                                    className="day-option"
                                    onClick={() => {
                                        setSelectedDayIndex(index);
                                        setShowDays(false);
                                    }}
                                >
                                    {new Date(day.date).toLocaleDateString("en-US", { weekday: "long" })}
                                </div>
                            ))}
                        </div>
                    )}

                    <h3>Hourly forecast</h3>

                    <div className="day-box">
                        <button
                            className="day-btn"
                            onClick={() => setShowDays(!showDays)}
                        >
                            <span className="day-text">
                                {weatherData?.forecast?.forecastday?.[selectedDayIndex]?.date &&
                                    new Date(weatherData.forecast.forecastday[selectedDayIndex].date)
                                        .toLocaleDateString("en-US", { weekday: "long" })}
                            </span>

                            <img
                                src="/images/icon-dropdown.svg"
                                alt="icon-dropdown"
                                className={`dropdown-icon ${showDays ? "rotate" : ""}`}
                            />
                        </button>
                    </div>
                </div>

                <div className="hourly-scroll">
                    {isLoading ? (
                        <p>Loading hourly data...</p>
                    ) : (
                        weatherData.forecast.forecastday[selectedDayIndex]?.hour
                            ?.slice(selectedDayIndex === 0 ? new Date().getHours() : 0, 24)
                            .map((hourData, index) => {
                                const hour = new Date(hourData.time).getHours();
                                return (
                                    <div className="hour" key={index}>
                                        <div className="forc">
                                            <img
                                                src={getWeatherIcon(hourData.condition.text, hour)}
                                                alt={hourData.condition.text}
                                                className="daily-icon"
                                                onError={(e) => {
                                                    e.target.src = "/images/icon-partly-cloudy.webp";
                                                }}
                                            />
                                            {new Date(hourData.time).toLocaleTimeString("en-US", {
                                                hour: "numeric",
                                                hour12: true,
                                            })}
                                        </div>
                                        <span>{hourData.temp_c}°</span>
                                    </div>
                                );
                            })
                    )}
                </div>
            </div>
        </div>
    );
};

export default WeatherBox;
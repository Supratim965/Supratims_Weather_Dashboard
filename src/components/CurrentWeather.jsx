import React from 'react';
import { useWeather } from '../context/WeatherContext';
import { formatTemp, unixToTime, getWeatherTheme } from '../utils/helpers';
import './CurrentWeather.css';

export default function CurrentWeather() {
  const { currentWeather, location, unit, toggleUnit } = useWeather();

  if (!currentWeather || !location) return null;

  const {
    main,
    weather,
    wind,
    sys,
    timezone,
    visibility,
  } = currentWeather;

  const weatherDesc = weather[0].description;
  const icon = weather[0].icon;
  const theme = getWeatherTheme(weather[0].main);

  const sunrise = unixToTime(sys.sunrise, timezone);
  const sunset = unixToTime(sys.sunset, timezone);

  return (
    <div className={`current-weather-card theme-${theme}`}>
      <div className="cw-header">
        <div className="cw-location">
          <h2 className="cw-city">
            {location.name}
            {location.state ? `, ${location.state}` : ''}
          </h2>
          <p className="cw-country">{location.country}</p>
        </div>
        <button
          id="unit-toggle-btn"
          className="unit-toggle"
          onClick={toggleUnit}
          title="Toggle °C / °F"
        >
          °{unit === 'C' ? 'F' : 'C'}
        </button>
      </div>

      <div className="cw-main">
        <div className="cw-temp-block">
          <img
            className="cw-icon"
            src={`https://openweathermap.org/img/wn/${icon}@2x.png`}
            alt={weatherDesc}
          />
          <div className="cw-temp">{formatTemp(main.temp, unit)}</div>
        </div>
        <div className="cw-desc-block">
          <p className="cw-desc">{weatherDesc}</p>
          <p className="cw-feels">Feels like {formatTemp(main.feels_like, unit)}</p>
        </div>
      </div>

      <div className="cw-details">
        <div className="cw-detail-item">
          <span className="detail-icon">💧</span>
          <span className="detail-label">Humidity</span>
          <span className="detail-value">{main.humidity}%</span>
        </div>
        <div className="cw-detail-item">
          <span className="detail-icon">💨</span>
          <span className="detail-label">Wind</span>
          <span className="detail-value">{Math.round(wind.speed)} m/s</span>
        </div>
        <div className="cw-detail-item">
          <span className="detail-icon">🌡️</span>
          <span className="detail-label">Pressure</span>
          <span className="detail-value">{main.pressure} hPa</span>
        </div>
        <div className="cw-detail-item">
          <span className="detail-icon">👁️</span>
          <span className="detail-label">Visibility</span>
          <span className="detail-value">{visibility ? `${(visibility / 1000).toFixed(1)} km` : 'N/A'}</span>
        </div>
        <div className="cw-detail-item">
          <span className="detail-icon">🌅</span>
          <span className="detail-label">Sunrise</span>
          <span className="detail-value">{sunrise}</span>
        </div>
        <div className="cw-detail-item">
          <span className="detail-icon">🌇</span>
          <span className="detail-label">Sunset</span>
          <span className="detail-value">{sunset}</span>
        </div>
      </div>
    </div>
  );
}

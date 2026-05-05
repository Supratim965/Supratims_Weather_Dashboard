import React from 'react';
import { useWeather } from '../context/WeatherContext';
import { formatTemp, groupForecastByDay } from '../utils/helpers';
import './Forecast.css';

function ForecastCard({ day }) {
  const { unit } = useWeather();
  return (
    <div className="forecast-card">
      <p className="fc-day">{day.day}</p>
      <img
        className="fc-icon"
        src={`https://openweathermap.org/img/wn/${day.icon}@2x.png`}
        alt={day.description}
      />
      <p className="fc-desc">{day.description}</p>
      <div className="fc-temps">
        <span className="fc-max">{formatTemp(day.maxTemp, unit)}</span>
        <span className="fc-sep">/</span>
        <span className="fc-min">{formatTemp(day.minTemp, unit)}</span>
      </div>
      <div className="fc-meta">
        <span title="Humidity">💧 {day.humidity}%</span>
        <span title="Wind"  >💨 {Math.round(day.windSpeed)} m/s</span>
      </div>
    </div>
  );
}

export default function ForecastSection() {
  const { forecast } = useWeather();

  if (!forecast) return null;

  const days = groupForecastByDay(forecast.list);

  return (
    <div className="forecast-section">
      <h3 className="section-title">5-Day Forecast</h3>
      <div className="forecast-grid">
        {days.map((day, i) => (
          <ForecastCard key={i} day={day} />
        ))}
      </div>
    </div>
  );
}

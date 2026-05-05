import React, { useEffect } from 'react';
import { WeatherProvider, useWeather } from './context/WeatherContext';
import SearchBar from './components/SearchBar';
import CurrentWeather from './components/CurrentWeather';
import ForecastSection from './components/ForecastSection';
import TemperatureChart from './components/TemperatureChart';
import WeatherMap from './components/WeatherMap';
import ExportButton from './components/ExportButton';
import LoadingSpinner from './components/LoadingSpinner';
import { getWeatherTheme } from './utils/helpers';
import './styles/index.css';

function Dashboard() {
  const { currentWeather, loading, error, clearError } = useWeather();

  // Apply dynamic body theme class based on weather
  useEffect(() => {
    if (currentWeather?.weather?.[0]?.main) {
      const theme = getWeatherTheme(currentWeather.weather[0].main);
      document.body.className = `theme-${theme}`;
    }
  }, [currentWeather]);

  return (
    <div className="app-container">
      {/* Header */}
      <header className="app-header">
        <div className="app-logo">
          <span className="logo-icon">🌤️</span>
          <div className="logo-text">
            <h1>WeatherScope</h1>
            <p>Real-time weather intelligence</p>
          </div>
        </div>
        <div className="header-center" style={{ flex: 1, maxWidth: '500px', margin: '0 1.5rem' }}>
          <SearchBar />
        </div>
        <div className="header-actions">
          <ExportButton />
        </div>
      </header>

      {/* Error Banner */}
      {error && (
        <div className="error-banner" role="alert">
          <span>⚠️</span>
          <span>{error}</span>
          <button className="error-close" onClick={clearError} aria-label="Dismiss error">✕</button>
        </div>
      )}

      {/* Loading Overlay */}
      {loading && <LoadingSpinner />}

      {/* Main Dashboard */}
      <main id="dashboard">
        {!currentWeather ? (
          <div className="welcome-card">
            <div className="welcome-emoji">🌍</div>
            <h2>Explore the Weather</h2>
            <p>
              Search for any city in the world to get real-time weather data,
              5-day forecasts, temperature trends, and an interactive map — all in one place.
            </p>
          </div>
        ) : (
          <div className="dashboard-grid">
            {/* Left panel */}
            <aside className="left-panel">
              <CurrentWeather />
              <WeatherMap />
            </aside>

            {/* Right panel */}
            <section className="right-panel">
              <TemperatureChart />
              <ForecastSection />
            </section>
          </div>
        )}
      </main>
    </div>
  );
}

export default function App() {
  return (
    <WeatherProvider>
      <Dashboard />
    </WeatherProvider>
  );
}

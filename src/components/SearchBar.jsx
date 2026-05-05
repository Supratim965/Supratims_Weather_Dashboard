import React, { useState, useRef, useEffect } from 'react';
import { searchCities } from '../services/weatherApi';
import { useWeather } from '../context/WeatherContext';
import { useWeatherFetch } from '../hooks/useWeatherFetch';
import './SearchBar.css';

export default function SearchBar() {
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [showDropdown, setShowDropdown] = useState(false);
  const [searching, setSearching] = useState(false);
  const debounceRef = useRef(null);
  const dropdownRef = useRef(null);

  const { searchHistory } = useWeather();
  const { fetchWeatherData } = useWeatherFetch();

  // Debounced city search
  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    if (query.trim().length < 2) {
      setSuggestions([]);
      return;
    }
    debounceRef.current = setTimeout(async () => {
      setSearching(true);
      try {
        const results = await searchCities(query);
        setSuggestions(results);
        setShowDropdown(true);
      } catch (error) {
        console.error("Geocoding API Error:", error.response || error);
        setSuggestions([]);
      } finally {
        setSearching(false);
      }
    }, 400);
    return () => clearTimeout(debounceRef.current);
  }, [query]);

  // Close dropdown on outside click
  useEffect(() => {
    const handler = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const handleSelect = (city) => {
    setQuery('');
    setSuggestions([]);
    setShowDropdown(false);
    fetchWeatherData(city);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (suggestions.length > 0) {
      handleSelect(suggestions[0]);
    } else if (query.trim().length >= 2) {
      setSearching(true);
      try {
        const results = await searchCities(query);
        if (results && results.length > 0) {
          handleSelect(results[0]);
        }
      } catch (error) {
        console.error("Submit search error:", error);
      } finally {
        setSearching(false);
      }
    }
  };

  return (
    <div className="search-wrapper" ref={dropdownRef}>
      <form className="search-form" onSubmit={handleSubmit}>
        <div className="search-input-group">
          <span className="search-icon">🔍</span>
          <input
            id="city-search-input"
            type="text"
            className="search-input"
            placeholder="Search city (e.g. London, GB)..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => suggestions.length > 0 && setShowDropdown(true)}
            autoComplete="off"
          />
          {searching && <span className="search-spinner" />}
        </div>

        {showDropdown && suggestions.length > 0 && (
          <ul className="suggestions-dropdown">
            {suggestions.map((city, i) => (
              <li
                key={i}
                className="suggestion-item"
                onMouseDown={() => handleSelect(city)}
              >
                <span className="suggestion-icon">📍</span>
                <span className="suggestion-text">
                  <strong>{city.name}</strong>
                  {city.state ? `, ${city.state}` : ''}, {city.country}
                </span>
              </li>
            ))}
          </ul>
        )}
      </form>

      {searchHistory.length > 0 && (
        <div className="search-history">
          <span className="history-label">Recent:</span>
          {searchHistory.map((city, i) => (
            <button
              key={i}
              className="history-chip"
              onClick={() => handleSelect(city)}
            >
              {city.name}, {city.country}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

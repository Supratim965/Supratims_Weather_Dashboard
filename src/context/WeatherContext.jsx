import React, { createContext, useContext, useReducer, useEffect } from 'react';

const WeatherContext = createContext();

const ACTIONS = {
  SET_LOCATION: 'SET_LOCATION',
  SET_CURRENT_WEATHER: 'SET_CURRENT_WEATHER',
  SET_FORECAST: 'SET_FORECAST',
  SET_LOADING: 'SET_LOADING',
  SET_ERROR: 'SET_ERROR',
  TOGGLE_UNIT: 'TOGGLE_UNIT',
  ADD_SEARCH_HISTORY: 'ADD_SEARCH_HISTORY',
  CLEAR_ERROR: 'CLEAR_ERROR',
};

const loadHistory = () => {
  try {
    return JSON.parse(localStorage.getItem('weatherSearchHistory')) || [];
  } catch {
    return [];
  }
};

const initialState = {
  location: null,
  currentWeather: null,
  forecast: null,
  loading: false,
  error: null,
  unit: 'C',
  searchHistory: loadHistory(),
};

function weatherReducer(state, action) {
  switch (action.type) {
    case ACTIONS.SET_LOCATION:
      return { ...state, location: action.payload };
    case ACTIONS.SET_CURRENT_WEATHER:
      return { ...state, currentWeather: action.payload };
    case ACTIONS.SET_FORECAST:
      return { ...state, forecast: action.payload };
    case ACTIONS.SET_LOADING:
      return { ...state, loading: action.payload };
    case ACTIONS.SET_ERROR:
      return { ...state, error: action.payload, loading: false };
    case ACTIONS.CLEAR_ERROR:
      return { ...state, error: null };
    case ACTIONS.TOGGLE_UNIT:
      return { ...state, unit: state.unit === 'C' ? 'F' : 'C' };
    case ACTIONS.ADD_SEARCH_HISTORY: {
      const city = action.payload;
      const filtered = state.searchHistory.filter(
        (h) => h.name !== city.name || h.country !== city.country
      );
      const newHistory = [city, ...filtered].slice(0, 5);
      localStorage.setItem('weatherSearchHistory', JSON.stringify(newHistory));
      return { ...state, searchHistory: newHistory };
    }
    default:
      return state;
  }
}

export function WeatherProvider({ children }) {
  const [state, dispatch] = useReducer(weatherReducer, initialState);

  const setLocation = (location) => dispatch({ type: ACTIONS.SET_LOCATION, payload: location });
  const setCurrentWeather = (data) => dispatch({ type: ACTIONS.SET_CURRENT_WEATHER, payload: data });
  const setForecast = (data) => dispatch({ type: ACTIONS.SET_FORECAST, payload: data });
  const setLoading = (loading) => dispatch({ type: ACTIONS.SET_LOADING, payload: loading });
  const setError = (error) => dispatch({ type: ACTIONS.SET_ERROR, payload: error });
  const clearError = () => dispatch({ type: ACTIONS.CLEAR_ERROR });
  const toggleUnit = () => dispatch({ type: ACTIONS.TOGGLE_UNIT });
  const addSearchHistory = (city) => dispatch({ type: ACTIONS.ADD_SEARCH_HISTORY, payload: city });

  return (
    <WeatherContext.Provider
      value={{
        ...state,
        setLocation,
        setCurrentWeather,
        setForecast,
        setLoading,
        setError,
        clearError,
        toggleUnit,
        addSearchHistory,
      }}
    >
      {children}
    </WeatherContext.Provider>
  );
}

export const useWeather = () => {
  const context = useContext(WeatherContext);
  if (!context) throw new Error('useWeather must be used within WeatherProvider');
  return context;
};

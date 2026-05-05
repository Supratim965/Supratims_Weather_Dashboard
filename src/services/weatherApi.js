import axios from 'axios';

const API_KEY = import.meta.env.VITE_OWM_API_KEY;
const BASE_URL = 'https://api.openweathermap.org';

const weatherApi = axios.create({
  baseURL: BASE_URL,
});

// Geocoding: search cities by name
export const searchCities = async (query) => {
  const response = await weatherApi.get('/geo/1.0/direct', {
    params: {
      q: query,
      limit: 5,
      appid: API_KEY,
    },
  });
  return response.data;
};

// Current weather by coordinates
export const getCurrentWeather = async (lat, lon) => {
  const response = await weatherApi.get('/data/2.5/weather', {
    params: {
      lat,
      lon,
      appid: API_KEY,
      units: 'metric',
    },
  });
  return response.data;
};

// 5-day / 3-hour forecast by coordinates
export const getForecast = async (lat, lon) => {
  const response = await weatherApi.get('/data/2.5/forecast', {
    params: {
      lat,
      lon,
      appid: API_KEY,
      units: 'metric',
    },
  });
  return response.data;
};

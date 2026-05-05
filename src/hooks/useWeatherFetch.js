import { useWeather } from '../context/WeatherContext';
import { getCurrentWeather, getForecast } from '../services/weatherApi';

export const useWeatherFetch = () => {
  const {
    setCurrentWeather,
    setForecast,
    setLoading,
    setError,
    setLocation,
    addSearchHistory,
  } = useWeather();

  const fetchWeatherData = async (city) => {
    setLoading(true);
    setError(null);
    try {
      const location = {
        name: city.name,
        country: city.country,
        state: city.state || '',
        lat: city.lat,
        lon: city.lon,
      };
      setLocation(location);
      addSearchHistory(location);

      const [weather, forecast] = await Promise.all([
        getCurrentWeather(city.lat, city.lon),
        getForecast(city.lat, city.lon),
      ]);

      setCurrentWeather(weather);
      setForecast(forecast);
    } catch (err) {
      setError(
        err.response?.status === 401
          ? 'Invalid API key. Please add your OpenWeatherMap API key to the .env file.'
          : err.response?.status === 429
          ? 'API rate limit exceeded. Please wait a moment.'
          : 'Failed to fetch weather data. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  return { fetchWeatherData };
};

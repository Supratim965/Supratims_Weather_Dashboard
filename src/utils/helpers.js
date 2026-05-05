// Convert Celsius to Fahrenheit
export const toF = (celsius) => Math.round((celsius * 9) / 5 + 32);

// Convert based on unit preference
export const convertTemp = (celsius, unit) => {
  if (unit === 'F') return toF(celsius);
  return Math.round(celsius);
};

// Format temperature display
export const formatTemp = (celsius, unit) => {
  return `${convertTemp(celsius, unit)}°${unit}`;
};

// Unix timestamp to readable time
export const unixToTime = (unix, timezoneOffset = 0) => {
  const date = new Date((unix + timezoneOffset) * 1000);
  return date.toUTCString().slice(17, 22);
};

// Unix timestamp to readable day
export const unixToDay = (unix) => {
  const date = new Date(unix * 1000);
  return date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
};

// Get weather condition key for background theming
export const getWeatherTheme = (condition) => {
  const c = condition?.toLowerCase() || '';
  if (c.includes('thunder')) return 'thunderstorm';
  if (c.includes('rain') || c.includes('drizzle')) return 'rain';
  if (c.includes('snow')) return 'snow';
  if (c.includes('cloud')) return 'clouds';
  if (c.includes('clear')) return 'clear';
  if (c.includes('mist') || c.includes('fog') || c.includes('haze')) return 'mist';
  return 'clear';
};

// Group 3-hour forecast items by day
export const groupForecastByDay = (forecastList) => {
  const groups = {};
  forecastList.forEach((item) => {
    const day = new Date(item.dt * 1000).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
    if (!groups[day]) {
      groups[day] = [];
    }
    groups[day].push(item);
  });

  return Object.entries(groups)
    .slice(0, 5)
    .map(([day, items]) => {
      const temps = items.map((i) => i.main.temp);
      const midItem = items[Math.floor(items.length / 2)];
      return {
        day,
        minTemp: Math.min(...temps),
        maxTemp: Math.max(...temps),
        icon: midItem.weather[0].icon,
        description: midItem.weather[0].description,
        humidity: midItem.main.humidity,
        windSpeed: midItem.wind.speed,
        items,
      };
    });
};

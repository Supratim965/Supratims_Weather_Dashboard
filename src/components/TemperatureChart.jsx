import React from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js';
import { Line } from 'react-chartjs-2';
import { useWeather } from '../context/WeatherContext';
import { convertTemp } from '../utils/helpers';
import './Chart.css';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

export default function TemperatureChart() {
  const { forecast, unit, location } = useWeather();

  if (!forecast) return null;

  // Use next 40 entries (5 days × 8 per day)
  const items = forecast.list.slice(0, 40);

  const labels = items.map((item) => {
    const d = new Date(item.dt * 1000);
    return d.toLocaleDateString('en-US', { weekday: 'short', hour: '2-digit', hour12: false });
  });

  const temps = items.map((item) => convertTemp(item.main.temp, unit));
  const feelsLike = items.map((item) => convertTemp(item.main.feels_like, unit));

  const data = {
    labels,
    datasets: [
      {
        label: `Temperature (°${unit})`,
        data: temps,
        borderColor: 'rgba(99, 179, 237, 1)',
        backgroundColor: 'rgba(99, 179, 237, 0.15)',
        borderWidth: 2.5,
        fill: true,
        tension: 0.4,
        pointRadius: 3,
        pointHoverRadius: 6,
        pointBackgroundColor: 'rgba(99, 179, 237, 1)',
      },
      {
        label: `Feels Like (°${unit})`,
        data: feelsLike,
        borderColor: 'rgba(246, 173, 85, 0.8)',
        backgroundColor: 'transparent',
        borderWidth: 1.5,
        fill: false,
        tension: 0.4,
        pointRadius: 2,
        pointHoverRadius: 5,
        pointBackgroundColor: 'rgba(246, 173, 85, 1)',
        borderDash: [5, 3],
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        labels: {
          color: 'rgba(203, 213, 225, 0.9)',
          font: { size: 12, family: 'Inter' },
          padding: 20,
          usePointStyle: true,
        },
      },
      tooltip: {
        backgroundColor: 'rgba(15, 23, 42, 0.95)',
        borderColor: 'rgba(99, 179, 237, 0.3)',
        borderWidth: 1,
        titleColor: '#63b3ed',
        bodyColor: '#cbd5e1',
        padding: 12,
        callbacks: {
          label: (ctx) => ` ${ctx.dataset.label}: ${ctx.parsed.y}°${unit}`,
        },
      },
    },
    scales: {
      x: {
        ticks: {
          color: 'rgba(148, 163, 184, 0.8)',
          maxRotation: 45,
          font: { size: 10 },
          maxTicksLimit: 10,
        },
        grid: { color: 'rgba(148, 163, 184, 0.08)' },
      },
      y: {
        ticks: {
          color: 'rgba(148, 163, 184, 0.8)',
          font: { size: 11 },
          callback: (v) => `${v}°${unit}`,
        },
        grid: { color: 'rgba(148, 163, 184, 0.08)' },
      },
    },
  };

  return (
    <div className="chart-section">
      <h3 className="section-title">Temperature Trend</h3>
      <div className="chart-container">
        <Line data={data} options={options} />
      </div>
    </div>
  );
}

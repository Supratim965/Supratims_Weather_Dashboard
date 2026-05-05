import React from 'react';
import './LoadingSpinner.css';

export default function LoadingSpinner() {
  return (
    <div className="loading-overlay">
      <div className="loading-content">
        <div className="spinner-ring">
          <div></div><div></div><div></div><div></div>
        </div>
        <p className="loading-text">Fetching weather data...</p>
      </div>
    </div>
  );
}

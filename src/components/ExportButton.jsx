import React, { useState } from 'react';
import { useWeather } from '../context/WeatherContext';
import { exportToPDF } from '../utils/pdfExporter';
import './ExportButton.css';

export default function ExportButton() {
  const { location, currentWeather } = useWeather();
  const [exporting, setExporting] = useState(false);
  const [success, setSuccess] = useState(false);

  if (!currentWeather || !location) return null;

  const handleExport = async () => {
    setExporting(true);
    setSuccess(false);
    const result = await exportToPDF('dashboard', `${location.name}, ${location.country}`);
    setExporting(false);
    if (result) {
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    }
  };

  return (
    <button
      id="export-pdf-btn"
      className={`export-btn ${exporting ? 'exporting' : ''} ${success ? 'success' : ''}`}
      onClick={handleExport}
      disabled={exporting}
      title="Export weather report as PDF"
    >
      {exporting ? (
        <>
          <span className="export-spinner" />
          Generating PDF...
        </>
      ) : success ? (
        <>✅ Downloaded!</>
      ) : (
        <>📄 Export PDF</>
      )}
    </button>
  );
}

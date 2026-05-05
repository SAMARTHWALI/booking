// src/components/BookingStatusModal.js
import React, { useEffect, useState } from "react";
import '../Styles/BookingstatusLoader.css';

const BookingstatusLoader = () => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => (prev >= 100 ? 0 : prev + 1));
    }, 100);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="Loader-BookingStatuspage-modal">
      <h2 className="Loader-BookingStatuspage-heading">Booking in Progress</h2>
      <p className="Loader-BookingStatuspage-subtext">
        Do not refresh or close this window during the process.
      </p>

      {/* Loader */}
      <div className="Loader-BookingStatuspage-loader">
        <svg viewBox="0 0 50 50" className="Loader-BookingStatuspage-spinner">
          <circle
            className="Loader-BookingStatuspage-track"
            cx="25"
            cy="25"
            r="20"
            fill="none"
            strokeWidth="5"
          />
          <circle
            className="Loader-BookingStatuspage-progress"
            cx="25"
            cy="25"
            r="20"
            fill="none"
            strokeWidth="5"
            strokeDasharray={125.6}
            strokeDashoffset={(125.6 * (100 - progress)) / 100}
          />
        </svg>
      </div>
    </div>
  );
};

export default BookingstatusLoader;

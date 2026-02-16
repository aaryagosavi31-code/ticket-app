import React, { useState } from 'react';
import './App.css';

function App() {
  const [booked, setBooked] = useState(0);
  const [available, setAvailable] = useState(50);

  const handleBooking = () => {
    if (available > 0) {
      setBooked(booked + 1);
      setAvailable(available - 1);
    }
  };

  return (
    <div className="page-wrapper">
      <div className="ticket-container">
        
        <div className="ticket-main">
          
          
          <div className="event-info">
            <span className="subtitle">EVENT PASS</span>
            <h1>Midnight Jazz Revival</h1>
            <div className="details">
              <div className="item">
                <small>TIME</small>
                <strong>08:00 PM</strong>
              </div>
              <div className="item">
                <small>VENUE</small>
                <strong>Main Auditorium</strong>
              </div>
            </div>
          </div>
          
          <div className="counter-row">
            <div className="stat">
              <span className="number">{booked}</span>
              <span className="label">Tickets Booked</span>
            </div>
            <div className="stat">
              <span className="number">{available}</span>
              <span className="label">Tickets Available</span>
            </div>
          </div>
        </div>

        <div className="ticket-stub">
          <div className="stub-content">
            <div className="barcode"></div>
            <button 
              className="book-btn" 
              onClick={handleBooking}
              disabled={available === 0}
            >
              {available === 0 ? "SOLD OUT" : "BOOK TICKET"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
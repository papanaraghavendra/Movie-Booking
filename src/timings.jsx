import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { movies, cinemas, timings } from './data';

const Timings = () => {
  const { movieId, cinemaId, cityId } = useParams();
  const navigate = useNavigate();

  const parsedCityId = Number(cityId);
  const resolvedCityId = Number.isNaN(parsedCityId) ? 1 : parsedCityId;

  const movie = movies.find(m => m.id === Number(movieId));
  const cinema = (cinemas[resolvedCityId] || []).find(c => c.id === Number(cinemaId));

  const [selectedTime, setSelectedTime] = useState('');
  const [selectedDate, setSelectedDate] = useState(
    new Date().toISOString().split('T')[0]
  );

  if (!movie || !cinema) {
    return (
      <div style={{ padding: '20px', textAlign: 'center' }}>
        <h2>Invalid booking details</h2>
        <button onClick={() => navigate('/dashboard')}>Back to Dashboard</button>
      </div>
    );
  }

  const handleBook = () => {
    if (!selectedTime) {
      alert('Please select a showtime');
      return;
    }

    // Navigate to Seat Selection instead of Confirm directly
    navigate(`/seats/${movieId}/${cinemaId}/${resolvedCityId}/${selectedDate}/${selectedTime}`);
  };

  return (
    <div style={{ maxWidth: "800px", margin: "0 auto" }}>
      <button
        onClick={() => navigate(`/cinemas/${movieId}`)}
        style={{ background: 'transparent', border: '1px solid var(--glass-border)', marginBottom: '20px' }}
      >
        ← Back to Cinemas
      </button>

      <div className="glass-card">
        <div style={{ borderBottom: "1px solid var(--glass-border)", paddingBottom: "20px", marginBottom: "20px", display: "flex", gap: "16px", alignItems: "center" }}>
          <img
            src={movie.poster}
            alt={movie.title}
            style={{ width: "90px", height: "130px", objectFit: "cover", borderRadius: "10px" }}
            referrerPolicy="no-referrer"
            loading="lazy"
            onError={(e) => {
              e.target.src = "/poster-fallback.svg";
            }}
          />
          <div>
            <h2 style={{ margin: "0 0 10px 0" }}>{movie.title}</h2>
            <p style={{ margin: 0, opacity: 0.8 }}>at <strong>{cinema.name}</strong>, {cinema.location}</p>
          </div>
        </div>

        <div style={{ marginBottom: "25px" }}>
          <label style={{ display: "block", marginBottom: "10px", fontSize: "1.1rem" }}>Select Date</label>
          <input
            type="date"
            value={selectedDate}
            onChange={e => setSelectedDate(e.target.value)}
            min={new Date().toISOString().split('T')[0]}
            style={{ maxWidth: "200px" }}
          />
        </div>

        <div style={{ marginBottom: "30px" }}>
          <label style={{ display: "block", marginBottom: "15px", fontSize: "1.1rem" }}>Select Showtime</label>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "15px" }}>
            {timings.map(time => {
              const isSelected = selectedTime === time;
              return (
                <button
                  key={time}
                  onClick={() => setSelectedTime(time)}
                  style={{
                    background: isSelected
                      ? "linear-gradient(90deg, var(--primary-color), var(--secondary-color))"
                      : "rgba(255,255,255,0.1)",
                    border: isSelected ? "none" : "1px solid var(--glass-border)",
                    minWidth: "100px",
                    transform: isSelected ? "scale(1.05)" : "scale(1)"
                  }}
                >
                  {time}
                </button>
              );
            })}
          </div>
        </div>

        <div style={{ display: "flex", justifyContent: "flex-end", borderTop: "1px solid var(--glass-border)", paddingTop: "20px" }}>
          <button
            onClick={handleBook}
            style={{
              padding: "15px 40px",
              fontSize: "1.1rem",
              opacity: selectedTime ? 1 : 0.5,
              pointerEvents: selectedTime ? "auto" : "none"
            }}
          >
            Select Seats
          </button>
        </div>
      </div>
    </div>
  );
};

export default Timings;

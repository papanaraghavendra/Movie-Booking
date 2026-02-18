import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { movies, cinemas, cities } from './data';

const Cinemas = () => {
  const { movieId } = useParams();
  const navigate = useNavigate();

  const movie = movies.find(m => m.id === Number(movieId));

  const getYouTubeEmbed = (url) => {
    if (!url) return "";
    try {
      if (url.includes("youtube.com/shorts/")) {
        const id = url.split("youtube.com/shorts/")[1].split("?")[0];
        return `https://www.youtube.com/embed/${id}`;
      }
      if (url.includes("watch?v=")) {
        const id = url.split("watch?v=")[1].split("&")[0];
        return `https://www.youtube.com/embed/${id}`;
      }
      if (url.includes("youtu.be/")) {
        const id = url.split("youtu.be/")[1].split("?")[0];
        return `https://www.youtube.com/embed/${id}`;
      }
      return url;
    } catch {
      return "";
    }
  };

  // Get user's city preference, default to first available city for the movie
  const user = JSON.parse(localStorage.getItem('user')) || {};
  const preferredCityId = Number(localStorage.getItem('selectedCityId'));
  const availableCityIds = movie ? movie.cities : [];
  const userCityId = Number(user.city);
  const defaultCityId =
    (availableCityIds.includes(preferredCityId) && preferredCityId) ||
    (availableCityIds.includes(userCityId) && userCityId) ||
    availableCityIds[0];

  // State to manage selected city
  const [selectedCityId, setSelectedCityId] = useState(defaultCityId);

  if (!movie) {
    return (
      <div style={{ textAlign: "center", marginTop: "50px", color: "white" }}>
        <h2>Movie not found</h2>
        <button onClick={() => navigate('/dashboard')}>Back to Dashboard</button>
      </div>
    );
  }

  // Filter available cinemas based on SELECTED city
  const availableCinemas = cinemas[selectedCityId] || [];

  return (
    <div style={{ paddingBottom: '30px' }}>
      <button
        onClick={() => navigate('/dashboard')}
        style={{ background: 'transparent', border: '1px solid var(--glass-border)', marginBottom: '20px' }}
      >
        ← Back to Movies
      </button>

      <div className="glass-card" style={{ display: 'flex', gap: '20px', alignItems: 'center', marginBottom: '20px' }}>
        <img
          src={movie.poster}
          alt={movie.title}
          style={{ width: '160px', height: '240px', objectFit: 'cover', borderRadius: '12px' }}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={(e) => {
            e.target.src = "/poster-fallback.svg";
          }}
        />
        <div>
          <h1 style={{ margin: '0 0 10px 0', fontSize: '1.6rem' }}>{movie.title}</h1>
          <p style={{ margin: 0, opacity: 0.8 }}>{movie.language} • {movie.rating}/10</p>
        </div>
      </div>

      <div className="glass-card" style={{ padding: '16px', marginBottom: '30px' }}>
        <h3 style={{ margin: '0 0 10px 0' }}>Trailer</h3>
        {movie.trailerUrl ? (
          <div style={{ position: 'relative', paddingTop: '56.25%' }}>
            <iframe
              src={getYouTubeEmbed(movie.trailerUrl)}
              title={`${movie.title} Trailer`}
              style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', border: 0, borderRadius: '12px' }}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          </div>
        ) : (
          <p style={{ margin: 0, opacity: 0.7 }}>Trailer link not available yet.</p>
        )}
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h2 style={{ margin: 0 }}>Select Cinema</h2>

        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <label htmlFor="city-select" style={{ fontSize: '0.9rem', opacity: 0.8 }}>Change City:</label>
          <select
            id="city-select"
            value={selectedCityId}
            onChange={(e) => setSelectedCityId(Number(e.target.value))}
            style={{
              padding: '8px',
              borderRadius: '4px',
              background: 'rgba(255,255,255,0.1)',
              color: 'white',
              border: '1px solid var(--glass-border)'
            }}
          >
            {cities
              .filter(city => availableCityIds.includes(city.id))
              .map(city => (
                <option key={city.id} value={city.id} style={{ color: 'black' }}>
                  {city.name}
                </option>
              ))}
          </select>
        </div>
      </div>

      {availableCinemas.length === 0 ? (
        <div className="glass-card" style={{ textAlign: "center", padding: "30px" }}>
          <h3>No cinemas found in {cities.find(c => c.id === selectedCityId)?.name}.</h3>
          <p>Please try selecting a different city.</p>
        </div>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "20px" }}>
          {availableCinemas.map(cinema => (
            <div
              key={cinema.id}
              className="glass-card"
              onClick={() => navigate(`/timings/${movieId}/${cinema.id}/${selectedCityId}`)}
              style={{ cursor: "pointer", transition: "transform 0.2s", padding: "25px" }}
              onMouseEnter={e => e.currentTarget.style.transform = "translateY(-5px)"}
              onMouseLeave={e => e.currentTarget.style.transform = "translateY(0)"}
            >
              <h3 style={{ marginTop: 0, color: "var(--secondary-color)" }}>{cinema.name}</h3>
              <p style={{ marginBottom: 0, opacity: 0.7 }}>📍 {cinema.location}</p>
              <div style={{ marginTop: "15px", textAlign: "right", fontSize: "0.9rem", color: "#4caf50" }}>
                Select Showtimes →
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Cinemas;

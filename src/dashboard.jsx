import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { movies, cities } from "./data";

const Dashboard = ({ setUser }) => {
  const [filteredMovies, setFilteredMovies] = useState([]);
  const [cityFilter, setCityFilter] = useState("");
  const [nameFilter, setNameFilter] = useState("");
  const [adIndex, setAdIndex] = useState(0);
  const movieRowRef = useRef(null);
  const navigate = useNavigate();

  // Load movies initially
  useEffect(() => {
    setFilteredMovies(movies);
  }, []);

  useEffect(() => {
    if (!movies.length) return;
    const timer = setInterval(() => {
      setAdIndex((prev) => (prev + 1) % movies.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  // Apply filters
  useEffect(() => {
    let result = [...movies];

    if (cityFilter) {
      result = result.filter((movie) =>
        movie.cities.includes(Number(cityFilter))
      );
    }

    if (nameFilter.trim()) {
      result = result.filter((movie) =>
        movie.title.toLowerCase().includes(nameFilter.toLowerCase())
      );
    }

    setFilteredMovies(result);
  }, [cityFilter, nameFilter]);

  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
    navigate("/");
  };

  return (
    <div
      style={{
        padding: "30px",
        background: "linear-gradient(135deg, #0f2027, #203a43, #2c5364)",
        minHeight: "100vh"
      }}
    >
      {/* Header */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "20px",
          marginBottom: "30px"
        }}
      >
        <h1 style={{ color: "#fff", fontSize: "2.5rem" }}>Now Showing</h1>
        <button onClick={handleLogout}>Logout</button>
      </div>

      {/* Filters */}
      <div
        className="glass-card"
        style={{
          display: "flex",
          gap: "20px",
          padding: "20px",
          marginBottom: "30px",
          flexWrap: "wrap"
        }}
      >
        <div style={{ flex: 1, minWidth: "200px" }}>
          <label style={{ color: "#aaa" }}>Filter by City</label>
          <select
            value={cityFilter}
            onChange={(e) => {
              const value = e.target.value;
              setCityFilter(value);
              if (value) {
                localStorage.setItem("selectedCityId", value);
              } else {
                localStorage.removeItem("selectedCityId");
              }
            }}
          >
            <option value="">All Cities</option>
            {cities.map((city) => (
              <option key={city.id} value={city.id}>
                {city.name}
              </option>
            ))}
          </select>
        </div>

        <div style={{ flex: 1, minWidth: "200px" }}>
          <label style={{ color: "#aaa" }}>Search Movie</label>
          <input
            type="text"
            placeholder="Type movie name..."
            value={nameFilter}
            onChange={(e) => setNameFilter(e.target.value)}
          />
        </div>
      </div>

      {/* Movie Advertisement */}
      <div className="glass-card ad-banner" style={{ marginBottom: "30px" }}>
        <div className="ad-banner-content">
          <div className="ad-kicker">Now Trending</div>
          <h2 className="ad-title">{movies[adIndex]?.title}</h2>
          <p className="ad-subtitle">
            {movies[adIndex]?.language} • {movies[adIndex]?.year} • Rating {movies[adIndex]?.rating}
          </p>
          <div className="ad-meta">
            <span>Now Showing</span>
            <span>{movies[adIndex]?.year}</span>
            <span>{movies[adIndex]?.language}</span>
          </div>
          <button
            className="ad-cta"
            onClick={() => {
              const movieId = movies[adIndex]?.id;
              if (movieId) {
                navigate(`/cinemas/${movieId}`);
              }
            }}
          >
            Book This Movie
          </button>
        </div>
        <div className="ad-visual">
          <img
            src={movies[adIndex]?.poster}
            alt={movies[adIndex]?.title}
            className="ad-poster"
            referrerPolicy="no-referrer"
            loading="lazy"
            onError={(e) => {
              e.currentTarget.src = "/poster-fallback.svg";
            }}
          />
          <div className="ad-shine" />
        </div>
      </div>

      {/* Movies Row */}
      <div className="movie-row-header">
        <h2>Recommended Movies</h2>
        <button
          className="movie-row-link"
          type="button"
          onClick={() => {
            setCityFilter("");
            setNameFilter("");
            localStorage.removeItem("selectedCityId");
            movieRowRef.current?.scrollTo({ left: 0, behavior: "smooth" });
          }}
        >
          See All &gt;
        </button>
      </div>
      <div className="movie-row" ref={movieRowRef}>
        {filteredMovies.map((movie) => (
          <div
            key={movie.id}
            className="movie-card"
            onClick={() => navigate(`/cinemas/${movie.id}`)}
          >
            <div className="movie-poster-wrap">
              <img
                src={movie.poster}
                alt={movie.title}
                className="movie-poster"
                referrerPolicy="no-referrer"
                loading="lazy"
                onError={(e) => {
                  e.currentTarget.src = "/poster-fallback.svg";
                }}
              />
            </div>
            <div className="movie-rating">
              <span className="movie-rating-icon">★</span>
              <span>{movie.rating}/10</span>
              <span className="movie-rating-votes">• {movie.year}</span>
            </div>
            <h3 className="movie-title">{movie.language}</h3>
            <p className="movie-meta">{movie.title}</p>
          </div>
        ))}
      </div>

            {/* No Results */}
      {filteredMovies.length === 0 && (
        <div style={{ textAlign: "center", marginTop: "60px", color: "#aaa" }}>
          <h3>No movies found</h3>
        </div>
      )}
    </div>
  );
};

export default Dashboard;








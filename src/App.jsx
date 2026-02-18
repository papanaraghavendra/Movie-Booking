import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

// Pages / Components
import Auth from "./Auth";
import Dashboard from "./dashboard";
import Cinemas from "./cinemas";
import Timings from "./timings";
import SeatSelection from "./SeatSelection";
import Payment from "./payment";
import Confirm from "./confirm";

function App() {
  const [user, setUser] = useState(() =>
    JSON.parse(localStorage.getItem("user"))
  );

  // Keep state in sync with localStorage on first load
  useEffect(() => {
    setUser(JSON.parse(localStorage.getItem("user")));
  }, []);

  // Protect private routes
  const ProtectedRoute = ({ children }) => {
    return user ? children : <Navigate to="/" replace />;
  };

  return (
    <Router>
      <Routes>
        {/* Auth Page */}
        <Route
          path="/"
          element={
            user ? <Navigate to="/dashboard" replace /> : <Auth setUser={setUser} />
          }
        />

        {/* Dashboard */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard setUser={setUser} />
            </ProtectedRoute>
          }
        />

        {/* Cinemas */}
        <Route
          path="/cinemas/:movieId"
          element={
            <ProtectedRoute>
              <Cinemas />
            </ProtectedRoute>
          }
        />

        {/* Timings */}
        <Route
          path="/timings/:movieId/:cinemaId/:cityId"
          element={
            <ProtectedRoute>
              <Timings />
            </ProtectedRoute>
          }
        />

        {/* Seat Selection */}
        <Route
          path="/seats/:movieId/:cinemaId/:cityId/:selectedDate/:selectedTime"
          element={
            <ProtectedRoute>
              <SeatSelection />
            </ProtectedRoute>
          }
        />

        {/* Payment */}
        <Route
          path="/payment"
          element={
            <ProtectedRoute>
              <Payment />
            </ProtectedRoute>
          }
        />

        {/* Confirmation */}
        <Route
          path="/confirm"
          element={
            <ProtectedRoute>
              <Confirm />
            </ProtectedRoute>
          }
        />

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;

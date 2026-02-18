import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Auth = ({ setUser }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    confirmPassword: ""
  });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  // If already logged in, go to dashboard
  useEffect(() => {
    const user = localStorage.getItem("user");
    if (user) {
      navigate("/dashboard");
    }
  }, [navigate]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const { email, password, confirmPassword } = formData;
    const users = JSON.parse(localStorage.getItem("users") || "[]");

    if (isLogin) {
      // LOGIN
      const user = users.find(
        (u) => u.email === email && u.password === password
      );

      if (user) {
        localStorage.setItem("user", JSON.stringify(user));
        setUser(user);
        navigate("/dashboard");
      } else {
        setError("Invalid email or password");
      }
    } else {
      // REGISTER
      if (users.find((u) => u.email === email)) {
        setError("User already exists");
        return;
      }

      if (password.length < 6) {
        setError("Password must be at least 6 characters");
        return;
      }

      if (password !== confirmPassword) {
        setError("Passwords do not match");
        return;
      }

      const newUser = { email, password, city: 1 };
      users.push(newUser);

      localStorage.setItem("users", JSON.stringify(users));
      localStorage.setItem("user", JSON.stringify(newUser));
      setUser(newUser);

      navigate("/dashboard");
    }
  };

  return (
    <div className="auth-bms">
      <div className="auth-bms-bg" aria-hidden="true">
        <div className="bms-glow bms-glow-left" />
        <div className="bms-glow bms-glow-right" />
        <div className="bms-strip bms-strip-top" />
        <div className="bms-strip bms-strip-bottom" />
      </div>

      <div className="auth-bms-shell">
        <div className="auth-bms-left">
          <div className="bms-brand">
            <span className="bms-tag">Movies, events, plays and more</span>
          </div>
          <h1 className="bms-hero-title">Reserve seats for the stories you love.</h1>
          <p className="bms-hero-copy">
            Discover trending movies, pick your city, and book in seconds with a clean,
            cinematic experience.
          </p>
          <div className="bms-feature-row">
            <div className="bms-feature">
              <span className="bms-feature-label">Fast Booking</span>
              <span className="bms-feature-value">One tap checkout</span>
            </div>
            <div className="bms-feature">
              <span className="bms-feature-label">Curated Picks</span>
              <span className="bms-feature-value">Trending shows</span>
            </div>
            <div className="bms-feature">
              <span className="bms-feature-label">Secure</span>
              <span className="bms-feature-value">Safe payments</span>
            </div>
          </div>
        </div>

        <div className="auth-bms-right">
          <div className="bms-card">
            <div className="bms-card-header">
              <h2>{isLogin ? "Sign In" : "Create Account"}</h2>
              <p>{isLogin ? "Welcome back" : "Join to book tickets faster"}</p>
            </div>

            {error && (
              <div className="bms-error">
                {error}
              </div>
            )}

            <form className="bms-form" onSubmit={handleSubmit}>
              <label className="bms-label">
                Email address
                <input
                  type="email"
                  name="email"
                  placeholder="name@email.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </label>

              <label className="bms-label">
                Password
                <input
                  type="password"
                  name="password"
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                />
              </label>

              {!isLogin && (
                <label className="bms-label">
                  Confirm password
                  <input
                    type="password"
                    name="confirmPassword"
                    placeholder="Confirm your password"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    required
                  />
                </label>
              )}

              <button className="bms-primary" type="submit">
                {isLogin ? "Continue" : "Create Account"}
              </button>
            </form>

            <p className="bms-switch">
              {isLogin ? "New here? " : "Already have an account? "}
              <button
                type="button"
                className="bms-link"
                onClick={() => {
                  setIsLogin(!isLogin);
                  setError("");
                  setFormData({
                    email: "",
                    password: "",
                    confirmPassword: ""
                  });
                }}
              >
                {isLogin ? "Create account" : "Sign in"}
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Auth;

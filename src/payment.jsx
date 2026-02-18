import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const Payment = () => {
  const navigate = useNavigate();
  const [pending, setPending] = useState(null);
  const [form, setForm] = useState({
    upi: ""
  });
  const [selectedApp, setSelectedApp] = useState("");

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("pendingBooking"));
    if (!data) {
      navigate("/dashboard");
      return;
    }
    setPending(data);
  }, [navigate]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handlePay = (e) => {
    e.preventDefault();

    if (!pending) return;
    if (!form.upi) {
      alert("Please enter a UPI ID.");
      return;
    }
    if (!selectedApp) {
      alert("Please select a UPI app.");
      return;
    }

    localStorage.setItem("booking", JSON.stringify(pending));
    const bookings = JSON.parse(localStorage.getItem("bookings") || "[]");
    bookings.push(pending);
    localStorage.setItem("bookings", JSON.stringify(bookings));
    localStorage.removeItem("pendingBooking");

    navigate("/confirm");
  };

  if (!pending) return null;

  return (
    <div style={{ maxWidth: "600px", margin: "0 auto" }}>
      <div className="glass-card" style={{ marginBottom: "20px" }}>
        <h2 style={{ margin: "0 0 10px 0" }}>Payment</h2>
        <p style={{ margin: 0, opacity: 0.8 }}>
          {pending.movie.title} • {pending.cinema} • {pending.date} • {pending.time}
        </p>
      </div>

      <div className="glass-card" style={{ display: "flex", gap: "16px", alignItems: "center", marginBottom: "20px" }}>
        <img
          src={pending.movie.poster}
          alt={pending.movie.title}
          style={{ width: "90px", height: "130px", objectFit: "cover", borderRadius: "10px" }}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={(e) => {
            e.target.src = "/poster-fallback.svg";
          }}
        />
        <div>
          <p style={{ margin: 0, opacity: 0.7 }}>Total Payable</p>
          <h2 style={{ margin: 0, color: "#4caf50" }}>₹ {pending.price}</h2>
          <p style={{ margin: 0, opacity: 0.7 }}>{pending.seats.length} seats selected</p>
        </div>
      </div>

      <form className="glass-card" onSubmit={handlePay} style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
        <input
          type="text"
          name="upi"
          placeholder="UPI ID (e.g., name@bank)"
          value={form.upi}
          onChange={handleChange}
          required
        />
        <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
          {["GPay", "PhonePe", "Paytm"].map((app) => (
            <button
              type="button"
              key={app}
              onClick={() => setSelectedApp(app)}
              style={{
                background: selectedApp === app ? "linear-gradient(90deg, var(--primary-color), var(--secondary-color))" : "rgba(255,255,255,0.1)",
                border: selectedApp === app ? "none" : "1px solid var(--glass-border)",
                padding: "10px 16px"
              }}
            >
              {app}
            </button>
          ))}
        </div>
        <button type="submit" style={{ padding: "14px", fontSize: "1.05rem" }}>
          Pay via UPI
        </button>
      </form>
    </div>
  );
};

export default Payment;

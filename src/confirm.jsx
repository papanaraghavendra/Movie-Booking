import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import QRCode from 'qrcode';

const Confirm = () => {
  const navigate = useNavigate();
  const booking = JSON.parse(localStorage.getItem('booking'));
  const bookingId = booking?.bookingId || `BK-${Date.now()}`;
  const [qrDataUrl, setQrDataUrl] = useState("");

  useEffect(() => {
    if (!booking) {
      navigate('/dashboard');
    }
  }, [booking, navigate]);

  useEffect(() => {
    if (!booking) return;
    const payload = {
      bookingId,
      movie: booking.movie?.title,
      cinema: booking.cinema,
      city: booking.city,
      date: booking.date,
      time: booking.time,
      seats: booking.seats,
      price: booking.price
    };
    QRCode.toDataURL(JSON.stringify(payload), { width: 220, margin: 1 })
      .then(setQrDataUrl)
      .catch(() => setQrDataUrl(""));
  }, [booking, bookingId]);

  if (!booking) return null;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '60vh' }}>
      <h2 style={{ marginBottom: '30px', color: '#4caf50', display: 'flex', alignItems: 'center', gap: '10px' }}>
        ✅ Booking Confirmed!
      </h2>
      <p style={{ marginTop: '-15px', marginBottom: '25px', opacity: 0.8 }}>
        Your ticket has been successfully booked.
      </p>

      <div className="glass-card" style={{
        maxWidth: '500px',
        width: '100%',
        padding: '0',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column'
      }}>
        {/* Ticket Header */}
        <div style={{
          background: 'linear-gradient(90deg, var(--primary-color), var(--secondary-color))',
          padding: '20px',
          display: 'flex',
          alignItems: 'center',
          gap: '16px'
        }}>
          <img
            src={booking.movie.poster}
            alt={booking.movie.title}
            style={{ width: '70px', height: '100px', objectFit: 'cover', borderRadius: '8px' }}
            referrerPolicy="no-referrer"
            loading="lazy"
            onError={(e) => {
              e.target.src = "/poster-fallback.svg";
            }}
          />
          <h3 style={{ margin: 0, fontSize: '1.5rem' }}>{booking.movie.title}</h3>
        </div>

        {/* Ticket Body */}
        <div style={{ padding: '30px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '20px' }}>
            <div>
              <span style={{ fontSize: '0.9rem', opacity: 0.6, display: 'block' }}>CINEMA</span>
              <span style={{ fontWeight: 'bold' }}>{booking.cinema}</span>
            </div>
            <div>
              <span style={{ fontSize: '0.9rem', opacity: 0.6, display: 'block' }}>LOCATION</span>
              <span style={{ fontWeight: 'bold' }}>{booking.location}</span>
            </div>
            <div>
              <span style={{ fontSize: '0.9rem', opacity: 0.6, display: 'block' }}>DATE</span>
              <span style={{ fontWeight: 'bold', fontSize: '1.1rem' }}>{booking.date}</span>
            </div>
            <div>
              <span style={{ fontSize: '0.9rem', opacity: 0.6, display: 'block' }}>TIME</span>
              <span style={{ fontWeight: 'bold', fontSize: '1.1rem', color: 'var(--secondary-color)' }}>{booking.time}</span>
            </div>
            {booking.seats && (
              <>
                <div style={{ gridColumn: 'span 2' }}>
                  <span style={{ fontSize: '0.9rem', opacity: 0.6, display: 'block' }}>SEATS</span>
                  <span style={{ fontWeight: 'bold', fontSize: '1.2rem', wordSpacing: '5px' }}>{booking.seats.join(', ')}</span>
                </div>
                <div style={{ gridColumn: 'span 2', marginTop: '10px', paddingTop: '10px', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
                  <span style={{ fontSize: '0.9rem', opacity: 0.6, display: 'inline-block', marginRight: '10px' }}>TOTAL PAID</span>
                  <span style={{ fontWeight: 'bold', fontSize: '1.5rem', color: '#4caf50' }}>₹ {booking.price}</span>
                </div>
              </>
            )}
          </div>

          <div style={{ borderTop: '2px dashed rgba(255,255,255,0.2)', paddingTop: '20px', textAlign: 'center' }}>
            <p style={{ margin: 0, fontSize: '0.8rem', opacity: 0.5 }}>BOOKING ID</p>
            <p style={{ margin: '5px 0 0', fontFamily: 'monospace', letterSpacing: '2px' }}>
              {bookingId}
            </p>
          </div>
        </div>
      </div>

      <div className="glass-card" style={{ marginTop: '20px', maxWidth: '500px', width: '100%', textAlign: 'center' }}>
        <p style={{ margin: '0 0 10px 0', opacity: 0.8 }}>Show this QR at entry</p>
        <img
          src={qrDataUrl || "/upi-qr.svg"}
          alt="Booking QR"
          style={{ width: '200px', height: '200px', borderRadius: '12px', background: '#fff' }}
        />
      </div>

      <div style={{ marginTop: '30px', display: 'flex', gap: '20px' }}>
        <button onClick={() => navigate('/dashboard')}>
          Back to Dashboard
        </button>
        <button
          onClick={() => window.print()}
          style={{ background: 'rgba(255,255,255,0.1)', border: '1px solid var(--glass-border)' }}
        >
          Print Ticket
        </button>
      </div>
    </div>
  );
};

export default Confirm;

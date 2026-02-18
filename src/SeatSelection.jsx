import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { movies, cinemas, cities, getOccupiedSeats } from './data';

const SeatSelection = () => {
    const { movieId, cinemaId, cityId, selectedDate, selectedTime } = useParams();
    const navigate = useNavigate();

    const [selectedSeats, setSelectedSeats] = useState([]);
    const [occupiedSeats, setOccupiedSeats] = useState([]);

    // Fetch movie and cinema details
    const movie = movies.find(m => m.id === Number(movieId));
    const parsedCityId = Number(cityId);
    const resolvedCityId = Number.isNaN(parsedCityId) ? 1 : parsedCityId;
    const cinema = (cinemas[resolvedCityId] || []).find(c => c.id === Number(cinemaId));
    const city = cities.find(c => c.id === resolvedCityId);

    useEffect(() => {
        // Simulate fetching occupied seats for this specific showtime
        // In a real app, this would be an API call
        setOccupiedSeats(getOccupiedSeats());
    }, []); // Run once on mount

    if (!movie || !cinema) {
        return <div>Loading or Invalid...</div>;
    }

    const toggleSeat = (seatId) => {
        if (occupiedSeats.includes(seatId)) return;

        if (selectedSeats.includes(seatId)) {
            setSelectedSeats(selectedSeats.filter(id => id !== seatId));
        } else {
            if (selectedSeats.length >= 8) {
                alert("You can only select up to 8 seats.");
                return;
            }
            setSelectedSeats([...selectedSeats, seatId]);
        }
    };

    const rows = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
    const cols = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
    const priceByTier = {
        premium: 350,
        standard: 250,
        economy: 150
    };

    const getTierByRow = (row) => {
        if (['A', 'B'].includes(row)) return 'premium';
        if (['C', 'D', 'E'].includes(row)) return 'standard';
        return 'economy';
    };

    const getSeatPrice = (seatId) => {
        const row = seatId.charAt(0);
        return priceByTier[getTierByRow(row)];
    };

    const handleConfirm = () => {
        if (selectedSeats.length === 0) {
            alert("Please select at least one seat.");
            return;
        }

        const user = JSON.parse(localStorage.getItem('user')) || {};
        const booking = {
            bookingId: `BK-${Date.now()}-${Math.random().toString(36).slice(2, 7).toUpperCase()}`,
            user: user.email || "guest",
            movie,
            city: city ? city.name : "Unknown",
            cinema: cinema.name,
            location: cinema.location,
            date: selectedDate,
            time: selectedTime,
            seats: selectedSeats,
            price: selectedSeats.reduce((sum, seatId) => sum + getSeatPrice(seatId), 0),
            timestamp: new Date().toISOString()
        };

        // Save pending booking for payment step
        localStorage.setItem('pendingBooking', JSON.stringify(booking));

        navigate('/payment');
    };

    return (
            <div style={{ maxWidth: '900px', margin: '0 auto', paddingBottom: '60px' }}>
            <button
                onClick={() => navigate(-1)}
                style={{ background: 'transparent', border: '1px solid var(--glass-border)', marginBottom: '20px' }}
            >
                ← Back
            </button>

            <div className="glass-card" style={{ marginBottom: '20px', display: 'flex', gap: '16px', alignItems: 'center' }}>
                <img
                    src={movie.poster}
                    alt={movie.title}
                    style={{ width: '90px', height: '130px', objectFit: 'cover', borderRadius: '10px' }}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    onError={(e) => {
                        e.target.src = "/poster-fallback.svg";
                    }}
                />
                <div style={{ textAlign: 'left' }}>
                    <h2 style={{ margin: '0' }}>{movie.title}</h2>
                    <p style={{ margin: '5px 0 0', opacity: 0.8 }}>
                        {cinema.name} | {selectedDate} | <span style={{ color: 'var(--secondary-color)', fontWeight: 'bold' }}>{selectedTime}</span>
                    </p>
                </div>
            </div>

            <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '30px' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '18px', width: '100%' }}>
                    {[
                        { label: `Premium (₹${priceByTier.premium})`, tier: 'premium', rows: ['A', 'B'], color: '#ffb347' },
                        { label: `Standard (₹${priceByTier.standard})`, tier: 'standard', rows: ['C', 'D', 'E'], color: 'var(--secondary-color)' },
                        { label: `Economy (₹${priceByTier.economy})`, tier: 'economy', rows: ['F', 'G', 'H'], color: '#7dd3fc' }
                    ].map(section => (
                        <div key={section.tier} className="glass-card" style={{ padding: '16px', background: 'rgba(255,255,255,0.05)' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
                                <div style={{ width: '12px', height: '12px', borderRadius: '3px', background: section.color, boxShadow: '0 4px 12px rgba(0,0,0,0.25)' }} />
                                <strong>{section.label}</strong>
                            </div>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                                {section.rows.map(row => (
                                    <div key={row} style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
                                        {cols.map(col => {
                                            const seatId = `${row}${col}`;
                                            const isOccupied = occupiedSeats.includes(seatId);
                                            const isSelected = selectedSeats.includes(seatId);

                                            let bg = 'rgba(255, 255, 255, 0.08)';
                                            let border = '1px solid var(--glass-border)';
                                            let cursor = 'pointer';
                                            let boxShadow = 'none';
                                            let transform = 'scale(1)';
                                            let animation = 'none';

                                            if (isOccupied) {
                                                bg = 'rgba(120, 120, 120, 0.45)';
                                                cursor = 'not-allowed';
                                            } else if (isSelected) {
                                                if (section.tier === 'premium') {
                                                    bg = '#ffb347';
                                                    animation = 'premiumPulse 1.2s ease-in-out infinite';
                                                    boxShadow = '0 8px 18px rgba(255, 179, 71, 0.45)';
                                                } else if (section.tier === 'standard') {
                                                    bg = 'var(--secondary-color)';
                                                    animation = 'standardGlow 1.6s ease-in-out infinite';
                                                    boxShadow = '0 6px 16px rgba(146, 254, 157, 0.35)';
                                                } else {
                                                    bg = '#7dd3fc';
                                                    animation = 'economyWave 1.8s ease-in-out infinite';
                                                    boxShadow = '0 6px 16px rgba(125, 211, 252, 0.35)';
                                                }
                                                border = 'none';
                                                transform = 'scale(1.08)';
                                            }

                                            return (
                                                <div
                                                    key={seatId}
                                                    onClick={() => toggleSeat(seatId)}
                                                    style={{
                                                        width: '34px', height: '34px',
                                                        borderRadius: '8px',
                                                        background: bg,
                                                        border: border,
                                                        cursor: cursor,
                                                        boxShadow: boxShadow,
                                                        transform: transform,
                                                        animation: animation,
                                                        transition: 'transform 0.15s ease, box-shadow 0.2s ease, background 0.2s ease',
                                                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                                                        fontSize: '0.65rem', userSelect: 'none',
                                                        backgroundImage: isSelected ? `url(${movie.poster})` : 'none',
                                                        backgroundSize: isSelected ? 'contain' : 'cover',
                                                        backgroundPosition: 'center',
                                                        backgroundRepeat: 'no-repeat',
                                                        backgroundColor: isSelected ? 'rgba(0,0,0,0.5)' : 'transparent',
                                                        color: isSelected ? 'transparent' : 'inherit'
                                                    }}
                                                    title={isOccupied ? "Occupied" : `Seat ${seatId}`}
                                                >
                                                    {seatId}
                                                </div>
                                            );
                                        })}
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>

                <div style={{
                    width: '80%', height: '8px', background: 'rgba(255, 255, 255, 0.3)',
                    marginTop: '25px', marginBottom: '10px', borderRadius: '4px',
                    boxShadow: '0 0 15px rgba(255, 255, 255, 0.5)'
                }} />
                <p style={{ marginTop: 0, marginBottom: '10px', fontSize: '0.8rem', opacity: 0.6 }}>SCREEN THIS WAY</p>

                <style>{`
                  @keyframes premiumPulse {
                    0%, 100% { transform: scale(1.06); box-shadow: 0 8px 18px rgba(255,179,71,0.35); }
                    50% { transform: scale(1.12); box-shadow: 0 10px 24px rgba(255,179,71,0.55); }
                  }
                  @keyframes standardGlow {
                    0%, 100% { box-shadow: 0 6px 16px rgba(146,254,157,0.25); }
                    50% { box-shadow: 0 10px 22px rgba(146,254,157,0.5); }
                  }
                  @keyframes economyWave {
                    0%, 100% { box-shadow: 0 6px 16px rgba(125,211,252,0.25); }
                    50% { box-shadow: 0 10px 22px rgba(125,211,252,0.5); }
                  }
                `}</style>

                <div style={{ display: 'flex', gap: '20px', marginTop: '30px', fontSize: '0.9rem', flexWrap: 'wrap', justifyContent: 'center' }}>
                    <div style={{ display: 'flex', gap: '5px', alignItems: 'center' }}>
                        <div style={{ width: '15px', height: '15px', background: 'rgba(255,255,255,0.1)', border: '1px solid var(--glass-border)', borderRadius: '3px' }}></div>
                        <span>Available</span>
                    </div>
                    <div style={{ display: 'flex', gap: '5px', alignItems: 'center' }}>
                        <div style={{ width: '15px', height: '15px', background: '#ffb347', borderRadius: '3px', boxShadow: '0 3px 10px rgba(255,179,71,0.35)' }}></div>
                        <span>Premium (₹{priceByTier.premium})</span>
                    </div>
                    <div style={{ display: 'flex', gap: '5px', alignItems: 'center' }}>
                        <div style={{ width: '15px', height: '15px', background: 'var(--secondary-color)', borderRadius: '3px', boxShadow: '0 3px 10px rgba(146, 254, 157, 0.35)' }}></div>
                        <span>Standard (₹{priceByTier.standard})</span>
                    </div>
                    <div style={{ display: 'flex', gap: '5px', alignItems: 'center' }}>
                        <div style={{ width: '15px', height: '15px', background: '#7dd3fc', borderRadius: '3px', boxShadow: '0 3px 10px rgba(125, 211, 252, 0.35)' }}></div>
                        <span>Economy (₹{priceByTier.economy})</span>
                    </div>
                    <div style={{ display: 'flex', gap: '5px', alignItems: 'center' }}>
                        <div style={{ width: '15px', height: '15px', background: 'rgba(100,100,100,0.5)', borderRadius: '3px' }}></div>
                        <span>Occupied</span>
                    </div>
                </div>
            </div>

            {selectedSeats.length > 0 && (
                <div className="glass-card" style={{ marginTop: '20px', display: 'flex', gap: '16px', justifyContent: 'space-between', alignItems: 'center', padding: '15px 25px' }}>
                    <div style={{ display: 'flex', gap: '14px', alignItems: 'center' }}>
                        <img
                            src={movie.poster}
                            alt={movie.title}
                            style={{ width: '60px', height: '88px', objectFit: 'cover', borderRadius: '8px' }}
                            referrerPolicy="no-referrer"
                            loading="lazy"
                            onError={(e) => {
                                e.target.src = "/poster-fallback.svg";
                            }}
                        />
                        <div>
                            <p style={{ margin: 0, fontSize: '0.9rem', opacity: 0.7 }}>Total Price</p>
                            <h2 style={{ margin: 0, color: '#4caf50' }}>₹ {selectedSeats.reduce((sum, seatId) => sum + getSeatPrice(seatId), 0)}</h2>
                            <p style={{ margin: 0, fontSize: '0.8rem' }}>{selectedSeats.length} seats selected</p>
                        </div>
                    </div>
                    <button
                        onClick={handleConfirm}
                        style={{ padding: '12px 30px', fontSize: '1.1rem' }}
                    >
                        Confirm Booking
                    </button>
                </div>
            )}
        </div>
    );
};

export default SeatSelection;

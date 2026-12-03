
import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

function SeatSelection() {

    const location = useLocation();
    const navigate = useNavigate();

    const booking = location.state;

    const [selectedSeats, setSelectedSeats] = useState([]);
    const [travelDate, setTravelDate] = useState(booking?.date || '');
    const [requestedSeats, setRequestedSeats] = useState(Number(booking?.seats) || 1);
    const [reservedSeats, setReservedSeats] = useState([]);

    const bus = booking?.bus;

    useEffect(() => {
        if (!bus?.id || !travelDate) {
            setReservedSeats([]);
            return;
        }

        let cancelled = false;

        fetch(`http://localhost:3500/reserved-seats?busId=${bus.id}&travelDate=${encodeURIComponent(travelDate)}`)
            .then((res) => {
                if (!res.ok) {
                    throw new Error('Failed to fetch reserved seats');
                }
                return res.json();
            })
            .then((data) => {
                if (cancelled) return;
                const fetchedSeats = (data.bookedSeats || []).map(Number);
                setReservedSeats(fetchedSeats);
                setSelectedSeats((prev) => prev.filter((s) => !fetchedSeats.includes(s)));
            })
            .catch((err) => {
                if (!cancelled) {
                    console.error(err);
                }
            });

        return () => {
            cancelled = true;
        };
    }, [bus?.id, travelDate]);

    if (!booking || !bus) {
        return <h2>No bus selected</h2>;
    }

    const bookedSeats = Array.from(
        new Set([...(bus.bookedSeats || []).map(Number), ...reservedSeats])
    );
    const totalSeats = Number(bus.totalSeats) || 40;

    const toggleSeat = (seat) => {

        if (bookedSeats.includes(seat)) return;

        setSelectedSeats(currentSeats => {

            if (currentSeats.includes(seat)) {
                return currentSeats.filter(s => s !== seat);
            }

            if (currentSeats.length >= requestedSeats) {
                return currentSeats;
            }

            return [...currentSeats, seat];
        });
    };

    const totalAmount = selectedSeats.length * Number(bus.price);

    const handleContinue = () => {

        if (!travelDate) {
            alert('Please select a travel date');
            return;
        }

        if (!requestedSeats || requestedSeats < 1) {
            alert('Please select at least 1 seat');
            return;
        }

        if (selectedSeats.length !== requestedSeats) {
            alert(`Please select exactly ${requestedSeats} seats`);
            return;
        }

        navigate('/payment', {
            state: {
                    bus,
                    selectedSeats,
                    travelDate
}
        });
    };

    return (
        <div>
            <h2>Select Seats</h2>

            {!booking.date && (
                <div>
                    <label htmlFor="travel-date">Date:</label>
                    <input
                        id="travel-date"
                        type="date"
                        value={travelDate}
                        onChange={(e) => setTravelDate(e.target.value)}
                        required
                    />
                </div>
            )}

            {!booking.seats && (
                <div>
                    <label htmlFor="seat-count">Number of Seats:</label>
                    <input
                        id="seat-count"
                        type="number"
                        min="1"
                        max={totalSeats}
                        value={requestedSeats}
                        onChange={(e) => {
                            const count = Number(e.target.value);
                            setRequestedSeats(count);
                            if (count > 0) {
                                setSelectedSeats((prev) => prev.slice(0, count));
                            }
                        }}
                        required
                    />
                </div>
            )}

            {Array.from({ length: totalSeats }, (_, i) => {
                const seat = i + 1;

                return (
                    <button
                        key={seat}
                        disabled={bookedSeats.includes(seat) || selectedSeats.includes(seat)}
                        onClick={() => toggleSeat(seat)}
                    >
                        {seat} - {
                            bookedSeats.includes(seat)
                                ? 'Booked'
                                : selectedSeats.includes(seat)
                                ? 'Selected'
                                : 'Available'
                        }
                    </button>
                );
            })}

            <h3>Selected Seats: {selectedSeats.join(', ')}</h3>

            <h3>Seats Selected: {selectedSeats.length}/{requestedSeats}</h3>

            <h3>Total Amount: ₹{totalAmount}</h3>

            <button
               disabled={selectedSeats.length !== requestedSeats}
                onClick={handleContinue}
            >
                Continue to Payment
            </button>
        </div>
    );
}

export default SeatSelection;

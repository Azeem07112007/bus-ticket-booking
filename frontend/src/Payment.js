
import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

function Payment() {

    const location = useLocation();
    const navigate = useNavigate();

    const booking = location.state;

    const [paymentMethod, setPaymentMethod] = useState('');
    const [loading, setLoading] = useState(false);

    if (!booking?.bus || !booking?.selectedSeats) {
        return <h2>No booking details found</h2>;
    }

    const { bus, selectedSeats, travelDate } = booking;

    const totalAmount = Number(bus.price) * selectedSeats.length;

    const handlePayment = async (e) => {

        e.preventDefault();

        if (!paymentMethod) {
            alert('Select a payment method');
            return;
        }

        setLoading(true);

        try {

            const response = await fetch(
                'http://localhost:3500/bookings',
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({
                        bus,
                        travelDate,
                        selectedSeats,
                        paymentMethod
                    })
                }
            );

            const contentType = response.headers.get('content-type') || '';

            if (!contentType.toLowerCase().includes('application/json')) {
                if (response.status === 404) {
                    throw new Error(
                        "Booking API not found. Restart the backend from this project's backend folder."
                    );
                }

                throw new Error(
                    `Booking API returned an unexpected response (HTTP ${response.status}).`
                );
            }

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || `Booking failed (HTTP ${response.status}).`);
            }

            alert('Booking saved successfully!');

            navigate('/');

        } catch (error) {

            alert(error.message);

        } finally {
            setLoading(false);
        }
    };

    return (
        <div>

            <h2>Payment</h2>

            <p>Bus: {bus.name}</p>
            <p>From: {bus.from}</p>
            <p>To: {bus.to}</p>
            <p>Date: {travelDate}</p>

            <p>Seats: {selectedSeats.join(', ')}</p>

            <h3>Total Amount: ₹{totalAmount}</h3>

            <form onSubmit={handlePayment}>

                <select
                    value={paymentMethod}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    required
                >
                    <option value="">Select Payment Method</option>
                    <option value="UPI">UPI</option>
                    <option value="Credit Card">Credit Card</option>
                    <option value="Debit Card">Debit Card</option>
                    <option value="Net Banking">Net Banking</option>
                    <option value="Cash">Cash</option>
                </select>

                <button type="submit" disabled={loading}>
                    {loading ? 'Saving...' : 'Confirm Booking'}
                </button>

            </form>

        </div>
    );
}

export default Payment;

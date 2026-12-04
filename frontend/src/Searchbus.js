import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const Searchbus = () => {
  const [buses, setBuses] = useState([]);
  const [selectedDate, setSelectedDate] = useState("");
  const [reservedSeatsByBus, setReservedSeatsByBus] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    fetch("http://localhost:3500/getbus")
      .then((res) => {
        if (!res.ok) {
          throw new Error("Failed to fetch buses");
        }
        return res.json();
      })
      .then((busData) => {
        if (!cancelled) {
          setBuses(Array.isArray(busData) ? busData : []);
          setLoading(false);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          console.error(err);
          setError("Could not load buses from the server.");
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!selectedDate) {
      setReservedSeatsByBus({});
      return;
    }

    let cancelled = false;

    fetch("http://localhost:3500/bookings")
      .then((res) => {
        if (!res.ok) {
          throw new Error("Failed to fetch bookings");
        }
        return res.json();
      })
      .then((bookings) => {
        if (cancelled) return;

        const seatsByBus = {};
        (Array.isArray(bookings) ? bookings : []).forEach((booking) => {
          if (booking.travelDate !== selectedDate) return;
          if (!seatsByBus[booking.busId]) {
            seatsByBus[booking.busId] = [];
          }
          seatsByBus[booking.busId].push(...(booking.selectedSeats || []));
        });

        setReservedSeatsByBus(seatsByBus);
      })
      .catch((err) => {
        if (!cancelled) {
          console.error(err);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [selectedDate]);

  return (
    <div className="search-buses">
      <h1>All Available Buses</h1>
      <p>Select a date and bus to continue with the booking process.</p>

      <div>
        <label htmlFor="search-date">Date:</label>
        <input
          id="search-date"
          type="date"
          value={selectedDate}
          onChange={(e) => setSelectedDate(e.target.value)}
        />
      </div>

      {!selectedDate ? (
        <p>Please select a date to view available buses.</p>
      ) : (
        <>
          {loading && <p>Loading buses...</p>}
          {error && <p>{error}</p>}
          {!loading && !error && buses.length === 0 && <p>No buses available.</p>}

          {buses.map((bus) => {
            const busKey = bus.id ?? bus._id;
            const totalBooked = new Set([
              ...(bus.bookedSeats || []).map(Number),
              ...(reservedSeatsByBus[bus.id] || []).map(Number),
            ]).size;
            const availableSeats = Math.max(0, bus.totalSeats - totalBooked);

            return (
              <div key={busKey} className="bus-card">
                <p><strong>{bus.name}</strong></p>
                <p>
                  Bus ID: {busKey}
                </p>
                <p>
                  Route: {bus.from} to {bus.to}
                </p>
                <p>
                  Departure: {bus.time}
                </p>
                <p>
                  Available Seats: {availableSeats}
                </p>

                <Link
                  className="book-bus-link"
                  to="/seat-selection"
                  state={{ bus, date: selectedDate }}
                >
                  Book Bus
                </Link>
              </div>
            );
          })}
        </>
      )}
    </div>
  );
};

export default Searchbus;
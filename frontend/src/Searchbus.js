import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const Searchbus = () => {
  const [buses, setBuses] = useState([]);
  const [reservedSeatsByBus, setReservedSeatsByBus] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    Promise.all([
      fetch("http://localhost:3500/getbus").then((res) => {
        if (!res.ok) {
          throw new Error("Failed to fetch buses");
        }
        return res.json();
      }),
      fetch("http://localhost:3500/reserved-seats")
        .then((res) => {
          if (!res.ok) {
            throw new Error("Failed to fetch reserved seats");
          }
          return res.json();
        })
        .catch((err) => {
          console.error(err);
          return { reservedSeatsByBus: {} };
        }),
    ])
      .then(([busData, reservedData]) => {
        if (!cancelled) {
          setBuses(Array.isArray(busData) ? busData : []);
          setReservedSeatsByBus(reservedData.reservedSeatsByBus || {});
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

  return (
    <div className="search-buses">
      <h1>All Available Buses</h1>
      <p>Select a bus to continue with the booking process.</p>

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
              state={{ bus }}
            >
              Book Bus
            </Link>
          </div>
        );
      })}
    </div>
  );
};

export default Searchbus;
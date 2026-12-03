import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'


const Bookbus = () => {
    const navigate = useNavigate()
    const [from, setFrom] = useState('')
    const [to, setTo] = useState('')
    const [date, setDate] = useState('')
    const [seats, setSeats] = useState(1)

    const handleSubmit = (event) => {
        event.preventDefault()

        if (from === to) {
            alert('From and To locations cannot be the same.')
            return
        }

        navigate('/filtered-buses', {
            state: {
                from,
                to,
                date,
                seats
            }
        })
    }

    return (
        <div>
            <h1>Book Bus</h1>
            <p>Fill in the details to book your bus.</p>
            <form onSubmit={handleSubmit}>
            <label htmlFor="from-location">From:</label>
            <select
                id="from-location"
                value={from}
                onChange={(event) => setFrom(event.target.value)}
                required
            >
                <option value="">Select a location</option>
                <option value="Coimbatore">Coimbatore</option>
                <option value="Pollachi">Pollachi</option>
                <option value="Chennai">Chennai</option>
                <option value="Madurai">Madurai</option>
                <option value="Salem">Salem</option>
            </select>

            <br />

            <label htmlFor="to-location">To:</label>
            <select
                id="to-location"
                value={to}
                onChange={(event) => setTo(event.target.value)}
                required
            >
                <option value="">Select a location</option>
                <option value="Coimbatore">Coimbatore</option>
                <option value="Pollachi">Pollachi</option>
                <option value="Chennai">Chennai</option>
                <option value="Madurai">Madurai</option>
                <option value="Salem">Salem</option>
            </select>

            <br />
            
            <br />
            <label htmlFor="travel-date">Date:</label>
            <input
                id="travel-date"
                type="date"
                value={date}
                onChange={(event) => setDate(event.target.value)}
                required
            />
            <br />    
            
            <label htmlFor="seat-count">Number of Seats:</label>
            <input
                id="seat-count"
                type="number"
                min="1"
                max="40"
                value={seats}
                onChange={(event) => setSeats(Number(event.target.value))}
                required
            />
            <br />
            <button type="submit">Search Buses</button>
        </form>
    </div>
  )
}

export default Bookbus
import React, { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'

const FilteredBuses = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const filters = location.state
  const [matchingBuses, setMatchingBuses] = useState([])
  const [loading, setLoading] = useState(Boolean(filters))
  const [error, setError] = useState('')

  const from = filters?.from
  const to = filters?.to
  const date = filters?.date
  const seats = filters?.seats

  useEffect(() => {
    if (!from || !to) {
      setLoading(false)
      return
    }

    let cancelled = false
    setLoading(true)
    setError('')

    fetch(
      `http://localhost:3500/getbus?from=${encodeURIComponent(from)}&to=${encodeURIComponent(to)}`
    )
      .then((res) => {
        if (!res.ok) {
          throw new Error('Failed to fetch filtered buses')
        }
        return res.json()
      })
      .then((data) => {
        if (!cancelled) {
          setMatchingBuses(Array.isArray(data) ? data : [])
          setLoading(false)
        }
      })
      .catch((err) => {
        if (!cancelled) {
          console.error(err)
          setError('Could not load buses from the server.')
          setLoading(false)
        }
      })

    return () => {
      cancelled = true
    }
  }, [from, to])

  if (!filters) {
    return (
      <div className="search-buses">
        <h1>Filtered Buses</h1>
        <p>No Buses Available</p>
        
      </div>
    )
  }

  return (
    <div className="search-buses">
      <h1>Filtered Buses</h1>
      <p><strong>Route:</strong> {from} to {to}</p>

      {loading && <p>Loading buses...</p>}
      {error && <p>{error}</p>}

      {!loading && !error && matchingBuses.length === 0 ? (
        <p>No buses are available for these details.</p>
      ) : (
        matchingBuses.map((bus) => (
          <article className="bus-card" key={bus.id ?? bus._id}>
            <h2>{bus.name}</h2>
            <p><strong>Departure:</strong> {bus.time}</p>
            <button
              type="button"
              onClick={() =>
                navigate('/seat-selection', {
                  state: { bus, from, to, date, seats }
                })
              }
            >
              Select Seats
            </button>
          </article>
        ))
      )}

      <Link className="book-bus-link" to="/bookbus">Change Search</Link>
    </div>
  )
}

export default FilteredBuses
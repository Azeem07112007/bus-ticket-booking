import React from 'react'
import { Route, Routes, useNavigate } from 'react-router-dom'
import Bookbus from './Bookbus'
import Searchbus from './Searchbus'

const Home = () => {
    const navigate = useNavigate()

    return (
        <div>
            <button onClick={() => navigate('/bookbus')}>Book Bus</button>

            <button onClick={() => navigate('/searchbus')}>View Available Buses</button>

            <Routes>
                <Route path="/bookbus" element={<Bookbus />} />
                <Route path="/searchbus" element={<Searchbus />} />
            </Routes>
        </div>
    )
}

export default Home;
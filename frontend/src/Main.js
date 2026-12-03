import React from 'react'
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Home from "./Home";
import Bookbus from "./Bookbus";
import Searchbus from "./Searchbus";
import FilteredBuses from "./FilteredBuses";
import SeatSelection from "./SeatSelection";
import Payment from "./Payment";
import Register from "./Register";
import Login from "./Login";
import { useNavigate } from "react-router-dom";

const Main = () => {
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

export default Main
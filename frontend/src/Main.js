import React from 'react'
import { Outlet, useNavigate } from "react-router-dom";

const Main = () => {
    const navigate = useNavigate()
  return (
    <div>
            <button onClick={() => navigate('/bookbus')}>Book Bus</button>

            <button onClick={() => navigate('/searchbus')}>View Available Buses</button>

            <Outlet />
        </div>
  )
}

export default Main

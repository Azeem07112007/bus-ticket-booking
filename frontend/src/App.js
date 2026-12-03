import { useState } from "react";
import { BrowserRouter, Routes, Route, Link, useNavigate } from "react-router-dom";
import Register from "./Register";
import Login from "./Login";
import Main from "./Main";
import Home from "./Home";
import Bookbus from "./Bookbus";
import Searchbus from "./Searchbus";
import FilteredBuses from "./FilteredBuses";
import SeatSelection from "./SeatSelection";
import Payment from "./Payment";

function Navigation({ isLoggedIn, onLogout }) {
  const navigate = useNavigate();

  return (
    <nav
      style={{
        padding: "20px",
        background: "#263c63",
        display: "flex",
        gap: "25px"
      }}
    >
      {isLoggedIn ? (
        <button
          type="button"
          style={{
            color: "white",
            background: "transparent",
            border: "none",
            cursor: "pointer",
            font: "inherit",
            margin: 0,
            padding: 0
          }}
          onClick={() => {
            onLogout();
            navigate("/login");
          }}
        >
          Logout
        </button>
      ) : (
        <>
            <Link to="/register" style={{ color: "white" }}>
              Register
            </Link>
            <Link to="/login" style={{ color: "white" }}>
              Login
            </Link>
        </>
      )}
    </nav>
  );
}

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(
    () => localStorage.getItem("isLoggedIn") === "true"
  );

  const handleLogin = () => {
    localStorage.setItem("isLoggedIn", "true");
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    setIsLoggedIn(false);
  };

  return (
    <BrowserRouter>
      <h1>Bus Booking System</h1>

      <Navigation isLoggedIn={isLoggedIn} onLogout={handleLogout} />

      <Routes>
        <Route path="/" element={<Register />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login onLogin={handleLogin} />} />
        <Route element={<Main />}>
          <Route path="/main" element={null} />
          <Route path="/bookbus" element={<Bookbus />} />
          <Route path="/searchbus" element={<Searchbus />} />
        </Route>
        <Route path="/home" element={<Home />} />
        <Route path="/filtered-buses" element={<FilteredBuses />} />
        <Route path="/seat-selection" element={<SeatSelection />} />
        <Route path="/payment" element={<Payment />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
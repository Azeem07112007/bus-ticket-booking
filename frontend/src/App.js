import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import Register from "./Register";
import Login from "./Login";
import Main from "./Main";
import Home from "./Home";
import Bookbus from "./Bookbus";
import Searchbus from "./Searchbus";
import FilteredBuses from "./FilteredBuses";
import SeatSelection from "./SeatSelection";
import Payment from "./Payment";

function App() {
  return (

        <div> 

                <Link to="/register">
                   
                    Register
                </Link>

                <Link to="/login">
                    
                    Login
                </Link>


            <Routes>

                <Route
                    path="/"
                    element={<Register />}
                />

                <Route
                    path="/register"
                    element={<Register />}
                />

                <Route
                    path="/login"
                    element={<Login />}
                />

                 <Route
                    path="/main"
                    element={<Main />}
                />
                
              <Route path="/home" element={<Home />} />
              <Route path="/bookbus" element={<Bookbus />} />
              <Route path="/searchbus" element={<Searchbus />} />
              <Route path="/filtered-buses" element={<FilteredBuses />} />
              <Route path="/seat-selection" element={<SeatSelection />} />
              <Route path="/payment" element={<Payment />} />
      

            </Routes>

        </div>

  );
}

export default App;
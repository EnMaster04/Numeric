import React from "react";
import { BrowserRouter as Router, Routes, Route, useNavigate } from "react-router-dom";
import Bisection from "./components/Bisection.jsx";
import Falseposition from "./components/Falseposition.jsx";
import Onepoint from "./components/Onepoint.jsx";
import NewtonRaphson from "./components/NewtonRaphson.jsx";
import Secant from "./components/Secant.jsx";
import Cramer from "./components/Cramer.jsx";
import Elimination from "./components/Elimination.jsx";
import Jordan from "./components/Jordan.jsx";
import Injversion from "./components/Injversion.jsx";
import "./Styles/App.css";


function Home() {
  const navigate = useNavigate();

  const handleSelect = (e) => {
    const value = e.target.value;
    if (value !== "home") {
      navigate(`/${value}`);
    }
  };

  return (
    <div className="home-container">
      <h1>Numeric Project</h1>
      <h3>6704062612316</h3>
      <h3>นายกฤษณพงศ์ แก้วฝั้น</h3>

      <label>
        เลือกวิธีการ:
        <select onChange={handleSelect} defaultValue="home" className="select-box">
          <option value="home" disabled>-- Select Method --</option>
          <option value="bisection">Bisection Method</option>
          <option value="falseposition">Falseposition Method</option>
          <option value="onepoint">One-Point Method</option>
          <option value="newtonraphson">Newton-Raphson Method</option>
          <option value="secant">Secant Method</option>
          <option value="cramer">Cramer Method </option>
          <option value="injversion">Injversion Method </option>
        </select>
      </label>
    </div>
  );
}

function App() {
  return (
    <Router>
      <div className="app-container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/bisection" element={<Bisection goBack={() => window.history.back()} />} />
          <Route path="/falseposition" element={<Falseposition goBack={() => window.history.back()} />} />
          <Route path="/onepoint" element={<Onepoint goBack={() => window.history.back()} />} />
          <Route path="/newtonraphson" element={<NewtonRaphson goBack={() => window.history.back()} />} />
          <Route path="/secant" element={<Secant goBack={() => window.history.back()} />} />
          <Route path="/cramer" element={<Cramer goBack={() => window.history.back()} />} />
          <Route path="/injversion" element={<Injversion goBack={() => window.history.back()} />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
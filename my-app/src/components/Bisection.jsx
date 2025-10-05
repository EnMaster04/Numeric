import React, { useState , useEffect} from "react";
import { evaluate } from "mathjs";
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from "recharts";
import "../Styles/Bisection.css";

function Bisection({ goBack }) {
  const [xl, setXl] = useState("1");
  const [xr, setXr] = useState("10");
  const [equation, setEquation] = useState("x^2-7");
  const [iterations, setIterations] = useState([]);
  const [finalResult, setFinalResult] = useState({
    result: "NaN",
    error: "NaN",
    iterations : 0,
  });

  const f = (x) => {
    try {
      const fixedEquation = equation.replace(/\*\*/g, "^");
      return evaluate(fixedEquation, { x });
    } catch {
      return NaN;
    }
  };

  const calculate = () => {
    let xlNum = parseFloat(xl);
    let xrNum = parseFloat(xr);
    let xm, fxl, fxr, fxm;
    let iterData = [];
    let error = 1;
    let i = 0;

    while (error > 0.000001 && i < 1000) {
      xm = (xlNum + xrNum) / 2;
      fxl = f(xlNum);
      fxr = f(xrNum);
      fxm = f(xm);

      if (fxm * fxr < 0) {
        error = Math.abs((xm - xlNum) / xm);
        xlNum = xm;
      } else {
        error = Math.abs((xm - xrNum) / xm);
        xrNum = xm;
      }

      iterData.push({
        iteration: i + 1,
        xl: xlNum,
        xr: xrNum,
        xm: xm,
        error: error,
      });

      i++;
    }

    setIterations(iterData);
    setFinalResult({
      result : xm.toFixed(6),
      error : error.toFixed(7),
      iterations : i,
    });
  };

  useEffect(() => {//รันทันทีตอนเปิดหน้า
    calculate();
  }, []);

  return (
    <div className="bisection-page">
      {/* Input Section */}
      <div className="input-section">
        <h2>Bisection Method</h2>
        <label> 
          XL: 
          <input value={xl} onChange={(e) => setXl(e.target.value)} />
        </label>
        <label>
          XR:
          <input value={xr} onChange={(e) => setXr(e.target.value)} />
        </label>
        <label>
          Equation (use x):
          <input value={equation} onChange={(e) => setEquation(e.target.value)} />
        </label>
        <div className="btn-group">
          <button onClick={calculate} className="main-btn">Calculate</button>
          <button onClick={goBack} className="back-btn">Back</button>
        </div>
      </div>

      {/* Output Section */}
      <div className="output-section">
        <h3>Results</h3>
        <p>Final Root = {finalResult.result}</p>
        <p>Iterations = {finalResult.iterations}</p>
        <p>Final Error = {finalResult.error}</p>
      </div>

      {/* Table + Graph Section*/}
      <div className="bottom-section">
        {/* Table */}
        <div className="table-container">
          <h3>Iteration Table</h3>
          <table>
            <thead>
              <tr>
                <th>Iteration</th>
                <th>XL</th>
                <th>XR</th>
                <th>XM</th>
                <th>Error</th>
              </tr>
            </thead>
            <tbody>
              {iterations.map((row, idx) => (
                <tr key={idx}>
                  <td>{row.iteration}</td>
                  <td>{row.xl.toFixed(4)}</td>
                  <td>{row.xr.toFixed(4)}</td>
                  <td>{row.xm.toFixed(4)}</td>
                  <td>{row.error.toFixed(7)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Graph */}
        <div className="graph-container">
          <h3>Graph</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={iterations.slice(-20)}>
              <CartesianGrid stroke="#ccc" />
              <XAxis dataKey="iteration" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="xm" stroke="#8884d8" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

export default Bisection;
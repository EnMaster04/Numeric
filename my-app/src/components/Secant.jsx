// components/Secant.jsx
import React, { useState , useEffect } from "react";
import { evaluate } from "mathjs";
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from "recharts";
import "../Styles/Secant.css";

function Secant({ goBack }) {
  const [x0, setX0] = useState("2");
  const [x1, setX1] = useState("3");
  const [equation, setEquation] = useState("x^2-7");
  const [iterations, setIterations] = useState([]);
  const [finalResult, setFinalResult] = useState({
    result: "NaN",
    error: "NaN",
    iterations: 0,
  });

  // ฟังก์ชันประเมิน f(x)
  const f = (x) => {
    try {
      // แปลง ** -> ^ (ถ้าผู้ใช้พิมพ์ **) และแปลง ln -> log (mathjs)
      let expr = equation.replace(/\*\*/g, "^").replace(/\bln\b/g, "log");
      // trim
      expr = expr.trim();
      return evaluate(expr, { x });
    } catch (err) {
      // ถ้าพลาด ให้คืน NaN
      return NaN;
    }
  };

  const calculate = () => {
    const xOldInit = parseFloat(x0);
    const xNowInit = parseFloat(x1);

    let xOld = xOldInit;
    let xNow = xNowInit;
    let xNew = xNow;
    let error = Number.POSITIVE_INFINITY;
    let i = 0;
    const iterData = [];

    while (error > 1e-6 && i < 1000) {
      const fOld = f(xOld);
      const fNow = f(xNow);

      const denom = (fNow - fOld);
      if (Math.abs(denom) < 1e-14) {
        console.warn("Denominator (fNow - fOld) is too small, stopping to avoid division by zero.");
        break;
      }

      // สูตร Secant
      xNew = xNow - fNow * (xNow - xOld) / denom;//xNew = xNow - fNow * (xNow - xOld) / (fNow - fOld);

      // ถ้า xNew เป็น 0 ให้ใช้การวัด error แบบ absolute
      if (Math.abs(xNew) > 1e-14) {
        error = Math.abs((xNew - xNow) / xNew);
      } else {
        error = Math.abs(xNew - xNow);
      }

      iterData.push({
        iteration: i + 1,
        xNew,
        error,
      });

      // update
      xOld = xNow;
      xNow = xNew;
      i++;
    }

    setIterations(iterData);
    setFinalResult({
      result: isFinite(xNew) ? xNew.toFixed(6) : "NaN",
      error: isFinite(error) ? error.toFixed(7) : "NaN",
      iterations: i,
    });
  };

  useEffect(() => {//รันทันทีตอนเปิดหน้า
    calculate();
  }, []);

  return (
    <div className="secant-page">
      {/* Input Section */}
      <div className="input-section">
        <h2>Secant Method</h2>
        <label>
          X₀:
          <input value={x0} onChange={(e) => setX0(e.target.value)} />
        </label>
        <label>
          X₁:
          <input value={x1} onChange={(e) => setX1(e.target.value)} />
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

      {/* Table + Graph Section */}
      <div className="bottom-section">
        {/* Table */}
        <div className="table-container">
          <h3>Iteration Table</h3>
          <table>
            <thead>
              <tr>
                <th>Iteration (n)</th>
                <th>x(n+1)</th>
                <th>Error</th>
              </tr>
            </thead>
            <tbody>
              {iterations.map((row, idx) => (
                <tr key={idx}>
                  <td>{row.iteration}</td>
                  <td>{row.xNew.toFixed(4)}</td>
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
              <Line type="monotone" dataKey="xNew" stroke="#ff7f50" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

export default Secant;

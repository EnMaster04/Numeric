import React, { useState , useEffect } from "react";
import { derivative, evaluate } from "mathjs";
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from "recharts";
import "../Styles/NewtonRaphson.css";

function NewtonRaphson({ goBack }) {
  const [equation, setEquation] = useState("x^2-7");
  const [x0, setX0] = useState("2");
  const [iterations, setIterations] = useState([]);
  const [finalResult, setFinalResult] = useState({
    result: "NaN",
    error: "NaN",
    iterations: 0,
  });

  const calculate = () => {
    let x = parseFloat(x0);
    let iterData = [];
    let error = 1;
    let i = 0;

    const f = (x) => {
      try {
        const fixedEquation = equation.replace(/\*\*/g, "^");
        return evaluate(fixedEquation, { x });
      } catch {
        return NaN;
      }
    };

    const fprime = (x) => {
      try {
        const fixedEquation = equation.replace(/\*\*/g, "^");
        const fprimeStr = derivative(fixedEquation, "x").toString();
        return evaluate(fprimeStr, { x });
      } catch {
        return NaN;
      }
    };

    while (error > 0.000001 && i < 1000) {
      let fx = f(x);
      let dfx = fprime(x);

      if (dfx === 0) {
        break; // หยุดถ้า f'(x) = 0
      }

      let xNew = x - fx / dfx;
      error = Math.abs((xNew - x) / xNew);

      iterData.push({
        iteration: i + 1,
        xn: xNew,
        error: error,
      });

      x = xNew;
      i++;
    }

    setIterations(iterData);
    setFinalResult({
      result: x.toFixed(6),
      error: error.toFixed(7),
      iterations: i,
    });
  };

  useEffect(() => {//รันทันทีตอนเปิดหน้า
        calculate();
      }, []);

  return (
    <div className="newton-page">
      {/* Input Section */}
      <div className="input-section">
        <h2>Newton-Raphson Method</h2>
        <label>
          f(x):
          <input value={equation} onChange={(e) => setEquation(e.target.value)} />
        </label>
        <label>
          Initial guess (x0):
          <input value={x0} onChange={(e) => setX0(e.target.value)} />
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
        <div className="table-container">
          <h3>Iteration Table</h3>
          <table>
            <thead>
              <tr>
                <th>Iteration</th>
                <th>xn</th>
                <th>Error</th>
              </tr>
            </thead>
            <tbody>
              {iterations.map((row, idx) => (
                <tr key={idx}>
                  <td>{row.iteration}</td>
                  <td>{row.xn.toFixed(6)}</td>
                  <td>{row.error.toFixed(7)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="graph-container">
          <h3>Graph</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={iterations.slice(0, 20)}>
              <CartesianGrid stroke="#ccc" />
              <XAxis dataKey="iteration" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="xn" stroke="#ff7300" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

export default NewtonRaphson;
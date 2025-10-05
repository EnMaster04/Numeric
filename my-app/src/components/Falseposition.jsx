import React, { useState , useEffect } from "react";
import { evaluate } from "mathjs";
import {
  LineChart,Line,XAxis,YAxis,CartesianGrid,Tooltip,Legend,ResponsiveContainer
} from "recharts";
import "../Styles/Falseposition.css";

function Falseposition({ goBack }) {
  const [xl, setXl] = useState("1");
  const [xr, setXr] = useState("10");
  const [equation, setEquation] = useState("x^2-38");
  const [iterations, setIterations] = useState([]);
  const [finalResult, setFinalResult] = useState({
      result: "NaN",
      error: "NaN",
      iterations: 0,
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
    let xm = 0;
    let iterData = [];
    let error = 1;
    let i = 0;

    while (error > 0.000001 && i < 1000) {
      let fxl = f(xlNum);
      let fxr = f(xrNum);

      xm = (xlNum * fxr - xrNum * fxl) / (fxr - fxl);
      let fxm = f(xm);

      if (i > 0) {
        error = Math.abs((xm - iterData[iterData.length - 1].xm) / xm);
      }

      iterData.push({
        iteration: i + 1,
        xl: xlNum,
        xr: xrNum,
        xm: xm,
        error: error,
      });

      if (fxm * fxr < 0) {
        xlNum = xm;
      } else {
        xrNum = xm;
      }

      i++;

    }

    setIterations(iterData);
    setFinalResult({
      result: xm.toFixed(6),
      error: error.toFixed(7),
      iterations: i,
    });
  };

  useEffect(() => {//รันทันทีตอนเปิดหน้า
      calculate();
    }, []);

  return (
    <div className="falseposition-page">
      {/* Input Section */}
      <div className="input-section">
        <h2>False Position Method</h2>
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
        <div className="button-group">
          <button onClick={calculate}>Calculate</button>
          <button onClick={goBack}>Back</button>
        </div>
      </div>

      {/* Output Section */}
      <div className="output-section">
        <h3>Results</h3>
        <p>Final Root = {finalResult.result}</p>
        <p>Iterations = {finalResult.iterations}</p>
        <p>Error = {finalResult.error}</p>
      </div>

      {/* Table + Graph Section */}
      <div className="bottom-section">
        {/* Table */}
        <div className="table-section">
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
        <div className="graph-section">
          <h3>Graph</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={iterations.slice(-20)}>
              <CartesianGrid stroke="#ccc" strokeDasharray="5 5" />
              <XAxis dataKey="iteration" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="xm" stroke="#8884d8" name="XM" />
            </LineChart>
          </ResponsiveContainer>
          </div>
      </div>
    </div>
  );
}

export default Falseposition;
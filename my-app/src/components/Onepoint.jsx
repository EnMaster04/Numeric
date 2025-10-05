import React, { useState , useEffect } from "react";
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from "recharts";
import "../Styles/Onepoint.css";

function Onepoint({ goBack }) {
  const [equation, setEquation] = useState("x^2-7");
  const [x0, setX0] = useState("2");
  const [iterations, setIterations] = useState([]);
  const [finalResult, setFinalResult] = useState({
    result: "NaN",
    error: "NaN",
    iterations: 0,
  });

  const calculate = () => {
    // แปลง ^ → ** เพื่อให้ mathjs เข้าใจ
    const expr = equation.replace(/\^/g, "**");

    // ดึงค่า n และ a ด้วย regex
    // รองรับทั้ง x^3 - 8 หรือ x**3 + 27
    const match = expr.match(/x(?:\*\*|\^)?(\d+)\s*([-+]\s*\d+(\.\d+)?)/i);
    /*
    /x = start with x
    (?:\*\* | \^) ? = (** หรือ ^) มีหรือไม่มีก็ได้
    (\d+) = จับเลขชี้กำลัง n
    \s* = ช่องว่าง 0ตัวหรือมากกว่า
    ([-+]\s*\d+(\.\d+)?) = จับค่าคงที่ a
    [-+]\s* = - หรือ + แล้วช่องว่าง
    \d+ = จับตัวเลข
    (\.\d+)? = จับทศนิยม
    */ 

    const n = parseFloat(match[1]);
    const a = Math.abs(parseFloat(match[2]));
    const M = n - 1;

    let xOld = parseFloat(x0);
    if (isNaN(xOld)) {
      alert("กรุณาใส่ค่าเริ่มต้น X₀ ให้ถูกต้อง");
      return;
    }

    let error = 1;
    let i = 0;
    const data = [];

    // Babylonian formula: Xn+1 = 1/n (M*x + a/x**M)
    while (error > 0.000001 && i < 1000) {
      const xNew = (1 / n) * (M * xOld + a / Math.pow(xOld, M));
      error = Math.abs((xNew - xOld) / xNew);

      data.push({
        iteration: i + 1,
        x: xNew,
        error: error,
      });

      xOld = xNew;
      i++;
    }

    setIterations(data);
    setFinalResult({
      result: xOld.toFixed(6),
      error: error.toFixed(7),
      iterations: i,
    });
  };

  useEffect(() => {//รันทันทีตอนเปิดหน้า
      calculate();
    }, []);

  return (
    <div className="onepoint-page">
      <div className="input-section">
        <h2>One-Point Iteration (Babylonian Method)</h2>
        <label>
          สมการ:
          <input value={equation} onChange={(e) => setEquation(e.target.value)} />
        </label>
        <label>
          ค่าเริ่มต้น X₀:
          <input value={x0} onChange={(e) => setX0(e.target.value)} />
        </label>
        <div className="btn-group">
          <button onClick={calculate} className="main-btn">Calculate</button>
          <button onClick={goBack} className="back-btn">Back</button>
        </div>
      </div>

      {/* Output */}
      <div className="output-section">
        <h3>Results</h3>
        <p>Final Root ≈ {finalResult.result}</p>
        <p>Iterations = {finalResult.iterations}</p>
        <p>Final Error = {finalResult.error}</p>
      </div>

      {/* Table & Graph */}
      <div className="bottom-section">
        <div className="table-container">
          <h3>Iteration Table</h3>
          <table>
            <thead>
              <tr>
                <th>Iteration</th>
                <th>X</th>
                <th>Error</th>
              </tr>
            </thead>
            <tbody>
              {iterations.map((row, idx) => (
                <tr key={idx}>
                  <td>{row.iteration}</td>
                  <td>{row.x.toFixed(6)}</td>
                  <td>{row.error.toFixed(7)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="graph-container">
          <h3>Error Graph (last 20 points)</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={iterations.slice(-20)}>
              <CartesianGrid stroke="#ccc" />
              <XAxis dataKey="iteration" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="error" stroke="#ff7300" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

export default Onepoint;

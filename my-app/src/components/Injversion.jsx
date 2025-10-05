import React, { useState, useEffect } from "react";
import { matrix, inv, multiply } from "mathjs";
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from "recharts";
import "../Styles/Injversion.css";

function Injversion({ goBack }) {
  const [n, setN] = useState(3);
  const [A, setA] = useState([
    [4, -4, 0],
    [-1, 4, -2],
    [0, -2, 4],
  ]);
  const [B, setB] = useState([400, 400, 400]);
  const [Ainv, setAinv] = useState([]);
  const [X, setX] = useState([]);

  // ✅ อัปเดตค่าเริ่มต้นของ Matrix เมื่อ n เปลี่ยน
  useEffect(() => {
    const size = parseInt(n);
    if (!size || size <= 0) return;

    if (size === 3) {
      setA([
        [4, -4, 0],
        [-1, 4, -2],
        [0, -2, 4],
      ]);
      setB([400, 400, 400]);
    } else {
      // 🔹 ค่าเริ่มต้นสำหรับขนาดอื่น: diagonal = 1
      const newA = Array(size)
        .fill()
        .map((_, i) =>
          Array(size)
            .fill()
            .map((_, j) => (i === j ? 1 : 0))
        );
      const newB = Array(size).fill(0);
      setA(newA);
      setB(newB);
    }

    setAinv([]);
    setX([]);
  }, [n]);

  const handleAChange = (i, j, val) => {
    const newA = [...A];
    newA[i][j] = val;
    setA(newA);
  };

  const handleBChange = (i, val) => {
    const newB = [...B];
    newB[i] = val;
    setB(newB);
  };

  const calculate = () => {
    try {
      const A_num = matrix(A.map(r => r.map(Number)));
      const B_num = matrix(B.map(Number));
      const A_inv = inv(A_num);
      const X_result = multiply(A_inv, B_num);

      setAinv(A_inv._data);
      setX(X_result._data);
    } catch (err) {
      return NaN ;
    }
  };

  useEffect(() => {
    calculate();
  }, []);

  return (
    <div className="injversion-page">
      {/* Input Section */}
      <div className="input-section">
        <h2>Matrix Inversion (Gauss-Jordan Method)</h2>
        <label>
          ขนาดของเมทริกซ์ (n):
          <input value={n} onChange={(e) => { const val = parseInt(e.target.value); if (val >= 2) setN(val); else setN(2); }} />
        </label>
      </div>

      {/* Matrix Input */}
      {A.length > 0 && (
        <div className="matrix-section">
          <h3>กรอกค่าของ A และ B</h3>
          <div className="matrix-container">
            {/* A */}
            <div className="matrix-A">
              <h4>Matrix A ({n}×{n})</h4>
              {A.map((row, i) => (
                <div key={i} className="matrix-row">
                  {row.map((val, j) => (
                    <input key={j} value={val} onChange={(e) => handleAChange(i, j, e.target.value)} />
                  ))}
                </div>
              ))}
            </div>

            {/* B */}
            <div className="matrix-B">
              <h4>Matrix B ({n}×1)</h4>
              {B.map((val, i) => (
                <input key={i} value={val} onChange={(e) => handleBChange(i, e.target.value)} />
              ))}
            </div>

            {/* I */}
            <div className="matrix-I">
              <h4>Matrix I ({n}×{n})</h4>
              {Array.from({ length: n }, (_, i) => (
                <div key={i} className="matrix-row">
                  {Array.from({ length: n }, (_, j) => (
                    <input key={j} value={i === j ? 1 : 0} readOnly />
                  ))}
                </div>
              ))}
            </div>
          </div>

          {/* ปุ่มคำนวณ + ย้อนกลับ */}
          <div className="btn-group">
            <button className="main-btn" onClick={calculate}>คำนวณ</button>
            <button className="back-btn" onClick={goBack}>ย้อนกลับ</button>
          </div>
        </div>
      )}

      {/* Output Section */}
      <div className="output-section">
        <h3>ผลลัพธ์ X</h3>
        {X.length > 0 ? (
          X.map((x, i) => <p key={i}>X{i + 1} = {x.toFixed(6)}</p>)
        ) : (
          <p>ยังไม่มีผลลัพธ์</p>
        )}
      </div>

      {/* Table + Graph */}
      <div className="bottom-section">
        <div className="table-container">
          <h3>ตารางค่า A⁻¹, B, X</h3>
          <div className="table-block">
            <h4>A⁻¹</h4>
            <table>
              <tbody>
                {Ainv.map((row, i) => (
                  <tr key={i}>
                    {row.map((v, j) => (
                      <td key={j}>{v.toFixed(4)}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>

            <h4>B</h4>
            <table>
              <tbody>
                {B.map((v, i) => (
                  <tr key={i}><td>{v}</td></tr>
                ))}
              </tbody>
            </table>

            <h4>X</h4>
            <table>
              <tbody>
                {X.map((v, i) => (
                  <tr key={i}><td>X{i + 1}</td><td>{v.toFixed(6)}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Graph */}
        <div className="graph-container">
          <h3>กราฟแสดงค่า X(n)</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={X.map((v, i) => ({ n: i + 1, value: v }))}>
              <CartesianGrid stroke="#ccc" />
              <XAxis dataKey="n" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="value" stroke="#8884d8" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

export default Injversion;

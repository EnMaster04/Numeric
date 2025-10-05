import React, { useState, useEffect } from "react";
import { det } from "mathjs";
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from "recharts";
import "../Styles/Cramer.css";

function Cramer({ goBack }) {
  const [n, setN] = useState("3");
  const [matrixA, setMatrixA] = useState([]);
  const [matrixB, setMatrixB] = useState([]);
  const [detA, setDetA] = useState(null);
  const [detList, setDetList] = useState([]);
  const [xList, setXList] = useState([]);
  const [graphData, setGraphData] = useState([]);

  const handleAChange = (i, j, value) => {
    const updated = [...matrixA];
    updated[i][j] = value;
    setMatrixA(updated);
  };

  const handleBChange = (i, value) => {
    const updated = [...matrixB];
    updated[i] = value;
    setMatrixB(updated);
  };

  const calculate = (A = matrixA, B = matrixB) => {
    try {
      const size = parseInt(n);
      const matrixNumA = A.map(row => row.map(Number));
      const matrixNumB = B.map(Number);

      const mainDet = det(matrixNumA);
      if (mainDet === 0) {
        return NaN;
      }

      let DnList = [];
      let XnList = [];

      for (let col = 0; col < size; col++) {
        let tempA = JSON.parse(JSON.stringify(matrixNumA));
        for (let row = 0; row < size; row++) {
          tempA[row][col] = matrixNumB[row];
        }
        const dVal = det(tempA);
        DnList.push({ index: col + 1, value: dVal });
        XnList.push({ index: col + 1, value: dVal / mainDet });
      }

      setDetA(mainDet);
      setDetList(DnList);
      setXList(XnList);

      const graph = XnList.map(x => ({
        iteration: x.index,
        value: x.value,
      }));
      setGraphData(graph);
    } catch (err) {
      return NaN;
    }
  };

  // 🔹 โหลดครั้งแรก → ใส่ค่า default แล้วคำนวณทันที
  useEffect(() => {
    const defaultA = [
      [-2, 3, 1],
      [3, 4, -5],
      [1, -2, 1],
    ];
    const defaultB = [9, 0, -4];

    setMatrixA(defaultA);
    setMatrixB(defaultB);
    calculate(defaultA, defaultB);
  }, []);

  // 🔹 ถ้า n เปลี่ยน → รีเซ็ต matrix ใหม่ (แต่ยังไม่คำนวณ)
  useEffect(() => {
    const size = parseInt(n);
    if (isNaN(size) || size < 2) return;

    // ข้ามตอนโหลดครั้งแรก (ตอน matrixA ยังไม่มีค่า)
    if (matrixA.length > 0) {
      const newA = Array.from({ length: size }, () =>
        Array.from({ length: size }, () => 0)
      );
      const newB = Array.from({ length: size }, () => 0);

      setMatrixA(newA);
      setMatrixB(newB);
      setDetA(null);
      setDetList([]);
      setXList([]);
      setGraphData([]);
    }
  }, [n]);

  return (
    <div className="cramer-page">
      {/* Input Section */}
      <div className="input-section">
        <h2>Cramer’s Rule</h2>
        <label>
          ขนาดของเมทริกซ์ (n):{" "}
          <input value={n} onChange={(e) => { const val = parseInt(e.target.value); if (val >= 2) setN(val); else setN(2); }} />
        </label>
      </div>

      {/* Matrix Section */}
      {matrixA.length > 0 && (
        <div className="matrix-section">
          <h3>กรอกค่าเมทริกซ์ A และเวกเตอร์ B</h3>
          <div className="matrix-container">
            <div className="matrix-A">
              {matrixA.map((row, i) => (
                <div key={i} className="matrix-row">
                  {row.map((val, j) => (
                    <input key={j} value={val} onChange={(e) => handleAChange(i, j, e.target.value)} />
                  ))}
                </div>
              ))}
            </div>
            <div className="matrix-B">
              {matrixB.map((val, i) => (
                <input
                  key={i}
                  value={val}
                  onChange={(e) => handleBChange(i, e.target.value)}
                />
              ))}
            </div>
          </div>

          {/* ปุ่มคำนวณกับย้อนกลับ */}
          <div className="btn-group">
            <button onClick={() => calculate()} className="main-btn calc-btn">คำนวณ</button>
            <button onClick={goBack} className="back-btn">ย้อนกลับ</button>
          </div>
        </div>
      )}

      {/* Output Section */}
      <div className="output-section">
        <h3>ผลลัพธ์</h3>
        <p>det(A) = {detA !== null ? detA.toFixed(6) : "ยังไม่มีข้อมูล"}</p>
        {xList.length > 0 && xList.map((x) => (
          <p key={x.index}>x{x.index} = {x.value.toFixed(6)}</p>
        ))}
      </div>

      {/* Table & Graph */}
      <div className="bottom-section">
        <div className="table-container">
          <h3>ตารางค่าการคำนวณ</h3>
          <table>
            <thead>
              <tr>
                <th>n</th>
                <th>Det(An)</th>
                <th>X(n)</th>
              </tr>
            </thead>
            <tbody>
              {detList.map((d, i) => (
                <tr key={i}>
                  <td>{d.index}</td>
                  <td>{d.value.toFixed(6)}</td>
                  <td>{xList[i]?.value.toFixed(6)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="graph-container">
          <h3>กราฟค่า X(n)</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={graphData}>
              <CartesianGrid stroke="#ccc" />
              <XAxis dataKey="iteration" />
              <YAxis domain={["auto", "auto"]} />
              <Tooltip />
              <Line type="monotone" dataKey="value" stroke="#82ca9d" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

export default Cramer;

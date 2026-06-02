import { useState, useEffect } from "react";
import axios from "axios";

export default function Salary() {
  const [grossSalary, setGrossSalary] = useState("");
  const [deduction, setDeduction] = useState("");
  const [payDate, setPayDate] = useState("");
  const [salaries, setSalaries] = useState([]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post("http://localhost:5000/salary", {
        grossSalary,
        deduction,
        payDate,
      });

      alert(res.data.message);
      setGrossSalary("");
      setDeduction("");
      setPayDate("");
      getSalaries();
    } catch (error) {
      console.error(error);
      alert("Error adding salary: " + (error.response?.data?.message || error.message));
    }
  };

  const getSalaries = async () => {
    try {
      const res = await axios.get("http://localhost:5000/salary");
      setSalaries(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    getSalaries();
  }, []);

  return (
    <div style={{ padding: 20, fontFamily: "Arial, sans-serif" }}>
      <h1>Salary Management</h1>
      <div style={{ display: "flex", gap: 30, flexWrap: "wrap" }}>
        <div style={{ flex: 1, minWidth: 300 }}>
          <h2>Add Salary</h2>
          <form onSubmit={handleSubmit} style={{ border: "1px solid #ddd", padding: 20, borderRadius: 8 }}>
            <div style={{ marginBottom: 15 }}>
              <label style={{ display: "block", marginBottom: 5 }}>Gross Salary:</label>
              <input
                type="number"
                placeholder="Gross Salary"
                value={grossSalary}
                onChange={(e) => setGrossSalary(e.target.value)}
                style={{ width: "100%", padding: 8, border: "1px solid #ccc", borderRadius: 4, boxSizing: "border-box" }}
              />
            </div>
            <div style={{ marginBottom: 15 }}>
              <label style={{ display: "block", marginBottom: 5 }}>Deduction:</label>
              <input
                type="number"
                placeholder="Deduction"
                value={deduction}
                onChange={(e) => setDeduction(e.target.value)}
                style={{ width: "100%", padding: 8, border: "1px solid #ccc", borderRadius: 4, boxSizing: "border-box" }}
              />
            </div>
            <div style={{ marginBottom: 15 }}>
              <label style={{ display: "block", marginBottom: 5 }}>Pay Date:</label>
              <input
                type="date"
                value={payDate}
                onChange={(e) => setPayDate(e.target.value)}
                style={{ width: "100%", padding: 8, border: "1px solid #ccc", borderRadius: 4, boxSizing: "border-box" }}
              />
            </div>
            <button
              type="submit"
              style={{
                width: "100%",
                padding: 10,
                backgroundColor: "#007bff",
                color: "white",
                border: "none",
                borderRadius: 4,
                cursor: "pointer",
              }}
            >
              Add Salary
            </button>
          </form>
        </div>

        <div style={{ flex: 2, minWidth: 400 }}>
          <h2>Salary Records</h2>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ backgroundColor: "#f2f2f2" }}>
                <th style={{ border: "1px solid #ddd", padding: 8, textAlign: "left" }}>ID</th>
                <th style={{ border: "1px solid #ddd", padding: 8, textAlign: "left" }}>Gross</th>
                <th style={{ border: "1px solid #ddd", padding: 8, textAlign: "left" }}>Deduction</th>
                <th style={{ border: "1px solid #ddd", padding: 8, textAlign: "left" }}>Net Salary</th>
                <th style={{ border: "1px solid #ddd", padding: 8, textAlign: "left" }}>Pay Date</th>
              </tr>
            </thead>
            <tbody>
              {salaries.map((s) => (
                <tr key={s.id}>
                  <td style={{ border: "1px solid #ddd", padding: 8 }}>{s.id}</td>
                  <td style={{ border: "1px solid #ddd", padding: 8 }}>{s.grossSalary}</td>
                  <td style={{ border: "1px solid #ddd", padding: 8 }}>{s.deduction}</td>
                  <td style={{ border: "1px solid #ddd", padding: 8 }}>{s.netSalary}</td>
                  <td style={{ border: "1px solid #ddd", padding: 8 }}>{s.payDate}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
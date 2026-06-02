import { useEffect, useState } from "react";
import axios from "axios";

export default function Report() {
  const [employees, setEmployees] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [salaries, setSalaries] = useState([]);

  const getReport = async () => {
    try {
      const res = await axios.get("http://localhost:5000/report/all");

      console.log("REPORT DATA:", res.data); // 🔥 DEBUG

      setEmployees(res.data.employees || []);
      setDepartments(res.data.departments || []);
      setSalaries(res.data.salaries || []);

    } catch (err) {
      console.log("ERROR:", err);
    }
  };

  useEffect(() => {
    getReport();
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>FULL SYSTEM REPORT</h1>

      {/* ================= EMPLOYEES ================= */}
      <h2>Employees</h2>
      <table border="1" width="100%">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Position</th>
            <th>Address</th>
            <th>Telephone</th>
            <th>Gender</th>
            <th>Hire Date</th>
          </tr>
        </thead>

        <tbody>
          {employees.length ? (
            employees.map((e) => (
              <tr key={e.id}>
                <td>{e.id}</td>
                <td>{e.name}</td>
                <td>{e.position}</td>
                <td>{e.address}</td>
                <td>{e.telephone}</td>
                <td>{e.gender}</td>
                <td>{e.hireddate}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="7">No employees found</td>
            </tr>
          )}
        </tbody>
      </table>

      <br />

      {/* ================= DEPARTMENTS ================= */}
      <h2>Departments</h2>
      <table border="1" width="100%">
        <thead>
          <tr>
            <th>ID</th>
            <th>Code</th>
            <th>Name</th>
          </tr>
        </thead>

        <tbody>
          {departments.length ? (
            departments.map((d) => (
              <tr key={d.id}>
                <td>{d.id}</td>
                <td>{d.code}</td>
                <td>{d.name}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="3">No departments found</td>
            </tr>
          )}
        </tbody>
      </table>

      <br />

      {/* ================= SALARY ================= */}
      <h2>Salary</h2>
      <table border="1" width="100%">
        <thead>
          <tr>
            <th>ID</th>
            <th>Gross</th>
            <th>Deduction</th>
            <th>Net Salary</th>
            <th>Pay Date</th>
          </tr>
        </thead>

        <tbody>
          {salaries.length ? (
            salaries.map((s) => (
              <tr key={s.id}>
                <td>{s.id}</td>
                <td>{s.grossSalary}</td>
                <td>{s.deduction}</td>
                <td>{s.netSalary}</td>
                <td>{s.payDate}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5">No salary records found</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
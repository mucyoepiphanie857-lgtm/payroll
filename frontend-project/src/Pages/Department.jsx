import { useState, useEffect } from "react";
import axios from "axios";
import "./Department.css";

export default function Department() {
  const [code, setCode] = useState("");
  const [name, setName] = useState("");
  const [departments, setDepartments] = useState([]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post("http://localhost:5000/department", {
        code,
        name,
      });

      alert(res.data.message);
      setCode("");
      setName("");
      getDepartments();
    } catch (error) {
      console.error(error);
      alert("Error adding department: " + (error.response?.data?.message || error.message));
    }
  };

  const getDepartments = async () => {
    try {
      const res = await axios.get("http://localhost:5000/department");
      setDepartments(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    getDepartments();
  }, []);

  return (
    <div style={{ padding: 20, fontFamily: "Arial, sans-serif" }}>
      <h1>Department Management</h1>
      <div className="department-container">
        <div className="form-box">
          <h2>Add Department</h2>
          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: 15 }}>
              <label style={{ display: "block", marginBottom: 5 }}>Code:</label>
              <input
                placeholder="Code"
                value={code}
                onChange={(e) => setCode(e.target.value)}
              />
            </div>
            <div style={{ marginBottom: 15 }}>
              <label style={{ display: "block", marginBottom: 5 }}>Name:</label>
              <input
                placeholder="Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
            <button type="submit">Add Department</button>
          </form>
        </div>

        <div className="table-box">
          <h2>Department List</h2>
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Code</th>
                <th>Name</th>
              </tr>
            </thead>
            <tbody>
              {departments.map((dep) => (
                <tr key={dep.id}>
                  <td>{dep.id}</td>
                  <td>{dep.code}</td>
                  <td>{dep.name}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
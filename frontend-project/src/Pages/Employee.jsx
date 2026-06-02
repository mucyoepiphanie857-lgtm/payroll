import { useState, useEffect } from "react";
import axios from "axios";

export default function Employee() {
  const [name, setName] = useState("");
  const [position, setPosition] = useState("");
  const [address, setAddress] = useState("");
  const [telephone, setTelephone] = useState("");
  const [gender, setGender] = useState("");
  const [hireddate, setHireddate] = useState("");

  const [employees, setEmployees] = useState([]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post("http://localhost:5000/addEmployee", {
        name,
        position,
        address,
        telephone,
        gender,
        hireddate,
      });

      alert(res.data.message);
      setName("");
      setPosition("");
      setAddress("");
      setTelephone("");
      setGender("");
      setHireddate("");
      getEmployees();
    } catch (error) {
      console.log(error);
      alert("Error adding employee: " + (error.response?.data?.message || error.message));
    }
  };

  const getEmployees = async () => {
    try {
      const res = await axios.get("http://localhost:5000/employee");
      setEmployees(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getEmployees();
  }, []);

  return (
    <div style={{ padding: 20, fontFamily: "Arial, sans-serif" }}>
      <h1>Employee Management</h1>

      <div style={{ display: "flex", gap: 30, flexWrap: "wrap" }}>
        {/* Add Employee Form */}
        <div style={{ flex: 1, minWidth: 300 }}>
          <h2>Add Employee</h2>
          <form onSubmit={handleSubmit} style={{ border: "1px solid #ddd", padding: 20, borderRadius: 8 }}>
            <div style={{ marginBottom: 15 }}>
              <label style={{ display: "block", marginBottom: 5 }}>Name:</label>
              <input
                type="text"
                placeholder="Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                style={{ width: "100%", padding: 8, border: "1px solid #ccc", borderRadius: 4 }}
              />
            </div>

            <div style={{ marginBottom: 15 }}>
              <label style={{ display: "block", marginBottom: 5 }}>Position:</label>
              <input
                type="text"
                placeholder="Position"
                value={position}
                onChange={(e) => setPosition(e.target.value)}
                style={{ width: "100%", padding: 8, border: "1px solid #ccc", borderRadius: 4 }}
              />
            </div>

            <div style={{ marginBottom: 15 }}>
              <label style={{ display: "block", marginBottom: 5 }}>Address:</label>
              <input
                type="text"
                placeholder="Address"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                style={{ width: "100%", padding: 8, border: "1px solid #ccc", borderRadius: 4 }}
              />
            </div>

            <div style={{ marginBottom: 15 }}>
              <label style={{ display: "block", marginBottom: 5 }}>Telephone:</label>
              <input
                type="text"
                placeholder="Telephone"
                value={telephone}
                onChange={(e) => setTelephone(e.target.value)}
                style={{ width: "100%", padding: 8, border: "1px solid #ccc", borderRadius: 4 }}
              />
            </div>

            <div style={{ marginBottom: 15 }}>
              <label style={{ display: "block", marginBottom: 5 }}>Gender:</label>
              <select 
                value={gender} 
                onChange={(e) => setGender(e.target.value)}
                style={{ width: "100%", padding: 8, border: "1px solid #ccc", borderRadius: 4 }}
              >
                <option value="">Select Gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
              </select>
            </div>

            <div style={{ marginBottom: 15 }}>
              <label style={{ display: "block", marginBottom: 5 }}>Hired Date:</label>
              <input
                type="date"
                value={hireddate}
                onChange={(e) => setHireddate(e.target.value)}
                style={{ width: "100%", padding: 8, border: "1px solid #ccc", borderRadius: 4 }}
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
              Save Employee
            </button>
          </form>
        </div>

        {/* Employee List */}
        <div style={{ flex: 2, minWidth: 400 }}>
          <h2>Employee List</h2>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ backgroundColor: "#f2f2f2" }}>
                <th style={{ border: "1px solid #ddd", padding: 8, textAlign: "left" }}>ID</th>
                <th style={{ border: "1px solid #ddd", padding: 8, textAlign: "left" }}>Name</th>
                <th style={{ border: "1px solid #ddd", padding: 8, textAlign: "left" }}>Position</th>
                <th style={{ border: "1px solid #ddd", padding: 8, textAlign: "left" }}>Address</th>
                <th style={{ border: "1px solid #ddd", padding: 8, textAlign: "left" }}>Telephone</th>
                <th style={{ border: "1px solid #ddd", padding: 8, textAlign: "left" }}>Gender</th>
                <th style={{ border: "1px solid #ddd", padding: 8, textAlign: "left" }}>Hired Date</th>
              </tr>
            </thead>
            <tbody>
              {employees.map((d) => (
                <tr key={d.id}>
                  <td style={{ border: "1px solid #ddd", padding: 8 }}>{d.id}</td>
                  <td style={{ border: "1px solid #ddd", padding: 8 }}>{d.name}</td>
                  <td style={{ border: "1px solid #ddd", padding: 8 }}>{d.position}</td>
                  <td style={{ border: "1px solid #ddd", padding: 8 }}>{d.address}</td>
                  <td style={{ border: "1px solid #ddd", padding: 8 }}>{d.telephone}</td>
                  <td style={{ border: "1px solid #ddd", padding: 8 }}>{d.gender}</td>
                  <td style={{ border: "1px solid #ddd", padding: 8 }}>{d.hireddate}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
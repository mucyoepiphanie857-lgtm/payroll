import { Link } from "react-router-dom";

export default function Sidebar() {
  return (
    <div className="w-64 h-screen bg-gray-900 text-white p-5 fixed">
      <h1 className="text-xl font-bold mb-6">Garage System</h1>

      <nav className="flex flex-col gap-3">
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/users">Users</Link>
        <Link to="/vehicles">Vehicles</Link>
        <Link to="/technicians">Technicians</Link>
        <Link to="/services">Services</Link>
        <Link to="/payments">Payments</Link>
        <Link to="/reports">Reports</Link>
      </nav>
    </div>
  );
}
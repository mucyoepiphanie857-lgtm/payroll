import { Navigate, Outlet } from "react-router-dom";

export default function ProtectedRoute({ allowedRole }) {
  const isLoggedIn = localStorage.getItem("garageLoggedIn") === "true";
  const garageRole = localStorage.getItem("garageRole");
  const hasRequiredRole =
    !allowedRole || garageRole?.trim().toLowerCase() === allowedRole.trim().toLowerCase();

  if (!isLoggedIn || !hasRequiredRole) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
}

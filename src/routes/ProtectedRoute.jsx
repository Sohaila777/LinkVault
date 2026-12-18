import { Navigate, Outlet } from "react-router-dom";
import { useEffect, useState } from "react";
import { getProfile } from "../services/authServices";
export default function ProtectedRoute() {
  const [isAuthenticated, setIsAuthenticated] = useState(() =>
    localStorage.getItem("accessToken") ? null : false,
  );
  useEffect(() => {
    const token = localStorage.getItem("accessToken");
    if (!token) return;
    getProfile()
      .then(() => {
        setIsAuthenticated(true);
      })
      .catch(() => {
        localStorage.removeItem("accessToken");
        setIsAuthenticated(false);
      });
  }, []);
  if (isAuthenticated === null) {
    return <p>Checking authentication...</p>;
  }
  return isAuthenticated ? <Outlet /> : <Navigate to="/auth/login" replace />;
}

import React from "react";
import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";

export default function ProtectedAdminRoute({ children }) {
  const user = useSelector((s) => s.auth.user);
  if (user && user.role === "ADMIN") return children;
  return <Navigate to="/admin" replace />;
}
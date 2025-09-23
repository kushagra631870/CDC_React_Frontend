// src/routes/ProtectedRoute.js
import React, { useContext } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

function endsWithIITDH(email = "") {
  return typeof email === "string" && email.trim().toLowerCase().endsWith("@iitdh.ac.in");
}

/**
 * Usage:
 * <ProtectedRoute>
 *   <PlacementCalendar />
 * </ProtectedRoute>
 *
 * Requires AuthContext to provide { user } with at least { email } or
 * localStorage 'email' to be set after login.
 */
export default function ProtectedRoute({ children }) {
  const { user } = useContext(AuthContext);
  const location = useLocation();

  // Try to get email from context, fall back to localStorage
  const email =
    (user && (user.email || user.username)) ? user.email : localStorage.getItem("email");

  const hasToken = !!localStorage.getItem("accessToken");

  // 1) Not logged in -> send to login and remember where we were going
  if (!hasToken) {
    return <Navigate to="/students/login" state={{ from: location }} replace />;
  }

  // 2) Logged in but not IITDH email -> block
  if (!endsWithIITDH(email || "")) {
    return <Navigate to="/students/not-authorized" replace />;
  }

  // 3) Authorized -> render child route
  return children;
}

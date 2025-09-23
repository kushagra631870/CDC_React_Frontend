// src/component/Pages/students/NotAuthorized.js
import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../../../context/AuthContext";

export default function NotAuthorized() {
  const { logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/students/login");
  };

  return (
    <div style={{ maxWidth: 680, margin: "3rem auto", padding: "1.5rem" }}>
      <h2>Access Restricted</h2>
      <p>
        This page is only available to users with an <code>@iitdh.ac.in</code> email address.
        If you used a different email, please log out and sign in with your institutional email.
      </p>
      <div style={{ display: "flex", gap: 12, marginTop: 16 }}>
        <button onClick={() => navigate("/")}>
          Go Home
        </button>
        <button onClick={handleLogout}>
          Log out
        </button>
      </div>
    </div>
  );
}

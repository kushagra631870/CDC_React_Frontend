import React, { useContext } from "react";
import { AuthContext } from "../../../context/AuthContext";
import { useNavigate } from "react-router-dom";

const LogoutButton = () => {
  const { logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();              // clears localStorage and user
    navigate("/students/login"); // redirect to login page
  };

  return (
    <button
      onClick={handleLogout}
      style={{
        padding: "6px 12px",
        borderRadius: 6,
        background: "#ef4444",
        color: "white",
        fontWeight: 600,
        cursor: "pointer",
        border: "none",
      }}
    >
      Log Out
    </button>
  );
};

export default LogoutButton;

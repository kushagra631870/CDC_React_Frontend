import React from "react";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const navigate = useNavigate();

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Welcome! Choose an option:</h1>
      <div style={{ marginTop: "30px" }}>
        <button
          style={{ margin: "10px", padding: "10px 20px" }}
          onClick={() => navigate("/guidelines")}
        >
          Guidelines
        </button>
        <button
          style={{ margin: "10px", padding: "10px 20px" }}
          onClick={() => navigate("/recruiters")}
        >
          Recruiter Table
        </button>
        <button
          style={{ margin: "10px", padding: "10px 20px" }}
          onClick={() => navigate("/calendar")}
        >
          Calendar
        </button>
      </div>
    </div>
  );
};

export default Dashboard;

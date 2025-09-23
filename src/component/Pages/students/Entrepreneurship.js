import React, { useState } from "react";
import Guidelines from "./Guidelines";

function Entrepreneurship() {
  const [activeTab, setActiveTab] = useState("guidelines");

  return (
    <div style={{ padding: "120px 20px 40px" }}>
      {/* Tab Menu */}
      <div style={{ display: "flex", gap: "20px", justifyContent: "center", marginBottom: "20px" }}>
        <button
          onClick={() => setActiveTab("guidelines")}
          style={{
            padding: "10px 20px",
            borderRadius: "8px",
            border: "none",
            background: activeTab === "guidelines" ? "#2563eb" : "#e2e8f0",
            color: activeTab === "guidelines" ? "white" : "black",
            cursor: "pointer",
          }}
        >
          📘 Guidelines
        </button>
        <button
          onClick={() => setActiveTab("opportunities")}
          style={{
            padding: "10px 20px",
            borderRadius: "8px",
            border: "none",
            background: activeTab === "opportunities" ? "#2563eb" : "#e2e8f0",
            color: activeTab === "opportunities" ? "white" : "black",
            cursor: "pointer",
          }}
        >
          💡 Opportunities
        </button>
      </div>

     {/* Tab Content */}
{activeTab === "guidelines" && (
  <div style={{ textAlign: "center", marginTop: "20px" }}>
    
    <h4>Entrepreneurship guidelines will be added soon.</h4>
  </div>
)}
{activeTab === "opportunities" && (
  <div style={{ textAlign: "center", marginTop: "20px" }}>
   
    <h4>Entrepreneurship opportunities will be listed here soon.</h4>
  </div>
)}

    </div>
  );
}

export default Entrepreneurship;

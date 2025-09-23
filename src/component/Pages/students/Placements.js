import React, { useState } from "react";
import Guidelines from "./Guidelines";
import RecruitersTable from "./RecruitersTable";
import PlacementCalendar from "./PlacementCalendar";

function Placements() {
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
          onClick={() => setActiveTab("recruiters")}
          style={{
            padding: "10px 20px",
            borderRadius: "8px",
            border: "none",
            background: activeTab === "recruiters" ? "#2563eb" : "#e2e8f0",
            color: activeTab === "recruiters" ? "white" : "black",
            cursor: "pointer",
          }}
        >
          🏢 Recruiters
        </button>
        <button
          onClick={() => setActiveTab("calendar")}
          style={{
            padding: "10px 20px",
            borderRadius: "8px",
            border: "none",
            background: activeTab === "calendar" ? "#2563eb" : "#e2e8f0",
            color: activeTab === "calendar" ? "white" : "black",
            cursor: "pointer",
          }}
        >
          📅 Calendar
        </button>
      </div>

      {/* Tab Content */}
      {activeTab === "guidelines" && (
        <Guidelines
          title="📘 Placement Guidelines"
          text="All placement-related rules, eligibility, and policies are listed here."
        />
      )}
      {activeTab === "recruiters" && <RecruitersTable />}
      {activeTab === "calendar" && <PlacementCalendar />}
    </div>
  );
}

export default Placements;

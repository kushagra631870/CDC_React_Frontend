import React, { useEffect, useState } from "react";
import Papa from "papaparse";

function RecruitersTable() {
  const [data, setData] = useState([]);

  useEffect(() => {
    Papa.parse(
      "https://docs.google.com/spreadsheets/d/e/2PACX-1vTduwTBCk7CPd7lrXChXK6AHf3pFjqahMgNhGsRlzBZpeJwv7rlUE8y8o-yHC5WD_tdaqrwLeMsHAOD/pub?output=csv",
      {
        download: true,
        header: true,
        skipEmptyLines: true,
        complete: (results) => {
          setData(results.data);
        },
      }
    );
  }, []);

  return (
    <div
      style={{
        maxWidth: "700px",
        margin: "40px auto",
        background: "white",
        borderRadius: "16px",
        boxShadow: "0 6px 24px rgba(0,0,0,0.12)",
        padding: "20px",
      }}
    >
      <h2
        style={{
          textAlign: "center",
          marginBottom: "20px",
          fontWeight: "700",
          fontSize: "22px",
          color: "#1e293b",
        }}
      >
        🏢 Recruiters
      </h2>

      <div
        style={{
          maxHeight: "450px",
          overflowY: "auto",
          borderRadius: "12px",
          border: "1px solid #e5e7eb",
        }}
      >
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            fontSize: "14px",
          }}
        >
          <thead style={{ background: "#1d4ed8", color: "white" }}>
            <tr>
              <th
                style={{
                  padding: "12px",
                  textAlign: "left",
                  position: "sticky",
                  top: 0,
                  background: "#1d4ed8",
                  fontWeight: "600",
                  fontSize: "13px",
                  letterSpacing: "0.3px",
                }}
              >
                Company Name
              </th>
              <th
                style={{
                  padding: "12px",
                  textAlign: "left",
                  position: "sticky",
                  top: 0,
                  background: "#1d4ed8",
                  fontWeight: "600",
                  fontSize: "13px",
                  letterSpacing: "0.3px",
                }}
              >
                Job Mode
              </th>
            </tr>
          </thead>
          <tbody>
            {data.map((row, i) => (
              <tr
                key={i}
                style={{
                  background: i % 2 === 0 ? "#f9fafb" : "white",
                  transition: "background 0.2s ease-in-out",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.background = "#e0f2fe")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.background =
                    i % 2 === 0 ? "#f9fafb" : "white")
                }
              >
                <td
                  style={{
                    padding: "10px",
                    borderBottom: "1px solid #e5e7eb",
                    color: "#334155",
                    fontSize: "13px",
                    lineHeight: "1.4",
                  }}
                >
                  {row["Company Name"] || "—"}
                </td>
                <td
                  style={{
                    padding: "10px",
                    borderBottom: "1px solid #e5e7eb",
                    color: "#334155",
                    fontSize: "13px",
                    lineHeight: "1.4",
                  }}
                >
                  {row["Job Mode"] || "—"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default RecruitersTable;

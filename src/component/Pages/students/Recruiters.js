import React, { useEffect, useState } from "react";
import Papa from "papaparse";

function Recruiters() {
  const [data, setData] = useState([]);

  useEffect(() => {
    Papa.parse(
      "https://docs.google.com/spreadsheets/d/e/2PACX-1vTduwTBCk7CPd7lrXChXK6AHf3pFjqahMgNhGsRlzBZpeJwv7rlUE8y8o-yHC5WD_tdaqrwLeMsHAOD/pub?gid=0&single=true&output=csv",
      {
        download: true,
        header: true,
        complete: (result) => {
          setData(result.data.filter((row) => row["company name"]));
        },
      }
    );
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>🏢 Recruiters</h2>
      <div style={{ maxHeight: "400px", overflowY: "auto", border: "1px solid #ddd", borderRadius: "8px" }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead style={{ background: "#2563eb", color: "white" }}>
            <tr>
              <th style={{ padding: "10px", textAlign: "left" }}>Company</th>
              <th style={{ padding: "10px", textAlign: "left" }}>Eligible Branches</th>
              <th style={{ padding: "10px", textAlign: "left" }}>Date</th>
            </tr>
          </thead>
          <tbody>
            {data.map((row, i) => (
              <tr key={i}>
                <td style={{ padding: "8px", borderBottom: "1px solid #ddd" }}>{row["company name"]}</td>
                <td style={{ padding: "8px", borderBottom: "1px solid #ddd" }}>{row["elig branches"]}</td>
                <td style={{ padding: "8px", borderBottom: "1px solid #ddd" }}>{row.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Recruiters;

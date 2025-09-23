import React, { useState } from "react";
import { motion } from "framer-motion";

export default function Guidelines() {
  const gdriveLink =
    "https://drive.google.com/file/d/1u2HUTVBEUDH9lwGiUiIlyLiEKI6mF8-m/view?usp=drive_link";

  const sections = [
    {
      title: "Eligibility",
      content: [
        "B.Tech 2026-27: Placements & Internships; conditions on credits apply.",
        "M.Tech 2026-27: Placements & Internships; guide consent required.",
        "BS-MS 2026-28: Placements & Internships; early exit letters needed.",
        "MS by Research / PhD 2026: Placements & Internships; guide consent required.",
      ],
    },
    {
      title: "Placement Phase",
      content: [
        "Phase I: Sep-Dec 2025",
        "Phase II: Jan-Apr 2026",
        "Extended Phase: May-Aug 2026",
      ],
    },
    {
      title: "Job Categories",
      content: [
        "Basic Job: ≤ 6 LPA",
        "Regular Job: > 6 LPA",
        "Dream Job: > 9 LPA",
        "PSU & Core Job: treated specially",
        "Max 2 job offers per student (Excluding Basic Job)",
      ],
    },
    {
      title: "General Rules & Dress Code",
      content: [
        "Carry institute ID during interviews.",
        "Attend Pre-Placement Talks for all companies applied.",
        "PPOs considered as regular job offers.",
        "Follow the dress code: Formal shirt, black trousers, formal shoes; blazer optional.",
        "Bring 2 hard copies of resume during physical placement drive.",
        "Maintain proper attire when visiting CDC office.",
      ],
    },
  ];

  const [activeIndex, setActiveIndex] = useState(null);

  const toggleSection = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <motion.div
      style={{
        maxWidth: "800px",
        margin: "40px auto",
        padding: "20px",
        background: "#f7f9fc",
        borderRadius: "12px",
        boxShadow: "0 6px 20px rgba(0,0,0,0.1)",
      }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
    >
      <h2 style={{ textAlign: "center", marginBottom: "30px" }}>
         CDC Guidelines (2025-26)
      </h2>

      {sections.map((section, idx) => (
        <div
          key={idx}
          style={{
            background: "#fff",
            borderRadius: "10px",
            marginBottom: "12px",
            overflow: "hidden",
            boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
            cursor: "pointer",
          }}
        >
          <div
            onClick={() => toggleSection(idx)}
            style={{
              padding: "14px 20px",
              fontWeight: "600",
              fontSize: "16px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              backgroundColor: "#e2e8f0",
            }}
          >
            {section.title}
            <span>{activeIndex === idx ? "▲" : "▼"}</span>
          </div>
          {activeIndex === idx && (
            <div style={{ padding: "14px 20px", fontSize: "15px", lineHeight: "1.6" }}>
              <ul>
                {section.content.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      ))}
      <p style={{ textAlign: "center", marginBottom: "12px", fontSize: "15px" }}>
  <b>For detailed information, download the full PDF below: </b>
</p>


      <div style={{ textAlign: "center", marginTop: "30px" }}>
        <a
          href={gdriveLink}
          target="_blank"
          rel="noreferrer"
          style={{
            display: "inline-block",
            padding: "12px 24px",
            fontSize: "16px",
            color: "#fff",
            backgroundColor: "#2563eb",
            borderRadius: "8px",
            textDecoration: "none",
            fontWeight: "500",
          }}
          
        >
          
          Download Full Guidelines (PDF)
        </a>
      </div>
    </motion.div>
  );
}

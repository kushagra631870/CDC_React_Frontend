// src/component/Pages/students/Internships.js
import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import RecruitersTable from "./RecruitersTable";
import Guidelines from "./Guidelines"; // ✅ Import Guidelines component

function Internships() {
  const [activeTab, setActiveTab] = useState(null); // null = nothing on right
  const scrollRef = useRef(null);

  // Auto-scroll for past recruiters
  useEffect(() => {
    if (scrollRef.current) {
      const scrollContainer = scrollRef.current;
      let scrollAmount = 0;
      const scrollStep = 1;
      const maxScroll =
        scrollContainer.scrollWidth - scrollContainer.clientWidth;

      const interval = setInterval(() => {
        scrollAmount += scrollStep;
        if (scrollAmount >= maxScroll) {
          scrollAmount = 0;
        }
        scrollContainer.scrollLeft = scrollAmount;
      }, 40);

      return () => clearInterval(interval);
    }
  }, [activeTab]);

  return (
    <div className="container py-5" style={{ marginTop: "80px" }}>
      {/* Title */}
      <div className="text-center mb-5">
        <h2 className="fw-bold" style={{ fontSize: "1.8rem" }}>
          🎓 Internship Opportunities
        </h2>
        <p className="text-muted">Explore internship guidelines and recruiters</p>
      </div>

      <div className="row">
        {/* LEFT SIDE MENU */}
        <div className="col-md-3 mb-4">
          <motion.div
            className="d-flex flex-column gap-3"
            initial={{ x: -60, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <button
              className={`btn ${
                activeTab === "guidelines"
                  ? "btn-primary"
                  : "btn-outline-primary"
              } rounded-pill py-2 px-3 text-start`}
              onClick={() => setActiveTab("guidelines")}
            >
              📘 Guidelines
            </button>
            <button
              className={`btn ${
                activeTab === "recruiters"
                  ? "btn-success"
                  : "btn-outline-success"
              } rounded-pill py-2 px-3 text-start`}
              onClick={() => setActiveTab("recruiters")}
            >
              🏢 Recruiters
            </button>
            <button
              className={`btn ${
                activeTab === "past" ? "btn-secondary" : "btn-outline-secondary"
              } rounded-pill py-2 px-3 text-start`}
              onClick={() => setActiveTab("past")}
            >
              ⏳ Past Recruiters
            </button>
          </motion.div>
        </div>

        {/* RIGHT SIDE CONTENT */}
        <div className="col-md-9">
          <AnimatePresence mode="wait">
            {activeTab === "guidelines" && (
              <motion.div
                key="guidelines"
                initial={{ x: 80, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: 80, opacity: 0 }}
                transition={{ duration: 0.5 }}
                className="card shadow-sm border-0 p-4 rounded-3"
              >
                {/* ✅ Use Guidelines component */}
                <Guidelines />
              </motion.div>
            )}

            {activeTab === "recruiters" && (
              <motion.div
                key="recruiters"
                initial={{ x: 80, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: 80, opacity: 0 }}
                transition={{ duration: 0.5 }}
                className="card shadow-sm border-0 p-4 rounded-3"
                style={{ maxHeight: "400px", overflowY: "auto" }}
              >
                <h5 className="mb-3">🏢 Current Recruiters</h5>
                <div className="table-responsive">
                  <table className="table table-hover align-middle">
                    <thead className="table-light">
                      <tr>
                        <th scope="col">Company</th>
                        <th scope="col">Role</th>
                        <th scope="col">Location</th>
                      </tr>
                    </thead>
                    <tbody>
                      {/* Example rows (replace with RecruitersTable if dynamic) */}
                      <tr>
                        <td>Google</td>
                        <td>SDE Intern</td>
                        <td>Bangalore</td>
                      </tr>
                      <tr>
                        <td>Amazon</td>
                        <td>Cloud Intern</td>
                        <td>Hyderabad</td>
                      </tr>
                      <tr>
                        <td>Flipkart</td>
                        <td>Data Analyst</td>
                        <td>Bangalore</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* PAST RECRUITERS (SEPARATE, BELOW BOTH COLUMNS) */}
      {activeTab === "past" && (
        <motion.div
          key="past-recruiters"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 40 }}
          transition={{ duration: 0.5 }}
          className="mt-5"
        >
          <h5 className="mb-3 text-center">⏳ Past Recruiters</h5>
          <div
            ref={scrollRef}
            className="d-flex align-items-center shadow-sm border rounded p-3"
            style={{
              overflowX: "auto",
              whiteSpace: "nowrap",
              scrollbarWidth: "none",
            }}
          >
            {[
              "Google",
              "Microsoft",
              "Amazon",
              "Goldman Sachs",
              "Flipkart",
              "Infosys",
              "TCS",
              "Adobe",
            ].map((rec, i) => (
              <div
                key={i}
                className="mx-3 px-3 py-2 rounded bg-light shadow-sm text-dark"
                style={{
                  fontSize: "0.9rem",
                  minWidth: "120px",
                  textAlign: "center",
                }}
              >
                {rec}
              </div>
            ))}
          </div>
        </motion.div>
      )}
    </div>
  );
}

export default Internships;

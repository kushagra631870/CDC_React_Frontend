// src/component/Pages/students/PlacementCalendar.js
import React, { useEffect, useState } from "react";
import { Calendar, momentLocalizer } from "react-big-calendar";
import moment from "moment";
import "react-big-calendar/lib/css/react-big-calendar.css";
import Papa from "papaparse";
import { motion, AnimatePresence } from "framer-motion";
import LogoutButton from "./LogoutButton"; // adjust path if needed


const localizer = momentLocalizer(moment);


const SHEET_BASE =
  "https://docs.google.com/spreadsheets/d/e/2PACX-1vTduwTBCk7CPd7lrXChXK6AHf3pFjqahMgNhGsRlzBZpeJwv7rlUE8y8o-yHC5WD_tdaqrwLeMsHAOD/pub?output=csv";


// --- Helpers ---
function normalizeKeyMap(fields = []) {
  const map = {};
  fields.forEach((f) => {
    const norm = f.toLowerCase().replace(/\s+/g, "");
    map[norm] = f;
  });
  return map;
}

function getVal(row, map, wanted) {
  const norm = wanted.toLowerCase().replace(/\s+/g, "");
  const key = map[norm];
  return key ? row[key] : undefined;
}

function parseFlexibleDate(val) {
  if (!val) return null;
  const m = moment(
    val,
    ["D-MMM-YYYY", "DD-MMM-YYYY", "DD/MM/YYYY", "D/M/YYYY", "YYYY-MM-DD"],
    true
  );
  if (m.isValid()) return m.toDate();
  const d = new Date(val);
  return isNaN(d.getTime()) ? null : d;
}

export default function PlacementCalendar() {
  const [events, setEvents] = useState([]);
  const [lastUpdated, setLastUpdated] = useState(null);
  const [selected, setSelected] = useState(null);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  const fetchData = async () => {
    Papa.parse(`${SHEET_BASE}&cacheBust=${Date.now()}`, {
      download: true,
      header: true,
      skipEmptyLines: true,
      complete: (result) => {
        const map = normalizeKeyMap(result.meta?.fields || []);
        const rows = result.data
          .map((row) => {
            const company = (getVal(row, map, "Company Name") || "").trim();
            const dateStr = getVal(row, map, "Date");
            const dateObj = parseFlexibleDate(dateStr);

            if (!company || !dateObj) return null;

            return {
              title: company,
              start: dateObj,
              end: moment(dateObj).add(1, "hours").toDate(),
              resource: {
                "Company Name": company,
                Batch: getVal(row, map, "Batch") || "",
                Date: dateStr || "",
                CTC: getVal(row, map, "CTC") || "",
                Stipend: getVal(row, map, "Stipend") || "",
                "Eligibility Criteria": getVal(row, map, "Eligibility Criteria") || "",
                "Eligible Branches": getVal(row, map, "Eligible Branches") || "",
                "Job Location": getVal(row, map, "Job Location") || "",
                "Job Mode": getVal(row, map, "Job Mode") || "",
                Duration: getVal(row, map, "Duration") || "",
                "No of Selects": getVal(row, map, "No of Selects") || "",
                "Year of Passing": getVal(row, map, "Year of Passing") || "",
                Remark: getVal(row, map, "Remark") || "",
              },
            };
          })
          .filter(Boolean)
          .sort((a, b) => a.start - b.start);

        setEvents(rows);
        setLastUpdated(new Date().toLocaleTimeString());
      },
    });
  };

  useEffect(() => {
    fetchData();
    const id = setInterval(fetchData, 60000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // --- Details Drawer ---
  const DetailsPanel = ({ event }) => {
    if (!event) return null;
    const details = event.resource || {};
    const entries = [
      "Company Name",
      "Batch",
      "Date",
      "CTC",
      "Stipend",
      "Eligibility Criteria",
      "Eligible Branches",
      "Job Location",
      "Job Mode",
      "Duration",
      "No of Selects",
      "Year of Passing",
      "Remark",
    ].map((k) => [k, details[k] ?? ""]);

    if (isMobile) {
      return (
        <motion.div
          key={details["Company Name"] + details.Date}
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: "100%", opacity: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          style={{
            position: "fixed",
            bottom: 0,
            left: 0,
            right: 0,
            background: "rgba(255,255,255,0.98)",
            color: "#0f172a",
            borderTopLeftRadius: 20,
            borderTopRightRadius: 20,
            padding: 16,
            maxHeight: "70vh",
            overflowY: "auto",
            zIndex: 300,
            boxShadow: "0 -6px 30px rgba(0,0,0,0.2)",
            display: "flex",
            flexDirection: "column",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
            <h3 style={{ margin: 0, fontSize: 18, fontWeight: 700, color: "#0284c7" }}>
              {details["Company Name"]}
            </h3>
            <motion.button
              onClick={() => setSelected(null)}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              style={{ background: "transparent", border: "none", fontSize: 20, cursor: "pointer", color: "#ef4444" }}
            >
              ✕
            </motion.button>
          </div>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13, flexGrow: 1 }}>
            <tbody>
              {entries.map(([k, v]) => (
                <tr key={k}>
                  <td style={{ width: "40%", padding: "8px 6px", fontWeight: 600, color: "#475569", borderBottom: "1px solid rgba(0,0,0,0.05)" }}>{k}</td>
                  <td style={{ padding: "8px 6px", color: "#0f172a", borderBottom: "1px solid rgba(0,0,0,0.05)" }}>{String(v || "").trim() || "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <motion.button
            whileHover={{ scale: 1.05, background: "linear-gradient(135deg,#38bdf8,#6366f1)" }}
            whileTap={{ scale: 0.95 }}
            style={{
              background: "linear-gradient(135deg,#0ea5e9,#6366f1)",
              color: "white",
              border: "none",
              padding: "10px 16px",
              borderRadius: 12,
              cursor: "pointer",
              fontSize: 14,
              fontWeight: 600,
              marginTop: 12,
              boxShadow: "0 3px 15px rgba(0,0,0,0.25)",
              alignSelf: "center",
              width: "100%",
              maxWidth: 350,
            }}
            // TODO: Add routing logic here on click
            onClick={() => {}}
          >
            Apply
          </motion.button>
        </motion.div>
      );
    }

    // Desktop drawer with sticky close button on scroll
    return (
      <motion.div
        key={details["Company Name"] + details.Date}
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 100, opacity: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        style={{
          backdropFilter: "blur(18px)",
          background: "rgba(255,255,255,0.95)",
          borderRadius: 20,
          boxShadow: "0 -6px 40px rgba(0,0,0,0.2)",
          padding: 24,
          border: "1px solid rgba(0,0,0,0.05)",
          position: "fixed",
          bottom: 0,
          left: "50%",
          transform: "translateX(-50%)",
          width: "95%",
          maxWidth: 700,
          maxHeight: "70vh",
          overflowY: "auto",
          zIndex: 200,
          color: "#0f172a",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <div
          style={{
            position: "sticky",
            top: 0,
            left: 0,
            backgroundColor: "rgba(255,255,255,0.95)",
            backdropFilter: "blur(18px)",
            zIndex: 220,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            paddingBottom: 12,
            marginBottom: 16,
            borderBottom: "1px solid rgba(0,0,0,0.1)",
            borderTopLeftRadius: 20,
            borderTopRightRadius: 20,
          }}
        >
          <h3 style={{ margin: 0, fontSize: 20, fontWeight: 700, color: "#0284c7" }}>{details["Company Name"]}</h3>
          <motion.button
            onClick={() => setSelected(null)}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            style={{ background: "transparent", border: "none", fontSize: 20, cursor: "pointer", color: "#ef4444" }}
          >
            ✕
          </motion.button>
        </div>
        <div style={{ overflowX: "auto", flexGrow: 1 }}>
          <table style={{ width: "100%", minWidth: 350, borderCollapse: "collapse" }}>
            <tbody>
              {entries.map(([k, v]) => (
                <tr key={k}>
                  <td style={{ width: "40%", padding: "10px 6px", fontWeight: 600, color: "#475569", borderBottom: "1px solid rgba(0,0,0,0.05)" }}>{k}</td>
                  <td style={{ padding: "10px 6px", color: "#0f172a", borderBottom: "1px solid rgba(0,0,0,0.05)" }}>{String(v || "").trim() || "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <motion.button
          whileHover={{ scale: 1.05, background: "linear-gradient(135deg,#38bdf8,#6366f1)" }}
          whileTap={{ scale: 0.95 }}
          style={{
            background: "linear-gradient(135deg,#0ea5e9,#6366f1)",
            color: "white",
            border: "none",
            padding: "10px 16px",
            borderRadius: 12,
            cursor: "pointer",
            fontSize: 14,
            fontWeight: 600,
            marginTop: 12,
            boxShadow: "0 3px 15px rgba(0,0,0,0.25)",
            alignSelf: "center",
            width: "100%",
            maxWidth: 350,
          }}
          // TODO: Add routing logic here on click
          onClick={() => {window.open("https://app.haveloc.com", "_blank");}}
        >
          Apply
        </motion.button>
      </motion.div>
    );
  };

  return (
    <motion.div
      style={{ maxWidth: 1200, margin: "20px auto", padding: 16, borderRadius: 24, background: "linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 50%, #e0e7ff 100%)", boxShadow: "0 8px 40px rgba(0,0,0,0.12)" }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      {/* Logout */}
      <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: 12 }}>
        <LogoutButton />
      </div>

      <div style={{ height: isMobile ? "60vh" : "70vh", minHeight: 350 }}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          style={{ height: "100%", borderRadius: 20, backdropFilter: "blur(12px)", background: "rgba(255,255,255,0.9)", border: "1px solid rgba(0,0,0,0.05)", padding: isMobile ? 12 : 20 }}
        >
          <h2 style={{ textAlign: "center", marginBottom: 16, color: "#0ea5e9", fontWeight: 700, fontSize: isMobile ? 18 : 22, letterSpacing: "0.5px" }}>
            Placement Calendar
          </h2>

          <div style={{ textAlign: "center", marginBottom: 14 }}>
            <motion.button
              onClick={fetchData}
              whileHover={{ scale: 1.05, background: "linear-gradient(135deg,#38bdf8,#6366f1)" }}
              whileTap={{ scale: 0.95 }}
              style={{ background: "linear-gradient(135deg,#0ea5e9,#6366f1)", color: "white", border: "none", padding: "8px 16px", borderRadius: 12, cursor: "pointer", fontSize: 14, fontWeight: 600, boxShadow: "0 3px 15px rgba(0,0,0,0.25)" }}
            >
              🔄 Refresh
            </motion.button>
            {lastUpdated && <p style={{ fontSize: 12, marginTop: 6, color: "#475569" }}>Last updated: {lastUpdated}</p>}
          </div>

          <Calendar
            localizer={localizer}
            events={events}
            startAccessor="start"
            endAccessor="end"
            onSelectEvent={(e) => setSelected(e)}
            popup
            views={isMobile ? ["month"] : undefined}
            style={{ height: "100%", background: "rgba(255,255,255,0.95)", borderRadius: 16, padding: 6, fontSize: isMobile ? 11 : 13, color: "#0f172a" }}
            eventPropGetter={() => ({
              style: { background: "linear-gradient(135deg,#38bdf8,#6366f1)", color: "white", borderRadius: 10, padding: "2px 6px", fontWeight: 600, boxShadow: "0 0 10px rgba(56,189,248,0.5)", fontSize: isMobile ? 10 : 12 },
            })}
          />
        </motion.div>
      </div>

      {isMobile ? (
        selected && <DetailsPanel event={selected} />
      ) : (
        <AnimatePresence>{selected && <DetailsPanel event={selected} />}</AnimatePresence>
      )}
    </motion.div>
  );
}

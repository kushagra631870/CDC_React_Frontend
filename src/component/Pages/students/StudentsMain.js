import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLocation, useNavigate } from "react-router-dom";
import PlacementCalendar from "./PlacementCalendar";
import Recruiters from "./Recruiters";
import logo from "../../../assets/img/Cdc_Logos/cdc_logo.png";
import "./StudentsMain.css"; // custom styles for hover menus

function StudentsMain() {
  const location = useLocation();
  const navigate = useNavigate();
  const [activeMenu, setActiveMenu] = useState(null);
  const [activeSubmenu, setActiveSubmenu] = useState(null);

  // Set menu/submenu based on URL
  useEffect(() => {
    if (location.pathname.includes("placements")) {
      setActiveMenu("placements");
      if (location.pathname.includes("calendar")) setActiveSubmenu("calendar");
      else if (location.pathname.includes("recruiters")) setActiveSubmenu("recruiters");
      else setActiveSubmenu("guidelines");
    } else if (location.pathname.includes("internships")) {
      setActiveMenu("internships");
      if (location.pathname.includes("recruiters")) setActiveSubmenu("recruiters");
      else setActiveSubmenu("guidelines");
    } else if (location.pathname.includes("entrepreneurship")) {
      setActiveMenu("entrepreneurship");
      if (location.pathname.includes("opportunities")) setActiveSubmenu("opportunities");
      else setActiveSubmenu("guidelines");
    }
  }, [location.pathname]);

  const renderContent = () => {
    if (activeMenu === "placements") {
      if (activeSubmenu === "guidelines") {
        return (
          <motion.div
            key="placement-guidelines"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            <h3>📄 Placement Guidelines</h3>
            <p>
              Download the detailed placement guidelines{" "}
              <a
                href="https://drive.google.com/file/d/1TMw1GLrgmZ2Ay9GUJFRHEtTOA4L3Znb_/view?usp=sharing"
                target="_blank"
                rel="noreferrer"
              >
                here
              </a>.
            </p>
          </motion.div>
        );
      }
      if (activeSubmenu === "recruiters") {
        return <Recruiters key="placement-recruiters" />;
      }
      if (activeSubmenu === "calendar") {
        return <PlacementCalendar key="placement-calendar" />;
      }
    }

    if (activeMenu === "internships") {
      if (activeSubmenu === "guidelines") {
        return (
          <motion.div
            key="internship-guidelines"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <h3>📄 Internship Guidelines</h3>
            <p>All internship-related rules and procedures go here.</p>
          </motion.div>
        );
      }
      if (activeSubmenu === "recruiters") {
        return (
          <motion.div
            key="internship-recruiters"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <h3>🏢 Internship Recruiters</h3>
            <p>Show past and current internship recruiters here.</p>
          </motion.div>
        );
      }
    }

    if (activeMenu === "entrepreneurship") {
      if (activeSubmenu === "guidelines") {
        return (
          <motion.div
            key="entre-guidelines"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <h3>📄 Entrepreneurship Guidelines</h3>
            <p>Rules and support provided for entrepreneurship.</p>
          </motion.div>
        );
      }
      if (activeSubmenu === "opportunities") {
        return (
          <motion.div
            key="entre-opportunities"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <h3>🚀 Entrepreneurship Opportunities</h3>
            <p>Upcoming opportunities for student entrepreneurs.</p>
          </motion.div>
        );
      }
    }

    return (
      <motion.div key="default" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        <h3>👋 Select a category above</h3>
      </motion.div>
    );
  };

  const handleSubmenuClick = (menu, submenu) => {
    setActiveMenu(menu);
    setActiveSubmenu(submenu);
    navigate(`/students/${menu}/${submenu}`);
  };

  return (
    <div style={{ maxWidth: "1000px", margin: "40px auto", padding: "20px" }}>
      <div style={{ textAlign: "center", marginBottom: "30px" }}>
        <img src={logo} alt="CDC Logo" style={{ width: "120px" }} />
        <h2 style={{ marginTop: "10px", fontWeight: "600", color: "#1e293b" }}>
          For Students
        </h2>
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "40px",
          marginBottom: "20px",
        }}
      >
        <div className="menu-tab">
          Placements ▾
          <ul className="submenu">
            <li onClick={() => handleSubmenuClick("placements", "guidelines")}>
              Guidelines
            </li>
            <li onClick={() => handleSubmenuClick("placements", "recruiters")}>
              Recruiters
            </li>
            <li onClick={() => handleSubmenuClick("placements", "calendar")}>
              Placement Calendar
            </li>
          </ul>
        </div>

        <div className="menu-tab">
          Internships ▾
          <ul className="submenu">
            <li onClick={() => handleSubmenuClick("internships", "guidelines")}>
              Guidelines
            </li>
            <li onClick={() => handleSubmenuClick("internships", "recruiters")}>
              Recruiters
            </li>
          </ul>
        </div>

        <div className="menu-tab">
          Entrepreneurship ▾
          <ul className="submenu">
            <li
              onClick={() =>
                handleSubmenuClick("entrepreneurship", "guidelines")
              }
            >
              Guidelines
            </li>
            <li
              onClick={() =>
                handleSubmenuClick("entrepreneurship", "opportunities")
              }
            >
              Opportunities
            </li>
          </ul>
        </div>

        <div>
          <a
            href="https://cdc.iitdh.ac.in/portal/index.html"
            target="_blank"
            rel="noreferrer"
            style={{ color: "#2563eb", fontWeight: "500" }}
          >
            Student Portal
          </a>
        </div>
      </div>

      <AnimatePresence mode="wait">{renderContent()}</AnimatePresence>
    </div>
  );
}

export default StudentsMain;

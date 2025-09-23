// src/component/Pages/students/Main.js
import React, { useEffect } from "react";
import { Route, Routes, Navigate, useLocation } from "react-router-dom";

// Student Pages
import Placements from "./Placements";
import Internships from "./Internships";
import Entrepreneurship from "./Entrepreneurship";
import Guidelines from "./Guidelines";
import PlacementRules from "./PlacementRules";
import InternshipRules from "./InternshipRules";
import StudentFaq from "../studentFaq/Main"; // already created
import Error from "../error/Main";

function StudentsMain() {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <div className="students-wrapper">
      <main className="students-content">
        <Routes>
          {/* Default Redirect */}
          <Route path="/" element={<Navigate to="placements" replace />} />

          {/* Core Student Pages */}
          <Route path="placements" element={<Placements />} />
          <Route path="internships" element={<Internships />} />
          <Route path="entrepreneurship" element={<Entrepreneurship />} />

          {/* Rules & Guidelines */}
          <Route path="guidelines" element={<Guidelines />} />
          <Route path="placement-rules" element={<PlacementRules />} />
          <Route path="internship-rules" element={<InternshipRules />} />

          {/* Student FAQ */}
          <Route path="faq" element={<StudentFaq />} />

          {/* 404 for invalid student routes */}
          <Route path="*" element={<Error />} />
        </Routes>
      </main>
    </div>
  );
}

export default StudentsMain;

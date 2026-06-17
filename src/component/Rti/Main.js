import React, { useState } from "react";
import Bredcom from "../Bredcom/Main";

// Standard dataset transcribed from the provided RTI images
const RTI_DATA = [
  {
    year: "2024-25",
    refNo: "IITdh/SW/CDC/RTI/00079",
    date: "23/03/2026",
    notes: [],
    overall: {
      registered: 147,
      placed: 124,
      highestSalary: 45.5,
      averageSalary: 14.78,
      medianSalary: 12.18,
      percentage: 84.35
    },
    programs: {
      BTech: [
        { branch: "CSE", registered: 60, placed: 57, highestSalary: 45.5, averageSalary: 17.65, medianSalary: 15.00, percentage: 95.00 },
        { branch: "EE", registered: 30, placed: 21, highestSalary: 38.5, averageSalary: 16.61, medianSalary: 15.00, percentage: 70.00 },
        { branch: "ME", registered: 28, placed: 22, highestSalary: 13.5, averageSalary: 9.10, medianSalary: 7.50, percentage: 78.57 },
        { branch: "EP", registered: 3, placed: 3, highestSalary: 19.0, averageSalary: 12.45, medianSalary: 9.34, percentage: 100.00 }
      ],
      MTech: [
        { branch: "ME", registered: 7, placed: 5, highestSalary: 7.0, averageSalary: 6.80, medianSalary: 7.00, percentage: 71.42 },
        { branch: "EE", registered: 18, placed: 15, highestSalary: 24.15, averageSalary: 8.30, medianSalary: 8.00, percentage: 83.33 }
      ],
      MS: [
        { branch: "MS by Research", registered: 1, placed: 1, highestSalary: 6.0, averageSalary: 6.00, medianSalary: 6.00, percentage: 100.00 }
      ]
    }
  },
  {
    year: "2023-24",
    refNo: "IITdh/SW/CDC/RTI/00079",
    date: "23/03/2026",
    notes: [
      "11 students from BTech opted for Higher Education.",
      "03 students from BTech opted for the competitive exams.",
      "03 students from MTech opted for the Higher education.",
      "01 students from MTech opted for Entrepreneurship."
    ],
    overall: {
      registered: 180,
      placed: 121,
      highestSalary: 52.0,
      averageSalary: 15.20,
      medianSalary: 11.62,
      percentage: 67.22
    },
    programs: {
      BTech: [
        { branch: "CSE", registered: 60, placed: 48, highestSalary: 52.0, averageSalary: 17.25, medianSalary: 11.62, lowestSalary: 7.73, percentage: 80.00 },
        { branch: "EE", registered: 49, placed: 28, highestSalary: 36.0, averageSalary: 13.20, medianSalary: 9.00, lowestSalary: 6.00, percentage: 57.14 },
        { branch: "ME", registered: 42, placed: 23, highestSalary: 16.5, averageSalary: 12.70, medianSalary: 11.00, lowestSalary: 9.00, percentage: 54.76 }
      ],
      MTech: [
        { branch: "ME", registered: 10, placed: 7, highestSalary: 13.5, averageSalary: 8.97, medianSalary: 8.00, percentage: 70.00 }
      ],
      MS: [
        { branch: "MS by Research", registered: 12, placed: 8, highestSalary: 21.0, averageSalary: 11.48, medianSalary: 10.75, lowestSalary: 7.00, percentage: 66.66 }
      ],
      PhD: [
        { branch: "PhD", registered: 7, placed: 7, highestSalary: null, averageSalary: null, medianSalary: null, percentage: 100.00 }
      ]
    }
  },
  {
    year: "2022-23",
    refNo: "IITdh/SW/CDC/RTI/00079",
    date: "23/03/2026",
    notes: [
      "33 students from BTech opted for Higher Education.",
      "14 students opted for the competitive exams.",
      "01 student opted for entrepreneurship.",
      "02 students from MTech opted for the Higher education.",
      "03 students from MS opted for Higher Education.",
      "8 students from BTech opted for Higher Education."
    ],
    overall: {
      registered: 133,
      placed: 80,
      highestSalary: 52.0,
      averageSalary: 16.42,
      medianSalary: 14.00,
      percentage: 60.15
    },
    programs: {
      BTech: [
        { branch: "CSE", registered: 53, placed: 39, highestSalary: 52.0, averageSalary: 21.30, medianSalary: 17.50, percentage: 73.58 },
        { branch: "EE", registered: 40, placed: 19, highestSalary: 35.0, averageSalary: 14.69, medianSalary: 15.25, percentage: 47.50 },
        { branch: "ME", registered: 39, placed: 21, highestSalary: 21.5, averageSalary: 14.08, medianSalary: 16.00, percentage: 53.84 }
      ],
      MS: [
        { branch: "MS by Research", registered: 1, placed: 1, highestSalary: 13.0, averageSalary: 13.00, medianSalary: 13.00, percentage: 100.00, companies: "IBM , TCSR&D." }
      ]
    }
  },
  {
    year: "2021-22",
    refNo: "IITdh/SW/CDC/RTI/00079",
    date: "23/03/2026",
    notes: [
      "9 students from BTech opted for Higher Education and 3 students opted for competitive exams."
    ],
    overall: {
      registered: 105,
      placed: 94,
      highestSalary: 40.0,
      averageSalary: 14.11,
      medianSalary: 12.00,
      percentage: 89.52
    },
    programs: {
      BTech: [
        { branch: "CSE", registered: 43, placed: 42, highestSalary: 40.0, averageSalary: 18.06, medianSalary: 15.50, percentage: 97.67 },
        { branch: "EE", registered: 32, placed: 30, highestSalary: 40.0, averageSalary: 14.14, medianSalary: 12.40, percentage: 93.75 },
        { branch: "ME", registered: 30, placed: 22, highestSalary: 16.5, averageSalary: 10.14, medianSalary: 7.50, percentage: 73.33 }
      ]
    }
  },
  {
    year: "2020-21",
    refNo: "IITdh/SW/CDC/RTI/00079",
    date: "23/03/2026",
    notes: [
      "10 students opted for higher education and 04 students opted for competitive exams."
    ],
    overall: {
      registered: 93,
      participated: 84,
      placed: 51,
      highestSalary: 40.0,
      averageSalary: 10.94,
      medianSalary: 7.20,
      percentage: 60.71
    },
    programs: {
      BTech: [
        { branch: "CSE", registered: 38, participated: 37, placed: 30, highestSalary: 40.0, averageSalary: 12.10, medianSalary: null, percentage: 81.00 },
        { branch: "EE", registered: 27, participated: 24, placed: 14, highestSalary: 21.5, averageSalary: 10.00, medianSalary: null, percentage: 58.33 },
        { branch: "ME", registered: 28, participated: 23, placed: 7, highestSalary: 9.1, averageSalary: 6.30, medianSalary: null, percentage: 30.43 }
      ]
    }
  }
];

function Main() {
  const [activeTab, setActiveTab] = useState("dashboard"); // dashboard, analysis, document, export
  const [selectedYearIndex, setSelectedYearIndex] = useState(0); // Default to 2024-25
  const currentData = RTI_DATA[selectedYearIndex];

  // For data analysis page
  const [analysisBranch, setAnalysisBranch] = useState("CSE"); // CSE, EE, ME
  const [analysisMetric, setAnalysisMetric] = useState("placementPercentage"); // placementPercentage, averageSalary, registered, placed, highestSalary

  // For data comparison tool
  const [compYear1, setCompYear1] = useState("2024-25");
  const [compYear2, setCompYear2] = useState("2023-24");
  const [compBranch, setCompBranch] = useState("CSE");


  const formatSalary = (val) => {
    if (val === null || val === undefined) return "Data Not Available";
    return typeof val === "number" ? `${val} LPA` : val;
  };

  // CSV Generator
  const downloadCSV = () => {
    let csvContent = "data:text/csv;charset=utf-8,";
    csvContent += "Academic Year,Program,Branch/Category,Registered,Placed,Average Salary (LPA),Median Salary (LPA),Placement Percentage (%)\n";

    // Batch wise export (export only the selected batch)
    const yr = currentData;
    // Overall Row
    csvContent += `"${yr.year}","Overall","Total",${yr.overall.registered},${yr.overall.placed},${yr.overall.averageSalary},${yr.overall.medianSalary},${yr.overall.percentage}\n`;
    
    // Program Details
    Object.keys(yr.programs).forEach(prog => {
      yr.programs[prog].forEach(br => {
        csvContent += `"${yr.year}","${prog}","${br.branch}",${br.registered},${br.placed},${br.averageSalary || "N/A"},${br.medianSalary || "N/A"},${br.percentage}\n`;
      });
    });

    // Add disclaimer message at the bottom
    csvContent += `\n"For Highest & Lowest CTC: Salary Information is a fiduciary relationship between the employee (student) and employer (the recruiter) and institute has no information regarding highest/lowest salary packages offered. CDC maintains only Median and Average salary details for the ranking purpose only."\n`;

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `IIT_Dharwad_RTI_Placement_Data_${currentData.year}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Helper to extract timeline data for a single branch
  const getBranchTimeline = (branchName) => {
    return RTI_DATA.map(yr => {
      const bData = yr.programs.BTech ? yr.programs.BTech.find(b => b.branch === branchName) : null;
      return {
        year: yr.year,
        registered: bData ? bData.registered : 0,
        placed: bData ? bData.placed : 0,
        highestSalary: bData ? bData.highestSalary : 0,
        averageSalary: bData ? bData.averageSalary : 0,
        medianSalary: bData ? bData.medianSalary : 0,
        placementPercentage: bData ? bData.percentage : 0
      };
    }).reverse(); // chronological order
  };

  const timelineData = getBranchTimeline(analysisBranch);

  return (
    <>
      <style>{`
        .rti-container {
          background: #f8fafc;
          padding: 60px 0;
          min-height: 100vh;
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
        }

        .rti-wrapper {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 20px;
        }

        /* Tabs Styling */
        .rti-tabs {
          display: flex;
          justify-content: center;
          gap: 12px;
          margin-bottom: 40px;
          flex-wrap: wrap;
        }

        .tab-btn {
          padding: 12px 24px;
          border-radius: 30px;
          font-weight: 600;
          border: 1px solid #cbd5e1;
          background: #fff;
          color: #475569;
          cursor: pointer;
          transition: all 0.28s cubic-bezier(0.4, 0, 0.2, 1);
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.02);
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .tab-btn:hover {
          border-color: #0f172a;
          color: #0f172a;
          transform: translateY(-2px);
        }

        .tab-btn.active {
          background: linear-gradient(135deg, #0e387a, #007bff);
          border-color: transparent;
          color: #fff;
          box-shadow: 0 4px 14px rgba(0, 123, 255, 0.35);
        }

        /* Cards and Grid */
        .year-selector {
          display: flex;
          justify-content: center;
          gap: 8px;
          margin-bottom: 30px;
          flex-wrap: wrap;
        }

        .year-btn {
          padding: 8px 18px;
          border-radius: 20px;
          font-weight: 500;
          background: #e2e8f0;
          border: none;
          color: #334155;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .year-btn:hover {
          background: #cbd5e1;
        }

        .year-btn.active {
          background: #0e387a;
          color: #fff;
        }

        .kpi-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
          gap: 16px;
          margin-bottom: 40px;
        }

        .kpi-card {
          background: #fff;
          border-radius: 16px;
          padding: 20px;
          border: 1px solid #e2e8f0;
          box-shadow: 0 4px 10px rgba(50, 72, 123, 0.04);
          transition: all 0.25s ease;
          position: relative;
          overflow: hidden;
        }

        .kpi-card::before {
          content: "";
          position: absolute;
          top: 0; left: 0; right: 0; height: 4px;
          background: linear-gradient(90deg, #0e387a, #007bff);
          opacity: 0;
          transition: opacity 0.25s ease;
        }

        .kpi-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 10px 20px rgba(50, 72, 123, 0.08);
        }

        .kpi-card:hover::before {
          opacity: 1;
        }

        .kpi-label {
          font-size: 0.85rem;
          color: #64748b;
          font-weight: 600;
          text-transform: uppercase;
          margin-bottom: 8px;
          letter-spacing: 0.5px;
        }

        .kpi-value {
          font-size: 1.6rem;
          font-weight: 800;
          color: #0e387a;
          line-height: 1.2;
        }

        .kpi-subtext {
          font-size: 0.78rem;
          color: #94a3b8;
          margin-top: 6px;
        }

        /* Table Styling */
        .rti-table-card {
          background: #fff;
          border-radius: 20px;
          border: 1px solid #e2e8f0;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.03);
          margin-bottom: 30px;
          overflow: hidden;
        }

        .card-header-styled {
          background: linear-gradient(135deg, #0e387a, #125875);
          padding: 20px 24px;
          color: #fff;
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 12px;
        }

        .card-header-styled h3 {
          font-size: 1.25rem;
          font-weight: 700;
          margin: 0;
          color: #fff;
        }

        .badge-program {
          background: rgba(255, 255, 255, 0.15);
          color: #fff;
          padding: 4px 12px;
          border-radius: 12px;
          font-size: 0.8rem;
          font-weight: 600;
        }

        .table-responsive-custom {
          overflow-x: auto;
        }

        .styled-table {
          width: 100%;
          border-collapse: collapse;
          text-align: left;
        }

        .styled-table th {
          background: #f8fafc;
          padding: 14px 20px;
          font-size: 0.85rem;
          font-weight: 700;
          color: #475569;
          border-bottom: 2px solid #e2e8f0;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .styled-table td {
          padding: 16px 20px;
          font-size: 0.95rem;
          color: #334155;
          border-bottom: 1px solid #e2e8f0;
          font-weight: 500;
        }

        .styled-table tr:last-child td {
          border-bottom: none;
        }

        .styled-table tr:hover td {
          background-color: #f1f5f9;
        }

        .branch-name-td {
          font-weight: 700 !important;
          color: #0e387a !important;
        }

        .badge-percentage {
          background: #e2fbf0;
          color: #10b981;
          padding: 4px 10px;
          border-radius: 12px;
          font-weight: 700;
          font-size: 0.85rem;
          display: inline-block;
        }

        /* Note Section styling */
        .notes-card {
          background: #fff9eb;
          border-left: 5px solid #d97706;
          border-radius: 12px;
          padding: 20px 24px;
          margin-top: 30px;
          box-shadow: 0 4px 10px rgba(217, 119, 6, 0.05);
        }

        .notes-card h4 {
          color: #b45309;
          font-weight: 700;
          margin-bottom: 12px;
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .notes-card ul {
          margin: 0;
          padding-left: 20px;
          color: #451a03;
          font-size: 0.92rem;
          line-height: 1.6;
        }

        .notes-card li {
          margin-bottom: 6px;
        }

        /* Charts Styling */
        .chart-controls {
          display: flex;
          gap: 16px;
          margin-bottom: 30px;
          flex-wrap: wrap;
          background: #fff;
          padding: 18px 24px;
          border-radius: 16px;
          border: 1px solid #e2e8f0;
        }

        .control-group {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .control-group label {
          font-size: 0.8rem;
          font-weight: 700;
          color: #64748b;
          text-transform: uppercase;
        }

        .control-select {
          padding: 8px 16px;
          border-radius: 8px;
          border: 1px solid #cbd5e1;
          background-color: #fff;
          font-size: 0.9rem;
          font-weight: 600;
          color: #334155;
          cursor: pointer;
          min-width: 180px;
          transition: border-color 0.2s ease;
        }

        .control-select:focus {
          outline: none;
          border-color: #007bff;
        }

        .chart-container-inner {
          background: #fff;
          border-radius: 20px;
          border: 1px solid #e2e8f0;
          padding: 30px;
          margin-bottom: 40px;
          position: relative;
        }

        .svg-chart {
          width: 100%;
          height: 350px;
          display: block;
        }

        .chart-axis-line {
          stroke: #cbd5e1;
          stroke-width: 2px;
        }

        .chart-grid-line {
          stroke: #f1f5f9;
          stroke-width: 1px;
        }

        .chart-line {
          stroke: #007bff;
          stroke-width: 4px;
          fill: none;
          stroke-linecap: round;
          stroke-linejoin: round;
        }

        .chart-line-area {
          fill: url(#chart-gradient);
          opacity: 0.15;
        }

        .chart-point {
          fill: #fff;
          stroke: #007bff;
          stroke-width: 3px;
          cursor: pointer;
          transition: r 0.15s ease;
        }

        .chart-point:hover {
          r: 8px;
        }

        .chart-bar {
          fill: url(#bar-gradient);
          transition: opacity 0.2s ease;
        }

        .chart-bar:hover {
          opacity: 0.85;
        }

        .chart-label-text {
          font-size: 10px;
          fill: #64748b;
          font-weight: 600;
          text-anchor: middle;
        }

        .chart-value-text {
          font-size: 11px;
          fill: #0e387a;
          font-weight: 700;
          text-anchor: middle;
        }

        /* Document View Styling */
        .document-wrapper {
          background: #fdfdfd;
          border: 1px solid #e2e8f0;
          box-shadow: 0 4px 30px rgba(0, 0, 0, 0.05);
          border-radius: 12px;
          padding: 50px;
          margin-bottom: 50px;
          color: #1e293b;
          line-height: 1.6;
          max-width: 850px;
          margin-left: auto;
          margin-right: auto;
          position: relative;
        }

        .doc-header {
          display: flex;
          justify-content: space-between;
          border-bottom: 2px double #475569;
          padding-bottom: 20px;
          margin-bottom: 30px;
          align-items: center;
        }

        .doc-meta-block {
          border: 1px solid #94a3b8;
          padding: 12px 18px;
          background: #f8fafc;
          font-size: 0.88rem;
          font-family: monospace;
          border-radius: 6px;
        }

        .doc-title-block {
          text-align: right;
        }

        .doc-title-block h1 {
          font-size: 1.2rem;
          font-weight: 800;
          margin: 0 0 4px 0;
          color: #0e387a;
          text-transform: uppercase;
        }

        .doc-title-block h2 {
          font-size: 0.95rem;
          font-weight: 700;
          margin: 0 0 6px 0;
          color: #334155;
        }

        .doc-title-block p {
          font-size: 0.8rem;
          margin: 2px 0;
          color: #475569;
        }

        .doc-address {
          font-size: 0.9rem;
          margin-bottom: 24px;
        }

        .doc-subject {
          font-weight: 700;
          background: #f1f5f9;
          padding: 8px 12px;
          border-radius: 6px;
          margin-bottom: 24px;
          font-size: 0.92rem;
          border-left: 4px solid #475569;
        }

        .doc-section-title {
          font-size: 1.1rem;
          font-weight: 800;
          border-bottom: 1px solid #cbd5e1;
          padding-bottom: 6px;
          margin-top: 35px;
          margin-bottom: 15px;
          color: #0e387a;
        }

        .doc-signature {
          margin-top: 50px;
          text-align: right;
          font-size: 0.95rem;
        }

        .doc-signature img.sig-placeholder {
          height: 50px;
          margin-bottom: 8px;
        }

        /* Comparison Tool Styling */
        .comp-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 24px;
          margin-bottom: 40px;
        }

        @media (max-width: 768px) {
          .comp-grid {
            grid-template-columns: 1fr;
          }
        }

        .comp-card {
          background: #fff;
          border-radius: 16px;
          border: 1px solid #e2e8f0;
          padding: 24px;
        }

        .comp-card-header {
          border-bottom: 1px solid #f1f5f9;
          padding-bottom: 14px;
          margin-bottom: 18px;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .comp-stat-row {
          display: flex;
          justify-content: space-between;
          padding: 10px 0;
          border-bottom: 1px dashed #f1f5f9;
        }

        .comp-stat-row:last-child {
          border-bottom: none;
        }

        .comp-stat-label {
          color: #64748b;
          font-weight: 500;
          font-size: 0.9rem;
        }

        .comp-stat-value {
          font-weight: 700;
          color: #0e387a;
          font-size: 0.95rem;
        }

        .delta-badge {
          display: inline-flex;
          align-items: center;
          gap: 4px;
          padding: 2px 8px;
          border-radius: 10px;
          font-size: 0.75rem;
          font-weight: 700;
        }

        .delta-up {
          background: #e2fbf0;
          color: #10b981;
        }

        .delta-down {
          background: #fef2f2;
          color: #ef4444;
        }

        .delta-neutral {
          background: #f1f5f9;
          color: #64748b;
        }

        /* Export view styles */
        .export-card {
          background: #fff;
          border-radius: 20px;
          border: 1px solid #e2e8f0;
          padding: 40px;
          text-align: center;
          max-width: 600px;
          margin: 40px auto;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.04);
        }

        .export-icon {
          font-size: 3rem;
          color: #007bff;
          margin-bottom: 20px;
        }

        .export-btn-group {
          display: flex;
          justify-content: center;
          gap: 16px;
          margin-top: 30px;
          flex-wrap: wrap;
        }

        .export-action-btn {
          padding: 12px 28px;
          border-radius: 30px;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.2s ease;
          display: inline-flex;
          align-items: center;
          gap: 10px;
          border: none;
        }

        .btn-csv {
          background: #10b981;
          color: #fff;
        }

        .btn-csv:hover {
          background: #059669;
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(16, 185, 129, 0.3);
        }

        .btn-pdf {
          background: #ef4444;
          color: #fff;
        }

        .btn-pdf:hover {
          background: #dc2626;
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(239, 68, 68, 0.3);
        }

        /* Print Media Styles */
        @media print {
          body * {
            visibility: hidden;
          }
          .document-wrapper, .document-wrapper * {
            visibility: visible;
          }
          .document-wrapper {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
            border: none;
            box-shadow: none;
            padding: 0;
            margin: 0;
            background: #fff;
          }
        }
      `}</style>

      <Bredcom title="Home" subtitle="Placement Statistics" />

      <section className="rti-container">
        <div className="rti-wrapper">
          {/* Main Navigation Tabs */}
          <div className="rti-tabs">
            <button
              className={`tab-btn ${activeTab === "dashboard" ? "active" : ""}`}
              onClick={() => setActiveTab("dashboard")}
            >
              <i className="fa fa-chart-line" /> Interactive Dashboard
            </button>
            <button
              className={`tab-btn ${activeTab === "analysis" ? "active" : ""}`}
              onClick={() => setActiveTab("analysis")}
            >
              <i className="fa fa-chart-bar" /> Data Analysis & Trends
            </button>
            <button
              className={`tab-btn ${activeTab === "export" ? "active" : ""}`}
              onClick={() => setActiveTab("export")}
            >
              <i className="fa fa-download" /> Export Data
            </button>
          </div>

          {/* TAB 1: INTERACTIVE DASHBOARD */}
          {activeTab === "dashboard" && (
            <div>
              {/* Year Selectors */}
              <div className="year-selector">
                {RTI_DATA.map((yr, idx) => (
                  <button
                    key={yr.year}
                    className={`year-btn ${selectedYearIndex === idx ? "active" : ""}`}
                    onClick={() => setSelectedYearIndex(idx)}
                  >
                    AY {yr.year}
                  </button>
                ))}
              </div>

              {/* KPI Summary Cards */}
              <div className="kpi-grid">
                <div className="kpi-card">
                  <div className="kpi-label">Registered Students</div>
                  <div className="kpi-value">{currentData.overall.registered}</div>
                  <div className="kpi-subtext">Total across all courses</div>
                </div>
                {currentData.overall.participated !== undefined && (
                  <div className="kpi-card">
                    <div className="kpi-label">Participated Students</div>
                    <div className="kpi-value">{currentData.overall.participated}</div>
                    <div className="kpi-subtext">Students actively in placement drive</div>
                  </div>
                )}
                <div className="kpi-card">
                  <div className="kpi-label">Placed Students</div>
                  <div className="kpi-value">{currentData.overall.placed}</div>
                  <div className="kpi-subtext">Successfully placed candidates</div>
                </div>
                <div className="kpi-card">
                  <div className="kpi-label">Placement Percentage</div>
                  <div className="kpi-value">
                    {currentData.overall.percentage}%
                  </div>
                  <div className="kpi-subtext">Placement success rate</div>
                </div>
                <div className="kpi-card">
                  <div className="kpi-label">Average Package</div>
                  <div className="kpi-value">{formatSalary(currentData.overall.averageSalary)}</div>
                  <div className="kpi-subtext">Overall average CTC</div>
                </div>
                <div className="kpi-card">
                  <div className="kpi-label">Median Package</div>
                  <div className="kpi-value">{formatSalary(currentData.overall.medianSalary)}</div>
                  <div className="kpi-subtext">Overall median CTC</div>
                </div>
              </div>

              {/* Detailed Program Tables */}
              {Object.keys(currentData.programs).map((programName) => (
                <div className="rti-table-card" key={programName}>
                  <div className="card-header-styled">
                    <h3>{programName === "BTech" ? "Bachelor of Technology (B.Tech)" : programName === "MTech" ? "Master of Technology (M.Tech)" : programName === "MS" ? "MS by Research" : "Doctor of Philosophy (PhD)"}</h3>
                    <span className="badge-program">AY {currentData.year}</span>
                  </div>
                  <div className="table-responsive-custom">
                    <table className="styled-table">
                      <thead>
                        <tr>
                          <th>Branch / Category</th>
                          <th>Registered</th>
                          {currentData.year === "2020-21" && <th>Participated</th>}
                          <th>Placed</th>
                          <th>Average Salary</th>
                          <th>Median Salary</th>
                          <th>Success Rate</th>
                        </tr>
                      </thead>
                      <tbody>
                        {currentData.programs[programName].map((row) => (
                          <tr key={row.branch}>
                            <td className="branch-name-td">{row.branch}</td>
                            <td>{row.registered}</td>
                            {currentData.year === "2020-21" && <td>{row.participated !== undefined ? row.participated : "N/A"}</td>}
                            <td>{row.placed}</td>
                            <td>{formatSalary(row.averageSalary)}</td>
                            <td>{formatSalary(row.medianSalary)}</td>
                            <td>
                              <span className="badge-percentage">{row.percentage}%</span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ))}

              {/* Overall Combined Summary Table */}
              <div className="rti-table-card">
                <div className="card-header-styled" style={{ background: "linear-gradient(135deg, #0e387a, #0056b3)" }}>
                  <h3>Overall Consolidated Statistics</h3>
                  <span className="badge-program">Consolidated Report</span>
                </div>
                <div className="table-responsive-custom">
                  <table className="styled-table">
                    <thead>
                      <tr>
                        <th>Metric Type</th>
                        <th>Registered Students</th>
                        {currentData.overall.participated !== undefined && <th>Participated Students</th>}
                        <th>Placed Students</th>
                        <th>Average CTC</th>
                        <th>Median CTC</th>
                        <th>Placement Percentage</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="branch-name-td" style={{ color: "#007bff" }}>CDC Year Statistics</td>
                        <td>{currentData.overall.registered}</td>
                        {currentData.overall.participated !== undefined && <td>{currentData.overall.participated}</td>}
                        <td>{currentData.overall.placed}</td>
                        <td>{formatSalary(currentData.overall.averageSalary)}</td>
                        <td>{formatSalary(currentData.overall.medianSalary)}</td>
                        <td>
                          <span className="badge-percentage" style={{ background: "#e0f2fe", color: "#0369a1" }}>{currentData.overall.percentage}%</span>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Dynamic Note Section */}
              {currentData.notes.length > 0 && (
                <div className="notes-card">
                  <h4><i className="fa fa-info-circle" /> Career Notes & Higher Education Metrics (AY {currentData.year})</h4>
                  <ul>
                    {currentData.notes.map((note, index) => (
                      <li key={index}>{note}</li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Disclaimer Message */}
              <div style={{
                marginTop: "30px",
                padding: "20px",
                background: "#f0f9ff",
                borderRadius: "12px",
                border: "1px solid #bee3f8",
                boxShadow: "0 4px 6px rgba(0, 0, 0, 0.02)"
              }}>
                <h4 style={{ fontWeight: 700, color: "#2b6cb0", fontSize: "1rem", marginBottom: "8px", display: "flex", alignItems: "center", gap: "8px" }}>
                  <i className="fa fa-info-circle" style={{ color: "#3182ce" }} /> Disclaimer regarding Salary Packages
                </h4>
                <p style={{ fontSize: "0.9rem", color: "#2d3748", lineHeight: "1.6", margin: 0 }}>
                  <strong>For Highest & Lowest CTC:</strong> Salary Information is a fiduciary relationship between the employee (student) and employer (the recruiter) and institute has no information regarding highest/lowest salary packages offered. CDC maintains only Median and Average salary details for the ranking purpose only.
                </p>
              </div>
            </div>
          )}

          {/* TAB 2: DATA ANALYSIS & TRENDS */}
          {activeTab === "analysis" && (
            <div>
              {/* Controls */}
              <div className="chart-controls">
                <div className="control-group">
                  <label>Select Branch (B.Tech)</label>
                  <select
                    className="control-select"
                    value={analysisBranch}
                    onChange={(e) => setAnalysisBranch(e.target.value)}
                  >
                    <option value="CSE">Computer Science & Engineering (CSE)</option>
                    <option value="EE">Electrical Engineering (EE)</option>
                    <option value="ME">Mechanical Engineering (ME)</option>
                  </select>
                </div>
                <div className="control-group">
                  <label>Select Analysis Metric</label>
                  <select
                    className="control-select"
                    value={analysisMetric}
                    onChange={(e) => setAnalysisMetric(e.target.value)}
                  >
                    <option value="placementPercentage">Placement Success Rate (%)</option>
                    <option value="averageSalary">Average Salary Package (LPA)</option>
                    <option value="registered">Registered Students Count</option>
                    <option value="placed">Placed Students Count</option>
                  </select>
                </div>
              </div>

              {/* SVG Charts Card */}
              <div className="chart-container-inner">
                <h4 style={{ fontWeight: 700, color: "#0f172a", marginBottom: "20px" }}>
                  Multi-Year Placement Performance: {analysisBranch} B.Tech ({analysisMetric === "placementPercentage" ? "Success Rate" : analysisMetric === "averageSalary" ? "Average CTC" : analysisMetric === "highestSalary" ? "Highest CTC" : analysisMetric === "registered" ? "Registrations" : "Placed Count"})
                </h4>
                
                {/* SVG Visualizer */}
                <svg className="svg-chart" viewBox="0 0 500 240">
                  <defs>
                    <linearGradient id="chart-gradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#007bff" />
                      <stop offset="100%" stopColor="#007bff" stopOpacity="0" />
                    </linearGradient>
                    <linearGradient id="bar-gradient" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#0e387a" />
                      <stop offset="100%" stopColor="#007bff" />
                    </linearGradient>
                  </defs>

                  {/* Horizontal Grid lines */}
                  <line className="chart-grid-line" x1="40" y1="30" x2="460" y2="30" />
                  <line className="chart-grid-line" x1="40" y1="80" x2="460" y2="80" />
                  <line className="chart-grid-line" x1="40" y1="130" x2="460" y2="130" />
                  <line className="chart-grid-line" x1="40" y1="180" x2="460" y2="180" />

                  {/* Main Axis */}
                  <line className="chart-axis-line" x1="40" y1="180" x2="460" y2="180" />
                  <line className="chart-axis-line" x1="40" y1="20" x2="40" y2="180" />

                  {/* Dynamically plotting data points */}
                  {(() => {
                    // Extract values and calculate scale
                    const vals = timelineData.map(d => d[analysisMetric] || 0);
                    const maxVal = Math.max(...vals, 10);
                    const scaleFactor = 140 / maxVal;

                    // Plot bars or lines
                    const points = timelineData.map((d, index) => {
                      const x = 70 + index * 90;
                      const val = d[analysisMetric] || 0;
                      const y = 180 - val * scaleFactor;
                      return { x, y, val, year: d.year };
                    });

                    if (analysisMetric === "registered" || analysisMetric === "placed") {
                      // Render Bar Chart
                      return points.map((p, index) => (
                        <g key={index}>
                          <rect
                            className="chart-bar"
                            x={p.x - 20}
                            y={p.y}
                            width="40"
                            height={180 - p.y}
                            rx="4"
                          />
                          <text className="chart-value-text" x={p.x} y={p.y - 8}>{p.val}</text>
                          <text className="chart-label-text" x={p.x} y="196">AY {p.year}</text>
                        </g>
                      ));
                    } else {
                      // Render Line Chart with area fill
                      const linePath = points.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`).join(" ");
                      const areaPath = `${linePath} L ${points[points.length - 1].x} 180 L ${points[0].x} 180 Z`;
                      
                      return (
                        <g>
                          <path className="chart-line-area" d={areaPath} />
                          <path className="chart-line" d={linePath} />
                          {points.map((p, index) => (
                            <g key={index}>
                              <circle className="chart-point" cx={p.x} cy={p.y} r="6" />
                              <text className="chart-value-text" x={p.x} y={p.y - 12}>
                                {p.val === 0 ? "N/A" : analysisMetric === "placementPercentage" ? `${p.val.toFixed(1)}%` : `${p.val.toFixed(1)} LPA`}
                              </text>
                              <text className="chart-label-text" x={p.x} y="196">AY {p.year}</text>
                            </g>
                          ))}
                        </g>
                      );
                    }
                  })()}
                </svg>

                <p style={{ fontSize: "0.85rem", color: "#64748b", fontStyle: "italic", textAlign: "center", marginTop: "12px" }}>
                  * This data is derived from official consolidated placement records. Null/Zero points indicate that the course or parameters were not active or data was not officially recorded for that branch in the respective year.
                </p>
              </div>

              {/* Side-by-Side Comparison Tool */}
              <div className="rti-table-card">
                <div className="card-header-styled" style={{ background: "linear-gradient(135deg, #0e387a, #125875)" }}>
                  <h3>Academic Year Side-by-Side Comparison</h3>
                  <span className="badge-program">CDC Analytics Tool</span>
                </div>
                <div style={{ padding: "24px" }}>
                  <div style={{ display: "flex", gap: "16px", marginBottom: "24px", flexWrap: "wrap" }}>
                    <div className="control-group">
                      <label>Compare Year 1</label>
                      <select className="control-select" value={compYear1} onChange={(e) => setCompYear1(e.target.value)}>
                        {RTI_DATA.map(d => <option key={d.year} value={d.year}>{d.year}</option>)}
                      </select>
                    </div>
                    <div className="control-group">
                      <label>Compare Year 2</label>
                      <select className="control-select" value={compYear2} onChange={(e) => setCompYear2(e.target.value)}>
                        {RTI_DATA.map(d => <option key={d.year} value={d.year}>{d.year}</option>)}
                      </select>
                    </div>
                    <div className="control-group">
                      <label>Select Branch</label>
                      <select className="control-select" value={compBranch} onChange={(e) => setCompBranch(e.target.value)}>
                        <option value="CSE">CSE</option>
                        <option value="EE">EE</option>
                        <option value="ME">ME</option>
                      </select>
                    </div>
                  </div>

                  {(() => {
                    const y1Data = RTI_DATA.find(y => y.year === compYear1);
                    const y2Data = RTI_DATA.find(y => y.year === compYear2);
                    
                    const b1 = y1Data?.programs.BTech?.find(b => b.branch === compBranch);
                    const b2 = y2Data?.programs.BTech?.find(b => b.branch === compBranch);

                    const getDelta = (val1, val2, isPercent = false) => {
                      if (val1 === null || val1 === undefined || val2 === null || val2 === undefined) return null;
                      const diff = val1 - val2;
                      const classNm = diff >= 0 ? "delta-up" : "delta-down";
                      const icon = diff >= 0 ? "▲" : "▼";
                      return (
                        <span className={`delta-badge ${classNm}`}>
                          {icon} {Math.abs(diff).toFixed(2).replace(/\.00$/, "")}{isPercent ? "%" : ""}
                        </span>
                      );
                    };

                    return (
                      <div className="comp-grid">
                        <div className="comp-card">
                          <div className="comp-card-header">
                            <h4 style={{ margin: 0, fontWeight: 700 }}>AY {compYear1}</h4>
                            <span className="badge-program">{compBranch} B.Tech</span>
                          </div>
                          <div className="comp-stat-row">
                            <span className="comp-stat-label">Registered Students</span>
                            <span className="comp-stat-value">{b1 ? b1.registered : "N/A"}</span>
                          </div>
                          <div className="comp-stat-row">
                            <span className="comp-stat-label">Placed Students</span>
                            <span className="comp-stat-value">{b1 ? b1.placed : "N/A"}</span>
                          </div>
                          <div className="comp-stat-row">
                            <span className="comp-stat-label">Success Rate</span>
                            <span className="comp-stat-value">{b1 ? `${b1.percentage}%` : "N/A"}</span>
                          </div>
                          <div className="comp-stat-row">
                            <span className="comp-stat-label">Average Package</span>
                            <span className="comp-stat-value">{b1 ? formatSalary(b1.averageSalary) : "N/A"}</span>
                          </div>
                          <div className="comp-stat-row">
                            <span className="comp-stat-label">Median Package</span>
                            <span className="comp-stat-value">{b1 ? formatSalary(b1.medianSalary) : "N/A"}</span>
                          </div>
                        </div>

                        <div className="comp-card">
                          <div className="comp-card-header">
                            <h4 style={{ margin: 0, fontWeight: 700 }}>AY {compYear2}</h4>
                            <span className="badge-program">{compBranch} B.Tech</span>
                          </div>
                          <div className="comp-stat-row">
                            <span className="comp-stat-label">Registered Students</span>
                            <span className="comp-stat-value">
                              {b2 ? b2.registered : "N/A"} {getDelta(b2?.registered, b1?.registered)}
                            </span>
                          </div>
                          <div className="comp-stat-row">
                            <span className="comp-stat-label">Placed Students</span>
                            <span className="comp-stat-value">
                              {b2 ? b2.placed : "N/A"} {getDelta(b2?.placed, b1?.placed)}
                            </span>
                          </div>
                          <div className="comp-stat-row">
                            <span className="comp-stat-label">Success Rate</span>
                            <span className="comp-stat-value">
                              {b2 ? `${b2.percentage}%` : "N/A"} {getDelta(b2?.percentage, b1?.percentage, true)}
                            </span>
                          </div>
                          <div className="comp-stat-row">
                            <span className="comp-stat-label">Average Package</span>
                            <span className="comp-stat-value">
                              {b2 ? formatSalary(b2.averageSalary) : "N/A"} {getDelta(b2?.averageSalary, b1?.averageSalary)}
                            </span>
                          </div>
                          <div className="comp-stat-row">
                            <span className="comp-stat-label">Median Package</span>
                            <span className="comp-stat-value">
                              {b2 ? formatSalary(b2.medianSalary) : "N/A"} {getDelta(b2?.medianSalary, b1?.medianSalary)}
                            </span>
                          </div>
                        </div>
                      </div>
                    );
                  })()}
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: EXPORTS */}
          {activeTab === "export" && (
            <div className="export-card">
              <div className="export-icon">
                <i className="fa fa-file-export" />
              </div>
              <h2 style={{ fontWeight: 800, color: "#0e387a", marginBottom: "10px" }}>Export Placement Data</h2>
              <p style={{ color: "#64748b", fontSize: "0.95rem", lineHeight: "1.6", marginBottom: "20px" }}>
                Select the academic year (batch) below to download the batch-wise placement statistics data. The exported spreadsheet contains columns for registration, placements, average salary, median salary, and success rates.
              </p>

              <div className="control-group" style={{ alignItems: "center", marginBottom: "20px" }}>
                <label style={{ fontSize: "0.85rem", fontWeight: 700, color: "#64748b", textTransform: "uppercase", marginBottom: "8px" }}>Select Academic Year Batch</label>
                <select
                  className="control-select"
                  value={selectedYearIndex}
                  onChange={(e) => setSelectedYearIndex(Number(e.target.value))}
                  style={{ width: "200px" }}
                >
                  {RTI_DATA.map((yr, idx) => (
                    <option key={yr.year} value={idx}>
                      AY {yr.year}
                    </option>
                  ))}
                </select>
              </div>

              <div className="export-btn-group">
                <button className="export-action-btn btn-csv" onClick={downloadCSV}>
                  <i className="fa fa-file-csv" /> Download CSV (AY {currentData.year})
                </button>
              </div>

              {/* Disclaimer Message Below */}
              <div style={{
                marginTop: "40px",
                padding: "20px",
                background: "#f0f9ff",
                borderRadius: "12px",
                border: "1px solid #bee3f8",
                textAlign: "left"
              }}>
                <h4 style={{ fontWeight: 700, color: "#2b6cb0", fontSize: "0.95rem", marginBottom: "10px", display: "flex", alignItems: "center", gap: "8px" }}>
                  <i className="fa fa-info-circle" style={{ color: "#3182ce" }} /> Important Disclaimer
                </h4>
                <p style={{ fontSize: "0.88rem", color: "#2d3748", lineHeight: "1.5", margin: 0 }}>
                  <strong>For Highest & Lowest CTC:</strong> Salary Information is a fiduciary relationship between the employee (student) and employer (the recruiter) and institute has no information regarding highest/lowest salary packages offered. CDC maintains only Median and Average salary details for the ranking purpose only.
                </p>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}

export default Main;

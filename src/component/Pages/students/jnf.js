import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import axios from "axios";
import { useEffect } from "react";

const stepVariants = {
  initial: { opacity: 0, x: 100 },
  animate: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -100 },
};

const handleFileChange = (event) => {
  const files = event.target.files;
  if (files && files.length > 0) {
    const firstFile = files[0];
    console.log("Selected file:", firstFile.name);
    // Additional processing logic here
  }
};

const sections = [
  "Organization Details",
  "Contact Details",
  "Job Profile",
  "Eligibility Criteria",
  "Selection Process",
  "Salary Perks",
  "Additional Information",
  "Self Declaration",
];

const degreeData = [
  {
    degree: "B. Tech. UG",
    branches: [
      "Computer Science and Engineering",
      "Electrical Engineering",
      "Mechanical Engineering",
      "Engineering Physics",
      "Civil and Infrastructure Engineering",
      "Chemical Biochemical Engineering",
      "Mathematics Computing",
    ],
  },
  {
    degree: "B.S. Interdisciplinary Sciences-UG",
    branches: ["Physics", "Chemistry", "Mathematics", "Biology"],
  },
  {
    degree: "M. Tech. PG",
    branches: [
      "Computer Science Engineering",
      "Electrical Engineering",
      "Mechanical Engineering",
    ],
  },
  {
    degree: "M.Tech by Research PG",
    branches: [
      "Computer Science Engineering",
      "Electrical",
      "Electronics Communication Engineering",
      "Mechanical",
      "Materials and Aerospace Engineering",
    ],
  },
  {
    degree: "M.Sc. PG",
    branches: ["Physics", "Chemistry", "Mathematics", "Molecular Medicine"],
  },
  {
    degree: "Ph.D.",
    branches: [
      "Bioscience and Bioengineering",
      "Chemical Engineering",
      "Chemistry",
      "Civil Infrastructure Engineering",
      "Computer Science Engineering",
      "Electrical",
      "Electronics Communication Engineering",
      "Humanities",
      "Economics",
      "Arts Rural Technologies",
      "Mechanical",
      "Materials Aerospace Engineering",
      "Mathematics",
      "Physics",
    ],
  },
];



//  CDC IIT DHARWAD THEME COLORS 
const cdcColors = {
  primary: "#1a237e",     // Dark blue from CDC website
  secondary: "#283593",   // Medium blue
  accent: "#3949ab",      // Light blue
  lightBg: "#e8eaf6",     // Very light blue
  textDark: "#1a237e",    // Dark text
  textLight: "#5c6bc0",   // Light text
  white: "#ffffff",
  border: "#c5cae9",      // Light border
};

//  STYLES WITH CDC THEME 
// Dynamic input style with error highlighting


const labelStyle = {
  display: "block",
  fontWeight: 700,
  marginBottom: 7,
  marginTop: 18,
  color: cdcColors.primary,
  fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  fontSize: 15,
};

const buttonStyle = {
  padding: "12px 26px",
  background: `linear-gradient(135deg, ${cdcColors.primary}, ${cdcColors.secondary})`,
  color: cdcColors.white,
  fontWeight: 700,
  border: "none",
  borderRadius: 10,
  cursor: "pointer",
  fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  transition: "background 0.3s ease",
  boxShadow: `0 6px 12px rgba(26, 35, 126, 0.4)`,
};

const secondaryButtonStyle = {
  ...buttonStyle,
  background: cdcColors.lightBg,
  color: cdcColors.primary,
  boxShadow: "none",
};

const containerStyle = {
  maxWidth: 700,
  margin: "2rem auto",
  backgroundColor: cdcColors.white,
  padding: 30,
  boxShadow: `0 0 25px rgba(26, 35, 126, 0.15)`,
  borderRadius: 15,
  fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
};

const headerStyle = {
  textAlign: "center",
  marginBottom: 8,
  color: cdcColors.primary,
};

const subHeaderStyle = {
  textAlign: "center",
  color: cdcColors.textLight,
  marginBottom: 30,
  fontSize: 16,
};

const requiredLabelStyle = {
  ...labelStyle,
  position: "relative",
};

const requiredAsteriskStyle = {
  color: "#e74c3c",
  marginLeft: 4,
  fontWeight: "bold",
};



// Preview Field Component
const PreviewField = ({ label, value }) => (
  <div style={{ marginBottom: 12 }}>
    <strong style={{ color: cdcColors.textDark, fontSize: 14 }}>{label}:</strong>
    <div style={{ 
      color: "#34495e", 
      fontSize: 15, 
      padding: "8px 12px", 
      backgroundColor: "#f8f9fa", 
      borderRadius: 6,
      border: "1px solid #e9ecef",
      marginTop: 4
    }}>
      {value || <span style={{ color: "#95a5a6", fontStyle: "italic" }}>Not provided</span>}
    </div>
  </div>
);


// Error Message Component
const ErrorMessage = ({ message }) => (
  <div style={{
    color: "#e74c3c",
    fontSize: 12,
    marginTop: -10,
    marginBottom: 10,
    display: "flex",
    alignItems: "center",
    gap: 4
  }}>
    <span style={{ fontSize: 14 }}>⚠</span> {message}
  </div>
);

// Preview Styles
const previewSectionStyle = {
  backgroundColor: cdcColors.lightBg,
  padding: 20,
  borderRadius: 10,
  marginBottom: 20,
  border: `1px solid ${cdcColors.border}`
};

const previewHeadingStyle = {
  color: cdcColors.primary,
  marginBottom: 15,
  paddingBottom: 8,
  borderBottom: `2px solid ${cdcColors.accent}`
};



export default function JNFForm() {
  const [previewMode, setPreviewMode] = useState(false);
  const [step, setStep] = useState(0);
  const [formType, setFormType] = useState("JNF"); // or "INF" or "INF+JNF"
  const [batchSelection, setBatchSelection] = useState(null); // Stores batch type like "2026-FT", "2027-UG-Summer", etc.
  const [showForm, setShowForm] = useState(false);
  const [selectedForms, setSelectedForms] = useState(["JNF"]);



  // loading state

  const [isLoading, setIsLoading] = useState(false);

  const [errors, setErrors] = useState({});

   // Helper function to get error for a field
  const getFieldError = (fieldName) => {
    return errors[fieldName];
  };

    // Dynamic input style with error highlighting
  const getInputStyle = (fieldName) => ({
    width: "100%",
    padding: 10,
    marginBottom: 14,
    borderRadius: 8,
    border: `1.5px solid ${getFieldError(fieldName) ? "#e74c3c" : cdcColors.accent}`,
    fontSize: 14,
    boxSizing: "border-box",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    color: cdcColors.textDark,
    backgroundColor: getFieldError(fieldName) ? "#ffe6e6" : cdcColors.lightBg,
    transition: "border-color 0.3s ease, background-color 0.3s ease",
  });


  useEffect(() => {
    // Scroll to top when step changes
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  }, [step]);

    //  RESET FUNCTION 
  const resetForm = () => {
    setStep(0);
    setPreviewMode(false);
    // Reset form data to initial state
    setFormData({
      companyName: "",
      postalAddress: "",
      establishmentDate: "",
      numEmployees: "",
      socialMedia: "",
      website: "",
      orgType: "",
      mncLocation: "",
      industrySector: [],
      contact1: { name: "", designation: "", email: "", mobile: "", landline: "" },
      contact2: { name: "", designation: "", email: "", mobile: "", landline: "" },
      jobTitle: "",
      jobDesignation: "",
      jobDescription: "",
      minHires: "",
      expHires: "",
      jobLocation: "",
      eligibleBranches: [],
      eligibleDepartments: "",
      openToPwD: "No",
      disabilityNotAccepted: "",
      cgpaCriteria: "No",
      minCgpa: "",
      backlogEligibility: "No",
      maxBacklogs: "",
      shortlistFromResume: "No",
      modeOfSelection: "",
      prePlacementTalk: "No",
      prePlacementDuration: "",
      writtenTest: "No",
      writtenTestMode: "",
      aptitudeTest: "No",
      technicalTest: "No",
      writtenTestDuration: "",
      otherScreening: "No",
      otherScreeningDesc: "",
      personalInterview: "No",
      technicalInterview: "No",
      hrRound: "No",
      psychometricTest: "No",
      medicalTest: "No",
      ctcINR: "",
      ctcForeign: "",
      grossPerAnnum: "",
      takeHomeSalary: "",
      baseSalary: "",
      joiningBonus: "",
      relocationBonus: "",
      bond: "No",
      bondDuration: "",
      bondAmount: "",
      medicalAllowance: "",
      retentionBonus: "",
      deductions: "",
      perks: "",
      medicalRequirements: "",
      additionalInfo: "",
      selfDeclaration: false,
      nameDeclaration: "",
      designationDeclaration: "",
      dateDeclaration: "",
      signatureDeclaration: "",
      ugStipend: "",
      pgStipend: "",
      ugCtc: "",
      pgCtc: "",
      internshipPeriod: "",
      ipNormsFile: "",
      requiredSkills: "",
      eligibleBatches: [],
      groupDiscussion: "",
      totalRounds: "",
      accommodation: "",
      ppoProvision: "",
      ppoCtc: "",
      ppoDate: "",
      companyTurnover: "",
    });
  };

  const [formData, setFormData] = useState({
    companyName: "",
    postalAddress: "",
    establishmentDate: "",
    numEmployees: "",
    socialMedia: "",
    website: "",
    orgType: "",
    mncLocation: "",
    industrySector: [],
    contact1: { name: "", designation: "", email: "", mobile: "", landline: "" },
    contact2: { name: "", designation: "", email: "", mobile: "", landline: "" },
    jobTitle: "",
    jobDesignation: "",
    jobDescription: "",
    minHires: "",
    expHires: "",
    jobLocation: "",

    eligibleBranches: [],
    eligibleDepartments: "",
    openToPwD: "No",
    disabilityNotAccepted: "",
    cgpaCriteria: "No",
    minCgpa: "",
    backlogEligibility: "No",
    maxBacklogs: "",
    shortlistFromResume: "No",
    modeOfSelection: "",
    prePlacementTalk: "No",
    prePlacementDuration: "",
    writtenTest: "No",
    writtenTestMode: "",
    aptitudeTest: "No",
    technicalTest: "No",
    writtenTestDuration: "",
    otherScreening: "No",
    otherScreeningDesc: "",
    personalInterview: "No",
    technicalInterview: "No",
    hrRound: "No",
    psychometricTest: "No",
    medicalTest: "No",
    ctcINR: "",
    ctcForeign: "",
    grossPerAnnum: "",
    takeHomeSalary: "",
    baseSalary: "",
    joiningBonus: "",
    relocationBonus: "",
    bond: "No",
    bondDuration: "",
    bondAmount: "",
    medicalAllowance: "",
    retentionBonus: "",
    deductions: "",
    perks: "",
    medicalRequirements: "",
    additionalInfo: "",
    selfDeclaration: false,
    nameDeclaration: "",
    designationDeclaration: "",
    dateDeclaration: "",
    signatureDeclaration: "",
    
    // ========== NEW FIELDS ADDED FOR UG/PG STIPEND AND CTC ==========
    ugStipend: "",
    pgStipend: "",
    ugCtc: "",
    pgCtc: "",
    
    // New INF fields
    internshipPeriod: "",
    ipNormsFile: "",
    requiredSkills: "",
    eligibleBatches: [],
    groupDiscussion: "",
    totalRounds: "",
    accommodation: "",
    ppoProvision: "",
    ppoCtc: "",
    ppoDate: "",
    companyTurnover: "",
  });

  

  // ========== STEP VALIDATION FUNCTION WITH FIELD-LEVEL ERRORS ==========
function validateStep(stepNumber) {
  const newErrors = {};
  let isValid = true;

  switch (stepNumber) {
    case 0: // Organization Details step
      if (!formData.companyName.trim()) {
        newErrors.companyName = "Company Name is required";
        isValid = false;
      }
      if (!formData.postalAddress.trim()) {
        newErrors.postalAddress = "Postal Address is required";
        isValid = false;
      }
      if (!formData.website.trim()) {
        newErrors.website = "Website is required";
        isValid = false;
      }
      if (!formData.orgType.trim()) {
        newErrors.orgType = "Organization Type is required";
        isValid = false;
      }
      break;

    case 1: // Contact Details step
      if (!formData.contact1.name.trim()) {
        newErrors.contact1_name = "Primary Contact Name is required";
        isValid = false;
      }
      if (!formData.contact1.designation.trim()) {
        newErrors.contact1_designation = "Primary Contact Designation is required";
        isValid = false;
      }
      if (!formData.contact1.email.trim()) {
        newErrors.contact1_email = "Primary Contact Email is required";
        isValid = false;
      }
      if (!formData.contact1.mobile.trim()) {
        newErrors.contact1_mobile = "Primary Contact Mobile is required";
        isValid = false;
      }
      break;

    case 2: // Job Profile
      if (!formData.jobTitle.trim()) {
        newErrors.jobTitle = "Job Title is required";
        isValid = false;
      }
      if (!formData.jobDesignation.trim()) {
        newErrors.jobDesignation = "Job Designation is required";
        isValid = false;
      }
      if (!formData.jobDescription.trim()) {
        newErrors.jobDescription = "Job Description is required";
        isValid = false;
      }
      break;

    case 3: // Eligibility Criteria step
      if (formData.backlogEligibility === "Yes" && !formData.maxBacklogs.trim()) {
        newErrors.maxBacklogs = "Maximum number of allowed backlogs is required";
        isValid = false;
      }
      break;

    case 5: // Salary/Stipend step
      if ((formType === "INF" || formType === "INF+JNF") && !formData.ugStipend) {
        newErrors.ugStipend = "UG Stipend is required";
        isValid = false;
      }
      if ((formType === "INF" || formType === "INF+JNF") && !formData.pgStipend) {
        newErrors.pgStipend = "PG Stipend is required";
        isValid = false;
      }
      if ((formType === "JNF" || formType === "INF+JNF") && !formData.ugCtc) {
        newErrors.ugCtc = "UG CTC is required";
        isValid = false;
      }
      if ((formType === "JNF" || formType === "INF+JNF") && !formData.pgCtc) {
        newErrors.pgCtc = "PG CTC is required";
        isValid = false;
      }
      break;

    case 7: // Self Declaration
      if (!formData.nameDeclaration.trim()) {
        newErrors.nameDeclaration = "Name is required";
        isValid = false;
      }
      if (!formData.designationDeclaration.trim()) {
        newErrors.designationDeclaration = "Designation is required";
        isValid = false;
      }
      if (!formData.dateDeclaration.trim()) {
        newErrors.dateDeclaration = "Date is required";
        isValid = false;
      }
      if (!formData.signatureDeclaration.trim()) {
        newErrors.signatureDeclaration = "Signature is required";
        isValid = false;
      }
      if (!formData.selfDeclaration) {
        newErrors.selfDeclaration = "You must agree to the declaration";
        isValid = false;
      }
      break;

    default:
      break;
  }

  setErrors(newErrors);
  return isValid;
}




  // ========== BATCH SELECTION SCREEN - UPDATED WITH NEW OPTIONS ==========
  if (!showForm) {
    return (
      <div style={containerStyle}>
        <h1 style={headerStyle}>Campus Placement Form</h1>
        <p style={subHeaderStyle}>Indian Institute of Technology Dharwad</p>
        
        <div style={{ 
          textAlign: "center", 
          marginTop: 40,
        }}>
          
          {/* ========== 2026 BATCH OPTIONS - COMPLETELY REPLACED ========== */}
          <div style={{ 
            backgroundColor: cdcColors.lightBg,
            padding: 25,
            borderRadius: 12,
            border: `2px solid ${cdcColors.accent}`,
            marginBottom: 30
          }}>
            <h2 style={{ color: cdcColors.primary, marginBottom: 20, textAlign: "center" }}>
              2026 Graduating Batch - Select Hiring Type
            </h2>
            
            <div style={{ display: "flex", flexDirection: "column", gap: 15 }}>
              {/* Full Time Only */}
              <button
                style={{ 
                  ...buttonStyle,
                  padding: "18px",
                  fontSize: "15px",
                  background: batchSelection === "2026-FT" 
                    ? `linear-gradient(135deg, ${cdcColors.primary}, ${cdcColors.secondary})` 
                    : `linear-gradient(135deg, ${cdcColors.secondary}, ${cdcColors.accent})`
                }}
                onClick={() => {
                  setBatchSelection("2026-FT");
                  setFormType("JNF");
                  setSelectedForms(["JNF"]);
                  setShowForm(true);
                }}
              >
                <div style={{ fontWeight: "bold" }}>Full Time Roles Only</div>
                <div style={{ fontSize: "13px", opacity: 0.9, marginTop: 5 }}>
                  JNF Only
                </div>
              </button>

              {/* Internship + Full Time */}
              <button
                style={{ 
                  ...buttonStyle,
                  padding: "18px",
                  fontSize: "15px",
                  background: batchSelection === "2026-INF-JNF" 
                    ? `linear-gradient(135deg, ${cdcColors.primary}, ${cdcColors.secondary})` 
                    : `linear-gradient(135deg, ${cdcColors.secondary}, ${cdcColors.accent})`
                }}
                onClick={() => {
                  setBatchSelection("2026-INF-JNF");
                  setFormType("INF+JNF");
                  setSelectedForms(["INF", "JNF"]);
                  setShowForm(true);
                }}
              >
                <div style={{ fontWeight: "bold" }}>Internship + Full Time</div>
                <div style={{ fontSize: "13px", opacity: 0.9, marginTop: 5 }}>
                  Internship (Jan 2026 - June 2026) + Full Time
                </div>
              </button>

              {/* Internship Only */}
              <button
                style={{ 
                  ...buttonStyle,
                  padding: "18px",
                  fontSize: "15px",
                  background: batchSelection === "2026-INF" 
                    ? `linear-gradient(135deg, ${cdcColors.primary}, ${cdcColors.secondary})` 
                    : `linear-gradient(135deg, ${cdcColors.secondary}, ${cdcColors.accent})`
                }}
                onClick={() => {
                  setBatchSelection("2026-INF");
                  setFormType("INF");
                  setSelectedForms(["INF"]);
                  setShowForm(true);
                }}
              >
                <div style={{ fontWeight: "bold" }}>Internship Only</div>
                <div style={{ fontSize: "13px", opacity: 0.9, marginTop: 5 }}>
                  Internship Period: Jan 2026 - June 2026
                </div>
              </button>
            </div>
          </div>

          {/* ========== 2027 BATCH OPTIONS - COMPLETELY REPLACED ========== */}
          <div style={{ 
            backgroundColor: cdcColors.lightBg,
            padding: 25,
            borderRadius: 12,
            border: `2px solid ${cdcColors.accent}`
          }}>
            <h2 style={{ color: cdcColors.primary, marginBottom: 20, textAlign: "center" }}>
              2027 Graduating Batch - Select Internship Type
            </h2>
            
            <div style={{ display: "flex", flexDirection: "column", gap: 15 }}>
              {/* UG Summer Internship */}
              <button
                style={{ 
                  ...buttonStyle,
                  padding: "18px",
                  fontSize: "15px",
                  background: batchSelection === "2027-UG-Summer" 
                    ? `linear-gradient(135deg, ${cdcColors.primary}, ${cdcColors.secondary})` 
                    : `linear-gradient(135deg, ${cdcColors.secondary}, ${cdcColors.accent})`
                }}
                onClick={() => {
                  setBatchSelection("2027-UG-Summer");
                  setFormType("INF");
                  setSelectedForms(["INF"]);
                  setShowForm(true);
                }}
              >
                <div style={{ fontWeight: "bold" }}>UG - Summer Internship</div>
                <div style={{ fontSize: "13px", opacity: 0.9, marginTop: 5 }}>
                  2-3 Months (May - July 2026)
                </div>
              </button>

              {/* PG Options */}
              <div style={{ 
                padding: 15,
                backgroundColor: cdcColors.white,
                borderRadius: 8,
                border: `1px solid ${cdcColors.border}`
              }}>
                <h4 style={{ color: cdcColors.primary, marginBottom: 10, textAlign: "center" }}>
                  PG Internship Options
                </h4>
                
                <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                  {/* PG Summer */}
                  <button
                    style={{ 
                      ...buttonStyle,
                      padding: "12px",
                      fontSize: "14px",
                      background: batchSelection === "2027-PG-Summer" 
                        ? `linear-gradient(135deg, ${cdcColors.primary}, ${cdcColors.secondary})` 
                        : `linear-gradient(135deg, ${cdcColors.secondary}, ${cdcColors.accent})`
                    }}
                    onClick={() => {
                      setBatchSelection("2027-PG-Summer");
                      setFormType("INF");
                      setSelectedForms(["INF"]);
                      setShowForm(true);
                    }}
                  >
                    <div style={{ fontWeight: "bold" }}>Summer Internship (2-3 Months)</div>
                    <div style={{ fontSize: "12px", opacity: 0.9, marginTop: 3 }}>
                      May - July 2026
                    </div>
                  </button>

                  {/* PG Long */}
                  <button
                    style={{ 
                      ...buttonStyle,
                      padding: "12px",
                      fontSize: "14px",
                      background: batchSelection === "2027-PG-Long" 
                        ? `linear-gradient(135deg, ${cdcColors.primary}, ${cdcColors.secondary})` 
                        : `linear-gradient(135deg, ${cdcColors.secondary}, ${cdcColors.accent})`
                    }}
                    onClick={() => {
                      setBatchSelection("2027-PG-Long");
                      setFormType("INF");
                      setSelectedForms(["INF"]);
                      setShowForm(true);
                    }}
                  >
                    <div style={{ fontWeight: "bold" }}>Long Internship (6-11 Months)</div>
                    <div style={{ fontSize: "12px", opacity: 0.9, marginTop: 3 }}>
                      Flexible duration
                    </div>
                  </button>

                  {/* PG Both */}
                  <button
                    style={{ 
                      ...buttonStyle,
                      padding: "12px",
                      fontSize: "14px",
                      background: batchSelection === "2027-PG-Both" 
                        ? `linear-gradient(135deg, ${cdcColors.primary}, ${cdcColors.secondary})` 
                        : `linear-gradient(135deg, ${cdcColors.secondary}, ${cdcColors.accent})`
                    }}
                    onClick={() => {
                      setBatchSelection("2027-PG-Both");
                      setFormType("INF");
                      setSelectedForms(["INF"]);
                      setShowForm(true);
                    }}
                  >
                    <div style={{ fontWeight: "bold" }}>Both Types Available</div>
                    <div style={{ fontSize: "12px", opacity: 0.9, marginTop: 3 }}>
                      Summer (2-3 months) + Long (6-11 months)
                    </div>
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div style={{ 
            marginTop: 30, 
            padding: 15, 
            backgroundColor: cdcColors.lightBg, 
            borderRadius: 8,
            border: `1px solid ${cdcColors.border}`
          }}>
            <p style={{ color: cdcColors.primary, fontSize: 14, margin: 0 }}>
              <strong>Note:</strong> 2027 batch is only eligible for internships
            </p>
          </div>
        </div>
      </div>
    );
  }

function handleChange(e) {
  const { name, value, type, checked, options } = e.target;
  
  // Clear error for this field when user starts typing
  if (name.includes(".")) {
    const [parent, child] = name.split(".");
    const errorKey = `${parent}_${child}`;
    if (errors[errorKey]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[errorKey];
        return newErrors;
      });
    }
    setFormData({
      ...formData,
      [parent]: { ...formData[parent], [child]: value },
    });
  } else {
    // Clear error for this field
    if (errors[name]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
    
    if (type === "checkbox") {
      setFormData({ ...formData, [name]: checked });
    } else if (type === "select-multiple") {
      const values = [];
      for (let i = 0; i < options.length; i++) {
        if (options[i].selected) values.push(options[i].value);
      }
      setFormData({ ...formData, [name]: values });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  }
}

  function EligibleDegreesSection() {
    return (
      <div>
        <h3 style={{ color: cdcColors.primary, marginBottom: 20 }}>Eligible Academic Degrees</h3>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: 20,
            justifyContent: "space-between",
            marginBottom: 10,
          }}
        >
          {degreeData.map(({ degree, branches }) => (
            <div
              key={degree}
              style={{
                flex: "1 1 30%",
                borderRadius: 10,
                padding: 20,
                border: `2px solid ${cdcColors.border}`,
                backgroundColor: cdcColors.lightBg,
                fontWeight: 600,
                color: cdcColors.primary,
                fontSize: 16,
                display: "flex",
                flexDirection: "column",
              }}
            >
              {/* Degree Header - NOT Clickable */}
              <div 
                style={{ 
                  fontWeight: "bold", 
                  marginBottom: 15,
                  padding: "10px",
                  backgroundColor: cdcColors.primary,
                  color: "white",
                  borderRadius: "6px",
                  textAlign: "center",
                  fontSize: "15px"
                }}
              >
                {degree}
              </div>

              {/* Branches - Always visible and selectable */}
              <div style={{ marginTop: 5 }}>
                <div style={{ 
                  display: "flex", 
                  flexWrap: "wrap", 
                  gap: 8,
                  justifyContent: "center"
                }}>
                  {branches.map((branch) => {
                    const branchKey = `${degree}:${branch}`;
                    return (
                      <label
                        key={branchKey}
                        style={{
                          padding: "8px 12px",
                          borderRadius: 6,
                          border: formData.eligibleBranches.includes(branchKey)
                            ? `2px solid ${cdcColors.primary}`
                            : `1px solid ${cdcColors.border}`,
                          backgroundColor: formData.eligibleBranches.includes(branchKey)
                            ? cdcColors.accent
                            : "white",
                          cursor: "pointer",
                          fontWeight: 600,
                          color: formData.eligibleBranches.includes(branchKey)
                            ? "white"
                            : cdcColors.primary,
                          fontSize: 12,
                          userSelect: "none",
                          outline: "none",
                          display: "flex",
                          alignItems: "center",
                          flex: "1 1 100%",
                          minWidth: "150px",
                          transition: "all 0.2s ease",
                          marginBottom: "8px"
                        }}
                      >
                        <input
                          type="checkbox"
                          checked={formData.eligibleBranches.includes(branchKey)}
                          onChange={() => toggleBranch(degree, branch)}
                          style={{ marginRight: 8 }}
                        />
                        {branch}
                      </label>
                    );
                  })}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Toggle branch selection
  function toggleBranch(degree, branch) {
  const branchKey = `${degree}:${branch}`; // Create unique key
  const currentBranches = formData.eligibleBranches;
  
  if (currentBranches.includes(branchKey)) {
    setFormData({
      ...formData,
      eligibleBranches: currentBranches.filter(b => b !== branchKey),
    });
  } else {
    setFormData({
      ...formData,
      eligibleBranches: [...currentBranches, branchKey],
    });
  }
}

  // Get branches for a specific degree
  function getBranchesForDegree(degree) {
    return formData.eligibleBranches
      .filter(branchKey => branchKey.startsWith(`${degree}:`))
      .map(branchKey => branchKey.split(':')[1]);
  }

  // ========== UPDATED NEXT STEP WITH VALIDATION ==========
 function nextStep() {
  // Validate current step before proceeding
  if (!validateStep(step)) {
    // Scroll to the top to show errors
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
    return;
  }
  
  // Clear errors for current step when moving to next step
  setErrors({});
  
  if (step < sections.length - 1) setStep(step + 1);
}

  function prevStep() {
  // Clear errors when going back
  setErrors({});
  if (step > 0) setStep(step - 1);
}

  // Compose email body with form data
  function getEmailBody() {
    let body = `${formType === "INF" ? "Internship" : "Job"} Notification Form Details:%0D%0A%0D%0A`;

    body += `Organization Details:%0D%0A`;
    body += `Company Name: ${formData.companyName}%0D%0A`;
    body += `Postal Address: ${formData.postalAddress}%0D%0A`;
    body += `Date of Establishment: ${formData.establishmentDate}%0D%0A`;
    body += `Number of Employees: ${formData.numEmployees}%0D%0A`;
    body += `Social Media: ${formData.socialMedia}%0D%0A`;
    body += `Website: ${formData.website}%0D%0A`;
    body += `Type of Organization: ${formData.orgType}%0D%0A`;
    body += `MNC Location: ${formData.mncLocation}%0D%0A`;
    body += `Industry Sector: ${formData.industrySector.join(", ")}%0D%0A%0D%0A`;

    body += `Contact Details:%0D%0A`;
    body += `Primary Contact: ${formData.contact1.name}, ${formData.contact1.designation}, ${formData.contact1.email}, ${formData.contact1.mobile}, ${formData.contact1.landline}%0D%0A`;
    if (formData.contact2.name)
      body += `Secondary Contact: ${formData.contact2.name}, ${formData.contact2.designation}, ${formData.contact2.email}, ${formData.contact2.mobile}, ${formData.contact2.landline}%0D%0A%0D%0A`;

    body += `${formType === "INF" ? "Internship" : "Job"} Profile:%0D%0A`;
    body += `${formType === "INF" ? "Internship" : "Job"} Title: ${formData.jobTitle}%0D%0A`;
    body += `${formType === "INF" ? "Internship" : "Job"} Designation: ${formData.jobDesignation}%0D%0A`;
    body += `${formType === "INF" ? "Internship" : "Job"} Description: ${formData.jobDescription}%0D%0A`;
    
    if (formType === "INF") {
      body += `Preferred Period: ${formData.internshipPeriod}%0D%0A`;
      body += `Required Skills: ${formData.requiredSkills}%0D%0A`;
    }
    
    body += `Minimum Hires: ${formData.minHires}%0D%0A`;
    body += `Expected Hires: ${formData.expHires}%0D%0A`;
    body += `${formType === "INF" ? "Internship" : "Job"} Location: ${formData.jobLocation}%0D%0A%0D%0A`;

    body += `Eligibility Criteria:%0D%0A`;
    
    // Show branches for all selected degrees
    degreeData.forEach(({ degree }) => {
      const branches = getBranchesForDegree(degree);
      if (branches.length > 0) {
        body += `${degree} Branches: ${branches.join(", ")}%0D%0A`;
      }
    });

    if (formType === "INF" && formData.eligibleBatches.length > 0) {
      body += `Eligible Batches: ${formData.eligibleBatches.join(", ")}%0D%0A`;
    }

    body += `Departments: ${formData.eligibleDepartments}%0D%0A`;
    body += `Open to PwD: ${formData.openToPwD}%0D%0A`;
    if (formData.openToPwD === "No")
      body += `Disabilities Not Accepted: ${formData.disabilityNotAccepted}%0D%0A`;
    body += `CGPA Criteria: ${formData.cgpaCriteria}%0D%0A`;
    if (formData.cgpaCriteria === "Yes")
      body += `Minimum CGPA: ${formData.minCgpa}%0D%0A`;
    body += `Backlog Eligibility: ${formData.backlogEligibility}%0D%0A%0D%0A`;

    body += `Selection Process:%0D%0A`;
    body += `Shortlist from Resume: ${formData.shortlistFromResume}%0D%0A`;
    body += `Mode of Selection: ${formData.modeOfSelection}%0D%0A`;
    body += `Pre-Placement Talk: ${formData.prePlacementTalk}%0D%0A`;
    if (formData.prePlacementTalk === "Yes")
      body += `Talk Duration: ${formData.prePlacementDuration}%0D%0A`;
    body += `Written Test: ${formData.writtenTest}%0D%0A`;
    if (formData.writtenTest === "Yes")
      body += `Written Test Mode: ${formData.writtenTestMode}%0D%0A`;
    body += `Aptitude Test: ${formData.aptitudeTest}%0D%0A`;
    body += `Technical Test: ${formData.technicalTest}%0D%0A`;
    body += `Written Test Duration: ${formData.writtenTestDuration}%0D%0A`;
    
    if (formType === "INF") {
      body += `Group Discussion: ${formData.groupDiscussion}%0D%0A`;
      body += `Total Rounds: ${formData.totalRounds}%0D%0A`;
    }
    
    body += `Other Screening: ${formData.otherScreening}%0D%0A`;
    if (formData.otherScreening === "Yes")
      body += `Other Screening Description: ${formData.otherScreeningDesc}%0D%0A`;
    body += `Technical Interview: ${formData.technicalInterview}%0D%0A`;
    body += `HR Round: ${formData.hrRound}%0D%0A`;
    body += `Psychometric Test: ${formData.psychometricTest}%0D%0A`;
    body += `Medical Test: ${formData.medicalTest}%0D%0A%0D%0A`;

    body += `${formType === "INF" ? "Stipend / Compensation" : "Salary Perks"}:%0D%0A`;
    
    // ========== ADDED UG/PG STIPEND AND CTC FIELDS TO EMAIL ==========
    if (formType === "INF" || formType === "INF+JNF") {
      body += `UG Stipend (per month): ${formData.ugStipend}%0D%0A`;
      body += `PG Stipend (per month): ${formData.pgStipend}%0D%0A`;
    }
    if (formType === "JNF" || formType === "INF+JNF") {
      body += `UG CTC (per annum): ${formData.ugCtc}%0D%0A`;
      body += `PG CTC (per annum): ${formData.pgCtc}%0D%0A`;
    }
    
    body += `CTC INR: ${formData.ctcINR}%0D%0A`;
    body += `CTC Foreign: ${formData.ctcForeign}%0D%0A`;
    body += `Gross per Annum: ${formData.grossPerAnnum}%0D%0A`;
    body += `Take Home Salary: ${formData.takeHomeSalary}%0D%0A`;
    body += `Base Salary: ${formData.baseSalary}%0D%0A`;
    body += `Joining Bonus: ${formData.joiningBonus}%0D%0A`;
    body += `Relocation Bonus: ${formData.relocationBonus}%0D%0A`;
    body += `Perks: ${formData.perks}%0D%0A`;
    
    if (formType === "INF") {
      body += `Accommodation: ${formData.accommodation}%0D%0A`;
      body += `PPO Provision: ${formData.ppoProvision}%0D%0A`;
      if (formData.ppoProvision === "Yes") {
        body += `PPO CTC: ${formData.ppoCtc}%0D%0A`;
        body += `PPO Confirmation Date: ${formData.ppoDate}%0D%0A`;
      }
    }
    
    body += `Bond: ${formData.bond}%0D%0A`;
    if (formData.bond === "Yes") {
      body += `Bond Duration: ${formData.bondDuration}%0D%0A`;
      body += `Bond Amount: ${formData.bondAmount}%0D%0A`;
    }
    body += `Medical Allowance: ${formData.medicalAllowance}%0D%0A`;
    body += `Retention Bonus: ${formData.retentionBonus}%0D%0A`;
    body += `Deductions: ${formData.deductions}%0D%0A%0D%0A`;

    body += `Additional Information:%0D%0A`;
    body += `Medical Requirements: ${formData.medicalRequirements}%0D%0A`;
    body += `Additional Info: ${formData.additionalInfo}%0D%0A%0D%0A`;

    body += `Self Declaration:%0D%0A`;
    body += `Name: ${formData.nameDeclaration}%0D%0A`;
    body += `Designation: ${formData.designationDeclaration}%0D%0A`;
    body += `Date: ${formData.dateDeclaration}%0D%0A`;
    body += `Signature: ${formData.signatureDeclaration}%0D%0A`;

    return encodeURIComponent(body);
  }

  // On submit, 
  const API_BASE = 'http://127.0.0.1:8000/api';

async function handleFinalSubmit() {
  setIsLoading(true); // Start loading
  
  try {
    let endpoint;

    if (formType === "INF+JNF") {
      // For combined form - you'll need to create this backend endpoint
      await axios.post(`${API_BASE}/generate-combined-pdf/`, {
        ...formData,
        formType: "INF+JNF",
        formTitle: "Internship + Job Notification Form (INF + JNF)"
      });
      alert("Combined INF+JNF PDF emailed successfully!");
    } else if (formType === "INF") {
      await axios.post(`${API_BASE}/generate-inf-pdf/`, formData);
      alert("INF PDF emailed successfully!");
    } else {
      await axios.post(`${API_BASE}/generate-jnf-pdf/`, formData);
      alert("JNF PDF emailed successfully!");
    }
  } catch (error) {
    const msg = error.response?.data?.error || error.message || "Unknown error";
    console.error("PDF Generation Error:", msg);
    alert(`Failed to send PDF. ${msg}`);
  } finally {
    setIsLoading(false); // Stop loading regardless of success/error
  }
}

async function handleSubmit(e) {
  e.preventDefault();
  try {
    let endpoint;

    if (formType === "INF+JNF") {
      await axios.post(`${API_BASE}/submit-jnf/`, formData);
      await axios.post(`${API_BASE}/submit-inf/`, formData);
      alert("Both JNF and INF forms submitted successfully!");
      return;
    } else if (formType === "INF") {
      endpoint = `${API_BASE}/submit-inf/`;
    } else {
      endpoint = `${API_BASE}/submit-jnf/`;
    }

    console.log(" Sending form data to:", endpoint);
    const response = await axios.post(endpoint, formData);

    console.log("Server response:", response.data);
    alert("Form submitted successfully!");
  } catch (error) {
    const msg = error.response?.data?.error || error.message || "Unknown error";
    console.error("Form Submission Error:", msg);
    alert(`Failed to submit form. ${msg}`);
  }
}


  // ========== RENDER THE FORM IN PREVIEW MODE ==========
  if (previewMode) {
    return (
      <div style={containerStyle}>
        {/* ========== UPDATED HEADER WITH NEW FORM TYPES ========== */}
        <h1 style={headerStyle}>
          {formType === "INF+JNF" 
            ? "Internship + Job Notification Form (INF + JNF)" 
            : formType === "INF"
            ? "Internship Notification Form (INF)"
            : "Job Notification Form (JNF)"}
        </h1>
        <p style={subHeaderStyle}>Indian Institute of Technology Dharwad</p>
        
        {/* Batch Info in Preview */}
        <div style={{ 
          textAlign: "center", 
          marginBottom: 20,
          padding: "10px 15px",
          backgroundColor: cdcColors.lightBg,
          borderRadius: 8,
          border: `1px solid ${cdcColors.border}`
        }}>
          <p style={{ 
            color: cdcColors.primary, 
            fontSize: 14, 
            margin: 0,
            fontWeight: 600 
          }}>
            Batch: {batchSelection} 
            {batchSelection === "2026-INF-JNF" && (
              <div style={{ marginTop: 5 }}>
                <span style={{ fontSize: "12px", fontStyle: "italic" }}>
                  Selected Forms: INF + JNF
                </span>
              </div>
            )}
          </p>
        </div>
        
        <div style={{ marginTop: 30, borderTop: `2px solid ${cdcColors.primary}`, paddingTop: 20 }}>
          <h2 style={{ color: cdcColors.primary, marginBottom: 20 }}>Form Summary</h2>
          
          {/* Organization Details */}
          <div style={previewSectionStyle}>
            <h3 style={previewHeadingStyle}>Organization Details</h3>
            <PreviewField label="Company Name" value={formData.companyName} />
            <PreviewField label="Postal Address" value={formData.postalAddress} />
            <PreviewField label="Establishment Date" value={formData.establishmentDate} />
            <PreviewField label="Number of Employees" value={formData.numEmployees} />
            <PreviewField label="Website" value={formData.website} />
            <PreviewField label="Organization Type" value={formData.orgType} />
            {formType === "INF" && (
              <PreviewField label="Company Turnover" value={formData.companyTurnover} />
            )}
            <PreviewField label="Industry Sectors" value={formData.industrySector.join(", ")} />
          </div>

          {/* Contact Details */}
          <div style={previewSectionStyle}>
            <h3 style={previewHeadingStyle}>Contact Details</h3>
            <PreviewField label="Primary Contact" value={`${formData.contact1.name} (${formData.contact1.designation})`} />
            <PreviewField label="Email" value={formData.contact1.email} />
            <PreviewField label="Mobile" value={formData.contact1.mobile} />
            {formData.contact2.name && (
              <PreviewField label="Secondary Contact" value={`${formData.contact2.name} (${formData.contact2.designation})`} />
            )}
          </div>

          {/* Job/Internship Profile */}
          <div style={previewSectionStyle}>
            <h3 style={previewHeadingStyle}>{formType === "INF" ? "Internship" : "Job"} Profile</h3>
            <PreviewField label={`${formType === "INF" ? "Internship" : "Job"} Title`} value={formData.jobTitle} />
            <PreviewField label={`${formType === "INF" ? "Internship" : "Job"} Designation`} value={formData.jobDesignation} />
            {formType === "INF" && (
              <>
                <PreviewField label="Preferred Period" value={formData.internshipPeriod} />
                <PreviewField label="Required Skills" value={formData.requiredSkills} />
              </>
            )}
            <PreviewField label="Expected Hires" value={formData.expHires} />
            <PreviewField label={`${formType === "INF" ? "Internship" : "Job"} Location`} value={formData.jobLocation} />
          </div>

          {/* Eligibility Criteria */}
          <div style={previewSectionStyle}>
            <h3 style={previewHeadingStyle}>Eligibility Criteria</h3>
            {degreeData.map(({ degree, branches }) => {
              const selectedBranches = getBranchesForDegree(degree);
              if (selectedBranches.length > 0) {
                return <PreviewField key={degree} label={degree} value={selectedBranches.join(", ")} />;
              }
              return null;
            })}
            {formType === "INF" && formData.eligibleBatches.length > 0 && (
              <PreviewField label="Eligible Batches" value={formData.eligibleBatches.join(", ")} />
            )}
            <PreviewField label="CGPA Criteria" value={formData.cgpaCriteria} />
            {formData.cgpaCriteria === "Yes" && (
              <PreviewField label="Minimum CGPA" value={formData.minCgpa} />
            )}
            <PreviewField label="Backlog Eligibility" value={formData.backlogEligibility} />
  {formData.backlogEligibility === "Yes" && (
    <PreviewField label="Maximum Allowed Backlogs" value={formData.maxBacklogs} />
  )}
          </div>

          {/* Selection Process */}
          <div style={previewSectionStyle}>
            <h3 style={previewHeadingStyle}>Selection Process</h3>
            <PreviewField label="Mode of Selection" value={formData.modeOfSelection} />
            <PreviewField label="Written Test" value={formData.writtenTest} />
            {formType === "INF" && (
              <>
                <PreviewField label="Group Discussion" value={formData.groupDiscussion} />
                <PreviewField label="Total Rounds" value={formData.totalRounds} />
              </>
            )}
            <PreviewField label="Technical Interview" value={formData.technicalInterview} />
            <PreviewField label="HR Round" value={formData.hrRound} />
          </div>

          {/* Salary/Stipend Details */}
          <div style={previewSectionStyle}>
            <h3 style={previewHeadingStyle}>
              {formType === "INF" ? "Stipend / Compensation" : "Salary & Perks"}
            </h3>
            
            {/* ========== ADDED UG/PG STIPEND AND CTC PREVIEW FIELDS ========== */}
            {(formType === "INF" || formType === "INF+JNF") && (
              <>
                <PreviewField label="UG Stipend (per month) - INR" value={formData.ugStipend} />
                <PreviewField label="PG Stipend (per month) - INR" value={formData.pgStipend} />
              </>
            )}
            {(formType === "JNF" || formType === "INF+JNF") && (
              <>
                <PreviewField label="UG CTC (per annum) - INR" value={formData.ugCtc} />
                <PreviewField label="PG CTC (per annum) - INR" value={formData.pgCtc} />
              </>
            )}
            
            <PreviewField label={formType === "INF" ? "Stipend (per month) (INR)" : "CTC (INR)"} value={formData.ctcINR} />
            <PreviewField label="Gross per Annum" value={formData.grossPerAnnum} />
            <PreviewField label="Take Home Salary" value={formData.takeHomeSalary} />
            {formType === "INF" && (
              <>
                <PreviewField label="Accommodation" value={formData.accommodation} />
                <PreviewField label="PPO Provision" value={formData.ppoProvision} />
                {formData.ppoProvision === "Yes" && (
                  <>
                    <PreviewField label="PPO CTC" value={formData.ppoCtc} />
                    <PreviewField label="PPO Confirmation Date" value={formData.ppoDate} />
                  </>
                )}
              </>
            )}
            <PreviewField label="Bond" value={formData.bond} />
          </div>

          {/* Action Buttons */}
          <div style={{ display: "flex", gap: 16, marginTop: 30, justifyContent: "center" }}>
            <button
  type="button"
  style={secondaryButtonStyle}
  onClick={() => {
    resetForm();
    setShowForm(false);
  }}
  onMouseOver={(e) => (e.currentTarget.style.backgroundColor = cdcColors.accent)}
  onMouseOut={(e) => (e.currentTarget.style.backgroundColor = cdcColors.lightBg)}
>
  ← Back to Batch Selection
</button>
            <button
              type="button"
              style={secondaryButtonStyle}
              onClick={() => setPreviewMode(false)}
              onMouseOver={(e) => (e.currentTarget.style.backgroundColor = cdcColors.accent)}
              onMouseOut={(e) => (e.currentTarget.style.backgroundColor = cdcColors.lightBg)}
            >
              Edit Form
            </button>
            <button
  type="button"
  style={{
    ...buttonStyle,
    opacity: isLoading ? 0.7 : 1,
    cursor: isLoading ? 'not-allowed' : 'pointer'
  }}
  onClick={handleFinalSubmit}
  disabled={isLoading}
  onMouseOver={(e) =>
    !isLoading &&
    (e.currentTarget.style.background = `linear-gradient(135deg, ${cdcColors.primary}, ${cdcColors.secondary})`)
  }
  onMouseOut={(e) =>
    !isLoading &&
    (e.currentTarget.style.background = `linear-gradient(135deg, ${cdcColors.secondary}, ${cdcColors.accent})`)
  }
>
  {isLoading ? (
    <>
      <span style={{ marginRight: '8px' }}>⏳</span>
      Sending PDF...
    </>
  ) : (
    'Confirm & Send PDF'
  )}
</button>
          </div>
        </div>
      </div>
    );
  }

  // ========== RENDER THE NORMAL FORM ==========
  return (
    <div style={containerStyle}>
      {/* ========== UPDATED HEADER WITH NEW FORM TYPES ========== */}
      <h1 style={headerStyle}>
        {formType === "INF+JNF" 
          ? "Internship + Job Notification Form (INF + JNF)" 
          : formType === "INF"
          ? "Internship Notification Form (INF)"
          : "Job Notification Form (JNF)"}
      </h1>

      <p style={subHeaderStyle}>Indian Institute of Technology Dharwad</p>
      
      {/* Batch Info Header */}
      <div style={{ 
        textAlign: "center", 
        marginBottom: 20,
        padding: "10px 15px",
        backgroundColor: cdcColors.lightBg,
        borderRadius: 8,
        border: `1px solid ${cdcColors.border}`
      }}>
        <p style={{ 
          color: cdcColors.primary, 
          fontSize: 14, 
          margin: 0,
          fontWeight: 600 
        }}>
          Selected Batch: {batchSelection}
        </p>
      </div>

      {/* Back Button and Form Type Selector */}
      <div style={{ 
        display: "flex", 
        justifyContent: "space-between", 
        alignItems: "center",
        marginBottom: 20,
        gap: 15
      }}>
        {/* Back Button */}
        <button
          type="button"
          style={{
            ...secondaryButtonStyle,
            padding: "8px 16px",
            fontSize: "14px"
          }}
          onClick={() => {
  resetForm();
  setShowForm(false);
}}
          onMouseOver={(e) => (e.currentTarget.style.backgroundColor = cdcColors.accent)}
          onMouseOut={(e) => (e.currentTarget.style.backgroundColor = cdcColors.lightBg)}
        >
          ← Back to Batch Selection
        </button>

        {/* Form Type Display - Simplified since selection happens in batch screen */}
        <div style={{ 
          padding: "10px 20px",
          backgroundColor: cdcColors.lightBg,
          borderRadius: "8px",
          border: `2px solid ${cdcColors.primary}`,
          fontWeight: 600,
          color: cdcColors.primary
        }}>
          {formType === "INF+JNF" ? "INF + JNF" : `${formType} Form`}
        </div>
      </div>

      {/* Info Message for 2027 batch */}
      {batchSelection && batchSelection.startsWith("2027") && (
        <div style={{ 
          textAlign: "center",
          marginBottom: 20,
          padding: "10px",
          backgroundColor: "#fff3cd",
          borderRadius: 6,
          border: "1px solid #ffeaa7"
        }}>
          <p style={{ color: "#856404", fontSize: 14, margin: 0 }}>
            <strong>Note:</strong> 2027 batch is only eligible for internships. Form type is locked to INF.
          </p>
        </div>
      )}

      <AnimatePresence mode="wait">
        <motion.form
          key={step}
          variants={stepVariants}
          initial="initial"
          animate="animate"
          exit="exit"
          transition={{ duration: 0.4 }}
          onSubmit={handleSubmit}
        >
          {step === 0 && (
            <>
              <h2 style={{ color: cdcColors.primary }}>Organization Details</h2>
              <label style={labelStyle}>Company Name*</label>
<input
  style={getInputStyle("companyName")}
  type="text"
  name="companyName"
  required
  value={formData.companyName}
  onChange={handleChange}
/>
{getFieldError("companyName") && <ErrorMessage message={getFieldError("companyName")} />}
             <label style={labelStyle}>Postal Address*</label>
<textarea
  style={getInputStyle("postalAddress")}
  name="postalAddress"
  required
  value={formData.postalAddress}
  onChange={handleChange}
  rows={3}
/>
{getFieldError("postalAddress") && <ErrorMessage message={getFieldError("postalAddress")} />}
              <label style={labelStyle}>Date of Establishment</label>
              <input
                style={getInputStyle("fieldName")}
                type="date"
                name="establishmentDate"
                value={formData.establishmentDate}
                onChange={handleChange}
              />
              <label style={labelStyle}>Number of Employees</label>
              <input
                style={getInputStyle("fieldName")}
                type="number"
                name="numEmployees"
                value={formData.numEmployees}
                onChange={handleChange}
              />
              <label style={labelStyle}>Social Media Page (Optional)</label>
              <input
                style={getInputStyle("fieldName")}
                type="url"
                name="socialMedia"
                value={formData.socialMedia}
                onChange={handleChange}
              />
              <label style={labelStyle}>Website*</label>
<input
  style={getInputStyle("website")}
  type="url"
  name="website"
  value={formData.website}
  onChange={handleChange}
/>
{getFieldError("website") && <ErrorMessage message={getFieldError("website")} />}
              <label style={labelStyle}>Type of Organization*</label>
              <select
  style={getInputStyle("orgType")}
  name="orgType"
  value={formData.orgType}
  onChange={handleChange}
  required
>
                <option value="">Select</option>
                {formType === "INF" ? (
                  <>
                    <option value="Private (Indian/Foreign)">Private (Indian/Foreign)</option>
                    <option value="MNC (Indian Origin)">MNC (Indian Origin)</option>
                    <option value="MNC (Foreign Origin)">MNC (Foreign Origin)</option>
                    <option value="Government">Government</option>
                    <option value="Public Sector Undertaking">Public Sector Undertaking</option>
                    <option value="NGO">Non-Government Organization</option>
                    <option value="Startup">Startup</option>
                    <option value="Others">Others</option>
                  </>
                ) : (
                  <>
                    <option value="Private">Private</option>
                    <option value="Indian">Indian</option>
                    <option value="Foreign">Foreign</option>
                  </>
                )}
              </select>
              
              {formType === "INF" && (
                <>
                  <label style={labelStyle}>Company Turnover (for NIRF purpose)</label>
                  <input
                    style={getInputStyle("")}
                    type="text"
                    name="companyTurnover"
                    value={formData.companyTurnover || ""}
                    onChange={handleChange}
                  />
                </>
              )}
              
              <label style={labelStyle}>If MNC, Head office of parent company?</label>
              <input
                style={getInputStyle("")}
                type="text"
                name="mncLocation"
                value={formData.mncLocation}
                onChange={handleChange}
              />
              <label style={labelStyle}>
                Industry Sector (Select multiple)
              </label>
              <select
                style={getInputStyle("")}
                multiple
                name="industrySector"
                value={formData.industrySector}
                onChange={handleChange}
                size={6}
              >
                <option value="Core Engineering">Core Engineering</option>
                <option value="Technology">Technology</option>
                <option value="Analytics">Analytics</option>
                <option value="IT Software">IT Software</option>
                <option value="Oil Gas Energy">Oil Gas Energy</option>
                <option value="Data Science AI ML">Data Science AI ML</option>
                <option value="Cyber Security">Cyber Security</option>
                <option value="Finance">Finance</option>
                <option value="Consulting">Consulting</option>
                <option value="Academics/Research">Academics/Research</option>
                <option value="Media">Media</option>
                <option value="E-Commerce">E-Commerce</option>
                <option value="Construction/Design">Construction/Design</option>
                <option value="Manufacturing/Infrastructure">Manufacturing/Infrastructure</option>
                <option value="HealthCare/Biomedical">HealthCare/Biomedical</option>
                <option value="Edutech/Policy">Edutech/Policy</option>
                <option value="Others">Others</option>
              </select>
              {getFieldError("orgType") && <ErrorMessage message={getFieldError("orgType")} />}
            </>
          )}

          {step === 1 && (
            <>
              <h2 style={{ color: cdcColors.primary }}>Contact Details</h2>
              <h3 style={{ color: cdcColors.textDark, marginBottom: 10 }}>
                Head/HR First Point of Contact
              </h3>
              <label style={labelStyle}>Name*</label>
<input
  style={getInputStyle("contact1_name")}
  type="text"
  name="contact1.name"
  value={formData.contact1.name}
  required
  onChange={handleChange}
/>
{getFieldError("contact1_name") && <ErrorMessage message={getFieldError("contact1_name")} />}

              <label style={labelStyle}>Designation*</label>
<input
  style={getInputStyle("contact1_designation")}
  type="text"
  name="contact1.designation"
  value={formData.contact1.designation}
  required
  onChange={handleChange}
/>
{getFieldError("contact1_designation") && <ErrorMessage message={getFieldError("contact1_designation")} />}


              <label style={labelStyle}>Email*</label>
<input
  style={getInputStyle("contact1_email")}
  type="email"
  name="contact1.email"
  value={formData.contact1.email}
  required
  onChange={handleChange}
/>
{getFieldError("contact1_email") && <ErrorMessage message={getFieldError("contact1_email")} />}


              <label style={labelStyle}>Mobile*</label>
<input
  style={getInputStyle("contact1_mobile")}
  type="tel"
  name="contact1.mobile"
  value={formData.contact1.mobile}
  required
  onChange={handleChange}
/>
{getFieldError("contact1_mobile") && <ErrorMessage message={getFieldError("contact1_mobile")} />}


              <label style={labelStyle}>Landline</label>
              <input
                style={getInputStyle("contact1_fieldname")}
                type="tel"
                name="contact1.landline"
                value={formData.contact1.landline}
                onChange={handleChange}
              />
              <h3 style={{ color: cdcColors.textDark, marginTop: 25 }}>
                Second Point of Contact (Optional)
              </h3>
              <label style={labelStyle}>Name</label>
              <input
                style={getInputStyle("contact1_fieldname")}
                type="text"
                name="contact2.name"
                value={formData.contact2.name}
                onChange={handleChange}
              />
              <label style={labelStyle}>Designation</label>
              <input
                style={getInputStyle("contact1_fieldname")}
                type="text"
                name="contact2.designation"
                value={formData.contact2.designation}
                onChange={handleChange}
              />
              <label style={labelStyle}>Email</label>
              <input
                style={getInputStyle("contact1_fieldname")}
                type="email"
                name="contact2.email"
                value={formData.contact2.email}
                onChange={handleChange}
              />
              <label style={labelStyle}>Mobile</label>
              <input
                style={getInputStyle("contact1_fieldname")}
                type="tel"
                name="contact2.mobile"
                value={formData.contact2.mobile}
                onChange={handleChange}
              />
              <label style={labelStyle}>Landline</label>
              <input
                style={getInputStyle("contact1_fieldname")}
                type="tel"
                name="contact2.landline"
                value={formData.contact2.landline}
                onChange={handleChange}
              />
            </>
          )}

          {step === 2 && (
            <>
              <h2 style={{ color: cdcColors.primary }}>
                {formType === "INF" ? "Internship Profile" : "Job Profile"}
              </h2>
              <label style={labelStyle}>
  {formType === "INF" ? "Internship Title*" : "Job Title*"}
</label>
<input
  style={getInputStyle("jobTitle")}
  type="text"
  name="jobTitle"
  value={formData.jobTitle}
  onChange={handleChange}
  required
/>
{getFieldError("jobTitle") && <ErrorMessage message={getFieldError("jobTitle")} />}


              <label style={labelStyle}>
  {formType === "INF" ? "Internship Designation*" : "Job Designation*"}
</label>
<input
  style={getInputStyle("jobDesignation")}
  type="text"
  name="jobDesignation"
  value={formData.jobDesignation}
  onChange={handleChange}
  required
/>
{getFieldError("jobDesignation") && <ErrorMessage message={getFieldError("jobDesignation")} />}


              <label style={labelStyle}>
                {formType === "INF" ? "Internship Description*" : "Job Description*"}
              </label>
              <textarea
                style={getInputStyle("")}
                name="jobDescription"
                value={formData.jobDescription}
                rows={5}
                onChange={handleChange}
                required
              />

              {formType === "INF" && (
                <>
                  <label style={labelStyle}>Preferred Period of Internship</label>
                  <input
                    style={getInputStyle("")}
                    type="text"
                    name="internshipPeriod"
                    value={formData.internshipPeriod || ""}
                    onChange={handleChange}
                    placeholder="e.g., May - July 2025"
                  />

                  <label style={labelStyle}>
                    IP & Copyright Sharing Norms (optional)
                  </label>
                  <input
                    type="file"
                    name="ipNormsFile"
                    onChange={handleFileChange}
                    style={{ ...getInputStyle(""), padding: 6 }}
                    accept=".pdf,.doc,.docx"
                  />

                  <label style={labelStyle}>Required Skill Set</label>
                  <textarea
                    style={getInputStyle("")}
                    name="requiredSkills"
                    value={formData.requiredSkills || ""}
                    onChange={handleChange}
                    rows={3}
                  />
                </>
              )}

              <label style={{ ...labelStyle, marginTop: 16 }}>Upload Job Description File</label>
              <input
                type="file"
                name="jobDescriptionFile"
                onChange={handleFileChange}
                style={{ ...getInputStyle(""), padding: 6 }}
                accept=".txt,.pdf,.doc,.docx"
              />

              <label style={labelStyle}>Minimum Number of Hires</label>
              <input
                style={getInputStyle("")}
                type="text"
                name="minHires"
                value={formData.minHires}
                onChange={handleChange}
                required
              />
              <label style={labelStyle}>Expected Total Number of Hires</label>
              <input
                style={getInputStyle("")}
                type="number"
                min={0}
                name="expHires"
                value={formData.expHires}
                onChange={handleChange}
                required
              />
              <label style={labelStyle}>
                {formType === "INF" ? "Internship Location" : "Job Location"}
              </label>
              <input
                style={getInputStyle("")}
                type="text"
                name="jobLocation"
                value={formData.jobLocation}
                onChange={handleChange}
                required
              />
            </>
          )}

          {step === 3 && (
            <>
              {/* Custom Eligible Degrees Section */}
              <EligibleDegreesSection />

              {formType === "INF" && (
                <>
                  <label style={labelStyle}>Eligible Batches</label>
                  <select
                    style={getInputStyle("")}
                    multiple
                    name="eligibleBatches"
                    value={formData.eligibleBatches || []}
                    onChange={handleChange}
                    size={2}
                  >
                    <option value="2026 graduating">2026 graduating students</option>
                    <option value="2027 graduating">2027 graduating students</option>
                  </select>
                </>
              )}
              
              <label style={labelStyle}>Position open to PwD/DAP?</label>
              <select
                style={getInputStyle("")}
                name="openToPwD"
                value={formData.openToPwD}
                onChange={handleChange}
                required
              >
                <option value="Yes">Yes</option>
                <option value="No">No</option>
              </select>
              {formData.openToPwD === "No" && (
                <>
                  <label style={labelStyle}>
                    If No, specify the nature of disability NOT Acceptable
                  </label>
                  <textarea
                    style={getInputStyle("")}
                    name="disabilityNotAccepted"
                    value={formData.disabilityNotAccepted}
                    onChange={handleChange}
                    required
                    rows={3}
                  />
                </>
              )}
              <label style={labelStyle}>Is there a CGPA Criteria?</label>
              <select
                style={getInputStyle("")}
                name="cgpaCriteria"
                value={formData.cgpaCriteria}
                onChange={handleChange}
                required
              >
                <option value="Yes">Yes</option>
                <option value="No">No</option>
              </select>
              {formData.cgpaCriteria === "Yes" && (
                <>
                  <label style={labelStyle}>Minimum CGPA for shortlisting</label>
                  <input
                    style={getInputStyle("")}
                    type="number"
                    min={0}
                    max={10}
                    step={0.01}
                    name="minCgpa"
                    value={formData.minCgpa}
                    onChange={handleChange}
                    required
                  />
                </>
              )}
              <label style={labelStyle}>Backlog Eligibility</label>
    <select
      style={getInputStyle("")}
      name="backlogEligibility"
      value={formData.backlogEligibility}
      onChange={handleChange}
      required
    >
      <option value="No">No</option>
      <option value="Yes">Yes</option>
    </select>
    
    {formData.backlogEligibility === "Yes" && (
      <>
       <label style={requiredLabelStyle}>
  Maximum Number of Allowed Backlogs <span style={requiredAsteriskStyle}>*</span>
</label>
<input
  style={getInputStyle("maxBacklogs")}
  type="number"
  min={1}
  name="maxBacklogs"
  value={formData.maxBacklogs}
  onChange={handleChange}
  required={formData.backlogEligibility === "Yes"}
  placeholder="Enter maximum allowed backlogs"
/>
{getFieldError("maxBacklogs") && <ErrorMessage message={getFieldError("maxBacklogs")} />}
      </>
    )}
  </>
)}

          {step === 4 && (
            <>
              <h2 style={{ color: cdcColors.primary }}>Selection Process</h2>
              <label style={labelStyle}>Shortlist from resumes</label>
              <select
                style={getInputStyle("")}
                name="shortlistFromResume"
                value={formData.shortlistFromResume}
                onChange={handleChange}
                required
              >
                <option value="Yes">Yes</option>
                <option value="No">No</option>
              </select>
              <label style={labelStyle}>Mode of Selection</label>
              <select
                style={getInputStyle("")}
                name="modeOfSelection"
                value={formData.modeOfSelection}
                onChange={handleChange}
                required
              >
                <option value="">Select</option>
                <option value="Virtual">Virtual</option>
                <option value="Campus Visit">Campus Visit</option>
                <option value="Hybrid">Hybrid</option>
              </select>
              <label style={labelStyle}>Pre-Placement Talk</label>
              <select
                style={getInputStyle("")}
                name="prePlacementTalk"
                value={formData.prePlacementTalk}
                onChange={handleChange}
                required
              >
                <option value="">Select</option>
                <option value="Yes">Yes</option>
                <option value="No">No</option>
              </select>
              {formData.prePlacementTalk === "Yes" && (
                <>
                  <label style={labelStyle}>For how long?</label>
                  <input
                    type="text"
                    name="prePlacementDuration"
                    style={getInputStyle("")}
                    value={formData.prePlacementDuration}
                    onChange={handleChange}
                    placeholder="e.g., 2 hours"
                    required
                  />
                </>
              )}
              <label style={labelStyle}>Written Test</label>
              <select
                style={getInputStyle("")}
                name="writtenTest"
                value={formData.writtenTest}
                onChange={handleChange}
                required
              >
                <option value="Yes">Yes</option>
                <option value="No">No</option>
              </select>
              {formData.writtenTest === "Yes" && (
                <>
                  <label style={labelStyle}>Written Test Mode</label>
                  <select
                    style={getInputStyle("")}
                    name="writtenTestMode"
                    value={formData.writtenTestMode}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select</option>
                    <option value="Offline">Offline</option>
                    <option value="Online">Online</option>
                  </select>
                </>
              )}
              <label style={labelStyle}>Aptitude Test</label>
              <select
                style={getInputStyle("")}
                name="aptitudeTest"
                value={formData.aptitudeTest}
                onChange={handleChange}
                required
              >
                <option value="Yes">Yes</option>
                <option value="No">No</option>
              </select>
              <label style={labelStyle}>Technical Test</label>
              <select
                style={getInputStyle("")}
                name="technicalTest"
                value={formData.technicalTest}
                onChange={handleChange}
                required
              >
                <option value="Yes">Yes</option>
                <option value="No">No</option>
              </select>
              <label style={labelStyle}>Duration of Written Test (minutes)</label>
              <input
                style={getInputStyle("")}
                type="number"
                min={0}
                name="writtenTestDuration"
                value={formData.writtenTestDuration}
                onChange={handleChange}
                required
              />
              
              {formType === "INF" && (
                <>
                  <label style={labelStyle}>Group Discussion</label>
                  <select
                    style={getInputStyle("")}
                    name="groupDiscussion"
                    value={formData.groupDiscussion || ""}
                    onChange={handleChange}
                  >
                    <option value="">Select</option>
                    <option value="Yes">Yes</option>
                    <option value="No">No</option>
                  </select>

                  <label style={labelStyle}>Total Number of Rounds</label>
                  <input
                    style={getInputStyle("")}
                    type="number"
                    min={1}
                    name="totalRounds"
                    value={formData.totalRounds || ""}
                    onChange={handleChange}
                  />
                </>
              )}
              
              <label style={labelStyle}>Any other modes of screening</label>
              <select
                style={getInputStyle("")}
                name="otherScreening"
                value={formData.otherScreening}
                onChange={handleChange}
                required
              >
                <option value="Yes">Yes</option>
                <option value="No">No</option>
              </select>
              {formData.otherScreening === "Yes" && (
                <>
                  <label style={labelStyle}>Please specify the process</label>
                  <textarea
                    style={getInputStyle("")}
                    name="otherScreeningDesc"
                    value={formData.otherScreeningDesc}
                    onChange={handleChange}
                    required
                    rows={3}
                  />
                </>
              )}
              <label style={labelStyle}>Technical Interview</label>
              <select
                style={getInputStyle("")}
                name="technicalInterview"
                value={formData.technicalInterview}
                onChange={handleChange}
                required
              >
                <option value="">Select</option>
                <option value="Yes">Yes</option>
                <option value="No">No</option>
              </select>
              <label style={labelStyle}>HR Round</label>
              <select
                style={getInputStyle("")}
                name="hrRound"
                value={formData.hrRound}
                onChange={handleChange}
                required
              >
                <option value="">Select</option>
                <option value="Yes">Yes</option>
                <option value="No">No</option>
              </select>
              <label style={labelStyle}>Psychometric Test before offer letter</label>
              <select
                style={getInputStyle("")}
                name="psychometricTest"
                value={formData.psychometricTest}
                onChange={handleChange}
                required
              >
                <option value="Yes">Yes</option>
                <option value="No">No</option>
              </select>
              <label style={labelStyle}>Medical Test before offer letter</label>
              <select
                style={getInputStyle("")}
                name="medicalTest"
                value={formData.medicalTest}
                onChange={handleChange}
                required
              >
                <option value="Yes">Yes</option>
                <option value="No">No</option>
              </select>
            </>
          )}

          {step === 5 && (
            <>
              <h2 style={{ color: cdcColors.primary }}>
                {formType === "INF" ? "Stipend / Compensation" : "Salary Perks"}
              </h2>
              
              {/* ========== ADDED UG/PG STIPEND AND CTC FIELDS ========== */}
              {(formType === "INF" || formType === "INF+JNF") && (
                <>
                  <label style={labelStyle}>UG Stipend (per month) - INR *</label>
<input
  style={getInputStyle("ugStipend")}
  type="number"
  min={0}
  name="ugStipend"
  value={formData.ugStipend || ""}
  onChange={handleChange}
  required={formType === "INF" || formType === "INF+JNF"}
/>
{getFieldError("ugStipend") && <ErrorMessage message={getFieldError("ugStipend")} />}


                  
                  <label style={labelStyle}>PG Stipend (per month) - INR *</label>
<input
  style={getInputStyle("pgStipend")}
  type="number"
  min={0}
  name="pgStipend"
  value={formData.pgStipend || ""}
  onChange={handleChange}
  required={formType === "INF" || formType === "INF+JNF"}
/>
{getFieldError("pgStipend") && <ErrorMessage message={getFieldError("pgStipend")} />}
                </>
              )}

              {(formType === "JNF" || formType === "INF+JNF") && (
                <>
                  <label style={labelStyle}>UG CTC (per annum) - INR *</label>
<input
  style={getInputStyle("ugCtc")}
  type="number"
  min={0}
  name="ugCtc"
  value={formData.ugCtc || ""}
  onChange={handleChange}
  required={formType === "JNF" || formType === "INF+JNF"}
/>
{getFieldError("ugCtc") && <ErrorMessage message={getFieldError("ugCtc")} />}


                  
                  <label style={labelStyle}>PG CTC (per annum) - INR *</label>
<input
  style={getInputStyle("pgCtc")}
  type="number"
  min={0}
  name="pgCtc"
  value={formData.pgCtc || ""}
  onChange={handleChange}
  required={formType === "JNF" || formType === "INF+JNF"}
/>
{getFieldError("pgCtc") && <ErrorMessage message={getFieldError("pgCtc")} />}
                </>
              )}
              
              <label style={labelStyle}>
                {formType === "INF" ? "Stipend (per month) (INR)" : "Compensation (CTC INR)"}
              </label>
              <input
                style={getInputStyle("")}
                type="number"
                min={0}
                name="ctcINR"
                value={formData.ctcINR}
                onChange={handleChange}
                required
              />
              <label style={labelStyle}>
                Compensation (CTC Foreign Currency, if not in INR)
              </label>
              <input
                style={getInputStyle("")}
                type="text"
                name="ctcForeign"
                value={formData.ctcForeign}
                onChange={handleChange}
              />
              <label style={labelStyle}>Gross per Annum (Fixed)</label>
              <input
                style={getInputStyle("")}
                type="number"
                min={0}
                name="grossPerAnnum"
                value={formData.grossPerAnnum}
                onChange={handleChange}
                required
              />
              <label style={labelStyle}>Take Home Salary per Annum</label>
              <input
                style={getInputStyle("")}
                type="number"
                min={0}
                name="takeHomeSalary"
                value={formData.takeHomeSalary}
                onChange={handleChange}
                required
              />
              <label style={labelStyle}>Base Salary</label>
              <input
                style={getInputStyle("")}
                type="number"
                min={0}
                name="baseSalary"
                value={formData.baseSalary}
                onChange={handleChange}
                required
              />
              <label style={labelStyle}>Joining Bonus</label>
              <input
                style={getInputStyle("")}
                type="number"
                min={0}
                name="joiningBonus"
                value={formData.joiningBonus}
                onChange={handleChange}
              />
              <label style={labelStyle}>Relocation Bonus</label>
              <input
                style={getInputStyle("")}
                type="number"
                min={0}
                name="relocationBonus"
                value={formData.relocationBonus}
                onChange={handleChange}
              />
              <label style={labelStyle}>Any other perks/benefits/components</label>
              <textarea
                style={getInputStyle("")}
                name="perks"
                value={formData.perks}
                onChange={handleChange}
                rows={3}
              />
              
              {formType === "INF" && (
                <>
                  <label style={labelStyle}>Accommodation Provided / Trip Fare</label>
                  <input
                    style={getInputStyle("")}
                    type="text"
                    name="accommodation"
                    value={formData.accommodation || ""}
                    onChange={handleChange}
                  />

                  <label style={labelStyle}>PPO Provision on Performance</label>
                  <select
                    style={getInputStyle("")}
                    name="ppoProvision"
                    value={formData.ppoProvision || ""}
                    onChange={handleChange}
                  >
                    <option value="">Select</option>
                    <option value="Yes">Yes</option>
                    <option value="No">No</option>
                  </select>

                  {formData.ppoProvision === "Yes" && (
                    <>
                      <label style={labelStyle}>Tentative CTC for PPO Select</label>
                      <input
                        style={getInputStyle("")}
                        type="number"
                        name="ppoCtc"
                        value={formData.ppoCtc || ""}
                        onChange={handleChange}
                      />
                      <label style={labelStyle}>
                        Tentative date for confirming PPOs
                      </label>
                      <input
                        style={getInputStyle("")}
                        type="date"
                        name="ppoDate"
                        value={formData.ppoDate || ""}
                        onChange={handleChange}
                      />
                    </>
                  )}
                </>
              )}
              
              <label style={labelStyle}>Bond</label>
              <select
                style={getInputStyle("")}
                name="bond"
                value={formData.bond}
                onChange={handleChange}
                required
              >
                <option value="No">No</option>
                <option value="Yes">Yes</option>
              </select>
              {formData.bond === "Yes" && (
                <>
                  <label style={labelStyle}>Bond Duration</label>
                  <input
                    style={getInputStyle("")}
                    type="text"
                    name="bondDuration"
                    value={formData.bondDuration}
                    onChange={handleChange}
                    required
                  />
                  <label style={labelStyle}>Bond Amount</label>
                  <input
                    style={getInputStyle("")}
                    type="number"
                    min={0}
                    name="bondAmount"
                    value={formData.bondAmount}
                    onChange={handleChange}
                    required
                  />
                </>
              )}
              <label style={labelStyle}>Medical Allowance</label>
              <input
                style={getInputStyle("")}
                type="number"
                min={0}
                name="medicalAllowance"
                value={formData.medicalAllowance}
                onChange={handleChange}
              />
              <label style={labelStyle}>Retention Bonus</label>
              <input
                style={getInputStyle("")}
                type="number"
                min={0}
                name="retentionBonus"
                value={formData.retentionBonus}
                onChange={handleChange}
              />
              <label style={labelStyle}>Deductions, if any</label>
              <textarea
                style={getInputStyle("")}
                name="deductions"
                value={formData.deductions}
                onChange={handleChange}
                rows={3}
              />
            </>
          )}

          {step === 6 && (
            <>
              <h2 style={{ color: cdcColors.primary }}>Additional Information</h2>
              <label style={labelStyle}>Medical Requirements, if any</label>
              <textarea
                style={getInputStyle("")}
                name="medicalRequirements"
                value={formData.medicalRequirements}
                onChange={handleChange}
                rows={3}
              />
              <label style={labelStyle}>Additional Information, if any</label>
              <textarea
                style={getInputStyle("")}
                name="additionalInfo"
                value={formData.additionalInfo}
                onChange={handleChange}
                rows={3}
              />
            </>
          )}

          {step === 7 && (
  <>
    <h2 style={{ color: cdcColors.primary }}>Self Declaration</h2>
    <p style={{ color: cdcColors.textDark, fontSize: 14 }}>
      {formType === "INF"
        ? "I/We confirm that the information pertaining to the posted internship profile is accurate and verified to the best of our knowledge. The company commits to adhere to the terms and conditions outlined in these internship profiles while extending offers."
        : "I confirm that the information pertaining to the posted job profile is accurate and verified to the best of our knowledge. The company commits to adhere to the terms and conditions outlined in these job profiles while extending offers."}
    </p>
    
    <label style={requiredLabelStyle}>
  Name <span style={requiredAsteriskStyle}>*</span>
</label>
<input
  style={getInputStyle("nameDeclaration")}
  type="text"
  name="nameDeclaration"
  value={formData.nameDeclaration}
  onChange={handleChange}
  required
  placeholder="Enter your full name"
/>
{getFieldError("nameDeclaration") && <ErrorMessage message={getFieldError("nameDeclaration")} />}
    
    <label style={requiredLabelStyle}>
  Designation <span style={requiredAsteriskStyle}>*</span>
</label>
<input
  style={getInputStyle("designationDeclaration")}
  type="text"
  name="designationDeclaration"
  value={formData.designationDeclaration}
  onChange={handleChange}
  required
  placeholder="Enter your designation"
/>
{getFieldError("designationDeclaration") && <ErrorMessage message={getFieldError("designationDeclaration")} />}


    
    <label style={requiredLabelStyle}>
  Date <span style={requiredAsteriskStyle}>*</span>
</label>
<input
  style={getInputStyle("dateDeclaration")}
  type="date"
  name="dateDeclaration"
  value={formData.dateDeclaration}
  onChange={handleChange}
  required
/>
{getFieldError("dateDeclaration") && <ErrorMessage message={getFieldError("dateDeclaration")} />}


    
    <label style={requiredLabelStyle}>
  Signature <span style={requiredAsteriskStyle}>*</span>
</label>
<input
  style={getInputStyle("signatureDeclaration")}
  type="text"
  placeholder="Type your full name as signature"
  name="signatureDeclaration"
  value={formData.signatureDeclaration}
  onChange={handleChange}
  required
/>
{getFieldError("signatureDeclaration") && <ErrorMessage message={getFieldError("signatureDeclaration")} />}
    
    <label
      style={{ 
        marginTop: 20, 
        color: cdcColors.textDark, 
        display: "flex", 
        alignItems: "center",
        position: "relative"
      }}
    >
      <input
        type="checkbox"
        name="selfDeclaration"
        checked={formData.selfDeclaration}
        onChange={handleChange}
        required
        style={{ marginRight: 8, transform: "scale(1.2)" }}
      />
      I agree to the above declaration <span style={requiredAsteriskStyle}>*</span>
    </label>
    {getFieldError("selfDeclaration") && <ErrorMessage message={getFieldError("selfDeclaration")} />}
  </>
)}

          {/* Navigation Buttons */}
          <div
            style={{
              marginTop: 36,
              display: "flex",
              justifyContent: "space-between",
              gap: 16,
            }}
          >
            {step > 0 && (
              <button
                type="button"
                style={secondaryButtonStyle}
                onClick={prevStep}
                onMouseOver={(e) => (e.currentTarget.style.backgroundColor = cdcColors.accent)}
                onMouseOut={(e) => (e.currentTarget.style.backgroundColor = cdcColors.lightBg)}
              >
                Previous
              </button>
            )}
            {step < sections.length - 1 && (
              <button
                type="button"
                style={buttonStyle}
                onClick={nextStep}
                onMouseOver={(e) =>
                  (e.currentTarget.style.background = `linear-gradient(135deg, ${cdcColors.primary}, ${cdcColors.secondary})`)
                }
                onMouseOut={(e) =>
                  (e.currentTarget.style.background = `linear-gradient(135deg, ${cdcColors.secondary}, ${cdcColors.accent})`)
                }
              >
                Next
              </button>
            )}
            {step === sections.length - 1 && (
  <button
    type="button"
    style={{
      ...buttonStyle,
      opacity: (!formData.nameDeclaration || !formData.designationDeclaration || !formData.dateDeclaration || !formData.signatureDeclaration || !formData.selfDeclaration) ? 0.6 : 1,
      cursor: (!formData.nameDeclaration || !formData.designationDeclaration || !formData.dateDeclaration || !formData.signatureDeclaration || !formData.selfDeclaration) ? 'not-allowed' : 'pointer'
    }}
    onClick={() => {
      if (!formData.nameDeclaration || !formData.designationDeclaration || !formData.dateDeclaration || !formData.signatureDeclaration || !formData.selfDeclaration) {
        alert("Please complete all Self Declaration fields before previewing");
        return;
      }
      setPreviewMode(true);
    }}
    onMouseOver={(e) =>
      (formData.nameDeclaration && formData.designationDeclaration && formData.dateDeclaration && formData.signatureDeclaration && formData.selfDeclaration) &&
      (e.currentTarget.style.background = `linear-gradient(135deg, ${cdcColors.primary}, ${cdcColors.secondary})`)
    }
    onMouseOut={(e) =>
      (formData.nameDeclaration && formData.designationDeclaration && formData.dateDeclaration && formData.signatureDeclaration && formData.selfDeclaration) &&
      (e.currentTarget.style.background = `linear-gradient(135deg, ${cdcColors.secondary}, ${cdcColors.accent})`)
    }
  >
    Preview Before Sending
  </button>
)}
          </div>
        </motion.form>
      </AnimatePresence>
    </div>
  );
}
import React from "react";
import Bredcom from "../Bredcom/Main";
import Touch from "../mencontact/Touch";
import Map from "../mencontact/Map";
import { Link } from "react-router-dom";
import DefaultImage from "../../assets/img/team/default-avatar-profile.jpg";

// Faculty in charge
import facultyInChargeImage1 from "../../assets/img/team/Satya_Priya_Image.jpeg";
import facultyInChargeImage2 from "../../assets/img/team/ankit_v_k.JPG";

// // Team Members
// import teamMemberImage1 from "../../assets/img/team/surya.jpeg";
// import teamMemberImage2 from "../../assets/img/team/mohit.jpeg";

// Placement Executive
import placementExecutiveImage from "../../assets/img/team/Sameer_Joshi_Image.jpg";

// TPOs
import TPO_Image from "../../assets/img/team/Murali.jpeg";
import tpo1 from "../../assets/img/team/nethaji.jpeg";

// Example images for new assistants
import techAssistant1 from "../../assets/img/team/kushagra.jpg";
import techAssistant2 from "../../assets/img/team/saurabh.jpg";

function Main() {
  // Faculty Members
  const facultyMembers = [
    {
      name: "Prof. Satyapriya Gupta",
      role: "Assistant Professor",
      dept: "Dept. of Mechanical, Materials and Aerospace Engineering",
      image: facultyInChargeImage1,
      phone: "+91 88268 24591",
      mail: "cdcfic@iitdh.ac.in",
      position: "Chairman",
    },
    {
      name: "Prof. Aniket Vasantrao Kataware",
      role: "Assistant Professor",
      dept: "Dept. of Civil & Infrastructure Engineering",
      image: facultyInChargeImage2,
      phone: "+91 99751 09110",
      mail: "aniket.kataware@iitdh.ac.in",
      position: "Vice Chairman",
    },
  ];

  // TPOs
  const tpo = [
    {
      name: "Nethaji Kumar D",
      role: "Training & Placement Officer",
      dept: "",
      image: tpo1,
      mail: "nethajikumar@iitdh.ac.in",
      position: "",
      phone: "+91-9633892340",
      linkedin: "https://www.linkedin.com/in/nethaji-kumar-d-19977277/?originalSubdomain=in",
    },
    {
      name: "Murali Krishna E",
      role: "Training & Placement Officer",
      dept: "",
      image: TPO_Image,
      mail: "muralik@iitdh.ac.in",
      position: "",
      phone: "+91-9010162099",
      linkedin: "https://in.linkedin.com/in/emkemk",
    },
  ];

  // Placement Executive
  const placement_Executive = [
    {
      name: "Sameer Joshi",
      role: "Placement Executive",
      dept: "",
      image: placementExecutiveImage,
      phone: "+91 85533 16439",
      mail: "sameerjoshi@iitdh.ac.in",
      position: "Placement Executive",
    },
  ];

  // Executive Technical Assistants
  const technical_Assistants = [

    {
      name: "Kushagra Kulkarni",
      role: "Executive Technical Assistant",
      dept: "",
      image: techAssistant1,
      phone: "+91 9845 729814",
      mail: "kushagrakulkarni@iitdh.ac.in",
      position: "",
      linkedin: "",
    },
    {
      name: "Sourabh Agalagatti",
      role: "Executive Technical Assistant",
      dept: "",
      image: techAssistant2,
      phone: "+91 99164 84873",
      mail: "sourabhagalagattii@iitdh.ac.in",
      position: "",
      linkedin: "",
    },
    
  ];

  // Student Heads 
  /* const teamMembers = [
    {
      name: "Surya Narayan Upadhyay",
      role: "CDC Student Representative",
      image: teamMemberImage1,
      phone: "+91 73984 21950",
      mail: "220020052@iitdh.ac.in",
      linkedin: "https://www.linkedin.com/in/surya-narayan-upadhyay/",
    },
    {
      name: "Velivela Mohith Naga",
      role: "CDC Student Head",
      image: teamMemberImage2,
      phone: "+91 93474 58634",
      mail: "220120028@iitdh.ac.in",
      linkedin: "https://www.linkedin.com/in/velivela-mohith-naga-sai-4a3b32264/?originalSubdomain=in",
    },
  ]; */

  const renderCard = (member) => (
    <div className="profile-card" key={member.name}>
      <img
        className="avatar"
        src={member.image || DefaultImage}
        alt={member.name}
      />
      <h4>{member.name}</h4>
      {member.role && <div className="role-chip">{member.role}</div>}
      {member.dept && <div className="dept">{member.dept}</div>}
      <div className="team-icons">
        {member.linkedin && (
          <a href={member.linkedin} target="_blank" rel="noopener noreferrer">
            <i className="fab fa-linkedin" aria-hidden="true" />
          </a>
        )}
        {member.mail && (
          <a href={`mailto:${member.mail}`}>
            <i className="fa fa-envelope" aria-hidden="true" />
          </a>
        )}
        {member.phone && (
          <a href={`tel:${member.phone}`}>
            <i className="fa fa-phone" aria-hidden="true" />
          </a>
        )}
      </div>
    </div>
  );

  return (
    <>
      <style>{`
      .team-section { background: #f7f9ff; min-height: 100vh; display: flex; flex-direction: column; align-items: center; padding: 40px 12px 60px; }
      .section-title { font-size: 2rem; font-weight: 700; color: #20519f; margin: 32px 0 20px; text-align: center; }
      .card-row { display: flex; flex-wrap: nowrap; overflow-x: auto; -webkit-overflow-scrolling: touch; gap: 24px; margin-bottom: 16px; max-width: 1000px; padding-bottom: 8px; scrollbar-width: thin; }
      .card-row::-webkit-scrollbar { height: 8px; }
      .card-row::-webkit-scrollbar-thumb { background: #ccc; border-radius: 4px; }
      .profile-card { background: #fff; box-shadow: 0 8px 24px rgba(50,72,123,0.12); border-radius: 20px; width: 220px; min-height: 280px; padding: 22px 16px 22px 16px; display: flex; flex-direction: column; align-items: center; animation: fadeInCard 0.9s ease forwards; transition: box-shadow 0.25s ease, transform 0.25s ease; flex-shrink: 0; }
      .profile-card:hover { box-shadow: 0 20px 48px rgba(51,77,122,0.25); transform: translateY(-6px) scale(1.05); }
      @keyframes fadeInCard { from { opacity: 0; transform: translateY(40px); } to { opacity: 1; transform: translateY(0); } }
      .avatar { width: 100px; height: 100px; border-radius: 50%; margin-bottom: 15px; border: 3px solid #eaf1ff; box-shadow: 0 4px 12px rgba(48,48,94,0.15); background: #f7faff; }
      .profile-card h4 { font-size: 1.15rem; font-weight: 700; margin-bottom: 8px; color: #27374d; text-align: center; }
      .role-chip { background: #e5f0ff; color: #1669d9; font-size: 0.95em; padding: 5px 16px; border-radius: 10px; margin-bottom: 10px; text-align: center; font-weight: 600; }
      .dept { color: #555; font-size: 0.95em; margin-bottom: 8px; text-align: center; }
      .team-icons { display: flex; gap: 18px; justify-content: center; margin-top: auto; }
      .team-icons a { color: #51668a; font-size: 1.3em; transition: color 0.17s ease; }
      .team-icons a:hover { color: #1669d9; }
      @media (max-width: 1028px) { .card-row { max-width: 90vw; } }
      @media (max-width: 768px) {
        .profile-card { width: 180px; min-height: 240px; padding: 16px 12px 18px 12px; }
        .avatar { width: 80px; height: 80px; margin-bottom: 12px;}
        .role-chip { padding: 4px 12px;}
      }
      @media (max-width: 480px) {
        .card-row {
          flex-direction: column !important;
          align-items: center;
          gap: 20px;
          overflow-x: unset;
          max-width: 100vw;
          padding-bottom: 0;
        }
        .profile-card { width: 90vw; min-height: auto; padding: 20px 16px;}
        .avatar { width: 90px; height: 90px; margin-bottom: 15px;}
      }
      `}
      </style>
      <Bredcom title="Home" subtitle="Contact Us" />
      <Touch />

      <section className="team-section">

        <h2 className="section-title">Chairman & Vice Chairman</h2>
        <div className="card-row">
          {facultyMembers.map((member) => renderCard(member))}
        </div>

        <h2 className="section-title">Training & Placement Officers</h2>
        <div className="card-row">
          {tpo.map((member) => renderCard(member))}
        </div>

        <h2 className="section-title">Placement Executive</h2>
        <div className="card-row">
          {placement_Executive.map((member) => renderCard(member))}
        </div>

        <h2 className="section-title">Executive Technical Assistants</h2>
        <div className="card-row">
          {technical_Assistants.map((member) => renderCard(member))}
        </div>

        {/* <h2 className="section-title">CDC Student Heads</h2>
        <div className="card-row">
          {teamMembers.map((member) => renderCard(member))}
        </div> */}

        {/* Our Team Button */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            marginBottom: "20px",
            marginTop: "24px"
          }}
        >
          <Link
            to="/team"
            className="btn ss-btn mr-15"
            style={{ marginBottom: "20px" }}
            data-animation="fadeInLeft"
            data-delay=".4s"
          >
            Our Team
          </Link>
        </div>
      </section>
      <Map />
    </>
  );
}

export default Main;

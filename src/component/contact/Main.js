import React from "react";
import Bredcom from "../Bredcom/Main";
import Touch from "../mencontact/Touch";
import Map from "../mencontact/Map";
import { Link } from "react-router-dom";



// Faculty in charge
import facultyInChargeImage1 from "../../assets/img/team/Satya_Priya_Image.jpeg";
import facultyInChargeImage2 from "../../assets/img/team/ankit_v_k.JPG";

// Team Members
import teamMemberImage1 from "../../assets/img/team/surya.jpeg";
import teamMemberImage2 from "../../assets/img/team/mohit.jpeg";

// Placement Executive
import placementExecutiveImage from "../../assets/img/team/Sameer_Joshi_Image.jpg";

// TPOs
import TPO_Image from "../../assets/img/team/Murali.jpeg";
import tpo1 from "../../assets/img/team/nethaji.jpeg";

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
      position: "Training & Placement Officer",
      phone: "+91-9633892340",
      linkedin:
        "https://www.linkedin.com/in/nethaji-kumar-d-19977277/?originalSubdomain=in",
    
    },
    {
      name: "Murali Krishna E",
      role: "Training & Placement Officer",
      dept: "",
      image: TPO_Image,
      mail: "muralik@iitdh.ac.in",
      position: "Training & Placement Officer",
      phone: "+91-9010162099",
      linkedin:
        "https://in.linkedin.com/in/emkemk  ",
    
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

  // Student Heads
  const teamMembers = [
    {
      name: "Velivela Mohith Naga",
      role: "CDC Student Head",
      image: teamMemberImage2,
      phone: "+91 93474 58634",
      mail: "220120028@iitdh.ac.in",
      linkedin:
        "https://www.linkedin.com/in/velivela-mohith-naga-sai-4a3b32264/?originalSubdomain=in",
    },
    {
      name: "Surya Narayan Upadhyay",
      role: "CDC Student Head",
      image: teamMemberImage1,
      phone: "+91 73984 21950",
      mail: "220020052@iitdh.ac.in",
      linkedin: "https://www.linkedin.com/in/surya-narayan-upadhyay/",
    },
  ];

  // Render card function
  const renderCard = (member) => (
    <div className="single-team mb-40" style={{ minHeight: "350px" }}>
      {member.position && (
        <div>
          <h3 className="text-center">
            <b>{member.position}</b>
          </h3>
        </div>
      )}
      <div className="team-thumb">
        <div className="brd">
          <Link to="#">
            <img src={member.image} alt={member.name} />
          </Link>
        </div>
      </div>
      <div className="team-info">
        <h4>
          <Link to="#">{member.name}</Link>
        </h4>
        {member.role && <p>{member.role}</p>}
        {member.dept && <p>{member.dept}</p>}
        <div className="team-social">
          <ul>
            {member.linkedin && (
              <li>
                <a
                  href={member.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <i className="fab fa-linkedin" />
                </a>
              </li>
            )}
            {member.phone && (
              <li>
                <a href={`tel:${member.phone}`}>
                  <i className="fa fa-phone" />
                </a>
              </li>
            )}
            {member.mail && (
              <li>
                <a href={`mailto:${member.mail}`}>
                  <i className="fa fa-envelope" />
                </a>
              </li>
            )}
          </ul>
        </div>
      </div>
    </div>
  );

  return (
    <>
      <Bredcom title="Home" subtitle="Contact Us" />
      <Touch />

      <div className="container">
        {/* Faculty Members */}
        <div className="row">
          {facultyMembers.map((member, index) => (
            <div key={index} className="col-md-6 col-12">
              {renderCard(member)}
            </div>
          ))}
        </div>

        {/* TPOs */}
        <div className="row justify-content-center">
          <h3 className="text-center w-100">
            <b></b>
          </h3>
          {tpo.map((member, index) => (
            <div key={index} className="col-md-6 col-12">
              {renderCard(member)}
            </div>
          ))}
        </div>

        {/* Placement Executive */}
        <div className="row justify-content-center">
          {placement_Executive.map((member, index) => (
            <div key={index} className="col-md-6 col-12">
              {renderCard(member)}
            </div>
          ))}
        </div>

       

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          marginBottom: "20px",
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
       {/* Student Heads */}
        <div
          className="d-flex justify-content-center"
          style={{ paddingBottom: "30px", paddingTop: "10px" }}
        >
          <h2>CDC Student Heads</h2>
        </div>
        <div className="row">
          {teamMembers.map((member, index) => (
            <div key={index} className="col-xl-6 col-md-6">
              {renderCard(member)}
            </div>
          ))}
        </div>
      </div>

      <Map />
    </>
  );
}

export default Main;

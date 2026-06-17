import React from "react";
import DefaultImage from "../../../assets/img/team/default-avatar-profile.jpg";
import facultyInChargeImage1 from "../../../assets/img/team/Satya_Priya_Image.jpeg";
import facultyInChargeImage2 from "../../../assets/img/team/ankit_v_k.JPG";
import facultyAdvisorsImage1 from "../../../assets/img/team/shraddha.png";
import facultyAdvisorsImage3 from "../../../assets/img/team/r_prabhu.png";
import facultyAdvisorsImage4 from "../../../assets/img/team/bal_krishna.png";
import facultyAdvisorsImage5 from "../../../assets/img/team/sudhir.png";
import facultyAdvisorsImage6 from "../../../assets/img/team/Ramesh_Nayaka_Image.jpeg";
import facultyAdvisorsImage7 from "../../../assets/img/team/achyut.png";
import facultyAdvisorsImage8 from "../../../assets/img/team/sairam.png";
import facultyAdvisorsImage9 from "../../../assets/img/team/vyom.png";
import facultyAdvisorsImage10 from "../../../assets/img/team/gosh.png";
// import teamMemberImage1 from "../../../assets/img/team/surya.jpeg";
// import teamMemberImage2 from "../../../assets/img/team/mohit.jpeg";
import placementExecutiveImage from "../../../assets/img/team/Sameer_Joshi_Image.jpg";
import TPO_Image from "../../../assets/img/team/Murali.jpeg";
import tpo1 from "../../../assets/img/team/nethaji.jpeg";
import kushagraImage from "../../../assets/img/team/kushagra.jpg";
import saurabhImage from "../../../assets/img/team/saurabh.jpg";

function First() {
  const facultyInCharge = [
    {
      name: "Prof. Satyapriya Gupta",
      role: "Assistant Professor",
      dept: "Mechanical, Materials & Aerospace",
      image: facultyInChargeImage1,
      phone: "+91 88268 24591",
      mail: "cdcfic@iitdh.ac.in",
    },
    {
      name: "Prof. Aniket Vasantrao Kataware",
      role: "Assistant Professor",
      dept: "Civil & Infrastructure Engineering",
      image: facultyInChargeImage2,
      phone: "+91 99751 09110",
      mail: "aniket.kataware@iitdh.ac.in",
    },
  ];

  const TPO = [
    {
      name: "Nethaji Kumar D",
      role: "Training & Placement Officer",
      image: tpo1,
      phone: "+91 96338 92340",
      mail: "nethajikumar@iitdh.ac.in",
      linkedin:
        "https://www.linkedin.com/in/nethaji-kumar-d-19977277/?originalSubdomain=in",
    },
    {
      name: "Murali Krishna E",
      role: "Training & Placement Officer",
      image: TPO_Image,
      phone: "+91 90101 62099",
      mail: "muralik@iitdh.ac.in",
      linkedin: "https://in.linkedin.com/in/emkemk",
    },
  ];

  const placementExecutive = [
    {
      name: "Sameer Joshi",
      role: "Placement Executive",
      image: placementExecutiveImage,
      phone: "+91 85533 16439",
      mail: "sameerjoshi@iitdh.ac.in",
    },
  ];

  const executiveTechnicalAssistants = [
    {
      name: "Sourabh Agalagatti",
      role: "Executive Technical Assistant",
      image: saurabhImage,
      phone: "+91 99164 84873",
      mail: "sourabhagalagattii@iitdh.ac.in",
      linkedin: "",
    },
    {
      name: "Kushagra Kulkarni",
      role: "Executive Technical Assistant",
      image: kushagraImage,
      phone: "+91 98457 29814",
      mail: "kushagrakulkarni@iitdh.ac.in",
      linkedin: "",
    },
  ];

  const facultyAdvisors = [
    {
      name: "Prof. Ramesh Nayaka",
      role: "Assistant Professor",
      dept: "Civil & Infrastructure Engineering",
      mail: "ramesh.nayaka@iitdh.ac.in",
      image: facultyAdvisorsImage6,
    },
    {
      name: "Prof. Shraddha Srivastava",
      role: "Assistant Professor",
      dept: "Mathematics",
      mail: "shraddha@iitdh.ac.in",
      image: facultyAdvisorsImage1,
    },
    {
      name: "Prof. R Prabhu",
      role: "Associate Professor",
      dept: "Physics",
      mail: "prabhurama@iitdh.ac.in",
      image: facultyAdvisorsImage3,
    },
    {
      name: "Prof. Bal Krishna Chaube",
      role: "Assistant Professor",
      dept: "Biosciences and Bioengineering",
      mail: "balkrishna@iitdh.ac.in",
      image: facultyAdvisorsImage4,
    },
    {
      name: "Prof. Sudhir Kumar Sahoo",
      role: "Assistant Professor",
      dept: "Chemistry",
      mail: "sudhirks@iitdh.ac.in",
      image: facultyAdvisorsImage5,
    },
    {
      name: "Prof. Achyut Mani Tripathi",
      role: "Assistant Professor",
      dept: "Computer Science & Engineering",
      mail: "t.achyut@iitdh.ac.in",
      image: facultyAdvisorsImage7,
    },
    {
      name: "Prof. Sairam Boggavarapu",
      role: "Assistant Professor",
      dept: "EE & Communication Engineering",
      mail: "sairam@iitdh.ac.in",
      image: facultyAdvisorsImage8,
    },
    {
      name: "Prof. Vyom Sharma",
      role: "Assistant Professor",
      dept: "Mechanical, Materials & Aerospace",
      mail: "vyom@iitdh.ac.in",
      image: facultyAdvisorsImage9,
    },
    {
      name: "Prof. Shashwata Ghosh",
      role: "Assistant Professor",
      dept: "Chemical Engineering",
      mail: "shashwata.ghosh@iitdh.ac.in",
      image: facultyAdvisorsImage10,
    },
  ];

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
      role: "Student Head",
      image: teamMemberImage2,
      phone: "+91 93474 58634",
      mail: "220120028@iitdh.ac.in",
      linkedin:
        "https://www.linkedin.com/in/velivela-mohith-naga-sai-4a3b32264/?originalSubdomain=in",
    },
  ];

  const seniorCoordinators = [
    { name: "Nilesh" },
    { name: "Yash" },
    { name: "Varshita" },
    { name: "Abhiraj" },
    { name: "Shreya" },
    { name: "Ritesh" },
    { name: "Kavichelvan" },
    { name: "Shreyas" },
    { name: "Dev Srivastava" },
    { name: "Saikat Ghosh" },
    { name: "Vidit" },
    { name: "Swarup Sahoo" },
  ]; */

  return (
    <>
      <style>{`
      .team-section {
        background: #f7f9ff;
        min-height: 100vh;
        display: flex;
        flex-direction: column;
        align-items: center;
        padding: 40px 12px 60px;
      }
      .section-title {
        font-size: 2rem;
        font-weight: 700;
        color: #20519f;
        margin: 32px 0 20px;
        text-align: center;
      }
      .card-row {
        display: flex;
        flex-wrap: nowrap;
        overflow-x: auto;
        -webkit-overflow-scrolling: touch;
        gap: 24px;
        margin-bottom: 16px;
        max-width: 1000px;
        padding-bottom: 8px;
        scrollbar-width: thin;
      }
      .card-row::-webkit-scrollbar {
        height: 8px;
      }
      .card-row::-webkit-scrollbar-thumb {
        background: #ccc;
        border-radius: 4px;
      }

      .card-grid {
        display: flex;
        flex-wrap: wrap;
        gap: 24px;
        justify-content: center;
        max-width: 1000px;
        margin-bottom: 16px;
      }
      .profile-card {
        background: #fff;
        box-shadow: 0 8px 24px rgba(50,72,123,0.12);
        border-radius: 20px;
        width: 220px;
        min-height: 280px;
        padding: 22px 16px 22px 16px;
        display: flex;
        flex-direction: column;
        align-items: center;
        animation: fadeInCard 0.9s ease forwards;
        transition: box-shadow 0.25s ease, transform 0.25s ease;
        flex-shrink: 0;
      }
      .profile-card:hover {
        box-shadow: 0 20px 48px rgba(51,77,122,0.25);
        transform: translateY(-6px) scale(1.05);
      }
      @keyframes fadeInCard {
        from {
          opacity: 0;
          transform: translateY(40px);
        }
        to {
          opacity: 1;
          transform: translateY(0);
        }
      }
      .avatar {
        width: 100px;
        height: 100px;
        border-radius: 50%;
        margin-bottom: 15px;
        border: 3px solid #eaf1ff;
        box-shadow: 0 4px 12px rgba(48,48,94,0.15);
        background: #f7faff;
      }
      .profile-card h4 {
        font-size: 1.15rem;
        font-weight: 700;
        margin-bottom: 8px;
        color: #27374d;
        text-align: center;
      }
      .role-chip {
        background: #e5f0ff;
        color: #1669d9;
        font-size: 0.95em;
        padding: 5px 16px;
        border-radius: 10px;
        margin-bottom: 10px;
        text-align: center;
        font-weight: 600;
      }
      .dept {
        color: #555;
        font-size: 0.95em;
        margin-bottom: 8px;
        text-align: center;
      }
      .team-icons {
        display: flex;
        gap: 18px;
        justify-content: center;
        margin-top: auto;
      }
      .team-icons a {
        color: #51668a;
        font-size: 1.3em;
        transition: color 0.17s ease;
      }
      .team-icons a:hover {
        color: #1669d9;
      }
      .student-coord-box {
        background: #fff;
        border-radius: 14px;
        box-shadow: 0 6px 20px rgba(90,100,133,0.12);
        padding: 22px 16px;
        margin: 32px auto 0;
        max-width: 470px;
      }
      .student-coord-title {
        text-align: center;
        color: #20519f;
        font-weight: 700;
        font-size: 1.2rem;
        margin-bottom: 18px;
      }
      .student-coord-list {
        display: flex;
        flex-wrap: wrap;
        justify-content: center;
        gap: 14px;
      }
      .coord-item {
        min-width: 90px;
        padding: 9px 14px;
        border-radius: 10px;
        background: #e5f0ff;
        text-align: center;
        font-weight: 600;
        font-size: 0.96rem;
        color: #225;
        user-select: none;
      }
      /* Responsive adjustments */
      @media (max-width: 1028px) {
        .card-row {
          max-width: 90vw;
        }
      }
      @media (max-width: 768px) {
        .profile-card {
          width: 180px;
          min-height: 240px;
          padding: 16px 12px 18px 12px;
        }
        .avatar {
          width: 80px;
          height: 80px;
          margin-bottom: 12px;
        }
        .role-chip {
          padding: 4px 12px;
        }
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
        .profile-card {
          width: 90vw;
          min-height: auto;
          padding: 20px 16px;
        }
        .avatar {
          width: 90px;
          height: 90px;
          margin-bottom: 15px;
        }
        .card-grid {
          flex-direction: column;
          align-items: center;
          gap: 20px;
        }
      }
      `}
      </style>

      <section className="team-section">
        <h2 className="section-title">Chairman & Vice Chairman</h2>
        <div className="card-row">
          {facultyInCharge.map((member, idx) => (
            <div className="profile-card" key={idx}>
              <img
                className="avatar"
                src={member.image || DefaultImage}
                alt={member.name}
              />
              <h4>{member.name}</h4>
              <div className="role-chip">{member.role}</div>
              <div className="dept">{member.dept}</div>
              <div className="team-icons">
                <a href={`mailto:${member.mail}`}>
                  <i className="fa fa-envelope" aria-hidden="true" />
                </a>
                <a href={`tel:${member.phone}`}>
                  <i className="fa fa-phone" aria-hidden="true" />
                </a>
              </div>
            </div>
          ))}
        </div>

        <h2 className="section-title">Training & Placement Officers</h2>
        <div className="card-row">
          {TPO.map((member, idx) => (
            <div className="profile-card" key={idx}>
              <img
                className="avatar"
                src={member.image || DefaultImage}
                alt={member.name}
              />
              <h4>{member.name}</h4>
              <div className="role-chip">{member.role}</div>
              <div className="team-icons">
                <a href={`mailto:${member.mail}`}>
                  <i className="fa fa-envelope" aria-hidden="true" />
                </a>
                <a href={`tel:${member.phone}`}>
                  <i className="fa fa-phone" aria-hidden="true" />
                </a>
                {member.linkedin && (
                  <a href={member.linkedin} target="_blank" rel="noopener noreferrer">
                    <i className="fab fa-linkedin" aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>

        <h2 className="section-title">Placement Executive</h2>
        <div className="card-row">
          {placementExecutive.map((member, idx) => (
            <div className="profile-card" key={idx}>
              <img
                className="avatar"
                src={member.image || DefaultImage}
                alt={member.name}
              />
              <h4>{member.name}</h4>
              <div className="role-chip">{member.role}</div>
              <div className="team-icons">
                <a href={`mailto:${member.mail}`}>
                  <i className="fa fa-envelope" aria-hidden="true" />
                </a>
                <a href={`tel:${member.phone}`}>
                  <i className="fa fa-phone" aria-hidden="true" />
                </a>
              </div>
            </div>
          ))}
        </div>

        <h2 className="section-title">Executive Technical Assistants</h2>
        <div className="card-row">
          {executiveTechnicalAssistants.map((member, idx) => (
            <div className="profile-card" key={idx}>
              <img
                className="avatar"
                src={member.image || DefaultImage}
                alt={member.name}
              />
              <h4>{member.name}</h4>
              <div className="role-chip">{member.role}</div>
              <div className="team-icons">
                {member.linkedin && (
                  <a href={member.linkedin} target="_blank" rel="noopener noreferrer">
                    <i className="fab fa-linkedin" aria-hidden="true" />
                  </a>
                )}
                <a href={`tel:${member.phone}`}>
                  <i className="fa fa-phone" aria-hidden="true" />
                </a>
                {member.mail && (
                  <a href={`mailto:${member.mail}`}>
                    <i className="fa fa-envelope" aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>

        <h2 className="section-title">Faculty Advisors</h2>
        <div className="card-grid">
          {facultyAdvisors.map((member, idx) => (
            <div className="profile-card" key={idx}>
              <img
                className="avatar"
                src={member.image || DefaultImage}
                alt={member.name}
              />
              <h4>{member.name}</h4>
              <div className="role-chip">{member.role}</div>
              <div className="dept">{member.dept}</div>
              <div className="team-icons">
                <a href={`mailto:${member.mail}`}>
                  <i className="fa fa-envelope" aria-hidden="true" />
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* <h2 className="section-title">CDC Student Heads</h2>
        <div className="card-row">
          {teamMembers.map((member, idx) => (
            <div className="profile-card" key={idx}>
              <img
                className="avatar"
                src={member.image || DefaultImage}
                alt={member.name}
              />
              <h4>{member.name}</h4>
              <div className="role-chip">{member.role}</div>
              <div className="team-icons">
                {member.linkedin && (
                  <a href={member.linkedin} target="_blank" rel="noopener noreferrer">
                    <i className="fab fa-linkedin" aria-hidden="true" />
                  </a>
                )}
                <a href={`tel:${member.phone}`}>
                  <i className="fa fa-phone" aria-hidden="true" />
                </a>
                <a href={`mailto:${member.mail}`}>
                  <i className="fa fa-envelope" aria-hidden="true" />
                </a>
              </div>
            </div>
          ))}
        </div>

        <div className="student-coord-box">
          <h3 className="student-coord-title">Student Coordinators</h3>
          <div className="student-coord-list">
            {seniorCoordinators.map((coord, idx) => (
              <div key={idx} className="coord-item">{coord.name}</div>
            ))}
          </div>
        </div> */}
      </section>
    </>
  );
}

export default First;

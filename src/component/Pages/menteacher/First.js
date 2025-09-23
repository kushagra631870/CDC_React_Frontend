import React from "react";
import { Link } from "react-router-dom";

import DefaultImage from "../../../assets/img/team/default-avatar-profile.jpg";
import facultyInChargeImage1 from "../../../assets/img/team/Satya_Priya_Image.jpeg";
import facultyInChargeImage2 from "../../../assets/img/team/ankit_v_k.JPG";

import facultyAdvisorsImage1 from "../../../assets/img/team/Vandana_Bharti_Image.jpeg";
import facultyAdvisorsImage2 from "../../../assets/img/team/Sairam_Boggavarapu_Image.jpeg";
import facultyAdvisorsImage3 from "../../../assets/img/team/Naveen_MB_Image.jpeg";
import facultyAdvisorsImage4 from "../../../assets/img/team/Dhriti_Sundar_Ghosh_Image.jpeg";
import facultyAdvisorsImage5 from "../../../assets/img/team/ghosh.jpg";
import facultyAdvisorsImage6 from "../../../assets/img/team/Ramesh_Nayaka_Image.jpeg";

import teamMemberImage1 from "../../../assets/img/team/surya.jpeg";
import teamMemberImage2 from "../../../assets/img/team/mohit.jpeg";
import teamMemberImage3 from "../../../assets/img/team/varun.jpg";
import placementExecutiveImage from "../../../assets/img/team/Sameer_Joshi_Image.jpg";
import TPO_Image from "../../../assets/img/team/Murali.jpeg";
import tpo1 from "../../../assets/img/team/nethaji.jpeg";

function First() {
  const facultyInCharge = [
    {
      name: "Prof. Satyapriya Gupta",
      role: "Assistant Professor",
      dept: "Dept. of Mechanical, Materials and Aerospace Engineering",
      image: facultyInChargeImage1,
      phone: "+91 88268 24591",
      mail: "cdcfic@iitdh.ac.in",
    },
    {
      name: "Prof. Aniket Vasantrao Kataware",
      role: "Assistant Professor",
      dept: "Dept. of Civil & Infrastructure Engineering",
      image: facultyInChargeImage2,
      phone: "+91 99751 09110",
      mail: "aniket.kataware@iitdh.ac.in",
    },
  ];

  const TPO = [
    {
      name: "Nethaji Kumar D",
      role: "Training & Placement Officer",
      dept: "",
      image: tpo1,
      phone: "+91 96388 92340",
      mail: "nethajikumar@iitdh.ac.in",
      Email: "nethajikumar@iitdh.ac.in",
      position: "Training & Placement Officer",
      linkedin:
      "https://www.linkedin.com/in/nethaji-kumar-d-19977277/?originalSubdomain=in",
      
    },
    {
      name: "Murali Krishna E",
      role: "Training & Placement Officer",
      dept: "",
      image: TPO_Image,
      phone: "+91 90101 62099",
      mail: "muralik@iitdh.ac.in",
      Email: "muralik@iitdh.ac.in",
      position: "Training & Placement Officer",
       linkedin: "https://in.linkedin.com/in/emkemk",
  },

  ];

  const placementExecutive = [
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

  const facultyAdvisors = [
    {
      name: "Dr. Vandana Bharti",
      role: "Assistant Professor",
      dept: "Dept. of Computer Science and Engineering",
      image: facultyAdvisorsImage1,
      mail: "vandana@iitdh.ac.in",
    },
    {
      name: "Dr. Sairam Boggavarapu",
      role: "Assistant Professor",
      dept: "Dept. of EECE",
      image: facultyAdvisorsImage2,
      mail: "sairam@iitdh.ac.in",
    },
    {
      name: "Dr. Naveen MB",
      role: "Assistant Professor",
      dept: "Dept. of EECE",
      image: facultyAdvisorsImage3,
      mail: "naveenmb@iitdh.ac.in",
    },
    {
      name: "Dr. Dhriti Sundar Ghosh",
      role: "Assistant Professor",
      dept: "Dept. of Physics",
      image: facultyAdvisorsImage4,
      mail: "dhriti.ghost@iitdh.ac.in",
    },
    {
      name: "Dr. Shashwata Ghosh",
      role: "Assistant Professor",
      dept: "Dept. of Chemical Engineering",
      image: facultyAdvisorsImage5,
      mail: "shashwata.ghosh@iitdh.ac.in",
    },
    {
      name: "Dr. Ramesh Nayaka",
      role: "Assistant Professor",
      dept: "Dept. of Civil and Infrastructure Engineering",
      image: facultyAdvisorsImage6,
      mail: "ramesh.nayaka@iitdh.ac.in",
    },
  ];

  const teamMembers = [
    {
      name: "Velivela Mohith Naga",
      role: "",
      image: teamMemberImage2,
      phone: "+91 93474 58634",
      mail: "220120028@iitdh.ac.in",
      linkedin:
        "https://www.linkedin.com/in/velivela-mohith-naga-sai-4a3b32264/?originalSubdomain=in",
    },
    {
      name: "Surya Narayan Upadhyay",
      role: "",
      image: teamMemberImage1,
      phone: "+91 73984 21950",
      mail: "220020052@iitdh.ac.in",
      linkedin: "https://www.linkedin.com/in/surya-narayan-upadhyay/",
    },
  ];

  const seniorCoordinators = [
    { name: "Nilesh", mail: "", phone: "" },
    { name: "Yash", mail: "", phone: "" },
    { name: "Varshita", mail: "", phone: "" },
    { name: "Abhiraj", mail: "", phone: "" },
    { name: "Shreya", mail: "", phone: "" },
    { name: "Ritesh", mail: "", phone: "" },
    { name: "Kavichelvan", mail: "", phone: "" },
    { name: "Shreyas", mail: "", phone: "" },
    { name: "Dev Srivastav", mail: "", phone: "" },
    { name: "Saikat Ghosh", mail: "", phone: "" },
    { name: "Vidit", mail: "", phone: "" },
    { name: "Swaroop Sahoo", mail: "", phone: "" },
  ];

  return (
    <>
      <section
        className="team-area fix p-relative pt-150 pb-80"
        style={{ background: "#f7f9ff" }}
      >
        <div className="container">
          <div className="col">
            {/* Faculty in Charge */}
            <div className="col">
              <div
                className="d-flex justify-content-center"
                style={{ paddingBottom: "30px", paddingTop: "10px" }}
              >
                <h2>Chairman & Vice Chairman</h2>
              </div>
              <div className="row d-flex justify-content-center">
                {facultyInCharge.map((member, index) => (
                  <div key={index} className="col-xl-3 col-md-6">
                    <div className="single-team mb-40">
                      <div className="team-thumb">
                        <div className="brd">
                          <Link to="/menteacher">
                            <img src={member.image} alt="img" />
                          </Link>
                        </div>
                      </div>
                      <div className="team-info">
                        <h4>
                          <Link to="/menteacher">{member.name}</Link>
                        </h4>
                        <p>{member.role}</p>
                        <p>{member.dept}</p>
                        <div className="team-social">
                          <ul>
                            <li>
                              <Link to={`mailto:${member.mail}`}>
                                <i className="fa fa-envelope" />
                              </Link>
                            </li>
                            <li>
                              <Link to={`tel:${member.phone}`}>
                                <i className="fa fa-phone" />
                              </Link>
                            </li>
                            
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* TPO */}
            <h2 className="text-center">Training & Placement Officer</h2>
            {TPO.length > 0 && (
              <div className="col">
                <div className="row d-flex justify-content-center">
                  {TPO.map((member, index) => (
                    <div key={index} className="col-xl-3 col-md-6">
                      <div className="single-team mb-40">
                        <div className="team-thumb">
                          <div className="brd">
                            <Link to="/menteacher">
                              <img src={member.image} alt="img" />
                            </Link>
                          </div>
                        </div>
                        <div className="team-info">
                          <h4>
                            <Link to="/menteacher">{member.name}</Link>
                          </h4>
                          <p>{member.role}</p>
                          <p>{member.phone}</p>
                          <p>{member.Email}</p>
                          <div className="team-social">
                            <ul>
                              <li>
                                <Link to={`mailto:${member.mail}`}>
                                  <i className="fa fa-envelope" />
                                </Link>
                              </li>
                              <li>
                                <Link to={`tel:${member.phone}`}>
                                  <i className="fa fa-phone" />
                                </Link>
                              </li>
                            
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
                            </ul>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Placement Executive */}
            {placementExecutive.length > 0 && (
              <div className="col">
                <div className="row d-flex justify-content-center">
                  <h2 className="text-center">Placement Executive</h2>
                  {placementExecutive.map((member, index) => (
                    <div key={index} className="col-xl-3 col-md-6">
                      <div className="single-team mb-40">
                        <div className="team-thumb">
                          <div className="brd">
                            <Link to="/menteacher">
                              <img src={member.image} alt="img" />
                            </Link>
                          </div>
                        </div>
                        <div className="team-info">
                          <h4>
                            <Link to="/menteacher">{member.name}</Link>
                          </h4>
                          <p>{member.role}</p>
                          <div className="team-social">
                            <ul>
                              <li>
                                <Link to={`mailto:${member.mail}`}>
                                  <i className="fa fa-envelope" />
                                </Link>
                              </li>
                              <li>
                                <Link to={`tel:${member.phone}`}>
                                  <i className="fa fa-phone" />
                                </Link>
                              </li>
                            </ul>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Faculty Advisors */}
            <div className="col">
              <div
                className="d-flex justify-content-center"
                style={{ paddingBottom: "30px", paddingTop: "10px" }}
              >
                <h2>Faculty Advisors</h2>
              </div>
              <div className="row d-flex justify-content-center">
                {facultyAdvisors.map((member, index) => (
                  <div key={index} className="col-xl-3 col-md-6">
                    <div
                      className="single-team mb-40"
                      style={{ minHeight: "420px" }}
                    >
                      <div className="team-thumb">
                        <div className="brd">
                          <Link to="/menteacher">
                            <img src={member.image} alt="img" />
                          </Link>
                        </div>
                      </div>
                      <div className="team-info">
                        <h4>
                          <Link to="/menteacher">{member.name}</Link>
                        </h4>
                        <p>{member.role}</p>
                        <p>{member.dept}</p>
                        <div className="team-social">
                          <ul>
                            <li>
                              <Link to={`mailto:${member.mail}`}>
                                <i className="fa fa-envelope" />
                              </Link>
                            </li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Student Heads */}
            <div className="col">
              <div
                className="d-flex justify-content-center"
                style={{ paddingBottom: "30px", paddingTop: "10px" }}
              >
                <h2>CDC Student Heads</h2>
              </div>
              <div className="row">
                {teamMembers.map((member, index) => (
                  <div key={index} className="col-xl-6 col-md-6">
                    <div
                      className="single-team mb-40"
                      style={{ minHeight: "350px" }}
                    >
                      <div className="team-thumb">
                        <div className="brd">
                          <Link to="/menteacher">
                            <img src={member.image} alt="img" />
                          </Link>
                        </div>
                      </div>
                      <div className="team-info">
                        <h4>
                          <Link to="/menteacher">{member.name}</Link>
                        </h4>
                        <p>{member.role}</p>
                        <div className="team-social">
                          <ul>
                            <li>
                              <Link to={member.linkedin}>
                                <i className="fab fa-linkedin" />
                              </Link>
                            </li>
                            <li>
                              <Link to={`tel:${member.phone}`}>
                                <i className="fa fa-phone" />
                              </Link>
                            </li>
                            <li>
                              <Link to={`mailto:${member.mail}`}>
                                <i className="fa fa-envelope" />
                              </Link>
                            </li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Student Coordinators (Compact Grid) */}
            <div className="col-12 mt-5">
              <div className="card col-md-10 mx-auto">
                <div className="card-body">
                  <h3 className="text-center mb-4">Student Coordinators</h3>
                  <div className="row text-center">
                    {seniorCoordinators.map((member, index) => (
                      <div key={index} className="col-md-4 col-sm-6 mb-3">
                        <h5>{member.name}</h5>
                        <div>
                          {member.mail && (
                            <Link to={`mailto:${member.mail}`} className="mx-2">
                              <i className="fa fa-envelope" />
                            </Link>
                          )}
                          {member.phone && (
                            <Link to={`tel:${member.phone}`} className="mx-2">
                              <i className="fa fa-phone" />
                            </Link>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default First;

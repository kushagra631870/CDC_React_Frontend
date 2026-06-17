import React from "react";
import { Link } from "react-router-dom";
import image1 from "../../assets/img/features/About-Home.jpg";

function About() {
  return (
    <>
      <section
        className="about-area about-p pt-120 pb-120 p-relative fix"
        style={{ background: "#eff7ff" }}
      >
        <div className="container">
          <div className="row justify-content-center align-items-center">
            <div className="col-lg-6 col-md-12 col-sm-12">
              <div
                className="s-about-img p-relative  wow fadeInLeft animated"
                data-animation="fadeInLeft"
                data-delay=".4s"
              >
                <img src={image1} alt="img" />
                <div
                  className="about-text second-about"
                  style={{
                    top: "20px",
                    width: "250px",
                    height: "100px",
                    bottom: "-10px",
                    padding: "20px",
                    left: "300px",
                  }}
                >
                  <span>
                    <sub>Established</sub>
                  </span>
                  <p>In 2016</p>
                </div>
              </div>
            </div>
            <div className="col-lg-6 col-md-12 col-sm-12">
              <div
                className="about-content s-about-content pl-15 wow fadeInRight  animated"
                data-animation="fadeInRight"
                data-delay=".4s"
              >
                <div className="about-title second-title pb-25">
                  <h5>
                    <i className="fal fa-graduation-cap" /> About IIT Dharwad
                  </h5>
                  <h2>A Few Words About IIT Dharwad</h2>
                </div>
                <p className="txt-clr" style={{textAlign:"justify"}}>
                  {/* Our community is being called to reimagine the future. As the only
                        university where a renowned design school comes together with
                        premier colleges, we are making learning more relevant and
                        transformational. */}
                 
                </p>
                <p style={{ textAlign: "justify" }}>
  Indian Institute of Technology dhArwAD (IITdh) is one of the third Generation (3-G) IITs, which were established by the Ministry of Education (MoE), Government of India (GoI). It was started in August 2016 under the mentorship of IIT Bombay. Our academic journey began in the Academic Year (AY) 2016-17, with the establishment of four-year Bachelor of Technology (B. Tech.) programs - Mechanical Engineering (ME), Electrical Engineering (EE) and Computer Science & Engineering (CSE).
</p>

<p style={{ textAlign: "justify" }}>
  Currently our Institute offers four other B. Tech. programs - Engineering Physics (EP), Mathematics & Computing (M&C), Civil & Infrastructure Engineering (C&IE), Chemical & Biochemical Engineering (C&BE) as well as a five-year Bachelor of Science-Master of Science (BS-MS) program, a two-year Master of Technology (M. Tech.) Program and a Master of Science (MS) Program offered by the three oldest Departments of Mechanical, Materials & Aerospace Engineering (MMAE), Electrical, Electronics & Communication Engineering (EECE) and CSE. Our Ph. D program is offered by all the ten Departments [which also include the other seven Departments of Bio Science & Bio Engineering (BSBE), Chemical Engineering (ChE), Chemistry, C&IE, Humanities, Economics, Arts and Rural Technologies (HEART), Mathematics and Physics].
</p>

                {/* <p>
                    The institute aims to make education an innovative and enriching experience through a unique blend of academic, sports and extra-curricular programs delivered within a student-centric culture to enable the younger generation emerge as future leaders.
                    </p>
                    <p>
                    The overall academic environment in the institution is highly conducive for achieving academic excellence and for developing analytical abilities, ethics and integrity.
                    </p>
                    <p>
                    Apart from academic excellence, the institute lays emphasis on research temperament, entrepreneurship and motivates its students to recognize their true potential without the fear of failure.

                    </p> */}
                <div className="about-content2">
                  <div className="row">
                    <div className="col-md-12">
                      <ul className="green2">
                        <li>
                          {/* <div className="abcontent">
                                <div className="ano">
                                    <span>01</span>
                                </div>{" "}
                                <div className="text">
                                    <h3>Doctoral Degrees</h3>{" "}
                                    <p>
                                    consectetur adipiscing elit sed do eiusmod tem incid
                                    idunt.
                                    </p>
                                </div>
                                </div> */}
                        </li>
                        <li>
                          {/* <div className="abcontent">
                                <div className="ano">
                                    <span>02</span>
                                </div>{" "}
                                <div className="text">
                                    <h3>Global Students</h3>{" "}
                                    <p>
                                    consectetur adipiscing elit sed do eiusmod tem incid
                                    idunt.
                                    </p>
                                </div>
                                </div> */}
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
                <div className="slider-btn mt-20">
                  <Link to="/about" className="btn ss-btn smoth-scroll">
                    Read More <i className="fal fa-long-arrow-right" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default About;

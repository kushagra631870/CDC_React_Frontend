import React, { useEffect, useContext } from "react";
import { Route, Routes, useLocation, Navigate } from "react-router-dom";
import Footer from "../component/footer/Main";
import Header from "../component/headerone/Main";

// Pages
import Home from "../component/home/Main";
import About from "../component/About/Main";
import Error from "../component/Pages/error/Main";

// Blog / Events / Contact
import Blog from "../component/Blog/Main";
import BlogDetails from "../component/Blogdeatils/Main";
import Events from "../component/Pages/event/Main";
import EventDetails from "../component/Pages/eventdeatils/Main";
import Contact from "../component/contact/Main";
import eventsData from "../data/events.json";
import Eventdeatils from "../component/Pages/eventdeatils/Main";
import Event from "../component/Pages/event/Main";
import blogsData from "../data/blogs.json";
import Blogdeatils from "../component/Blogdeatils/Main";

// Students
import StudentsMain from "../component/Pages/students/Main";
import Login from "../component/Pages/students/Login";
import Placement from "../component/Pages/students/Placements";
import PlacementCalendar from "../component/Pages/students/PlacementCalendar";
import PlacementTimeline from "../component/Pages/Placementtimeline/Main";
import Timeline from "../component/Pages/timeline/Main"; // for recruiters/internships
import Register from "../component/Pages/students/Register";
import Internships from "../component/Pages/students/Internships";
import Entrepreneurship from "../component/Pages/students/Entrepreneurship";

// Auth
import { AuthContext } from "../context/AuthContext";

// our team
import OurTeam from "../component/Pages/menteacher/First";

// ProtectedRoute component
function ProtectedRoute({ children }) {
  const { user } = useContext(AuthContext);
  const token = localStorage.getItem("accessToken");

  if (!user || !token) return <Navigate to="/students/login" replace />;
  if (!user.email.endsWith("@iitdh.ac.in"))
    return (
      <div style={{ padding: "2rem" }}>
        Access denied: IITDH email required.
      </div>
    );

  return children;
}

function Index() {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <div className="page-wrapper">
      <Header />
      <main className="page-content">
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />

          {/* Blog */}
          <Route path="/blog" element={<Blog />} />
        <Route
          path="/blog-details/:id"
          element={<Blogdeatils blogsData={blogsData} />}
        />

          {/* Events */}
         <Route path="/event" element={<Event />} />
        <Route
          path="/single-event/:id"
          element={<Eventdeatils eventsData={eventsData} />}
        />

          {/* Contact */}
          <Route path="/contact" element={<Contact />} />
          <Route path="/team" element={<OurTeam />} />

          {/* Students */}
          <Route path="/students/*" element={<StudentsMain />} />
          <Route path="/students/login" element={<Login />} />
          <Route path="/students/register" element={<Register />} />

          {/* Protected Student Routes */}
          <Route path="/placement" element={<PlacementTimeline />} />
          <Route path="/internship" element={<Timeline />} />
          <Route
            path="/students/placements"
            element={
              <ProtectedRoute>
                <Placement />
              </ProtectedRoute>
            }
          />
          <Route
            path="/students/placementcalendar"
            element={
              <ProtectedRoute>
                <PlacementCalendar />
              </ProtectedRoute>
            }
          />
          <Route
            path="/students/internships"
            element={
              <ProtectedRoute>
                <Internships />
              </ProtectedRoute>
            }
          />
          <Route
            path="/students/entrepreneurship"
            element={
              <ProtectedRoute>
                <Entrepreneurship />
              </ProtectedRoute>
            }
          />

          {/* 404 */}
          <Route path="*" element={<Error />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default Index;

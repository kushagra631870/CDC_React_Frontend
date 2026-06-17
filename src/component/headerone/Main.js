// src/component/headerone/Main.js
import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import logo from "../../assets/img/Cdc_Logos/cdc_logo.png";

function Main() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [hideHeader, setHideHeader] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const lastScrollY = useRef(0);

  // Detect mobile breakpoint
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 991px)");
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener ? mq.addEventListener("change", update) : mq.addListener(update);
    return () => {
      mq.removeEventListener ? mq.removeEventListener("change", update) : mq.removeListener(update);
    };
  }, []);

  // Scroll + auto-hide logic
  useEffect(() => {
    const onScroll = () => {
      const y = Math.max(0, window.scrollY || document.documentElement.scrollTop || 0);

      setIsScrolled(y > 10);

      if (!isMobile) {
        setHideHeader(false);
        lastScrollY.current = y;
        return;
      }

      if (isMenuOpen) {
        setHideHeader(false);
        lastScrollY.current = y;
        return;
      }

      const goingDown = y > lastScrollY.current;
      const passedThreshold = y > 80;

      if (goingDown && passedThreshold) {
        setHideHeader(true);
      } else {
        setHideHeader(false);
      }

      lastScrollY.current = y;
    };

    onScroll();

    let rafId = 0;
    const onScrollRaf = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(onScroll);
    };

    window.addEventListener("scroll", onScrollRaf, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScrollRaf);
    };
  }, [isMobile, isMenuOpen]);

  const toggleMobileMenu = () => {
    setIsMenuOpen((open) => {
      const next = !open;
      if (next) setHideHeader(false);
      return next;
    });
  };

  return (
    <header className={`header-area ${isScrolled ? "sticky" : ""} ${hideHeader ? "hide" : ""}`}>
      <div className="container">
        <div className="nav-wrapper">
          {/* Logo */}
          <div className="logo">
            <Link to="/">
              <img src={logo} alt="logo" />
            </Link>
          </div>

          {/* Desktop Menu */}
          <nav className="main-menu d-none d-lg-flex">
            <ul>
              <li><Link to="/about">About Us</Link></li>

              <li className="has-sub">
                <a href="https://cdc.iitdh.ac.in/portal" target="_blank" rel="noreferrer" className="menu-parent">
                  <b>For Students</b> <span className="arrow">▾</span>
                </a>
                <ul className="submenu">
                  <li><a href="https://cdc.iitdh.ac.in/portal" target="_blank" rel="noreferrer">Placements</a></li>
                  <li><a href="https://cdc.iitdh.ac.in/portal" target="_blank" rel="noreferrer">Internships</a></li>
                  <li><a href="https://cdc.iitdh.ac.in/portal" target="_blank" rel="noreferrer">Entrepreneurship</a></li>
                  <li>
                    <a href="https://cdc.iitdh.ac.in/portal" target="_blank" rel="noreferrer">
                      Student Portal
                    </a>
                  </li>
                </ul>
              </li>

              <li className="has-sub">
                <Link to="#" className="menu-parent">
                  <b>For Recruiters</b> <span className="arrow">▾</span>
                </Link>
                <ul className="submenu">
                  <li><Link to="/placement">Placement</Link></li>
                  <li><Link to="/internship">Internship</Link></li>
                  <li><a href="https://cdc.iitdh.ac.in/portal/jnf" target="_blank" rel="noreferrer">JNF/INF</a></li>
                  <li>
                    <a
                      href="https://drive.google.com/file/d/10FhahhDUn3U1fmfLnteJNr3YhaaFIaLf/view?usp=sharing"
                      target="_blank"
                      rel="noreferrer"
                    >
                      Brochure
                    </a>
                  </li>
                  <li><Link to="/recruiter/faq">FAQs</Link></li>
                </ul>
              </li>

              <li><Link to="/blog">Blog</Link></li>
              <li><Link to="/event">Events</Link></li>
              <li><Link to="/contact">Contact Us</Link></li>
              <li><Link to="/placement-stats">Placement Stats</Link></li>
            </ul>
          </nav>

          {/* Mobile Toggle */}
          <button className="mobile-toggle d-lg-none" onClick={toggleMobileMenu} aria-label="Toggle menu">
            ☰
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <nav className="mobile-menu d-lg-none">
            <ul>
              <li><Link to="/about" onClick={() => setIsMenuOpen(false)}>About Us</Link></li>

              <li>
                <details>
                  <summary>For Students</summary>
                  <ul>
                    <li><a href="https://cdc.iitdh.ac.in/portal" target="_blank" rel="noreferrer" onClick={() => setIsMenuOpen(false)}>Placements</a></li>
                    <li><a href="https://cdc.iitdh.ac.in/portal" target="_blank" rel="noreferrer" onClick={() => setIsMenuOpen(false)}>Internships</a></li>
                    <li><a href="https://cdc.iitdh.ac.in/portal" target="_blank" rel="noreferrer" onClick={() => setIsMenuOpen(false)}>Entrepreneurship</a></li>
                    <li>
                      <a
                        href="https://cdc.iitdh.ac.in/portal"
                        target="_blank"
                        rel="noreferrer"
                        onClick={() => setIsMenuOpen(false)}
                      >
                        Student Portal
                      </a>
                    </li>
                  </ul>
                </details>
              </li>

              <li>
                <details>
                  <summary>For Recruiters</summary>
                  <ul>
                    <li><Link to="/placement" onClick={() => setIsMenuOpen(false)}>Placement</Link></li>
                    <li><Link to="/internship" onClick={() => setIsMenuOpen(false)}>Internship</Link></li>
                    <li>
                      <a
                        href="https://cdc.iitdh.ac.in/portal/jnf"
                        target="_blank"
                        rel="noreferrer"
                        onClick={() => setIsMenuOpen(false)}
                      >
                        JNF/INF
                      </a>
                    </li>
                    <li>
                      <a
                        href="https://drive.google.com/file/d/12pAxMUUjzrhTeVq0xXWOv84mGW_dbEvO/view"
                        target="_blank"
                        rel="noreferrer"
                        onClick={() => setIsMenuOpen(false)}
                      >
                        Brochure
                      </a>
                    </li>
                    <li><Link to="/recruiter/faq" onClick={() => setIsMenuOpen(false)}>FAQs</Link></li>
                  </ul>
                </details>
              </li>

              <li><Link to="/blog" onClick={() => setIsMenuOpen(false)}>Blog</Link></li>
              <li><Link to="/event" onClick={() => setIsMenuOpen(false)}>Events</Link></li>
              <li><Link to="/contact" onClick={() => setIsMenuOpen(false)}>Contact Us</Link></li>
              <li><Link to="/placement-stats" onClick={() => setIsMenuOpen(false)}>Placement Stats</Link></li>
            </ul>
          </nav>
        )}
      </div>

      

      {/* Styles */}
      <style>{`
        .header-area {
          background: #fff;
          box-shadow: 0 2px 6px rgba(0,0,0,0.05);
          position: sticky;
          top: 0;
          z-index: 1000;
          transition: transform 0.28s ease, box-shadow 0.28s ease;
          will-change: transform;
        }
        .header-area.hide {
          transform: translateY(-110%);
        }
        .header-area.sticky {
          box-shadow: 0 6px 18px rgba(0,0,0,0.08);
        }
        .container {
          max-width: 1140px;
          margin: 0 auto;
          padding: 10px 16px;
        }
        .nav-wrapper {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .logo img {
          height: 48px;
          width: auto;
          display: block;
        }

        /* Desktop menu */
        .main-menu ul {
          list-style: none;
          margin: 0;
          padding: 0;
          display: flex;
          gap: 28px;
          align-items: center;
        }
        .main-menu li { position: relative; }
        .main-menu a,
        .main-menu .menu-parent {
          text-decoration: none;
          color: #333;
          font-weight: 500;
          font-size: 16px;
          padding: 8px 2px;
          position: relative;
          transition: color .25s ease, transform .25s ease;
          white-space: nowrap; /* <<< prevent breaking into two lines */
        }
        .main-menu a::after,
        .main-menu .menu-parent::after {
          content: "";
          position: absolute;
          left: 0; bottom: -3px;
          width: 0%;
          height: 2px;
          background: #007bff;
          transition: width .25s ease;
        }
        .main-menu a:hover,
        .main-menu .menu-parent:hover {
          color: #007bff;
          transform: translateY(-1px);
        }
        .main-menu a:hover::after,
        .main-menu .menu-parent:hover::after {
          width: 100%;
        }
        .arrow { font-size: 12px; margin-left: 4px; }

        /* Dropdown */
        .submenu {
          opacity: 0;
          visibility: hidden;
          transform: translateY(10px);
          transition: all .22s ease;
          position: absolute;
          top: 115%;
          left: 0;
          background: #fff;
          padding: 12px;
          border-radius: 10px;
          box-shadow: 0 10px 24px rgba(0,0,0,0.12);
          list-style: none;
          min-width: 220px;
        }
        .has-sub:hover .submenu {
          opacity: 1; visibility: visible; transform: translateY(0);
        }
        .submenu li { margin: 6px 0; }
        .submenu a { color: #444; font-weight: 400; }
        .submenu a:hover { color: #007bff; }

        /* Mobile */
        .mobile-toggle {
          font-size: 26px;
          border: none;
          background: none;
          cursor: pointer;
          padding: 6px 8px;
        }
        .mobile-menu {
          background: #fff;
          padding: 14px;
          border-radius: 12px;
          margin-top: 8px;
          box-shadow: 0 6px 16px rgba(0,0,0,0.12);
        }
        .mobile-menu ul {
          list-style: none;
          margin: 0;
          padding: 0;
        }
        .mobile-menu li { margin-bottom: 10px; }
        .mobile-menu a {
          color: #222;
          text-decoration: none;
          font-weight: 500;
        }
        .mobile-menu details summary {
          cursor: pointer;
          font-weight: 600;
          list-style: none;
        }
        .mobile-menu details summary::-webkit-details-marker { display: none; }
        .mobile-menu details ul { margin-top: 8px; padding-left: 14px; }
      `}</style>
    </header>
  );
}

export default Main;

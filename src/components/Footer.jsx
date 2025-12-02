import React, { useState } from "react";
import "../styles/footer.css";
import { FaGithub, FaFacebook, FaInstagram } from "react-icons/fa";

export default function Footer({ currentSection, setCurrentSection }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "projects", label: "Projects" },
    { id: "scheduling", label: "Scheduling" },
    { id: "resume", label: "Resume" },
    { id: "contact", label: "Contact" },
  ];

  return (
    <footer className="footer">
      <div className="footer-container">

        {/* Studio Section */}
        <div className="footer-studio">
          <h2 className="studio-name">Allen Inoc</h2>
          <p className="studio-desc">
            Software developer crafting scalable, efficient, and user-focused digital solutions.
          </p>
          <div className="footer-icons">
            <a href="https://github.com/allenskoy" target="_blank" rel="noreferrer">
              <FaGithub />
            </a>
            <a href="https://www.facebook.com/allen.inoc.37" target="_blank" rel="noreferrer">
              <FaFacebook />
            </a>
            <a href="https://www.instagram.com/allenaire_/" target="_blank" rel="noreferrer">
              <FaInstagram />
            </a>
          </div>
        </div>

        {/* Navigate Section */}
        <div className="footer-nav">
          <h3>Navigate</h3>
          <button
            className="menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle footer navigation"
          >
            ☰
          </button>
          <ul className={`footer-links ${menuOpen ? "show" : ""}`}>
            {navItems.map(({ id, label }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  className={`footer-btn ${currentSection === id ? "active" : ""}`}
                  onClick={() => {
                    setCurrentSection(id);
                    setMenuOpen(false);
                  }}
                  aria-current={currentSection === id ? "page" : undefined}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Section */}
        <div className="footer-contact">
          <h3>Contact</h3>
          <p>Email: inoc.allen.37@gmail.com</p>
          <p>Phone: +63 992 432 2271</p>
          <p>Location: Alegria, Cordova, Cebu, Philippines</p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} Allen E. Inoc. All rights reserved.
        </p>
        <p>
          Designed and Developed by Allen E. Inoc
        </p>
      </div>
    </footer>
  );
}

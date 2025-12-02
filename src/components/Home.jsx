import React from "react";
import { FaFacebook, FaInstagram, FaGithub } from "react-icons/fa";
import "../styles/home.css";
import profilePic from "../assets/profile.jpg";

export default function Home({ setCurrentSection }) {
  return (
    <section id="home" className="home">
      <div className="home-content">
        <div className="intro">
          <h1>Hi! I'm Allen 👋</h1>
          <h2>Software Developer</h2>
          <p>
            I’m passionate about creating visually engaging websites, intuitive UI designs, and interactive web experiences. I focus on building clean, responsive, and user-friendly interfaces that not only function smoothly but also leave a strong visual impression. I love transforming ideas into real, interactive solutions—combining creativity, thoughtful design, and technical skill to ensure every project balances aesthetic appeal with real-world usability.
          </p>

          <div className="buttons">
            {/* Use onClick instead of href */}
            <button className="btn" onClick={() => setCurrentSection("contact")}>
              Free Inquiry
            </button>
            <button className="btn secondary" onClick={() => setCurrentSection("projects")}>
             Discover Projects
            </button>
          </div>

        <div className="social-icons">
        <a href="https://www.facebook.com/allen.inoc.37" target="_blank" rel="noopener noreferrer">
        <FaFacebook />
        </a>

        <a href="https://www.instagram.com/allenaire_/" target="_blank" rel="noopener noreferrer">
        <FaInstagram />
        </a>

        <a href="https://github.com/allenskoy" target="_blank" rel="noopener noreferrer">
        <FaGithub />
        </a>
        </div>

        </div>

        <div className="profile-section">
          <img src={profilePic} alt="Allen E. Inoc" className="profile-pic" />
        </div>
      </div>
    </section>
  );
}

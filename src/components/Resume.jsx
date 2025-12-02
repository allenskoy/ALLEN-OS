import React from "react";
import resumePDF from "../assets/Allen-Resume.pdf";
import "../styles/resume.css";

const resumeHighlights = [
  "A structured timeline of academic and personal software projects.",
  "A clear breakdown of the technologies, tools, and development methodologies I rely on.",
  "A snapshot of soft skills, collaborative work style, and work availability",
];

export default function Resume({ setCurrentSection }) {
  return (
    <section className="resume-page">
      <div className="resume-wrapper">
        {/* Capsule Section */}
        <div className="resume-capsule">
          <p className="capsule-label">Resume capsule</p>
          <h1 className="capsule-title">A refined document that reflects this redesigned profile.</h1>
          <p className="capsule-desc">
            I treat my resume as a continuously evolving asset—regularly updated with development projects, technical learnings, and systems I’ve engineered. Download it to see how concepts turn into real implementations, responsibilities, and measurable results.
          </p>

          <ul className="capsule-list">
            {resumeHighlights.map((item) => (
              <li key={item}>
                <span className="capsule-dot" /> {item}
              </li>
            ))}
          </ul>

          <div className="capsule-buttons">
            <a
              href={resumePDF}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              View / Download Resume
            </a>
            <button
              className="btn-outline"
              onClick={() => setCurrentSection("projects")}
            >
              See Related Work
            </button>
          </div>
        </div>

        {/* Snapshot Section */}
        <div className="resume-snapshot">
          <p className="snapshot-label">Snapshot</p>
          <h2 className="snapshot-title">What to expect inside</h2>
          <p className="snapshot-desc">
            This document details my education, development journey, and the technologies behind this site — including React, Framer Motion, and thoughtful content architecture.
          </p>

          <div className="snapshot-details">
            <div className="detail-box">
              <p className="detail-label">Focus</p>
              <p className="detail-value">Software development & system design</p>
            </div>
            <div className="detail-box">
              <p className="detail-label">Location</p>
              <p className="detail-value">Alegria, Cordova, Cebu, Philippines</p>
            </div>
            <div className="detail-box">
              <p className="detail-label">Availability</p>
              <p className="detail-value">Freelance & collaboration-ready</p>
            </div>
          </div>

          <p className="snapshot-note">
            If you’d like a guided explanation of my resume, simply contact me from the header and I’ll walk you through the essentials.
          </p>
        </div>
      </div>
    </section>
  );
}

import React from 'react';
import '../styles/about.css';
import profilePic from '../assets/profile.jpg';

export default function About() {
  const stacks = ['HTML & CSS', 'JavaScript & TypeScript', 'Tailwind', 'Node', 'React', 'Express', "Next"];

  return (
    <section id="about" className="about">
      <div className="about-container">
        {/* Left: Text and Tech Stack */}
        <div className="about-text">
          <h2>About Me</h2>
          <p>
            I'm Allen, a software developer passionate about building reliable, efficient, and well-structured applications. I enjoy transforming concepts into functional systems that are intuitive, scalable, and maintainable. My focus is on writing clean code, designing solid architecture, and ensuring seamless user experiences across platforms. Whether it’s a portfolio, a production-grade app, or an experimental project, I strive to create solutions that not only work beautifully but are engineered with performance and longevity in mind. I'm always exploring new technologies, improving my coding practices, and pushing myself to evolve as a developer.
          </p>

          <h3>Tech Stacks</h3>
          <div className="tech-stack">
            {stacks.map(stack => (
              <span key={stack} className="stack-pill">{stack}</span>
            ))}
          </div>
        </div>

        {/* Right: Profile Image */}
        <div className="about-image">
          <img src={profilePic} alt="Allen E. Inoc" />
        </div>
      </div>
    </section>
  );
}

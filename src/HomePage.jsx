import React from "react";
import "HomePage.css"; // styling

const HomePage = () => {
  return (
    <div className="homepage">
      <header className="hero">
        <img src="/assets/profile.jpg" alt="Profile" className="profile-pic" />
        <h1>Hi, I'm Admin</h1>
        <p>Frontend Developer | React Enthusiast</p>
      </header>

      <section className="about">
        <h2>About Me</h2>
        <p>
          Passionate about building clean, modern web applications with React.
          Experienced in UI/UX design and performance optimization.
        </p>
      </section>

      <section className="projects">
        <h2>Projects</h2>
        <ul>
          <li>Portfolio Website</li>
          <li>E-commerce App</li>
          <li>Blog Platform</li>
        </ul>
      </section>

      <footer>
        <p>📧 admin@example.com | 🌐 LinkedIn/GitHub</p>
      </footer>
    </div>
  );
};

export default HomePage;

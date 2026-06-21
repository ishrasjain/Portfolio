function About() {
  return (
    <section id="about" className="about-section">
      <div className="about-container">

        <div className="about-left">
          <h2 className="about-title">About Me</h2>

          <p className="about-text">
            I am a final-year Computer Science Engineering student passionate
            about building modern web and mobile applications. My interests
            include React development, full-stack technologies, UI/UX design,
            and creating impactful digital solutions.
          </p>

          <p className="about-text">
            Throughout my academic journey, I have worked on multiple projects
            that strengthened my problem-solving abilities, technical skills,
            and creativity. I enjoy learning new technologies and turning ideas
            into real-world products that deliver meaningful user experiences.
          </p>
        </div>

        <div className="about-right">

          <div className="info-card">
            <h3>🎓 Education</h3>
            <p>B.Tech CSE</p>
            <p>NIMS University</p>
          </div>

          <div className="info-card">
            <h3>💻 Focus</h3>
            <p>React Development</p>
            <p>Frontend Engineering</p>
          </div>

          <div className="info-card">
            <h3>🚀 Looking For</h3>
            <p>Internships</p>
            <p>Software Developer Roles</p>
          </div>

          <div className="info-card">
            <h3>⚡ Interests</h3>
            <p>Web Development</p>
            <p>Mobile Apps</p>
          </div>

        </div>

      </div>
    </section>
  )
}

export default About
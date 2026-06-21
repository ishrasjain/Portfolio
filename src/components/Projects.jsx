function Projects() {
  return (
    <section id="projects" className="projects">
      <div className="section-container">

        <h2 className="section-title">
          Projects
        </h2>

        <div className="projects-grid">

          <div className="project-card">
            <h3>AI Career Companion</h3>

            <p>
              AI-powered career guidance platform
              helping students track goals and
              explore opportunities.
            </p>
          </div>

          <div className="project-card">
            <h3>Women's Health Tracker</h3>

            <p>
              Smart health tracking application
              with period prediction and
              wellness monitoring.
            </p>
          </div>

          <div className="project-card">
            <h3>Traffic Sign Classification</h3>

            <p>
              Machine Learning model for
              recognizing traffic signs
              using TensorFlow.
            </p>
          </div>

        </div>

      </div>
    </section>
  )
}

export default Projects
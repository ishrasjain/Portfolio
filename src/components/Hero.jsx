import './Hero.css'

function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-container">

        {/* Left Content */}
        <div className="hero-content">
          <p className="hero-greeting">Hi, I'm </p>

          <h1 className="hero-name">
            Ishra S Jain
          </h1>

          <h2 className="hero-title">
            Frontend Developer &
            <br />
            Mobile App Developer
          </h2>

          <p className="hero-tagline">
            Final year Computer Science student passionate about
            building modern websites and mobile applications that solve
            real-world problems.
          </p>

          <div className="hero-cta">
            <a href="#projects" className="btn btn-primary">
              View My Work
            </a>

            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary"
            >
              Download Resume
            </a>
          </div>

          <div className="hero-socials">
            <a href="https://github.com/ishrasjain" target="_blank">
              GitHub
            </a>

            <a href="https://linkedin.com" target="_blank">
              LinkedIn
            </a>

            <a href="mailto:ishrasjain0501@gmail.com">
              Email
            </a>
          </div>
        </div>

        {/* Right Image */}
        <div className="hero-photo-wrap">
          <div className="hero-glow"></div>

          <img
            src="/profile.png"
            alt="Ishra S Jain"
            className="hero-photo"
          />
        </div>

      </div>
    </section>
  )
}

export default Hero
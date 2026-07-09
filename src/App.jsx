import './App.css';

function App() {
  return (
    <div className="portfolio">
      <header className="navbar">
        <div className="logo">Kavya Nileshbhai Desai</div>
        <nav className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main>
        <section id="home" className="hero-section">
          <h1>Hi, I'm <span className="highlight-text">Kavya Nileshbhai Desai</span></h1>
          <h2>Java Full Stack Developer</h2>
          <p>
            I am a Computer Engineering student passionate about web development.
            I enjoy learning new technologies and building projects using the java full Stack.
          </p>
          <a href="#contact" className="contact-btn">Contact Me</a>
        </section>

        <section id="about" className="about-section">
          <h2>About Me</h2>
          <p>
            I am currently learning Full Stack Web Development using the Java full Stack.
            I enjoy solving problems and continuously improving my programming skills.
          </p>
        </section>

        <section id="skills" className="skills-section">
          <h2>Skills</h2>
          <div className="skills-container">
            <div className="skill-card">HTML</div>
            <div className="skill-card">CSS</div>
            <div className="skill-card">JavaScript</div>
            <div className="skill-card">Java</div>
            <div className="skill-card">SpringBoot</div>
            <div className="skill-card">React</div>
            <div className="skill-card">Node.js</div>
            <div className="skill-card">Express.js</div>
            <div className="skill-card">MongoDB</div>
            <div className="skill-card">PostgreSQL</div>
            <div className="skill-card">Git</div>
            <div className="skill-card">GitHub</div>
          </div>
        </section>

        <section id="contact" className="contact-section">
          <h2>Contact Me</h2>
          <div className="contact-container">
            <div className="contact-card">
              <h3>Email</h3>
              <p>kavya@example.com</p>
            </div>
            <div className="contact-card">
              <h3>Phone</h3>
              <p>+91 7874043616</p>
            </div>
            <div className="contact-card">
              <h3>GitHub</h3>
              <p>
                <a href="https://github.com/KavyaDesai18" target="_blank" rel="noopener noreferrer">
                  github.com/KavyaDesai18
                </a>
              </p>
            </div>
            <div className="contact-card">
              <h3>LinkedIn</h3>
              <p>
                <a href="https://www.linkedin.com/in/kavya-desai-5a2606335" target="_blank" rel="noopener noreferrer">
                  linkedin.com/in/kavya-desai-5a2606335/
                </a>
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <p>© 2026 Kavya Nileshbhai Desai</p>
        <p>Built with React</p>
      </footer>
    </div>
  );
}

export default App;

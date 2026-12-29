function App() {
  return (
    <div>
      <nav className="nav">
        <h2>Ragul Raj</h2>
        <div>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#education">Education</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <section className="hero">
        <p>Hello, I am</p>
        <h1>Ragul Raj</h1>
        <h3>BCA Student & Aspiring Web Developer</h3>
        <p>Chennai, Tamil Nadu</p>
        <a className="btn" href="#contact">Contact Me</a>
      </section>

      <section id="about" className="section">
        <h2>About Me</h2>
        <p>
          I am a BCA second-year student at Patrician College of Arts
          and Science. I am interested in technology, programming,
          and learning new skills. I am currently learning React.js,
          Node.js, Git and GitHub.
        </p>
      </section>

      <section id="skills" className="section">
        <h2>My Skills</h2>
        <div className="cards">
          <div className="card">Python</div>
          <div className="card">C++</div>
          <div className="card">Data Structures</div>
          <div className="card">React.js</div>
          <div className="card">JavaScript</div>
          <div className="card">HTML & CSS</div>
          <div className="card">Git & GitHub</div>
          <div className="card">Node.js</div>
        </div>
      </section>

      <section id="education" className="section">
        <h2>Education</h2>
        <div className="box">
          <h3>BCA - 2nd Year</h3>
          <p>Patrician College of Arts and Science, Chennai</p>
        </div>
      </section>

      <section id="projects" className="section">
        <h2>Projects</h2>
        <div className="box">
          <h3>Personal Portfolio Website</h3>
          <p>A responsive portfolio built with React and Vite, deployed on Vercel.</p>
        </div>
        <div className="box">
          <h3>Edugeneie</h3>
          <p>A Python project available on my GitHub profile.</p>
        </div>
      </section>

      <section id="contact" className="section">
        <h2>Contact</h2>
        <p>Email: ragulraj1109@gmail.com</p>
        <p>Location: Chennai, Tamil Nadu</p>
        <p>
          GitHub: <a href="https://github.com/ragulraj1109-lgtm">
          github.com/ragulraj1109-lgtm</a>
        </p>
      </section>

      <footer>
        <p>© 2026 Ragul Raj. Thanks for visiting my portfolio!</p>
      </footer>
    </div>
  )
}

export default App
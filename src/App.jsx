import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaDownload,
  FaArrowRight,
  FaCode,
  FaLaptopCode,
  FaUserGraduate
} from "react-icons/fa";

import "./App.css";
import profileImage from "./images/aditya.jpg";

function App() {
  return (
    <div className="portfolio">

      {/* NAVBAR */}
      <nav className="navbar">
        <div className="logo">
          Aditya<span>.</span>
        </div>

        <ul className="nav-links">
          <li><a href="#home">Home</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>

        <a href="#contact" className="nav-btn">
          Let's Talk <FaArrowRight />
        </a>
      </nav>

     {/* HERO SECTION */}
<section className="hero" id="home">

  <div className="hero-content">

    <div className="availability">
      <span className="green-dot"></span>
      Available for Opportunities
    </div>

    <p className="hello">HELLO, I'M</p>

    <h1>
      Aditya <span>Dhanraj</span>
    </h1>

    <h2>Full Stack Developer</h2>

    <p className="hero-description">
      I am a Computer Science Engineering student passionate
      about building modern web applications and solving
      real-world problems through technology.
    </p>

    <div className="hero-buttons">

  <a href="#projects" className="primary-btn">
    View My Work <FaArrowRight />
  </a>

  <a href="/aditya-resume.pdf" download className="secondary-btn">
    <FaDownload /> Download Resume
  </a>

</div>
    <div className="social-links">

      <a href="https://github.com/Adi062003" target="_blank" rel="noreferrer">
        <FaGithub />
      </a>

      <a href="https://linkedin.com/in/aditya-dhanraj-591753278" target="_blank" rel="noreferrer">
        <FaLinkedin />
      </a>

      <a href="mailto:your-dhanrajaditya544@gmail.com">
        <FaEnvelope />
      </a>

    </div>

  </div>

  <div className="hero-image">

    <div className="photo-container">

      <div className="photo-glow"></div>

      <img
        src={profileImage}
        alt="Aditya Dhanraj"
        className="profile-photo"
      />

      <div className="photo-badge">
        <span className="green-dot"></span>
        Full Stack Developer
      </div>

    </div>

  </div>

</section>

      {/* ABOUT SECTION */}
      <section className="about section" id="about">

        <div className="section-heading">
          <p>GET TO KNOW ME</p>
          <h2>About <span>Me</span></h2>
        </div>

        <div className="about-content">

          <div className="about-icon">
            <FaLaptopCode />
          </div>

          <div className="about-text">
            <h3>Passionate Developer & Problem Solver</h3>

            <p>
              I am Aditya Dhanraj, a B.Tech Computer Science
              Engineering student at Arya College of Engineering
              & IT, Jaipur.
            </p>

            <p>
              I have an interest in Full Stack Web Development
              and enjoy working with technologies like React.js,
              Node.js, JavaScript and databases.
            </p>

            <p>
              My goal is to build useful applications, improve
              my technical skills and grow as a software developer.
            </p>
          </div>

        </div>

      </section>

      {/* SKILLS SECTION */}
      <section className="skills section" id="skills">

        <div className="section-heading">
          <p>MY TECHNICAL EXPERTISE</p>
          <h2>My <span>Skills</span></h2>
        </div>

        <div className="skills-grid">

          <div className="skill-card">
            <FaCode />
            <h3>Programming</h3>
            <p>C, C++, Java, JavaScript</p>
          </div>

          <div className="skill-card">
            <FaLaptopCode />
            <h3>Frontend</h3>
            <p>HTML, CSS, React.js</p>
          </div>

          <div className="skill-card">
            <FaCode />
            <h3>Backend</h3>
            <p>Node.js, Express.js, REST APIs</p>
          </div>

          <div className="skill-card">
            <FaLaptopCode />
            <h3>Database</h3>
            <p>MySQL, MongoDB</p>
          </div>

        </div>

      </section>

      {/* EDUCATION SECTION */}
      <section className="education section" id="education">

        <div className="section-heading">
          <p>MY ACADEMIC BACKGROUND</p>
          <h2>My <span>Education</span></h2>
        </div>

        <div className="education-card">
          <FaUserGraduate />
          <div>
            <h3>B.Tech - Computer Science Engineering</h3>
            <p>Arya College of Engineering & IT, Jaipur</p>
            <span>Expected Graduation: 2027 | CGPA: 7.46</span>
          </div>
        </div>

        <div className="education-card">
          <FaUserGraduate />
          <div>
            <h3>Diploma - Mechanical Engineering</h3>
            <p>Government Polytechnic, Sheohar, Bihar</p>
            <span>Score: 71.28%</span>
          </div>
        </div>

      </section>

      {/* EXPERIENCE SECTION */}
      <section className="experience section" id="experience">

        <div className="section-heading">
          <p>MY PROFESSIONAL JOURNEY</p>
          <h2>Work <span>Experience</span></h2>
        </div>

        <div className="experience-card">
          <h3>Frontend Developer Intern</h3>
          <h4>Grras Solutions Pvt. Ltd.</h4>
          <p>
            Worked on responsive user interfaces using React.js,
            HTML and CSS. Gained practical experience with
            React Hooks, reusable components and REST API integration.
          </p>
        </div>

      </section>

      {/* PROJECTS SECTION */}
     
<section className="projects section" id="projects">

  <div className="section-heading">
    <p>WHAT I HAVE BUILT</p>
    <h2>My <span>Projects</span></h2>
  </div>

  <div className="projects-grid">

    {/* PROJECT 1 - ATTENDIFY */}
    <div className="project-card">
      <div className="project-icon">
        <FaLaptopCode />
      </div>

      <h3>Attendify - AI-Powered Attendance Tracking Platform</h3>

      <p>
        A full-stack AI-powered attendance tracking platform
        featuring facial recognition, liveness detection,
        secure JWT authentication and attendance analytics.
      </p>

      <div className="project-tags">
        <span>React</span>
        <span>Node.js</span>
        <span>Express.js</span>
        <span>MongoDB</span>
        <span>JWT</span>
      </div>

      <a
        href="https://github.com/Adi062003/Attend-AI-Smart-Attendance-System"
        target="_blank"
        rel="noreferrer"
        className="project-link"
      >
        <FaGithub /> View on GitHub
      </a>
    </div>

    {/* PROJECT 2 - HELP DESK */}
    <div className="project-card">
      <div className="project-icon">
        <FaCode />
      </div>

      <h3>Help Desk Management System</h3>

      <p>
        A desktop-based ticketing application developed
        to manage support requests with ticket creation,
        priority routing, status updates and admin controls.
      </p>

      <div className="project-tags">
        <span>Java</span>
        <span>Java Swing</span>
        <span>JDBC</span>
        <span>MySQL</span>
        <span>OOP</span>
      </div>

      <a
        href="#"
        className="project-link"
      >
        <FaGithub /> View on GitHub
      </a>
    </div>

  </div>

</section>


      {/* CERTIFICATES SECTION */}
      <section className="certificates section" id="certificates">

        <div className="section-heading">
          <p>MY ACHIEVEMENTS</p>
          <h2>Certifications</h2>
        </div>

        <div className="certificate-card">
          <FaUserGraduate />
          <h3>Cisco Ethical Hacker</h3>
        </div>

        <div className="certificate-card">
          <FaUserGraduate />
          <h3>Salesforce Programming & Architecture</h3>
        </div>

      </section>

      {/* CONTACT SECTION */}
      <section className="contact section" id="contact">

        <div className="section-heading">
          <p>GET IN TOUCH</p>
          <h2>Let's Work <span>Together</span></h2>
        </div>

        <p className="contact-description">
          Have an opportunity or want to connect?
          Feel free to reach out.
        </p>

        <a href="mailto:dhanrajaditya544@gmail.com" className="primary-btn">
          <FaEnvelope /> Contact Me
        </a>

      </section>

      {/* FOOTER */}
      <footer>
        <h3>Aditya<span>.</span></h3>
        <p>Designed & Developed by Aditya Dhanraj</p>
        <p>© 2026 All Rights Reserved.</p>
      </footer>

    </div>
  );
}

export default App;



import "./App.css";
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaArrowDown,
  FaDownload,
  FaCode,
  FaPalette,
  FaLaptopCode,
} from "react-icons/fa";

function App() {
  const skills = [
    { name: "HTML", level: "95%" },
    { name: "CSS", level: "92%" },
    { name: "JavaScript", level: "90%" },
    { name: "React", level: "88%" },
    { name: "UI Design", level: "95%" },
    { name: "UX Design", level: "90%" },
    { name: "Figma", level: "94%" },
    { name: "Git", level: "85%" },
  ];

  return (
    <div className="App">

      {/* ================= Animated Background ================= */}

      <div className="background">

        <span className="circle one"></span>
        <span className="circle two"></span>
        <span className="circle three"></span>
        <span className="circle four"></span>

        <div className="grid"></div>

      </div>

      {/* ================= NAVBAR ================= */}

      <nav className="navbar">

        <h2 className="logo">
          Bhavani<span>Pandiyan</span>
        </h2>

        <ul>

          <li><a href="#home">Home</a></li>

          <li><a href="#about">About</a></li>

          <li><a href="#skills">Skills</a></li>

          <li><a href="#services">Services</a></li>

          <li><a href="#projects">Projects</a></li>

          <li><a href="#contact">Contact</a></li>

        </ul>

      </nav>

      {/* ================= HERO ================= */}

      <section className="hero" id="home">

        <div className="hero-content">

          <p className="small-title">
            WELCOME TO MY PORTFOLIO
          </p>

          <h1>
            Hi, I'm
            <br />

            <span>BHAVANI P</span>
          </h1>

          <h2>
            UI / UX Designer
            <br />
            React Frontend Developer
          </h2>

          <p className="hero-text">

            Passionate about creating elegant user
            interfaces, responsive websites and
            premium web experiences using modern
            frontend technologies.

          </p>

          <div className="hero-buttons">

            <button className="btn-red">

              View Portfolio

            </button>

            <button className="btn-outline">

              <FaDownload />

              Resume

            </button>

          </div>

          <div className="social-icons">

            <FaGithub />

            <FaLinkedin />

            <FaEnvelope />

          </div>

        </div>

        <div className="hero-image">

          <div className="profile-ring">

            <img
              src="/profile.png"
              alt="Bhavani"
            />

          </div>

        </div>

      </section>

      <div className="scroll">

        <FaArrowDown />

      </div>

      {/* ================= ABOUT ================= */}

      <section className="about" id="about">

        <div className="section-title">

          <h1>About Me</h1>

          <div className="underline"></div>

        </div>

        <div className="about-container">

          <div className="about-image">

            <img
              src="/profile.png"
              alt="Profile"
            />

          </div>

          <div className="about-content">

            <h2>
              Creative UI / UX Designer &
              React Developer
            </h2>

            <p>

              I'm a passionate
              Artificial Intelligence &
              Data Science student with
              strong knowledge in React,
              JavaScript and UI / UX Design.

            </p>

            <p>

              I enjoy building modern,
              responsive and visually
              attractive web applications
              that deliver outstanding user
              experiences.

            </p>

            <div className="about-cards">

              <div className="about-card">

                <h3>Name</h3>

                <p>Bhavani P</p>

              </div>

              <div className="about-card">

                <h3>Education</h3>

                <p>B.Tech AI & DS</p>

              </div>

              <div className="about-card">

                <h3>Email</h3>

                <p>
                  sakthibhavan0007@gmail.com
                </p>

              </div>

              <div className="about-card">

                <h3>Phone</h3>

                <p>6381412421</p>

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* ================= SKILLS ================= */}

      <section className="skills" id="skills">

        <div className="section-title">

          <h1>Skills</h1>

          <div className="underline"></div>

        </div>

        <div className="skills-grid">

          {skills.map((skill, index) => (

            <div
              className="skill-card"
              key={index}
            >

              <h2>{skill.name}</h2>

              <h3>{skill.level}</h3>

            </div>

          ))}

        </div>

      </section>

      {/* ================= SERVICES ================= */}

      <section
        className="services"
        id="services"
      >

        <div className="section-title">

          <h1>Services</h1>

          <div className="underline"></div>

        </div>

        <div className="service-grid">

          <div className="service-card">

            <FaPalette className="icon" />

            <h2>UI Design</h2>

            <p>

              Beautiful modern
              user interface
              designs.

            </p>

          </div>

          <div className="service-card">

            <FaLaptopCode className="icon" />

            <h2>React Development</h2>

            <p>

              Responsive frontend
              applications with React.

            </p>

          </div>

          <div className="service-card">

            <FaCode className="icon" />

            <h2>Frontend Development</h2>

            <p>

              HTML, CSS,
              JavaScript &
              React websites.

            </p>

          </div>

        </div>

      </section>

      {/* ================= PROJECTS ================= */}

      <section className="projects" id="projects">

        <div className="section-title">
          <h1>My Projects</h1>
          <div className="underline"></div>
        </div>

        <div className="projects-grid">

          <div className="project-card">

            <div className="project-image">
              <img
                src="/project1.jpg"
                alt="Portfolio Project"
              />
            </div>

            <div className="project-content">

              <h2>React Portfolio</h2>

              <p>
                A premium responsive portfolio built using
                React with elegant animations, glassmorphism,
                and a modern UI.
              </p>

              <div className="project-buttons">

                <button className="btn-red">
                  Live Demo
                </button>

                <button className="btn-outline">
                  GitHub
                </button>

              </div>

            </div>

          </div>

          <div className="project-card">

            <div className="project-image">
              <img
                src="/project2.jpg"
                alt="Healthcare Website"
              />
            </div>

            <div className="project-content">

              <h2>Healthcare Website</h2>

              <p>
                Responsive healthcare platform designed
                with React, modern UI and smooth user
                experience.
              </p>

              <div className="project-buttons">

                <button className="btn-red">
                  Live Demo
                </button>

                <button className="btn-outline">
                  GitHub
                </button>

              </div>

            </div>

          </div>

          <div className="project-card">

            <div className="project-image">
              <img
                src="/project3.jpg"
                alt="Ticket Booking"
              />
            </div>

            <div className="project-content">

              <h2>Ticket Booking System</h2>

              <p>
                Booking application with modern UI,
                responsive design and interactive
                frontend components.
              </p>

              <div className="project-buttons">

                <button className="btn-red">
                  Live Demo
                </button>

                <button className="btn-outline">
                  GitHub
                </button>

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* ================= EXPERIENCE ================= */}

      <section className="experience">

        <div className="section-title">
          <h1>Experience</h1>
          <div className="underline"></div>
        </div>

        <div className="timeline">

          <div className="timeline-item">

            <span>2024</span>

            <div className="timeline-content">

              <h2>UI Designer</h2>

              <p>
                Designed attractive and responsive
                user interfaces with modern UI trends.
              </p>

            </div>

          </div>

          <div className="timeline-item">

            <span>2025</span>

            <div className="timeline-content">

              <h2>Frontend Developer</h2>

              <p>
                Developed responsive websites using
                React, JavaScript and CSS.
              </p>

            </div>

          </div>

          <div className="timeline-item">

            <span>2027</span>

            <div className="timeline-content">

              <h2>AI & Data Science Student</h2>

              <p>
                Pursuing B.Tech in Artificial
                Intelligence and Data Science while
                building real-world frontend projects.
              </p>

            </div>

          </div>

        </div>

      </section>

      {/* ================= EDUCATION ================= */}

      <section className="education">

        <div className="section-title">
          <h1>Education</h1>
          <div className="underline"></div>
        </div>

        <div className="education-card">

          <h2>B.Tech</h2>

          <h3>
            Artificial Intelligence &
            Data Science
          </h3>

          <p>
            Passionate about Artificial Intelligence,
            Machine Learning, UI/UX Design,
            Frontend Development and React.
          </p>

        </div>

      </section>

      {/* ================= CONTACT ================= */}

      <section className="contact" id="contact">

        <div className="section-title">
          <h1>Contact Me</h1>
          <div className="underline"></div>
        </div>

        <div className="contact-container">

          <div className="contact-left">

            <h2>Let's Work Together</h2>

            <p>
              Interested in working together?
              Feel free to contact me.
            </p>

            <div className="contact-info">

              <h4>Email</h4>
              <p>sakthibhavan0007@gmail.com</p>

              <h4>Phone</h4>
              <p>+91 6381412421</p>

              <h4>Location</h4>
              <p>Tamil Nadu, India</p>

            </div>

          </div>

          <div className="contact-right">

            <form>

              <input
                type="text"
                placeholder="Your Name"
              />

              <input
                type="email"
                placeholder="Your Email"
              />

              <textarea
                rows="6"
                placeholder="Your Message"
              ></textarea>

              <button className="btn-red">
                Send Message
              </button>

            </form>

          </div>

        </div>

      </section>

      {/* ================= FOOTER ================= */}

      <footer>

        <h2>
          <span>BHAVANI</span> P
        </h2>

        <p>
          UI / UX Designer • React Developer •
          Artificial Intelligence & Data Science
        </p>

        <div className="footer-social">

          <FaGithub />

          <FaLinkedin />

          <FaEnvelope />

        </div>

        <h4>
          © 2026 Bhavani P. All Rights Reserved.
        </h4>

      </footer>

    </div>
  );
}

export default App;


import "./App.css";

function App() {
  const skills = [
    "HTML",
    "CSS",
    "JavaScript",
    "React.js",
    "Bootstrap",
    "Node.js",
    "Express.js",
    "MongoDB",
    "MySQL",
    "Python",
    "Django",
    "Git",
    "GitHub",
    "Socket.io",
  ];

  const projects = [
    {
      title: "E-Commerce Shopping Cart",
      category: "Major Project",
      description:
        "A full-stack online shopping application where users can explore products and manage their shopping cart.",
      technologies: "React.js, Python, Django, MySQL",
      github:
        "https://github.com/anjalibandewar5-netizen/Ecommerce-major-project",
      live: "",
    },
    {
      title: "Social Media Application",
      category: "Major Project",
      description:
        "A social media platform with user authentication, profiles, posts and real-time messaging features.",
      technologies: "MongoDB, Express.js, React.js, Node.js, Socket.io",
      github:
        "https://github.com/anjalibandewar5-netizen/Major-project2-socialmedia",
      live: "",
    },
    {
      title: "Book Management System",
      category: "Mini Project",
      description:
        "A responsive book management application with Add, Edit, Delete, View, Search, Category Filter and Stock Management features.",
      technologies: "React.js, Vite, React-Bootstrap, Context API, Local Storage",
      github:
        "https://github.com/anjalibandewar5-netizen/Book-Management-System1",
      live: "https://book-managementsystem1.netlify.app/",
    },
    {
      title: "Electricity Board Management",
      category: "Course Project",
      description:
        "A web application developed to manage electricity-related information and billing operations.",
      technologies: "React.js, Python, Django",
      github:
        "https://github.com/anjalibandewar5-netizen/electricity-board-fullstack",
      live: "",
    },
  ];

  const certificates = [
    {
      title: "Full Stack Development",
      description: "GUVI HCL Full Stack Development Course",
      image: "/certificates/full-stack-development.png",
    },
    {
      title: "ChatGPT for Everyone",
      description: "ChatGPT Learning Course",
      image: "/certificates/Chatgpt for Everyone.png",
    },
    {
      title: "JavaScript Course",
      description: "JavaScript Programming Course",
      image: "/certificates/javascript course (2).png",
    },
  ];

  return (
    <div className="portfolio">
      {/* NAVBAR */}
      <nav className="navbar">
        <h2>
          Anjali<span>.</span>
        </h2>

        <div>
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#education">Education</a>
          <a href="#certificates">Certificates</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      {/* HOME SECTION */}
      <section className="hero" id="home">
        <p>Hello, I'm</p>

        <h1>Anjali Bandewar</h1>

        <h2>Frontend Developer | MERN Stack Developer</h2>

        <p>
          I am a passionate web developer who loves creating responsive,
          user-friendly and modern websites using the latest web technologies. I
          enjoy learning new skills and building real-world applications.
        </p>

        <a className="btn" href="#projects">
          Explore My Projects
        </a>

        <a className="btn" href="/Anjali_Bandewar.pdf" download>
          Download My Resume
        </a>
      </section>

      {/* ABOUT SECTION */}
      <section id="about">
        <h2>About Me</h2>

        <p>
          I am a B.Tech graduate and aspiring MERN Stack Developer with
          knowledge of frontend and backend development. I have completed
          technical training through the GUVI HCL program and worked on multiple
          projects. I enjoy developing web applications, learning modern
          technologies and improving my programming skills. My goal is to build
          a successful career as a Frontend or Full Stack Developer.
        </p>
      </section>

      {/* SKILLS SECTION */}
      <section id="skills">
        <h2>Technical Skills</h2>

        <div className="skills">
          {skills.map((skill) => (
            <span key={skill}>{skill}</span>
          ))}
        </div>
      </section>

      {/* PROJECTS SECTION */}
      <section id="projects">
        <h2>My Projects</h2>

        <div className="projects">
          {projects.map((project) => (
            <div className="project-card" key={project.title}>
              <span className="project-category">{project.category}</span>

              <h3>{project.title}</h3>

              <p>{project.description}</p>

              <p>
                <strong>Technologies:</strong> {project.technologies}
              </p>

              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                >
                  View GitHub Project →
                </a>
              )}

              {project.live && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noreferrer"
                  className="btn"
                >
                  Live Demo →
                </a>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* EDUCATION SECTION */}
      <section id="education">
        <h2>Education & Training</h2>

        <div className="project-card">
          <h3>Bachelor of Technology (B.Tech)</h3>

          <p>Graduation Year: 2025</p>
        </div>

        <div className="project-card">
          <h3>GUVI HCL Training Program</h3>

          <p>
            Completed technical training in React.js, JavaScript, Python, SQL,
            MongoDB, Node.js and project development.
          </p>
        </div>
      </section>

      {/* CERTIFICATES SECTION */}
      <section id="certificates">
        <h2>Certifications & Courses</h2>

        <div className="certificates">
          {certificates.map((certificate) => (
            <div className="project-card" key={certificate.title}>
              <h3>{certificate.title}</h3>

              <p>{certificate.description}</p>

              <a
                href={certificate.image}
                target="_blank"
                rel="noreferrer"
                className="certificate-btn"
              >
                View Certificate →
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact">
        <h2>Contact Me</h2>

        <p>Let's connect and discuss opportunities!</p>

        <p>
          Email:{" "}
          <a href="mailto:anjalibandewar5@gmail.com">
            anjalibandewar5@gmail.com
          </a>
        </p>

        <p>
          GitHub:{" "}
          <a
            href="https://github.com/anjalibandewar5-netizen"
            target="_blank"
            rel="noreferrer"
          >
            Visit My GitHub
          </a>
        </p>
      </section>

      {/* FOOTER */}
      <footer>
        <p>© 2026 Anjali Bandewar. All Rights Reserved.</p>
      </footer>
    </div>
  );
}

export default App;

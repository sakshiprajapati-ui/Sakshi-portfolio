import "../styles/Projects.css";

const projects = [
  {
    title: "Personal Portfolio",
    description:
      "A responsive portfolio website built with React.js showcasing my skills, projects and contact information.",
    tech: ["React", "CSS", "JavaScript"],
    github: "https://github.com/yourusername/portfolio",
    live: "https://yourportfolio.netlify.app",
  },

  {
    title: "Rental Website",
    description:
      "A modern rental website developed using Next.js featuring responsive layouts and clean UI design.",
    tech: ["Next.js", "React", "CSS"],
    github: "https://github.com/yourusername/rental",
    live: "https://rental-demo.vercel.app",
  },

  {
    title: "E-Commerce Website",
    description:
      "An online shopping website with product pages, responsive layouts and reusable React components.",
    tech: ["React", "Next.js", "CSS"],
    github: "https://github.com/yourusername/ecommerce",
    live: "https://ecommerce-demo.vercel.app",
  },

  {
    title: "Weather App",
    description:
      "Weather application using OpenWeather API that displays live weather information with a clean interface.",
    tech: ["HTML", "CSS", "JavaScript", "API"],
    github: "https://github.com/yourusername/weather-app",
    live: "https://weather-demo.netlify.app",
  },
];

function Projects() {
  return (
    <section className="projects" id="projects">

      <h2>My Projects</h2>

      <div className="project-grid">

        {projects.map((project, index) => (
          <div className="project-card" key={index}>

            <h3>{project.title}</h3>

            <p>{project.description}</p>

            <div className="tech-stack">
              {project.tech.map((item, i) => (
                <span key={i}>{item}</span>
              ))}
            </div>

            <div className="buttons">
              <a href={project.github} target="_blank" rel="noreferrer">
                GitHub
              </a>

              <a href={project.live} target="_blank" rel="noreferrer">
                Live Demo
              </a>
            </div>

          </div>
        ))}

      </div>

    </section>
  );
}

export default Projects;
import "../styles/AboutMe.css";

function AboutMe() {
  return (
    <section className="about" id="about">

      <div className="about-title">
        <p>GET TO KNOW</p>
        <h2>About Me</h2>
      </div>

      <div className="about-container">

        <div className="about-left">

          <div className="about-card">
            <h3>👩‍💻 Front-End Developer</h3>
            <p>
              Passionate about building responsive, modern and interactive web
              applications using React.js and Next.js.
            </p>
          </div>

          <div className="about-card">
            <h3>🚀 Experience</h3>
            <p>
              Internship experience in Front-End Development and customer-facing
              roles with strong communication and teamwork skills.
            </p>
          </div>

          <div className="about-card">
            <h3>🎯 Goal</h3>
            <p>
              My goal is to become a skilled Full Stack Developer and create
              beautiful digital experiences that solve real-world problems.
            </p>
          </div>

        </div>

        <div className="about-right">

          <h3>Hello! I'm</h3>

          <h1>Sakshi <span>Prajapati</span></h1>

          <p>
            I'm a passionate Front-End Developer from Lucknow, India.
            I enjoy transforming creative ideas into responsive,
            fast and visually appealing websites.
          </p>

          <p>
            My expertise includes HTML, CSS, JavaScript, React.js,
            Next.js and responsive web design.
            I love learning new technologies and continuously
            improving my development skills.
          </p>

          <div className="stats">

            <div>
              <h2>10+</h2>
              <span>Projects</span>
            </div>

            <div>
              <h2>1+</h2>
              <span>Years Learning</span>
            </div>

            <div>
              <h2>100%</h2>
              <span>Passion</span>
            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default AboutMe;
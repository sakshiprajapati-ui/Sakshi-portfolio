import "../styles/Hero.css";
import profile from "../assets/sakshi3.png";

function Hero() {
  return (
    <section className="hero">
      <div className="left">
        <h3>Hello, I'm</h3>

        <h1 className="first-name">Sakshi</h1>

         <h1 className="last-name">Prajapati</h1>

        <h2>Frontend Developer</h2>

        <p>I create responsive modern websites using React.js.</p>

        <div className="buttons">
          <button className="btn1">View Projects</button>

          <a href=".public/Sakshi Resume1 (3).pdf" download className="btn2">
            Download CV
          </a>
        </div>
      </div>

      <div className="right">
        <img src={profile} alt="Sakshi Prajapati" />
      </div>
    </section>
  );
}

export default Hero;

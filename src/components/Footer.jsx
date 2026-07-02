import "../styles/Footer.css";

function Footer() {
  return (
    <footer>

      <h2>
        Sakshi <span>Prajapati</span>
      </h2>

      <p>
        Front-End Developer | React.js | Next.js
      </p>

      <div className="social">

        <a href="https://github.com/" target="_blank">
          GitHub
        </a>

        <a href="https://linkedin.com/" target="_blank">
          LinkedIn
        </a>

        <a href="mailto:prajapatisakshi026@gmail.com">
          Email
        </a>

      </div>

      <p className="copy">
        © 2026 Sakshi Prajapati. All Rights Reserved.
      </p>

    </footer>
  );
}

export default Footer;
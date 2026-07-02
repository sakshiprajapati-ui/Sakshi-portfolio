import "../styles/Contact.css";

function Contact() {
  return (
    <section className="contact" id="contact">

      <h2>CONTACT ME</h2>

      <div className="contact-container">

        <div className="contact-info">

          <h3>Let's Work Together</h3>

          <p>
            I'm always open to internships, freelance projects,
            collaborations and full-time opportunities.
          </p>

          <p>📧 prajapatisakshi026@gmail.com</p>

          <p>📱 +91 9555369074</p>

          <p>📍 Lucknow, India</p>

        </div>

        <form>

          <input type="text" placeholder="Your Name" />

          <input type="email" placeholder="Your Email" />

          <textarea
            rows="6"
            placeholder="Your Message"
          ></textarea>

          <button type="submit">
            Send Message
          </button>

        </form>

      </div>

    </section>
  );
}

export default Contact;
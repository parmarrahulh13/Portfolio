import "./Contact.css";


function Contact() {
  return (
    <section className="contact-section" id="contact">

      <div className="contact-content">

        <div className="contact-left">

         

          <h2>
            Contact
            <span> Me</span>
          </h2>

          <div className="contact-underline"></div>

          <p className="contact-description">
            Have a project in mind or just want to say hello?
            <br />
            Feel free to reach out — I'd love to hear from you!
          </p>

          <div className="contact-buttons">

            <a
              href="https://www.linkedin.com/in/rahul-parmar"
              target="_blank"
              rel="noreferrer"
              className="contact-btn"
            >
              <span className="linkedin-icon">in</span>
              LinkedIn
              <span className="arrow">↗</span>
            </a>

            <a
              href="https://github.com/parmarrahulh13"
              target="_blank"
              rel="noreferrer"
              className="contact-btn"
            >
              <svg viewBox="0 0 24 24" className="contact-icon">
                <path
                  fill="currentColor"
                  d="M12 .8a11.2 11.2 0 0 0-3.54 21.83c.56.1.76-.24.76-.54v-2.1c-3.1.67-3.76-1.32-3.76-1.32-.5-1.3-1.24-1.65-1.24-1.65-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15 1 1.7 2.61 1.21 3.25.92.1-.72.39-1.21.7-1.49-2.48-.28-5.09-1.24-5.09-5.52 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.08 1.15a10.7 10.7 0 0 1 5.6 0c2.14-1.45 3.08-1.15 3.08-1.15.61 1.54.23 2.68.11 2.96.72.78 1.15 1.78 1.15 3 0 4.29-2.61 5.24-5.1 5.51.4.35.75 1.03.75 2.08v3.1c0 .3.2.65.77.54A11.2 11.2 0 0 0 12 .8Z"
                />
              </svg>
              GitHub
              <span className="arrow">↗</span>
            </a>

            <a
                 href="/Resume.pdf"
                 target="_blank"
                 rel="noreferrer noreferrer"
                  className="contact-btn"
            >
                📄 View Resume
            <span className="arrow">↗</span>
            </a>

          </div>

          <div className="contact-bottom-line">
            <span></span>
            <div></div>
            <span></span>
          </div>

        </div>

        <div className="contact-right">

          <div className="orbit orbit-one"></div>
          <div className="orbit orbit-two"></div>

          <div className="floating-icon linkedin-float">in</div>

          <div className="floating-icon github-float">
            <svg viewBox="0 0 24 24">
              <path
                fill="currentColor"
                d="M12 .8a11.2 11.2 0 0 0-3.54 21.83c.56.1.76-.24.76-.54v-2.1c-3.1.67-3.76-1.32-3.76-1.32-.5-1.3-1.24-1.65-1.24-1.65-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15 1 1.7 2.61 1.21 3.25.92.1-.72.39-1.21.7-1.49-2.48-.28-5.09-1.24-5.09-5.52 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.08 1.15a10.7 10.7 0 0 1 5.6 0c2.14-1.45 3.08-1.15 3.08-1.15.61 1.54.23 2.68.11 2.96.72.78 1.15 1.78 1.15 3 0 4.29-2.61 5.24-5.1 5.51.4.35.75 1.03.75 2.08v3.1c0 .3.2.65.77.54A11.2 11.2 0 0 0 12 .8Z"
              />
            </svg>
          </div>

          <div className="floating-icon mail-float">✉</div>

          <div className="laptop">

            <div className="laptop-screen">
              <div className="code-symbol">
                &lt; / &gt;
              </div>

              <div className="screen-text">
                Let's build something
                <br />
                amazing.
              </div>
            </div>

            <div className="laptop-base">
              <div className="keyboard"></div>
              <div className="trackpad"></div>
            </div>

          </div>

          <div className="paper-plane">➤</div>

          <div className="spark spark-one">✦</div>
          <div className="spark spark-two">✦</div>
          <div className="spark spark-three">✦</div>

        </div>

      </div>

    </section>
  );
}

export default Contact;
import "./About.css";

function About() {
  return (
    <section className="about-section" id="about">

      <div className="about-container">

        {/* LEFT CONTENT */}
        <div className="about-left">

          <div className="about-file">
            
          </div>

          <h1>
            A developer who
            <br />
            loves building
            <br />
            <span>for the web.</span>
          </h1>

          <div className="about-line"></div>

          <div className="about-description">
            <p>
              Hi, I'm Rahul Parmar — a BCA student and aspiring
              full-stack developer. I enjoy turning ideas into real,
              interactive web applications using modern technologies.
            </p>

            <p>
              Currently, I'm focused on improving my skills in React,
              JavaScript, and the MERN stack, while also exploring
              problem-solving, clean code, and great user experiences.
            </p>
          </div>

          <div className="about-buttons">

  <a href="#projects" className="about-button">
    Explore My Projects <span>→</span>
  </a>

  <a href="#contact" className="about-contact-button">
    Hire Me <span>↗</span>
  </a>

</div>

        </div>

        {/* RIGHT CODE EDITOR */}
        <div className="about-right">

          <div className="about-editor">

            <div className="about-editor-header">

              <div className="about-window-buttons">
                <span className="about-red"></span>
                <span className="about-yellow"></span>
                <span className="about-green"></span>
              </div>

              <span>rahulparmar.js</span>

            </div>

            <div className="about-editor-content">

              <div className="about-code-line">
                <span>1</span>
                <code><b>const</b> developer = {"{"}</code>
              </div>

              <div className="about-code-line">
                <span>2</span>
                <code>&nbsp;&nbsp;name: <i>"Rahul Parmar"</i>,</code>
              </div>

              <div className="about-code-line">
                <span>3</span>
                <code>&nbsp;&nbsp;role: <i>"Frontend Developer"</i>,</code>
              </div>

              <div className="about-code-line">
                <span>4</span>
                <code>&nbsp;&nbsp;passion: [<i>"Web Development"</i>,</code>
              </div>

              <div className="about-code-line">
                <span>5</span>
                <code>&nbsp;&nbsp;&nbsp;&nbsp;<i>"Problem Solving"</i>],</code>
              </div>

              <div className="about-code-line">
                <span>6</span>
                <code>&nbsp;&nbsp;skills: [<i>"React"</i>, <i>"JavaScript"</i>,</code>
              </div>

              <div className="about-code-line">
                <span>7</span>
                <code>&nbsp;&nbsp;&nbsp;&nbsp;<i>"HTML"</i>, <i>"CSS"</i>],</code>
              </div>

              <div className="about-code-line">
                <span>8</span>
                <code>&nbsp;&nbsp;goal: <i>"Become a full-stack developer"</i>,</code>
              </div>

              <div className="about-code-line">
                <span>9</span>
                <code>{"};"}</code>
              </div>

              <br />

              <div className="about-code-line">
                <span>10</span>
                <code><b>function</b> <strong>createBetterWeb</strong>() {"{"}</code>
              </div>

              <div className="about-code-line">
                <span>11</span>
                <code>&nbsp;&nbsp;<em>return</em> (</code>
              </div>

              <div className="about-code-line">
                <span>12</span>
                <code>&nbsp;&nbsp;&nbsp;&nbsp;<em>&lt;Learn. Build. Grow. /&gt;</em></code>
              </div>

              <div className="about-code-line">
                <span>13</span>
                <code>&nbsp;&nbsp;);</code>
              </div>

              <div className="about-code-line">
                <span>14</span>
                <code>{"}"}</code>
              </div>

              <div className="about-editor-footer">
                // Always learning...
              </div>

            </div>

          </div>

        </div>

      </div>

      {/* TECH STACK */}
      <div className="about-tech-footer">

        <div className="about-stack-label">
          Tech Stack <span></span>
        </div>

        <div className="about-tech-list">
          <div><b className="tech-react">⚛</b> React</div>
          <div><b className="tech-js">JS</b> JavaScript</div>
          <div><b className="tech-html">5</b> HTML</div>
          <div><b className="tech-css">3</b> CSS</div>
          <div><b className="tech-git">◆</b> Git</div>
        </div>

        <div className="about-tagline">
          More than just <span>code.</span>
        </div>

      </div>

    </section>
  );
}

export default About;
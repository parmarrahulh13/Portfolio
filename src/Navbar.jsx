import "./Navbar.css";
import { useState, useEffect } from "react";

function Navbar({ websitename }) {
  const [activeSection, setActiveSection] = useState("Home");

  useEffect(() => {
    const sections = document.querySelectorAll("#Home, #about, #contact");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        threshold: 0.3,
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="navbar">
      <h3>Portfolio</h3>

      <ul className="nav-link">

        <li>
          <a
            href="#Home"
            className={activeSection === "Home" ? "active" : ""}
          >
            Home
          </a>
        </li>

        <li>
          <a
            href="#about"
            className={activeSection === "about" ? "active" : ""}
          >
            About
          </a>
        </li>

        <li>
          <a
            href="#contact"
            className={activeSection === "contact" ? "active" : ""}
          >
            Contact
          </a>
        </li>

      </ul>
    </div>
  );
}

export default Navbar;
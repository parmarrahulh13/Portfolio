import { useState } from "react";
import instagramImg from "./assets/instagram.png";
import welcomeImg from "./assets/welcome-card.png";
import todoImg from "./assets/todo-list.png";
import portfolioImg from "./assets/portfolio.png";
import "./Project.css";

const projects = [
  {
    id: 1,
    title: "Instagram Clone",
    description:
      "A social media application featuring reels, likes, comments, user profiles and authentication.",
    category: "Web Apps",
    tech: ["React", "Supabase", "CSS"],
    image: instagramImg,
    github: "https://github.com/parmarrahulh13/Instagram-Clone",
    
  },
  {
    id: 2,
    title: "Welcome Card Generator",
    description:
      "Create and customize different types of cards with personalized text, styles and creative designs.",
    category: "React",
    tech: ["React", "JavaScript", "CSS"],
    image: welcomeImg,
    github: "https://github.com/parmarrahulh13/react-welcome-card",
    
  },
  {
    id: 3,
    title: "Todo List",
    description:
      "A task management application to add, organize, track and manage daily tasks.",
    category: "JavaScript",
    tech: ["React", "HTML", "CSS"],
    image: todoImg,
    github: "https://github.com/parmarrahulh13/ToDo-app",
    
  },
  {
    id: 4,
    title: "Personal Portfolio",
    description:
      "My personal developer portfolio showcasing my skills, projects and development journey.",
    category: "Web Apps",
    tech: ["React", "JavaScript", "CSS"],
    image: portfolioImg,
    github: "https://github.com/parmarrahulh13/Portfolio",
    
  },
];

const categories = [
  "All",
  "Web Apps",
  "React",
  "JavaScript",
];

function Project() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter(
          (project) => project.category === activeCategory
        );

  return (
    <section className="projects-section" id="projects">

      {/* HEADER */}

      <div className="projects-heading">

        <div className="projects-intro">

          <div className="projects-file">
            
          </div>

          <h1>
            My <span>Projects</span>
          </h1>

          <div className="projects-line"></div>

          <p>
            A collection of projects that showcase my skills in
            <br className="desktop-break" />
            web development, clean code and problem solving.
          </p>

        </div>

        <div className="projects-decoration">
          &lt;/&gt;
        </div>

      </div>


      {/* FILTERS */}

      <div className="projects-toolbar">

        <div className="project-filters">

          {categories.map((category) => (

            <button
              key={category}
              className={
                activeCategory === category
                  ? "filter-active"
                  : ""
              }
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>

          ))}

        </div>

        <a
          href="https://github.com/parmarrahulh13"
          target="_blank"
          rel="noreferrer"
          className="view-all"
        >
          View All Projects <span>→</span>
        </a>

      </div>


      {/* PROJECT CARDS */}

      <div className="projects-grid">

        {filteredProjects.map((project) => (

          <article className="project-card" key={project.id}>

            {/* PROJECT IMAGE */}

            <div className="project-preview">

              <img
                src={project.image}
                alt={`${project.title} preview`}
                className="project-image"
                loading="lazy"
              />

              <div className="image-overlay">
                <span>PROJECT PREVIEW</span>
              </div>

            </div>


            {/* PROJECT DETAILS */}

            <div className="project-details">

              <div className="project-title-row">

                <h2>{project.title}</h2>

                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`View ${project.title} on GitHub`}
                  className="project-external"
                >
                  ↗
                </a>

              </div>

              <p>{project.description}</p>


              {/* TECHNOLOGIES */}

              <div className="project-tech">

                {project.tech.map((technology) => (

                  <span key={technology}>
                    {technology}
                  </span>

                ))}

              </div>


              {/* PROJECT LINKS */}

              <div className="project-card-bottom">

                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub <span>↗</span>
                </a>

                

              </div>

            </div>

          </article>

        ))}

      </div>


      {/* BOTTOM BUTTON */}

      <div className="projects-bottom">

        <a
          href="https://github.com/parmarrahulh13"
          target="_blank"
          rel="noreferrer"
        >
          Explore My GitHub <span>↗</span>
        </a>

      </div>

    </section>
  );
}

export default Project;
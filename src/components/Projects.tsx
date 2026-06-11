import { Project } from "../data";
import "../index.css";

interface ProjectsProps {
  projects: Project[];
}

// Projects.tsx
export default function Projects({ projects }: ProjectsProps) {
  return (
    <div className="projects">
      <h2 className="projects__title">Мое портфолио</h2>
      <div className="projects__grid">
        {projects.map((project, i) => (
          <a
            key={i}
            href={project.link}
            className="projects__card"
            target="_blank"
            rel="noopener noreferrer"
          >
            <div className="projects__image-container">
              <img
                className="projects__image"
                src={project.image}
                alt={project.title}
              />
            </div>
            <div className="projects__content">
              <h3 className="projects__card-title">{project.title}</h3>
              <p className="projects__description">{project.description}</p>
              <div className="projects__langs">
                {project.langs.map((lang, i) => (
                  <span key={i} className="projects__lang">
                    {lang}
                  </span>
                ))}
              </div>

              {/* Новый блок с типом проекта */}
              <div className="projects__type">
                <span
                  className={`projects__type-badge projects__type-badge--${project.type.toLowerCase()}`}
                >
                  {project.type}
                </span>
              </div>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}

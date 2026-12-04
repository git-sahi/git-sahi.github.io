import type { Project } from '../../data/projects';

type ProjectCardProps = {
  project: Project;
};

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="project-card">
      <div className="project-preview">
        {project.previewImage ? (
          <img src={project.previewImage} alt={project.previewAlt ?? `${project.title} screenshot`} />
        ) : (
          <p>Project screenshot will be added here</p>
        )}
      </div>
      <div className="project-card-copy">
        <h3>{project.title}</h3>
        <p className="project-description">{project.description}</p>
        <ul aria-label={`${project.title} technologies`} className="project-technologies">
          {project.technologies.map((technology) => (
            <li key={technology}>{technology}</li>
          ))}
        </ul>
        <a className="project-card-link" href={project.repositoryUrl} rel="noreferrer" target="_blank">
          {project.repositoryLabel} <ExternalLinkIcon />
        </a>
      </div>
    </article>
  );
}

function ExternalLinkIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M14 4h6v6m-1-5-9 9" />
      <path d="M18 13v6a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h6" />
    </svg>
  );
}

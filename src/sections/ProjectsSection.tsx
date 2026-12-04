import { useState } from 'react';
import { ProjectCard } from '../components/projects/ProjectCard';
import { ProjectFilters } from '../components/projects/ProjectFilters';
import { projectCategories, projects, type ProjectCategory } from '../data/projects';

type Filter = 'All' | ProjectCategory;

export function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<Filter>('All');
  const visibleProjects =
    activeFilter === 'All'
      ? projects
      : projects.filter((project) => project.categories.includes(activeFilter));

  return (
    <section aria-labelledby="projects-title" className="projects-section" id="projects">
      <div className="projects-heading-row">
        <h2 id="projects-title">Projects</h2>
        <p>Work across machine learning, computer vision, and web development.</p>
      </div>

      <ProjectFilters
        activeFilter={activeFilter}
        categories={projectCategories}
        onChange={setActiveFilter}
      />

      <p aria-live="polite" className="project-results-status">
        Showing {visibleProjects.length} {visibleProjects.length === 1 ? 'project' : 'projects'}.
      </p>

      <div className="project-grid">
        {visibleProjects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
}

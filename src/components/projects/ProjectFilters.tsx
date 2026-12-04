import type { ProjectCategory } from '../../data/projects';

type Filter = 'All' | ProjectCategory;

type ProjectFiltersProps = {
  activeFilter: Filter;
  categories: Filter[];
  onChange: (filter: Filter) => void;
};

export function ProjectFilters({ activeFilter, categories, onChange }: ProjectFiltersProps) {
  return (
    <div aria-label="Filter projects by category" className="project-filters" role="group">
      {categories.map((category) => (
        <button
          aria-pressed={activeFilter === category}
          className="project-filter"
          key={category}
          onClick={() => onChange(category)}
          type="button"
        >
          {category}
        </button>
      ))}
    </div>
  );
}

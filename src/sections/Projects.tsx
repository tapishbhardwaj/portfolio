import { ArrowUpRight, Search, X } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { PROJECT_FILTERS, PROJECTS } from '../data/projects';
import { useAppDispatch, useAppSelector } from '../redux/hooks';
import {
  resetFilters,
  setActiveFilter,
  setSearchQuery,
} from '../redux/features/projectSlice';
import { GitHubIcon } from '../components/BrandIcons';
import { Button } from '../components/Button';
import { ProjectCard } from '../components/ProjectCard';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';

export function Projects() {
  const dispatch = useAppDispatch();
  const { activeFilter, searchQuery } = useAppSelector((state) => state.projects);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredProjects = PROJECTS.filter((project) => {
    const matchesCategory =
      activeFilter === 'All' || project.category.includes(activeFilter);

    const matchesQuery =
      normalizedQuery.length === 0 ||
      project.title.toLowerCase().includes(normalizedQuery) ||
      project.summary.toLowerCase().includes(normalizedQuery) ||
      project.technologies.some((t) => t.toLowerCase().includes(normalizedQuery));

    return matchesCategory && matchesQuery;
  });

  const showLeadLayout =
    activeFilter === 'All' && normalizedQuery.length === 0;

  return (
    <section id="projects" className="section">
      <div className="container">
        <Reveal>
          <SectionHeading
            index="03"
            eyebrow="My Work"
            title="Featured"
            accentWord="Projects"
            subtitle="Practical web applications built to sharpen state management, API integration, persistence, and responsive UI craft."
          />
        </Reveal>

        <Reveal delay={60}>
          <div className="projects-toolbar">
            <div className="filter-pills" role="group" aria-label="Filter projects by technology">
              {PROJECT_FILTERS.map((category) => {
                const isActive = activeFilter === category;
                return (
                  <button
                    key={category}
                    type="button"
                    className={`filter-pill ${isActive ? 'filter-pill--active' : ''}`}
                    aria-pressed={isActive}
                    onClick={() => dispatch(setActiveFilter(category))}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            <div className="projects-search">
              <Search size={15} className="projects-search__icon" aria-hidden="true" />
              <label htmlFor="project-search" className="sr-only">
                Search projects
              </label>
              <input
                id="project-search"
                type="search"
                value={searchQuery}
                onChange={(e) => dispatch(setSearchQuery(e.target.value))}
                placeholder="Search title or tech..."
                className="projects-search__input"
              />
              {searchQuery && (
                <button
                  type="button"
                  className="projects-search__clear"
                  aria-label="Clear project search"
                  onClick={() => dispatch(setSearchQuery(''))}
                >
                  <X size={14} />
                </button>
              )}
            </div>
          </div>
        </Reveal>

        <div className="projects-grid">
          {filteredProjects.length > 0 ? (
            filteredProjects.map((project, index) => {
              const isLead = showLeadLayout && project.featured === true;
              return (
                <Reveal
                  key={project.id}
                  delay={Math.min(index * 70, 280)}
                  className={isLead ? 'projects-grid__lead' : ''}
                >
                  <ProjectCard project={project} featuredLayout={isLead} />
                </Reveal>
              );
            })
          ) : (
            <div className="projects-empty">
              <p>
                No projects match{' '}
                <strong>
                  {activeFilter}
                  {normalizedQuery ? ` / "${searchQuery}"` : ''}
                </strong>
                .
              </p>
              <Button
                variant="secondary"
                size="sm"
                onClick={() => dispatch(resetFilters())}
              >
                Reset filters
              </Button>
            </div>
          )}
        </div>

        <Reveal delay={120} className="projects-more">
          <Button
            href={`${PROFILE.githubUrl}?tab=repositories`}
            target="_blank"
            rel="noopener noreferrer"
            variant="secondary"
            pill
            fullWidth
          >
            <GitHubIcon width={16} height={16} />
            More projects on GitHub
            <ArrowUpRight size={15} aria-hidden="true" />
          </Button>
        </Reveal>
      </div>
    </section>
  );
}

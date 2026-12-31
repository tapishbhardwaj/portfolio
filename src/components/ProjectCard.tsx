import { ArrowUpRight, CheckCircle2, Expand } from 'lucide-react';
import type { ProjectItem } from '../types/portfolio';
import { useAppDispatch } from '../redux/hooks';
import { openProjectModal } from '../redux/features/projectSlice';
import { GitHubIcon } from './BrandIcons';
import { Button } from './Button';
import { ProjectPreview } from './ProjectPreview';

interface ProjectCardProps {
  project: ProjectItem;
  featuredLayout?: boolean;
}

export function ProjectCard({ project, featuredLayout = false }: ProjectCardProps) {
  const dispatch = useAppDispatch();

  const handleOpenDetails = () => {
    dispatch(openProjectModal(project.id));
  };

  return (
    <article className={`project-card ${featuredLayout ? 'project-card--featured' : ''}`}>
      <div
        className="project-card__media"
        role="button"
        tabIndex={0}
        aria-label={`Open larger preview for ${project.title}`}
        onClick={handleOpenDetails}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handleOpenDetails();
          }
        }}
      >
        <ProjectPreview project={project} />
        <span className="project-card__inspect-pill" aria-hidden="true">
          <Expand size={12} />
          Preview
        </span>
      </div>

      <div className="project-card__body">
        <div className="project-card__header">
          <div>
            <div className="project-card__meta">
              <span className="project-card__status">
                <span className="project-card__status-dot" aria-hidden="true" />
                {project.statusLabel}
              </span>
            </div>
            <h3 className="project-card__title">{project.title}</h3>
          </div>
        </div>

        <p className="project-card__description">{project.summary}</p>

        {featuredLayout && (
          <ul className="project-card__highlights" aria-label="Key features">
            {project.highlights.slice(0, 3).map((item) => (
              <li key={item} className="project-card__highlight-item">
                <CheckCircle2 size={14} aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        )}

        <div className="project-card__tags" aria-label="Technologies used">
          {project.technologies.map((tech) => (
            <span key={tech} className="tech-badge">
              {tech}
            </span>
          ))}
        </div>

        <div className="project-card__footer">
          <Button
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            variant="primary"
            size="sm"
          >
            Live Demo
            <ArrowUpRight size={15} aria-hidden="true" />
          </Button>
          <Button
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            variant="secondary"
            size="sm"
          >
            <GitHubIcon width={15} height={15} />
            GitHub
          </Button>
          <button
            type="button"
            className="project-card__details-link"
            onClick={handleOpenDetails}
          >
            Details
            <ArrowUpRight size={13} aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  );
}

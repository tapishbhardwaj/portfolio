import { useEffect } from 'react';
import { ArrowUpRight, CheckCircle2, X } from 'lucide-react';
import { PROJECTS } from '../data/projects';
import { useAppDispatch, useAppSelector } from '../redux/hooks';
import { closeProjectModal } from '../redux/features/projectSlice';
import { GitHubIcon } from './BrandIcons';
import { Button } from './Button';
import { ProjectPreview } from './ProjectPreview';

export function ProjectModal() {
  const dispatch = useAppDispatch();
  const selectedId = useAppSelector((state) => state.projects.selectedProjectId);
  const project = PROJECTS.find((p) => p.id === selectedId) ?? null;

  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        dispatch(closeProjectModal());
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, dispatch]);

  if (!project) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          dispatch(closeProjectModal());
        }
      }}
    >
      <div className="modal-card">
        <button
          type="button"
          className="modal-card__close"
          aria-label="Close project details"
          onClick={() => dispatch(closeProjectModal())}
        >
          <X size={18} />
        </button>

        <div className="modal-card__preview">
          <ProjectPreview project={project} fit="contain" />
        </div>

        <div className="modal-card__content">
          <div>
            <span className="project-card__status" style={{ marginBottom: '0.45rem' }}>
              <span className="project-card__status-dot" aria-hidden="true" />
              {project.statusLabel}
            </span>
            <h3 id="project-modal-title" className="modal-card__title">
              {project.title}
            </h3>
          </div>

          <p className="modal-card__desc">{project.summary}</p>

          <div>
            <p className="modal-card__subtitle" style={{ marginBottom: '0.7rem' }}>
              Key Capabilities
            </p>
            <ul className="modal-card__list">
              {project.highlights.map((item) => (
                <li key={item}>
                  <CheckCircle2 size={16} aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="modal-card__subtitle" style={{ marginBottom: '0.65rem' }}>
              Technology Stack
            </p>
            <div className="project-card__tags">
              {project.technologies.map((tech) => (
                <span key={tech} className="tech-badge">
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="modal-card__actions">
            <Button
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="primary"
            >
              Open Live Demo
              <ArrowUpRight size={16} aria-hidden="true" />
            </Button>
            <Button
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="secondary"
            >
              <GitHubIcon width={16} height={16} />
              View Source Code
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

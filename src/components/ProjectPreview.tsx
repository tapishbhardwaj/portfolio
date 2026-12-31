import type { ProjectItem } from '../types/portfolio';

interface ProjectPreviewProps {
  project: ProjectItem;
  fit?: 'cover' | 'contain';
}

/**
 * Renders a real screenshot when `project.image` is provided in src/data/projects.ts.
 * Otherwise renders a crisp, dark-harmonized miniature UI preview modeled after the
 * actual deployed app's verified features and layout.
 */
export function ProjectPreview({ project, fit = 'cover' }: ProjectPreviewProps) {
  if (project.image) {
    return (
      <img
        src={project.image}
        alt={`${project.title} landing page screenshot`}
        className={`project-card__real-img ${fit === 'contain' ? 'project-card__real-img--contain' : ''}`.trim()}
        loading="lazy"
        decoding="async"
      />
    );
  }

  return (
    <div className={`mini-ui mini-ui--${project.previewVariant}`} aria-hidden="true">
      <span className="mini-ui__caption">{project.primaryStack}</span>

      <div className="mini-ui__window">
        <div className="mini-ui__chrome">
          <span className="mini-ui__dot" />
          <span className="mini-ui__dot" />
          <span className="mini-ui__dot" />
          <span className="mini-ui__url">
            {project.liveUrl.replace('https://', '')}
          </span>
        </div>

        {project.previewVariant === 'media-search' && (
          <div className="mini-ms__body">
            <div className="mini-ms__nav">
              <span>Media Search</span>
              <div className="mini-ms__nav-btns">
                <span className="mini-ms__pill mini-ms__pill--active">Search</span>
                <span className="mini-ms__pill">Collections</span>
              </div>
            </div>
            <div className="mini-ms__search">
              <span>Search photos, videos &amp; GIFs...</span>
              <span className="mini-ms__pill mini-ms__pill--active">Go</span>
            </div>
            <div className="mini-ms__tabs">
              <span className="mini-ms__pill mini-ms__pill--active">Photos</span>
              <span className="mini-ms__pill">Videos</span>
              <span className="mini-ms__pill">GIFs</span>
            </div>
            <div className="mini-ms__grid">
              <div className="mini-ms__tile mini-ms__tile--1"><span className="mini-ms__badge">IMG</span></div>
              <div className="mini-ms__tile mini-ms__tile--2"><span className="mini-ms__badge">VID</span></div>
              <div className="mini-ms__tile mini-ms__tile--3"><span className="mini-ms__badge">GIF</span></div>
              <div className="mini-ms__tile mini-ms__tile--4"><span className="mini-ms__badge">IMG</span></div>
              <div className="mini-ms__tile mini-ms__tile--5"><span className="mini-ms__badge">SAVED</span></div>
              <div className="mini-ms__tile mini-ms__tile--6"><span className="mini-ms__badge">VID</span></div>
            </div>
          </div>
        )}

        {project.previewVariant === 'weather' && (
          <div className="mini-wx__body">
            <div className="mini-ms__search">
              <span>Jaipur, Rajasthan</span>
              <span className="mini-ms__pill mini-ms__pill--active">Search</span>
            </div>
            <div className="mini-wx__top">
              <div>
                <div className="mini-wx__city">Jaipur</div>
                <div className="mini-wx__cond">Clear Sky · Geolocation Ready</div>
              </div>
              <div className="mini-wx__temp">26°C</div>
            </div>
            <div className="mini-wx__stats">
              <div className="mini-wx__stat"><span>Humidity</span><strong>38%</strong></div>
              <div className="mini-wx__stat"><span>Wind</span><strong>12 kph</strong></div>
              <div className="mini-wx__stat"><span>Air Quality</span><strong>Good</strong></div>
            </div>
            <div className="mini-wx__week">
              {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((d, i) => (
                <div key={d} className="mini-wx__day">
                  <span>{d}</span>
                  <strong>{25 + (i % 4)}°</strong>
                </div>
              ))}
            </div>
          </div>
        )}

        {project.previewVariant === 'taskflow' && (
          <>
            <div className="mini-tf__banner">
              <span className="mini-tf__brand">TaskFlow</span>
              <span className="mini-ms__pill" style={{ background: 'rgba(0,0,0,0.28)' }}>
                Local Storage
              </span>
            </div>
            <div className="mini-tf__body">
              <div className="mini-tf__counters">
                <div className="mini-tf__counter">Total <strong>3</strong></div>
                <div className="mini-tf__counter">Active <strong>2</strong></div>
                <div className="mini-tf__counter">Done <strong>1</strong></div>
              </div>
              <div className="mini-ms__tabs">
                <span className="mini-ms__pill mini-ms__pill--active">All</span>
                <span className="mini-ms__pill">Active</span>
                <span className="mini-ms__pill">Completed</span>
              </div>
              <div className="mini-tf__row mini-tf__row--done">
                <span className="mini-tf__check mini-tf__check--done" />
                <span>Wire Local Storage sync</span>
              </div>
              <div className="mini-tf__row">
                <span className="mini-tf__check" />
                <span>Double-click task to edit inline</span>
              </div>
              <div className="mini-tf__row">
                <span className="mini-tf__check" />
                <span>Filter active items instantly</span>
              </div>
            </div>
          </>
        )}

        {project.previewVariant === 'expense-tracker' && (
          <div className="mini-et__body">
            <div className="mini-et__stats">
              <div className="mini-et__card">
                <span className="mini-et__label">Budget</span>
                <span className="mini-et__value mini-et__value--pos">₹12,000</span>
              </div>
              <div className="mini-et__card">
                <span className="mini-et__label">Expense</span>
                <span className="mini-et__value mini-et__value--neg">₹4,350</span>
              </div>
              <div className="mini-et__card">
                <span className="mini-et__label">Balance</span>
                <span className="mini-et__value mini-et__value--bal">₹7,650</span>
              </div>
            </div>
            <div className="mini-et__list">
              <div className="mini-et__item">
                <span>Monthly Allowance</span>
                <span className="mono mini-et__value--pos">+₹12,000</span>
              </div>
              <div className="mini-et__item">
                <span>Books &amp; Courseware</span>
                <span className="mono mini-et__value--neg">-₹1,850</span>
              </div>
              <div className="mini-et__item">
                <span>Commute &amp; Meals</span>
                <span className="mono mini-et__value--neg">-₹2,500</span>
              </div>
            </div>
          </div>
        )}

        {project.previewVariant === 'birthday' && (
          <div className="mini-bd__body">
            <span className="mini-bd__eyebrow">Today Is All About You</span>
            <div className="mini-bd__heading">Happy Birthday!</div>
            <div className="mini-bd__cake">
              <div className="mini-bd__candles">
                <span className="mini-bd__candle" />
                <span className="mini-bd__candle" />
                <span className="mini-bd__candle" />
              </div>
              <div className="mini-bd__tier-top" />
              <div className="mini-bd__tier-base" />
            </div>
            <div className="mini-bd__actions">
              <span className="mini-bd__chip">Blow Candles</span>
              <span className="mini-bd__chip">Open Letter</span>
              <span className="mini-bd__chip">Unwrap Gift</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

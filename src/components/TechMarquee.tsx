import { MARQUEE_TECH } from '../data/skills';

export function TechMarquee() {
  // Duplicate array for seamless CSS infinite horizontal loop
  const items = [...MARQUEE_TECH, ...MARQUEE_TECH];

  return (
    <div className="marquee" aria-label="Core technologies and tools">
      <div className="marquee__track">
        {items.map((tech, idx) => (
          <span
            key={`${tech}-${idx}`}
            className="marquee__item"
            aria-hidden={idx >= MARQUEE_TECH.length ? 'true' : undefined}
          >
            <span>{tech}</span>
            <span className="marquee__dot" aria-hidden="true" />
          </span>
        ))}
      </div>
    </div>
  );
}

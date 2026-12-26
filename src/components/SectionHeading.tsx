interface SectionHeadingProps {
  index: string;
  eyebrow: string;
  title: string;
  accentWord?: string;
  subtitle?: string;
  centered?: boolean;
}

export function SectionHeading({
  index,
  eyebrow,
  title,
  accentWord,
  subtitle,
  centered = false,
}: SectionHeadingProps) {
  return (
    <header className={`section-heading ${centered ? 'section-heading--center' : ''}`}>
      <div className="section-heading__eyebrow">
        <span className="section-heading__index">{index}</span>
        <span className="section-heading__rule" aria-hidden="true" />
        <span>{eyebrow}</span>
      </div>
      <h2 className="section-heading__title">
        {title}
        {accentWord ? (
          <>
            {' '}
            <span className="serif-italic" style={{ color: 'var(--accent-soft)', fontWeight: 400 }}>
              {accentWord}
            </span>
          </>
        ) : null}
      </h2>
      {subtitle ? <p className="section-heading__subtitle">{subtitle}</p> : null}
    </header>
  );
}

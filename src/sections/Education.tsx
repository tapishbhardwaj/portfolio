import { MapPin } from 'lucide-react';
import { EDUCATION } from '../data/education';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';

export function Education() {
  return (
    <section id="education" className="section">
      <div className="container">
        <Reveal>
          <SectionHeading
            index="05"
            eyebrow="Academics"
            title="Education"
            accentWord="Timeline"
            subtitle="Academic foundation supporting my focus on computer applications and modern frontend development."
          />
        </Reveal>

        <div className="timeline">
          {EDUCATION.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 100} className="timeline-item">
              <span className="timeline-item__node" aria-hidden="true" />
              <article className="timeline-card">
                <div className="timeline-card__top">
                  <span className="timeline-card__period">{item.period}</span>
                  <span className="timeline-card__status">{item.status}</span>
                </div>

                <h3 className="timeline-card__degree">{item.degree}</h3>
                <p className="timeline-card__institution">{item.institution}</p>

                <div className="timeline-card__footer">
                  <span>{item.boardOrUniversity}</span>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                    <MapPin size={13} aria-hidden="true" />
                    {item.location}
                  </span>
                  {item.highlight && (
                    <span className="timeline-card__highlight">{item.highlight}</span>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

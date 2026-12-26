import {
  Code2,
  Globe,
  Layers,
  Palette,
  Wrench,
} from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/skills';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';

function CategoryIcon({ id }: { id: string }) {
  switch (id) {
    case 'frontend':
      return <Code2 size={20} aria-hidden="true" />;
    case 'state-management':
      return <Layers size={20} aria-hidden="true" />;
    case 'styling':
      return <Palette size={20} aria-hidden="true" />;
    case 'apis-web':
      return <Globe size={20} aria-hidden="true" />;
    default:
      return <Wrench size={20} aria-hidden="true" />;
  }
}

const DECORATIVE_MATRIX = `┌────────────────────────┐
│  01 // CLEAN MARKUP    │
│  02 // TYPED STATE     │
│  03 // FLUID LAYOUTS   │
│  04 // LIVE REST APIS  │
│  05 // FAST TOOLING    │
├────────────────────────┤
│  :: ::  ··  :: ::  ··  │
│  ·· ::  ::  ·· ::  ::  │
│  TB.DEV  //  JAIPUR    │
└────────────────────────┘`;

export function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <Reveal>
          <SectionHeading
            index="02"
            eyebrow="Capabilities"
            title="Skills &"
            accentWord="Technologies"
            subtitle="The core languages, frameworks, browser APIs, and tools I work with to ship clean, responsive web interfaces."
          />
        </Reveal>

        <div className="skills-layout">
          {SKILL_CATEGORIES.map((category, idx) => (
            <Reveal key={category.id} delay={idx * 70}>
              <article className="skill-card" style={{ height: '100%' }}>
                <div className="skill-card__top">
                  <span className="skill-card__icon-box">
                    <CategoryIcon id={category.id} />
                  </span>
                  <span className="skill-card__code">{category.code}</span>
                </div>

                <h3 className="skill-card__title">{category.title}</h3>
                <p className="skill-card__desc">{category.description}</p>

                <ul className="skill-card__list">
                  {category.skills.map((skill) => (
                    <li key={skill.name} className="skill-item">
                      <span className="skill-item__name">
                        <span className="skill-item__dot" aria-hidden="true" />
                        {skill.name}
                      </span>
                      {skill.detail && (
                        <span className="skill-item__detail">{skill.detail}</span>
                      )}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}

          {/* Architectural monospace accent card filling the 6th slot cleanly on desktop */}
          <Reveal delay={350} className="skills-accent-card">
            <pre className="skills-ascii" aria-hidden="true">
              {DECORATIVE_MATRIX}
            </pre>
            <p className="skills-accent-card__caption">
              Continuously exploring modern frontend architecture, accessibility standards, and performance fundamentals.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

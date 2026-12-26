import { ArrowRight, Code, Cpu, Layout } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { Button } from '../components/Button';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';

const PILLARS = [
  {
    icon: Layout,
    title: 'Responsive Interface Craft',
    text: 'Translating concepts into clean, mobile-first layouts with clear typography and smooth transitions.',
  },
  {
    icon: Cpu,
    title: 'State & API Integration',
    text: 'Connecting React and JavaScript apps to REST APIs, Redux Toolkit stores, and Local Storage persistence.',
  },
  {
    icon: Code,
    title: 'Ready to Collaborate',
    text: 'Comfortable with Git, GitHub workflows, code reviews, and picking up modern frontend practices quickly.',
  },
];

export function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <Reveal>
          <SectionHeading
            index="04"
            eyebrow="Career"
            title="Experience &"
            accentWord="Readiness"
          />
        </Reveal>

        <Reveal delay={80}>
          <div className="experience-panel">
            <div>
              <span className="experience-panel__status">
                <span className="hero__status-dot" aria-hidden="true" />
                Available for Internships &amp; Entry-Level Roles
              </span>
              <h3 className="experience-panel__title">
                Building the foundation for my first professional role.
              </h3>
              <p className="experience-panel__text">{PROFILE.availabilityText}</p>
              <Button href="#contact" variant="primary">
                Let&apos;s Connect
                <ArrowRight size={16} aria-hidden="true" />
              </Button>
            </div>

            <div className="experience-pillars">
              {PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <article key={pillar.title} className="pillar-row">
                    <span className="pillar-row__icon">
                      <Icon size={18} aria-hidden="true" />
                    </span>
                    <div>
                      <h4 className="pillar-row__title">{pillar.title}</h4>
                      <p className="pillar-row__text">{pillar.text}</p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

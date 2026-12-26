import { Compass, GraduationCap, Languages, Sparkles, Target } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';

export function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <Reveal>
          <SectionHeading
            index="01"
            eyebrow="About"
            title="About"
            accentWord="Me"
          />
        </Reveal>

        <div className="about-grid">
          <Reveal className="about-copy" delay={80}>
            <p className="about-copy__lead">{PROFILE.aboutIntro}</p>
            <p className="about-copy__body">
              I focus on writing semantic, maintainable code and pairing clean visual hierarchy with responsive layouts that feel thoughtful on every viewport. Whether structuring React state with Redux Toolkit or integrating live REST APIs, I care about clarity, usability, and dependable browser behavior.
            </p>
            <div className="about-copy__note">
              <Sparkles size={18} aria-hidden="true" />
              <span>
                Currently interested in <strong>frontend development opportunities and internships</strong> where I can contribute, learn from experienced teams, and grow on real-world products.
              </span>
            </div>
          </Reveal>

          <div className="about-bento">
            <Reveal direction="up" delay={100}>
              <article className="info-card">
                <span className="info-card__icon">
                  <GraduationCap size={18} aria-hidden="true" />
                </span>
                <span className="info-card__label">Education</span>
                <h3 className="info-card__title">BCA — Final Year</h3>
                <p className="info-card__text">
                  TC Business School, Jaipur (Rajasthan Technical University). Expected graduation in 2027.
                </p>
              </article>
            </Reveal>

            <Reveal direction="up" delay={160}>
              <article className="info-card">
                <span className="info-card__icon">
                  <Target size={18} aria-hidden="true" />
                </span>
                <span className="info-card__label">Professional Goal</span>
                <h3 className="info-card__title">Build Reliable UI</h3>
                <p className="info-card__text">
                  Deepen expertise in React, TypeScript, state architecture, and accessible UI engineering through real-world collaboration.
                </p>
              </article>
            </Reveal>

            <Reveal direction="up" delay={220}>
              <article className="info-card">
                <span className="info-card__icon">
                  <Compass size={18} aria-hidden="true" />
                </span>
                <span className="info-card__label">Development Interests</span>
                <h3 className="info-card__title">What Drives Me</h3>
                <div className="interest-tags">
                  {PROFILE.interests.map((interest) => (
                    <span key={interest} className="tech-badge">
                      {interest}
                    </span>
                  ))}
                </div>
              </article>
            </Reveal>

            <Reveal direction="up" delay={280}>
              <article className="info-card">
                <span className="info-card__icon">
                  <Languages size={18} aria-hidden="true" />
                </span>
                <span className="info-card__label">Location &amp; Languages</span>
                <h3 className="info-card__title">{PROFILE.locationShort}</h3>
                <p className="info-card__text">
                  Based in Rajasthan, India. Fluent in {PROFILE.languages.join(' and ')}.
                </p>
              </article>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

import { HockeyMinimalGraphic } from '../components/BrandIcons';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';

export function Achievements() {
  return (
    <section id="achievements" className="section">
      <div className="container">
        <Reveal>
          <SectionHeading
            index="07"
            eyebrow="Beyond Code"
            title="Sports &"
            accentWord="Achievements"
          />
        </Reveal>

        <Reveal delay={80}>
          <article className="achievement-card">
            <div className="achievement-visual">
              <HockeyMinimalGraphic />
            </div>

            <div>
              <span className="achievement-content__eyebrow">Athletics · Field Hockey</span>
              <h3 className="achievement-content__title">
                Participated in State-Level Hockey Competition.
              </h3>
              <p className="achievement-content__text">
                Competing at the state level instilled discipline, composure under pressure, and a team-first mindset — qualities I bring directly into collaborative software development.
              </p>
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  );
}

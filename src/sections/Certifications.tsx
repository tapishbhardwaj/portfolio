import { Award } from 'lucide-react';
import { CERTIFICATIONS } from '../data/certifications';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';

export function Certifications() {
  return (
    <section id="certifications" className="section">
      <div className="container">
        <Reveal>
          <SectionHeading
            index="06"
            eyebrow="Learning"
            title="Verified"
            accentWord="Certifications"
            subtitle="Completed foundational courses across frontend development, artificial intelligence, and data science."
          />
        </Reveal>

        <div className="certs-grid">
          {CERTIFICATIONS.map((cert, idx) => (
            <Reveal key={cert.id} delay={idx * 80}>
              <article className="cert-card" style={{ height: '100%' }}>
                <div className="cert-card__header">
                  <span className="cert-card__icon">
                    <Award size={20} aria-hidden="true" />
                  </span>
                  <span className="cert-card__date">{cert.issuedDate}</span>
                </div>

                <div>
                  <h3 className="cert-card__title">{cert.title}</h3>
                  <p className="cert-card__provider">{cert.provider}</p>
                  {cert.subProvider && (
                    <p className="cert-card__sub">{cert.subProvider}</p>
                  )}
                </div>

                <div className="cert-card__footer">
                  <span className="cert-card__code-label">{cert.credentialLabel}</span>
                  <span className="cert-card__code">{cert.credentialCode}</span>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

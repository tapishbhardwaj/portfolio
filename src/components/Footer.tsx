import { PROFILE } from '../data/profile';
import { SocialLinks } from './SocialLinks';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__identity">
          <a href="#home" className="footer__mark" aria-label="Back to top">
            {PROFILE.monogram}
            <span>.</span>
          </a>
          <div>
            <p className="footer__name">{PROFILE.name}</p>
            <p className="footer__role">{PROFILE.title} · {PROFILE.locationShort}</p>
          </div>
        </div>

        <SocialLinks size="sm" />

        <div className="footer__meta">
          <p>© {year} {PROFILE.name}. All rights reserved.</p>
          <p className="mono" style={{ fontSize: '0.7rem' }}>
            Built with React · TypeScript · Redux Toolkit
          </p>
        </div>
      </div>
    </footer>
  );
}

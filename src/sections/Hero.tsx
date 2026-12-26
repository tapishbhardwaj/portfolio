import { ArrowRight, Download, MapPin } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { Button } from '../components/Button';
import { SocialLinks } from '../components/SocialLinks';
import { TechMarquee } from '../components/TechMarquee';

export function Hero() {
  return (
    <section id="home" className="hero section--first">
      <div className="hero__grid-bg" aria-hidden="true" />

      <div className="container hero__content">
        <div className="hero__left">
          <div className="hero__eyebrow-row hero-anim hero-anim--1">
            <span className="hero__eyebrow">Hello, I&apos;m</span>
            <span className="hero__status-pill">
              <span className="hero__status-dot" aria-hidden="true" />
              Open to Internships
            </span>
          </div>

          <h1 className="hero__name hero-anim hero-anim--2">
            <span className="hero__name-line">{PROFILE.firstName}</span>
            <span className="hero__name-line hero__name-accent">{PROFILE.lastName}</span>
          </h1>

          <div className="hero__role-row hero-anim hero-anim--3">
            <p className="hero__role">
              <span className="hero__role-highlight">Frontend</span> Developer
            </p>
            <span className="hero__location">
              <MapPin size={14} aria-hidden="true" />
              {PROFILE.locationShort}
            </span>
          </div>

          <p className="hero__intro hero-anim hero-anim--4">{PROFILE.heroIntro}</p>

          <div className="hero__cta-row hero-anim hero-anim--5">
            <Button href="#projects" variant="primary">
              View My Projects
              <ArrowRight size={16} aria-hidden="true" />
            </Button>
            <Button
              href={PROFILE.resumeUrl}
              download="Tapish_Bhardwaj_Resume.pdf"
              variant="secondary"
            >
              <Download size={16} aria-hidden="true" />
              Download Resume
            </Button>
          </div>

          <div className="hero__social-row hero-anim hero-anim--6">
            <SocialLinks />
            <a href="#about" className="hero__scroll-indicator" aria-label="Scroll to About section">
              <span className="hero__scroll-mouse" aria-hidden="true">
                <span className="hero__scroll-wheel" />
              </span>
              Scroll
            </a>
          </div>
        </div>

        <div className="hero__right hero-portrait-anim">
          <div className="portrait-frame">
            <div className="portrait-frame__glow" aria-hidden="true" />
            <div className="portrait-frame__orbit" aria-hidden="true" />
            <div className="portrait-frame__card">
              <span className="portrait-frame__corner">BCA · 2027</span>

              {PROFILE.portraitUrl ? (
                <img
                  src={PROFILE.portraitUrl}
                  alt={`Portrait of ${PROFILE.name}`}
                  className="portrait-frame__img"
                />
              ) : (
                <div className="portrait-placeholder" role="img" aria-label="Profile photograph placeholder for Tapish Bhardwaj">
                  <div className="portrait-placeholder__lines" aria-hidden="true" />
                  <div className="portrait-placeholder__emblem" aria-hidden="true">
                    {PROFILE.monogram}
                    <span>.</span>
                  </div>
                  <div className="portrait-placeholder__meta">
                    <span className="portrait-placeholder__label">Portrait Placeholder</span>
                    <span className="portrait-placeholder__hint">
                      {PROFILE.name} · {PROFILE.locationShort}
                    </span>
                  </div>
                </div>
              )}

              <span className="portrait-frame__caption">26.9124° N · 75.7873° E</span>
            </div>
          </div>
        </div>
      </div>

      <TechMarquee />
    </section>
  );
}

import { useEffect, useState } from 'react';
import { ArrowUpRight, Download, Menu, Moon, Sun, X } from 'lucide-react';
import { NAV_ITEMS, PROFILE } from '../data/profile';
import type { SectionId } from '../types/portfolio';
import { useAppDispatch, useAppSelector } from '../redux/hooks';
import { toggleTheme } from '../redux/features/themeSlice';
import { Button } from './Button';
import { SocialLinks } from './SocialLinks';

interface NavbarProps {
  activeSection: SectionId;
  scrolled: boolean;
}

export function Navbar({ activeSection, scrolled }: NavbarProps) {
  const dispatch = useAppDispatch();
  const theme = useAppSelector((state) => state.theme.mode);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [menuOpen]);

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  return (
    <>
      <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
        <div className="navbar__inner">
          <a href="#home" className="navbar__brand" aria-label="Tapish Bhardwaj home">
            <span>
              {PROFILE.monogram}
              <span className="navbar__brand-dot">.</span>
            </span>
          </a>

          <nav className="navbar__pill" aria-label="Primary navigation">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`navbar__link ${isActive ? 'navbar__link--active' : ''}`}
                  aria-current={isActive ? 'true' : undefined}
                >
                  {isActive && <span className="navbar__active-dot" aria-hidden="true" />}
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="navbar__actions">
            <button
              type="button"
              className="theme-toggle"
              onClick={() => dispatch(toggleTheme())}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
              title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            >
              {theme === 'dark' ? (
                <Sun size={17} aria-hidden="true" />
              ) : (
                <Moon size={17} aria-hidden="true" />
              )}
            </button>

            <Button
              href={PROFILE.resumeUrl}
              download="Tapish_Bhardwaj_Resume.pdf"
              variant="secondary"
              size="sm"
              className="navbar__resume-desktop"
            >
              <Download size={14} aria-hidden="true" />
              Resume
            </Button>

            <button
              type="button"
              className="navbar__menu-btn"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile / Tablet Navigation Drawer */}
      <div
        id="mobile-navigation"
        className={`mobile-drawer ${menuOpen ? 'mobile-drawer--open' : ''}`}
        aria-hidden={!menuOpen}
      >
        <div
          className="mobile-drawer__backdrop"
          onClick={() => setMenuOpen(false)}
          aria-hidden="true"
        />
        <aside className="mobile-drawer__panel" aria-label="Mobile navigation">
          <div className="mobile-drawer__header">
            <a href="#home" className="navbar__brand" onClick={handleLinkClick}>
              {PROFILE.monogram}
              <span className="navbar__brand-dot">.</span>
            </a>
            <button
              type="button"
              className="navbar__menu-btn"
              aria-label="Close navigation menu"
              onClick={() => setMenuOpen(false)}
            >
              <X size={18} />
            </button>
          </div>

          <nav className="mobile-drawer__nav">
            {NAV_ITEMS.map((item, index) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`mobile-drawer__link ${isActive ? 'mobile-drawer__link--active' : ''}`}
                  aria-current={isActive ? 'true' : undefined}
                  tabIndex={menuOpen ? 0 : -1}
                  onClick={handleLinkClick}
                >
                  <span>{item.label}</span>
                  <span className="mobile-drawer__index">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </a>
              );
            })}
          </nav>

          <div className="mobile-drawer__footer">
            <Button
              href={PROFILE.resumeUrl}
              download="Tapish_Bhardwaj_Resume.pdf"
              variant="primary"
              fullWidth
              tabIndex={menuOpen ? 0 : -1}
              onClick={handleLinkClick}
            >
              <Download size={16} aria-hidden="true" />
              Download Resume
            </Button>
            <Button
              href="#contact"
              variant="ghost"
              fullWidth
              tabIndex={menuOpen ? 0 : -1}
              onClick={handleLinkClick}
            >
              Get in Touch
              <ArrowUpRight size={15} aria-hidden="true" />
            </Button>
            <SocialLinks size="sm" />
          </div>
        </aside>
      </div>
    </>
  );
}

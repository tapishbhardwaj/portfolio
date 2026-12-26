import { useCallback, useMemo, useRef, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { NAV_ITEMS } from './data/profile';
import { useScrollSpy } from './hooks/useScrollSpy';
import { BackToTop } from './components/BackToTop';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { ProjectModal } from './components/ProjectModal';
import { About } from './sections/About';
import { Achievements } from './sections/Achievements';
import { Certifications } from './sections/Certifications';
import { Contact } from './sections/Contact';
import { Education } from './sections/Education';
import { Experience } from './sections/Experience';
import { Hero } from './sections/Hero';
import { Projects } from './sections/Projects';
import { Skills } from './sections/Skills';

export default function App() {
  const sectionIds = useMemo(() => NAV_ITEMS.map((item) => item.id), []);
  const { activeSection, scrolled, progress } = useScrollSpy(sectionIds);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const timerRef = useRef<number | null>(null);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 2600);
  }, []);

  return (
    <>
      <Navbar activeSection={activeSection} scrolled={scrolled} />

      <main id="main-content">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Education />
        <Certifications />
        <Achievements />
        <Contact onNotify={showToast} />
      </main>

      <Footer />
      <BackToTop progress={progress} />
      <ProjectModal />

      {toastMessage && (
        <div className="toast" role="status" aria-live="polite">
          <CheckCircle2 size={16} aria-hidden="true" />
          <span>{toastMessage}</span>
        </div>
      )}
    </>
  );
}

import { useCallback, useEffect, useRef, useState } from 'react';
import { ThemeProvider } from './contexts/ThemeProvider';
import { LanguageProvider } from './contexts/LanguageProvider';
import Header from './components/Header';
import Hero from './components/Hero';
import Projects from './components/Projects';
import About from './components/About';
import OpenSource from './components/OpenSource';
import BackToTop from './components/BackToTop';
import Contact from './components/Contact';
import Support from './components/Support';
import Footer from './components/Footer';
import CvDialog from './components/CvDialog';
import { prefersReducedMotion, trackTransientAnimation } from './utils/motion';

function App() {
  const [cvOpen, setCvOpen] = useState(false);
  const cvTriggerRef = useRef<HTMLElement | null>(null);

  const handleOpenCv = useCallback((trigger: HTMLElement | null) => {
    cvTriggerRef.current = trigger;
    setCvOpen(true);
  }, []);

  const handleCloseCv = useCallback(() => {
    setCvOpen(false);
  }, []);
  useEffect(() => {
    const abortCtrl = new AbortController();
    const { signal } = abortCtrl;
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let reducedMotion = motionQuery.matches;
    const transientAnims = new Set<Animation>();
    const observers: IntersectionObserver[] = [];

    if ('IntersectionObserver' in window) {
      const revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            if (!reducedMotion && typeof entry.target.animate === 'function') {
              trackTransientAnimation(
                entry.target.animate(
                  [
                    { opacity: 0.68, transform: 'translateY(10px)' },
                    { opacity: 1, transform: 'translateY(0px)' },
                  ],
                  { duration: 300, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }
                ),
                transientAnims
              );
            }
            revealObserver.unobserve(entry.target);
          });
        },
        { threshold: 0.08 }
      );

      ['work', 'about', 'open-source', 'contact', 'support'].forEach((id) => {
        const el = document.getElementById(id);
        if (el) revealObserver.observe(el);
      });
      observers.push(revealObserver);
    }

    document.addEventListener(
      'focusin',
      (e) => {
        if (reducedMotion || prefersReducedMotion()) return;
        const target = e.target;
        if (!(target instanceof HTMLElement)) return;
        if (!target.matches('a, button')) return;
        if (typeof target.animate !== 'function') return;

        trackTransientAnimation(
          target.animate(
            [
              { transform: 'translateY(0px)' },
              { transform: 'translateY(-2px)' },
              { transform: 'translateY(0px)' },
            ],
            { duration: 140, easing: 'ease-out' }
          ),
          transientAnims
        );
      },
      { signal }
    );

    motionQuery.addEventListener(
      'change',
      (e) => {
        reducedMotion = e.matches;
        if (reducedMotion) {
          transientAnims.forEach((a) => {
            try {
              a.cancel();
            } catch {
              // Ignore finished animations
            }
          });
          transientAnims.clear();
        }
      },
      { signal }
    );

    return () => {
      abortCtrl.abort();
      observers.forEach((obs) => obs.disconnect());
      observers.length = 0;
      transientAnims.forEach((a) => {
        try {
          a.cancel();
        } catch {
          // Ignore finished animations
        }
      });
      transientAnims.clear();
    };
  }, []);

  return (
    <ThemeProvider>
      <LanguageProvider>
      <Header onOpenCv={handleOpenCv} />
      <main id="main-content" tabIndex={-1}>
        <Hero onOpenCv={handleOpenCv} />
        <Projects />
        <About />
        <OpenSource />
        <Contact onOpenCv={handleOpenCv} />
        <Support />
      </main>
      <Footer />
      <BackToTop />
      <CvDialog open={cvOpen} onClose={handleCloseCv} triggerRef={cvTriggerRef} />
      </LanguageProvider>
    </ThemeProvider>
  );
}

export default App;

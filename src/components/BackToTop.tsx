import React, { useEffect, useState } from 'react';
import { navigateToSection, prefersReducedMotion } from '../utils/motion';
import { useLanguage } from '../contexts/useLanguage';

const BackToTop: React.FC = () => {
  const { t } = useLanguage();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const hero = document.getElementById('hero');
    if (!hero || !('IntersectionObserver' in window)) {
      const onScroll = () => setVisible(window.scrollY > 600);
      onScroll();
      window.addEventListener('scroll', onScroll, { passive: true });
      return () => window.removeEventListener('scroll', onScroll);
    }
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        setVisible(!!entry && !entry.isIntersecting && window.scrollY > 80);
      },
      { threshold: 0 }
    );
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      className="back-to-top"
      id="back-to-top"
      aria-label={t.backTop}
      onClick={() => navigateToSection('#hero', prefersReducedMotion())}
    >
      <span aria-hidden="true">&uarr;</span> {t.backTopShort}
    </button>
  );
};

export default BackToTop;

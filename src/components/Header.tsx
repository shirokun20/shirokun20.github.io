import React, { useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import ThemeToggle from './ThemeToggle';
import { navigateToSection, prefersReducedMotion, trackTransientAnimation } from '../utils/motion';

interface HeaderProps {
  onOpenCv: (trigger: HTMLElement | null) => void;
}

const NAV_ITEMS = [
  { href: '#work', label: 'Work' },
  { href: '#about', label: 'About' },
  { href: '#open-source', label: 'Open Source' },
  { href: '#contact', label: 'Contact' },
] as const;

const NAV_HREFS = new Set<string>(NAV_ITEMS.map((item) => item.href));

const Header: React.FC<HeaderProps> = ({ onOpenCv }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const mobileMenuBtnRef = useRef<HTMLButtonElement>(null);
  const mobileNavRef = useRef<HTMLElement>(null);
  const transientAnimsRef = useRef<Set<Animation>>(new Set());

  useEffect(() => {
    const abortCtrl = new AbortController();
    const { signal } = abortCtrl;
    const transientAnims = transientAnimsRef.current;

    document.addEventListener(
      'keydown',
      (e) => {
        if (e.key === 'Escape' && mobileMenuOpen) {
          setMobileMenuOpen(false);
          mobileMenuBtnRef.current?.focus();
        }
      },
      { signal }
    );

    return () => {
      abortCtrl.abort();
      transientAnims.forEach((a) => {
        try {
          a.cancel();
        } catch {
          // Ignore finished animations
        }
      });
      transientAnims.clear();
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    const abortCtrl = new AbortController();
    const { signal } = abortCtrl;

    // Deep links: landing directly on a section hash must honor the sticky
    // header offset, so route them through the same navigation helper.
    if (typeof window.location.hash === 'string' && NAV_HREFS.has(window.location.hash)) {
      const hash = window.location.hash;
      requestAnimationFrame(() => {
        if (window.location.hash === hash) {
          navigateToSection(hash, true);
        }
      });
    }

    const onHashChange = () => {
      const hash = window.location.hash;
      if (NAV_HREFS.has(hash)) {
        navigateToSection(hash, prefersReducedMotion());
      }
    };
    window.addEventListener('hashchange', onHashChange, { signal });

    // Scroll-spy: mark the section currently crossing the viewport band so
    // keyboard, mouse and touch users all see the same active nav item.
    const spyTargets = NAV_ITEMS.map((item) =>
      document.getElementById(item.href.slice(1))
    ).filter((el): el is HTMLElement => el !== null);
    if ('IntersectionObserver' in window && spyTargets.length > 0) {
      const spy = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveSection(`#${entry.target.id}`);
            }
          });
        },
        { rootMargin: '-40% 0px -55% 0px', threshold: 0 }
      );
      spyTargets.forEach((target) => spy.observe(target));
      return () => {
        abortCtrl.abort();
        spy.disconnect();
      };
    }

    return () => {
      abortCtrl.abort();
    };
  }, []);

  const handleToggleMenu = () => {
    const nextOpen = !mobileMenuOpen;
    setMobileMenuOpen(nextOpen);

    if (
      nextOpen &&
      !prefersReducedMotion() &&
      mobileNavRef.current &&
      typeof mobileNavRef.current.animate === 'function'
    ) {
      requestAnimationFrame(() => {
        if (!mobileNavRef.current) return;
        trackTransientAnimation(
          mobileNavRef.current.animate(
            [
              { opacity: 0, transform: 'translateY(-6px)' },
              { opacity: 1, transform: 'translateY(0px)' },
            ],
            { duration: 180, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }
          ),
          transientAnimsRef.current
        );
      });
    }
  };

  const handleSectionLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
    closeDrawer = false
  ) => {
    e.preventDefault();
    if (closeDrawer) {
      transientAnimsRef.current.forEach((a) => {
        try {
          a.cancel();
        } catch {
          // Ignore finished animations
        }
      });
      transientAnimsRef.current.clear();
      flushSync(() => {
        setMobileMenuOpen(false);
      });
    }
    navigateToSection(href, prefersReducedMotion(), transientAnimsRef.current);
  };

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>

      <header className="site-header">
        <div className="container header-inner">
          <a
            className="brand-link"
            href="#hero"
            aria-label="Shirokun home"
            onClick={(e) => handleSectionLinkClick(e, '#hero')}
          >
            <svg
              className="brand-sprite"
              viewBox="0 0 16 16"
              aria-hidden="true"
              shapeRendering="crispEdges"
            >
              <rect x="2" y="1" width="12" height="14" fill="var(--border-strong)" />
              <rect x="3" y="2" width="10" height="12" fill="var(--surface)" />
              <rect x="4" y="3" width="8" height="3" fill="var(--ink)" />
              <rect x="4" y="6" width="8" height="4" fill="#f3c7a2" />
              <rect x="5" y="7" width="2" height="2" fill="var(--ink)" />
              <rect x="9" y="7" width="2" height="2" fill="var(--ink)" />
              <rect x="3" y="10" width="10" height="4" fill="var(--accent)" />
              <rect x="6" y="11" width="4" height="3" fill="var(--teal)" />
            </svg>
            <span className="brand-name">Shirokun</span>
          </a>

          <nav className="nav-desktop" aria-label="Primary navigation">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                className="nav-link"
                href={item.href}
                data-nav={item.href.slice(1)}
                aria-current={activeSection === item.href ? 'true' : undefined}
                onClick={(e) => handleSectionLinkClick(e, item.href)}
              >
                {item.label}
              </a>
            ))}
            <ThemeToggle />
            <button
              type="button"
              className="nav-cv"
              id="header-cv-btn"
              onClick={(e) => onOpenCv(e.currentTarget)}
            >
              CV
            </button>
          </nav>

          <div className="nav-mobile-actions">
            <ThemeToggle />
            <button
              type="button"
              className="nav-cv"
              id="mobile-header-cv-btn"
              onClick={(e) => onOpenCv(e.currentTarget)}
            >
              CV
            </button>
            <button
              ref={mobileMenuBtnRef}
              type="button"
              className="menu-toggle"
              id="mobile-menu-btn"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav"
              onClick={handleToggleMenu}
            >
              {mobileMenuOpen ? 'Close' : 'Menu'}
            </button>
          </div>
        </div>

        <nav
          ref={mobileNavRef}
          className={`mobile-drawer${mobileMenuOpen ? ' is-open' : ''}`}
          id="mobile-nav"
          aria-label="Mobile navigation"
        >
          <ul className="mobile-nav-list">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  data-nav={item.href.slice(1)}
                  aria-current={activeSection === item.href ? 'true' : undefined}
                  onClick={(e) => handleSectionLinkClick(e, item.href, true)}
                >
                  {item.label} <span aria-hidden="true">-&gt;</span>
                </a>
              </li>
            ))}
            <li>
              <button
                type="button"
                className="mobile-drawer-cv-btn"
                id="mobile-drawer-cv-btn"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenCv(mobileMenuBtnRef.current);
                }}
              >
                View CV <span>CV</span>
              </button>
            </li>
          </ul>
        </nav>
      </header>
    </>
  );
};

export default Header;

/**
 * Shared reduced-motion and accessible hash-section navigation helpers.
 */

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function trackTransientAnimation(
  anim: Animation | null | undefined,
  registry: Set<Animation>
): Animation | null {
  if (!anim) return null;
  registry.add(anim);
  anim.finished
    .catch(() => {})
    .finally(() => {
      registry.delete(anim);
    });
  return anim;
}

export function navigateToSection(
  selector: string,
  reducedMotion: boolean,
  transientRegistry?: Set<Animation>
): void {
  const target = document.querySelector<HTMLElement>(selector);
  if (!target) return;

  if (typeof window.history?.pushState === 'function' && window.location.hash !== selector) {
    window.history.pushState(null, '', selector);
  }

  const header = document.querySelector<HTMLElement>('.site-header');
  const headerHeight = header ? Math.ceil(header.getBoundingClientRect().height) : 66;
  const scrollOffset = Math.max(66, headerHeight);
  const targetTop =
    selector === '#hero'
      ? 0
      : Math.max(
          0,
          Math.round(window.scrollY + target.getBoundingClientRect().top - scrollOffset)
        );

  window.scrollTo({
    top: targetTop,
    behavior: reducedMotion ? 'auto' : 'smooth',
  });

  const focusTarget = target.querySelector<HTMLElement>('h1, h2') ?? target;
  if (!focusTarget.hasAttribute('tabindex')) {
    focusTarget.setAttribute('tabindex', '-1');
  }
  focusTarget.focus({ preventScroll: true });

  if (!reducedMotion && typeof target.animate === 'function') {
    const anim = target.animate(
      [
        { opacity: 0.78, transform: 'translateY(8px)' },
        { opacity: 1, transform: 'translateY(0px)' },
      ],
      { duration: 280, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }
    );
    if (transientRegistry) {
      trackTransientAnimation(anim, transientRegistry);
    }
  }
}

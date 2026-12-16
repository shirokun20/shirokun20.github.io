import React, { useEffect, useRef } from 'react';
import Clouds from './Clouds';
import PixelArt from './PixelArt';
import { useLanguage } from '../contexts/useLanguage';
import { navigateToSection, trackTransientAnimation } from '../utils/motion';

const CLOUD_SPECS = [
  { selector: '.pixel-cloud--far-1', dx: 76, duration: 18000 },
  { selector: '.pixel-cloud--far-2', dx: -68, duration: 20000 },
  { selector: '.pixel-cloud--mid-1', dx: 112, duration: 13500 },
  { selector: '.pixel-cloud--mid-2', dx: -104, duration: 15000 },
  { selector: '.pixel-cloud--near-1', dx: 140, duration: 11000 },
] as const;

interface HeroProps {
  onOpenCv: (trigger: HTMLElement | null) => void;
}

const Hero: React.FC<HeroProps> = ({ onOpenCv }) => {
  const { t } = useLanguage();
  const heroRef = useRef<HTMLElement>(null);
  const dioramaRef = useRef<HTMLDivElement>(null);
  const workCtaRef = useRef<HTMLAnchorElement>(null);
  const burstLayerRef = useRef<SVGSVGElement>(null);

  const reducedMotionRef = useRef(false);
  const activeVfxAnimsRef = useRef<Set<Animation>>(new Set());
  const transientAnimsRef = useRef<Set<Animation>>(new Set());

  const cancelActiveVfx = () => {
    activeVfxAnimsRef.current.forEach((anim) => {
      try {
        anim.cancel();
      } catch {
        // Ignore finished/detached animations
      }
    });
    activeVfxAnimsRef.current.clear();
  };

  const triggerSakugaImpact = () => {
    const workCta = workCtaRef.current;
    const burstLayer = burstLayerRef.current;
    if (reducedMotionRef.current || !workCta || !burstLayer) return;

    cancelActiveVfx();

    if (typeof workCta.animate === 'function') {
      const btnAnim = workCta.animate(
        [
          { transform: 'scale(1, 1)' },
          { transform: 'scale(1.08, 0.86)', offset: 0.18 },
          { transform: 'scale(0.96, 1.06)', offset: 0.56 },
          { transform: 'scale(1, 1)', offset: 1 },
        ],
        {
          duration: 280,
          easing: 'ease-out',
        }
      );
      activeVfxAnimsRef.current.add(btnAnim);
      btnAnim.finished
        .catch(() => {})
        .finally(() => activeVfxAnimsRef.current.delete(btnAnim));
    }

    const particles = Array.from(
      burstLayer.querySelectorAll<SVGElement>('.sakuga-particle')
    ).slice(0, 8);

    particles.forEach((el, idx) => {
      if (typeof el.animate !== 'function') return;
      const tx = Number(el.dataset.tx || 0);
      const ty = Number(el.dataset.ty || 0);
      const isShard = el.dataset.vfx === 'shard';
      const rot = isShard ? (idx % 2 === 0 ? 45 : -45) : 0;

      const anim = el.animate(
        [
          {
            opacity: 1,
            transform: 'translate(0px, 0px) scale(0.65) rotate(0deg)',
            easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
          },
          {
            opacity: 1,
            transform: `translate(${Math.round(tx * 0.72)}px, ${Math.round(
              ty * 0.72
            )}px) scale(1.12) rotate(${Math.round(rot * 0.55)}deg)`,
            offset: 0.5,
            easing: 'ease-out',
          },
          {
            opacity: 0,
            transform: `translate(${tx}px, ${ty}px) scale(0.4) rotate(${rot}deg)`,
            offset: 1,
          },
        ],
        {
          duration: isShard ? 320 : 280,
          easing: 'linear',
        }
      );
      activeVfxAnimsRef.current.add(anim);
      anim.finished
        .catch(() => {})
        .finally(() => activeVfxAnimsRef.current.delete(anim));
    });
  };

  useEffect(() => {
    const heroEl = heroRef.current;
    if (!heroEl) return;

    const abortCtrl = new AbortController();
    const { signal } = abortCtrl;
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const finePointerQuery = window.matchMedia('(pointer: fine)');

    reducedMotionRef.current = motionQuery.matches;
    let heroVisible = true;
    let destroyed = false;

    const ambientAnimations = new Set<Animation>();
    const transientAnims = transientAnimsRef.current;
    const activeVfxAnims = activeVfxAnimsRef.current;
    const parallaxLayers = Array.from(heroEl.querySelectorAll<HTMLElement>('[data-parallax]'));
    const observers: IntersectionObserver[] = [];

    const resetParallax = () => {
      parallaxLayers.forEach((layer) => {
        layer.style.transform = '';
      });
      if (dioramaRef.current) {
        dioramaRef.current.style.transform = '';
      }
    };

    const startAmbientLoops = () => {
      if (ambientAnimations.size > 0 || reducedMotionRef.current || destroyed) return;

      CLOUD_SPECS.forEach(({ selector, dx, duration }) => {
        const el = heroEl.querySelector(selector);
        if (!el || typeof el.animate !== 'function') return;
        ambientAnimations.add(
          el.animate(
            [
              { transform: 'translateX(0px)' },
              { transform: `translateX(${dx}px)` },
              { transform: 'translateX(0px)' },
            ],
            {
              duration,
              iterations: Infinity,
              easing: 'linear',
            }
          )
        );
      });

      const beacon = heroEl.querySelector('.beacon-pulse');
      if (beacon && typeof beacon.animate === 'function') {
        ambientAnimations.add(
          beacon.animate([{ opacity: 1 }, { opacity: 0.3 }, { opacity: 1 }], {
            duration: 2400,
            iterations: Infinity,
            easing: 'steps(2, end)',
          })
        );
      }

      heroEl.querySelectorAll('.spark-float, .sky-spark').forEach((spark, idx) => {
        if (typeof spark.animate !== 'function') return;
        ambientAnimations.add(
          spark.animate(
            [
              { opacity: 0.35, transform: 'translateY(0px)' },
              { opacity: 0.95, transform: 'translateY(-4px)' },
              { opacity: 0.35, transform: 'translateY(0px)' },
            ],
            {
              duration: 2800 + idx * 450,
              iterations: Infinity,
              easing: 'steps(3, end)',
            }
          )
        );
      });
    };

    const syncAmbientPlayback = () => {
      const shouldRun = !reducedMotionRef.current && heroVisible && !document.hidden && !destroyed;
      if (shouldRun && ambientAnimations.size === 0) {
        startAmbientLoops();
      }
      ambientAnimations.forEach((anim) => {
        try {
          if (shouldRun) {
            if (anim.playState !== 'running') anim.play();
          } else if (anim.playState === 'running') {
            anim.pause();
          }
        } catch {
          // Ignore detached animations
        }
      });
    };

    if (!reducedMotionRef.current) {
      heroEl.querySelectorAll('[data-entrance]').forEach((el, idx) => {
        if (typeof el.animate !== 'function') return;
        trackTransientAnimation(
          el.animate(
            [
              { opacity: 0.92, transform: 'translateY(8px)' },
              { opacity: 1, transform: 'translateY(0px)' },
            ],
            {
              duration: 340,
              delay: idx * 45,
              easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
            }
          ),
          transientAnims
        );
      });
    }

    if ('IntersectionObserver' in window) {
      const heroObserver = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          if (!entry) return;
          heroVisible = entry.isIntersecting;
          syncAmbientPlayback();
        },
        { threshold: 0.05 }
      );
      heroObserver.observe(heroEl);
      observers.push(heroObserver);
    }

    document.addEventListener('visibilitychange', syncAmbientPlayback, { signal });

    if (finePointerQuery.matches) {
      heroEl.addEventListener(
        'pointermove',
        (e) => {
          if (reducedMotionRef.current || !heroVisible || destroyed) return;
          const rect = heroEl.getBoundingClientRect();
          if (rect.width === 0 || rect.height === 0) return;
          const nx = (e.clientX - rect.left) / rect.width - 0.5;
          const ny = (e.clientY - rect.top) / rect.height - 0.5;

          parallaxLayers.forEach((layer) => {
            const depth = Number(layer.dataset.parallax || 0.5);
            const tx = Math.round(nx * 14 * depth);
            const ty = Math.round(ny * 8 * depth);
            layer.style.transform = `translate3d(${tx}px, ${ty}px, 0)`;
          });

          if (dioramaRef.current) {
            const dx = Math.round(nx * -8);
            const dy = Math.round(ny * -5);
            dioramaRef.current.style.transform = `translate3d(${dx}px, ${dy}px, 0)`;
          }
        },
        { signal, passive: true }
      );

      heroEl.addEventListener('pointerleave', resetParallax, { signal, passive: true });
    }

    const handleReducedMotionChange = (e: MediaQueryListEvent) => {
      reducedMotionRef.current = e.matches;
      if (e.matches) {
        activeVfxAnims.forEach((a) => {
          try {
            a.cancel();
          } catch {
            // Ignore finished animations
          }
        });
        activeVfxAnims.clear();
        transientAnims.forEach((a) => {
          try {
            a.cancel();
          } catch {
            // Ignore finished animations
          }
        });
        transientAnims.clear();
        ambientAnimations.forEach((a) => {
          try {
            a.cancel();
          } catch {
            // Ignore finished animations
          }
        });
        ambientAnimations.clear();
        resetParallax();
      } else {
        syncAmbientPlayback();
      }
    };

    motionQuery.addEventListener('change', handleReducedMotionChange, { signal });

    syncAmbientPlayback();

    return () => {
      destroyed = true;
      abortCtrl.abort();
      observers.forEach((obs) => obs.disconnect());
      observers.length = 0;
      activeVfxAnims.forEach((a) => {
        try {
          a.cancel();
        } catch {
          // Ignore finished animations
        }
      });
      activeVfxAnims.clear();
      ambientAnimations.forEach((a) => {
        try {
          a.cancel();
        } catch {
          // Ignore finished animations
        }
      });
      ambientAnimations.clear();
      transientAnims.forEach((a) => {
        try {
          a.cancel();
        } catch {
          // Ignore finished animations
        }
      });
      transientAnims.clear();
      resetParallax();
    };
  }, []);

  const handleWorkCtaActivate = (
    e: React.MouseEvent<HTMLAnchorElement> | React.KeyboardEvent<HTMLAnchorElement>
  ) => {
    e.preventDefault();
    triggerSakugaImpact();
    navigateToSection('#work', reducedMotionRef.current, transientAnimsRef.current);
  };

  const handleProofActivate = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    navigateToSection('#kuron-mobile', reducedMotionRef.current, transientAnimsRef.current);
  };

  return (
    <section className="hero" id="hero" ref={heroRef} aria-labelledby="hero-heading">
      <Clouds />

      <div className="container hero-content">
        <div className="hero-grid">
          <div className="hero-copy">
            <p className="hero-eyebrow" data-entrance>
              {t.heroEyebrow}
            </p>
            <h1 className="hero-title" id="hero-heading" tabIndex={-1} data-entrance>
              Muhammad Khoirul Anam <span className="hero-alias">/ Shirokun</span>
            </h1>
            <p className="hero-role" data-entrance>
              {t.heroRole}
            </p>
            <p className="hero-summary" data-entrance>
              {t.heroSummary}
            </p>
            <div className="hero-actions" data-entrance>
              <span className="sakuga-btn-wrap" id="sakuga-work-wrap">
                <svg
                  ref={burstLayerRef}
                  className="sakuga-burst-layer"
                  id="sakuga-burst-layer"
                  viewBox="0 0 220 98"
                  aria-hidden="true"
                >
                  {/* 4 corner impact ticks */}
                  <line
                    className="sakuga-particle"
                    data-vfx="tick"
                    data-tx="-16"
                    data-ty="-14"
                    x1="30"
                    y1="24"
                    x2="18"
                    y2="12"
                    stroke="var(--border-strong)"
                    strokeWidth="3"
                    strokeLinecap="square"
                  />
                  <line
                    className="sakuga-particle"
                    data-vfx="tick"
                    data-tx="12"
                    data-ty="-14"
                    x1="186"
                    y1="24"
                    x2="196"
                    y2="14"
                    stroke="var(--accent)"
                    strokeWidth="3"
                    strokeLinecap="square"
                  />
                  <line
                    className="sakuga-particle"
                    data-vfx="tick"
                    data-tx="-16"
                    data-ty="14"
                    x1="32"
                    y1="74"
                    x2="20"
                    y2="84"
                    stroke="var(--teal)"
                    strokeWidth="3"
                    strokeLinecap="square"
                  />
                  <line
                    className="sakuga-particle"
                    data-vfx="tick"
                    data-tx="12"
                    data-ty="14"
                    x1="188"
                    y1="74"
                    x2="198"
                    y2="84"
                    stroke="var(--border-strong)"
                    strokeWidth="3"
                    strokeLinecap="square"
                  />
                  {/* 4 geometric shards (8 particles total) */}
                  <polygon
                    className="sakuga-particle"
                    data-vfx="shard"
                    data-tx="-24"
                    data-ty="-2"
                    points="20,46 12,42 12,50"
                    fill="var(--gold)"
                    stroke="var(--border-strong)"
                    strokeWidth="1.5"
                  />
                  <polygon
                    className="sakuga-particle"
                    data-vfx="shard"
                    data-tx="14"
                    data-ty="-2"
                    points="196,48 204,43 204,53"
                    fill="var(--accent)"
                    stroke="var(--border-strong)"
                    strokeWidth="1.5"
                  />
                  <rect
                    className="sakuga-particle"
                    data-vfx="shard"
                    data-tx="-4"
                    data-ty="-20"
                    x="104"
                    y="16"
                    width="7"
                    height="7"
                    fill="var(--gold)"
                    stroke="var(--border-strong)"
                    strokeWidth="1.5"
                  />
                  <rect
                    className="sakuga-particle"
                    data-vfx="shard"
                    data-tx="6"
                    data-ty="20"
                    x="110"
                    y="76"
                    width="7"
                    height="7"
                    fill="var(--teal)"
                    stroke="var(--border-strong)"
                    strokeWidth="1.5"
                  />
                </svg>
                <a
                  ref={workCtaRef}
                  className="btn-primary"
                  id="hero-work-cta"
                  href="#work"
                  onClick={handleWorkCtaActivate}
                  onKeyDown={(e) => {
                    if (e.key === ' ' || e.key === 'Enter') {
                      handleWorkCtaActivate(e);
                    }
                  }}
                >
                  <span>{t.heroViewWork}</span>
                  <span aria-hidden="true">-&gt;</span>
                </a>
              </span>

              <button
                type="button"
                className="btn-secondary"
                id="hero-cv-btn"
                onClick={(e) => onOpenCv(e.currentTarget)}
              >
                <span>{t.viewCv}</span>
              </button>
            </div>
            <p className="hero-proof" data-entrance>
              <a href="#kuron-mobile" onClick={handleProofActivate}>
                {t.heroProof}
              </a>
            </p>
          </div>

          <div className="hero-diorama" id="hero-diorama" ref={dioramaRef} data-entrance>
            <PixelArt />
          </div>
        </div>
      </div>

      <div className="hero-horizon" id="hero-horizon" aria-hidden="true">
        <svg viewBox="0 0 360 12" preserveAspectRatio="none" shapeRendering="crispEdges">
          <rect x="0" y="4" width="360" height="8" fill="var(--turf)" />
          <rect x="0" y="4" width="360" height="2" fill="var(--turf-dark)" />
          <rect x="24" y="2" width="28" height="2" fill="var(--turf)" />
          <rect x="112" y="1" width="44" height="3" fill="var(--turf)" />
          <rect x="236" y="2" width="36" height="2" fill="var(--turf)" />
          <rect x="308" y="2" width="24" height="2" fill="var(--turf)" />
        </svg>
      </div>
    </section>
  );
};

export default Hero;

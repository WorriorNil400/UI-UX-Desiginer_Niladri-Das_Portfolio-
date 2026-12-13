import { useEffect } from 'react';

/**
 * Lightweight GPU-friendly 3D scroll engine.
 * Tracks elements with [data-scroll-3d] via IntersectionObserver + single rAF loop,
 * updating CSS variables (--scroll-p in [-1, 1], --scroll-abs in [0, 1]) without React re-renders.
 */
export function useScroll3D(enabled = true) {
  useEffect(() => {
    if (!enabled) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const nodes = Array.from(document.querySelectorAll('[data-scroll-3d]'));
    if (nodes.length === 0) return;

    if (prefersReduced) {
      nodes.forEach((el) => {
        el.style.setProperty('--scroll-p', '0');
        el.style.setProperty('--scroll-abs', '0');
        el.classList.add('is-inview');
      });
      return;
    }

    const visibleSet = new Set();
    let rafId = null;

    const updateTransforms = () => {
      rafId = null;
      const vh = window.innerHeight || 900;
      const midY = vh * 0.5;

      // Batch DOM reads before writes to prevent layout thrashing
      const measurements = [];
      visibleSet.forEach((el) => {
        const rect = el.getBoundingClientRect();
        const elCenter = rect.top + rect.height * 0.5;
        const normalized = Math.max(-1, Math.min(1, (elCenter - midY) / (vh * 0.65)));
        measurements.push([el, normalized]);
      });

      for (let i = 0; i < measurements.length; i++) {
        const [el, p] = measurements[i];
        el.style.setProperty('--scroll-p', p.toFixed(4));
        el.style.setProperty('--scroll-abs', Math.abs(p).toFixed(4));
      }
    };

    const scheduleUpdate = () => {
      if (rafId === null && visibleSet.size > 0) {
        rafId = requestAnimationFrame(updateTransforms);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            visibleSet.add(entry.target);
            entry.target.classList.add('is-inview');
          } else {
            visibleSet.delete(entry.target);
          }
        });
        scheduleUpdate();
      },
      { rootMargin: '120px 0px 120px 0px', threshold: 0 }
    );

    nodes.forEach((el) => observer.observe(el));

    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });

    // Initial pass
    nodes.forEach((el) => visibleSet.add(el));
    updateTransforms();

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
    };
  }, [enabled]);
}

import Lenis from 'lenis';
import { gsap, ScrollTrigger, setupGsap, prefersReducedMotion } from './motion';

let lenis: Lenis | null = null;
let started = false;

export function getLenis() {
  return lenis;
}

/** Smooth-scroll to a target; falls back to native when Lenis is off. */
export function scrollToTarget(target: string | number | HTMLElement, offset = 0) {
  if (lenis) {
    lenis.scrollTo(target, { offset, duration: 1.1 });
  } else if (typeof target === 'number') {
    window.scrollTo(0, target + offset);
  } else {
    const el = typeof target === 'string' ? document.querySelector(target) : target;
    el?.scrollIntoView();
  }
}

/**
 * Creates the Lenis instance once per session and keeps it alive across
 * Astro view transitions. No-op when reduced motion is preferred.
 */
export function initSmoothScroll() {
  if (started) return;
  started = true;
  setupGsap();

  if (prefersReducedMotion()) return;

  lenis = new Lenis({
    duration: 1.1,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  });

  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => {
    lenis?.raf(time * 1000);
  });
  gsap.ticker.lagSmoothing(0);

  // Reset scroll memory ScrollTrigger keeps between soft navigations.
  document.addEventListener('astro:after-swap', () => {
    lenis?.scrollTo(0, { immediate: true });
  });
}

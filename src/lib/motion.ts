import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CustomEase } from 'gsap/CustomEase';

let registered = false;

/** Register plugins + shared eases exactly once. */
export function setupGsap() {
  if (registered) return;
  registered = true;
  gsap.registerPlugin(ScrollTrigger, CustomEase);
  // Weighted editorial ease used across the site.
  CustomEase.create('main', '0.16, 1, 0.3, 1');
  gsap.defaults({ ease: 'main', duration: 1 });
}

export const STAGGER = 0.05;

export const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export const isFinePointer = () => window.matchMedia('(pointer: fine)').matches;

export const isDesktop = () => window.matchMedia('(min-width: 1024px)').matches;

type Cleanup = (() => void) | void;

/**
 * Lifecycle helper for Astro view transitions: runs `setup` for every element
 * matching `selector` on each `astro:page-load`, and runs the returned cleanup
 * on `astro:before-swap`. Safe for pages where the element doesn't exist.
 */
export function component(selector: string, setup: (el: HTMLElement) => Cleanup) {
  let cleanups: (() => void)[] = [];

  const init = () => {
    setupGsap();
    document.querySelectorAll<HTMLElement>(selector).forEach((el) => {
      const cleanup = setup(el);
      if (cleanup) cleanups.push(cleanup);
    });
  };

  document.addEventListener('astro:page-load', init);
  document.addEventListener('astro:before-swap', () => {
    cleanups.forEach((fn) => fn());
    cleanups = [];
  });
}

export { gsap, ScrollTrigger };

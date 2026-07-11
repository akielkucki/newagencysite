import { gsap, ScrollTrigger, component, prefersReducedMotion, isFinePointer } from './motion';
import { scrollToTarget } from './scroll';

/**
 * Global, delegated interactions shared by every page:
 * masked reveals, fades, magnetic buttons, smooth anchor scrolling.
 * Called once from the base layout.
 */
export function initInteractions() {
  // Masked text/content reveals: .reveal-mask > .reveal-inner
  component('.reveal-mask', (mask) => {
    const inner = mask.querySelector<HTMLElement>('.reveal-inner');
    if (!inner || prefersReducedMotion()) return;
    const tween = gsap.to(inner, {
      y: 0,
      duration: 1.1,
      ease: 'main',
      delay: Number(mask.dataset.delay ?? 0),
      scrollTrigger: { trigger: mask, start: 'top 88%', once: true },
    });
    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  });

  // Simple fades: [data-fade]
  component('[data-fade]', (el) => {
    if (prefersReducedMotion()) {
      el.style.opacity = '1';
      return;
    }
    const tween = gsap.to(el, {
      opacity: 1,
      y: 0,
      duration: 0.9,
      ease: 'main',
      delay: Number(el.dataset.delay ?? 0),
      scrollTrigger: { trigger: el, start: 'top 92%', once: true },
    });
    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  });

  // Gentle scroll parallax: [data-parallax="24"] → moves ±24px while in view
  component('[data-parallax]', (el) => {
    if (prefersReducedMotion()) return;
    const range = Math.min(40, Number(el.dataset.parallax ?? 24));
    const tween = gsap.fromTo(
      el,
      { y: range },
      {
        y: -range,
        ease: 'none',
        scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: 0.6 },
      },
    );
    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  });

  // Magnetic buttons, fine pointers only, max ~8px displacement.
  component('[data-magnetic]', (el) => {
    if (!isFinePointer() || prefersReducedMotion()) return;
    const xTo = gsap.quickTo(el, 'x', { duration: 0.4, ease: 'power3.out' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.4, ease: 'power3.out' });
    const onMove = (e: MouseEvent) => {
      const r = el.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      xTo(gsap.utils.clamp(-8, 8, dx * 0.25));
      yTo(gsap.utils.clamp(-8, 8, dy * 0.25));
    };
    const onLeave = () => {
      xTo(0);
      yTo(0);
    };
    el.addEventListener('mousemove', onMove);
    el.addEventListener('mouseleave', onLeave);
    return () => {
      el.removeEventListener('mousemove', onMove);
      el.removeEventListener('mouseleave', onLeave);
    };
  });

  // Same-page anchor links routed through Lenis.
  component('a[href^="/#"], a[href^="#"]', (el) => {
    const anchor = el as HTMLAnchorElement;
    const onClick = (e: MouseEvent) => {
      const hash = anchor.hash;
      if (!hash || window.location.pathname !== '/') return;
      const target = document.querySelector<HTMLElement>(hash);
      if (!target) return;
      e.preventDefault();
      history.pushState(null, '', hash);
      scrollToTarget(target);
    };
    anchor.addEventListener('click', onClick);
    return () => anchor.removeEventListener('click', onClick);
  });

  // Refresh trigger positions once everything above has initialised.
  document.addEventListener('astro:page-load', () => {
    requestAnimationFrame(() => ScrollTrigger.refresh());
  });
}

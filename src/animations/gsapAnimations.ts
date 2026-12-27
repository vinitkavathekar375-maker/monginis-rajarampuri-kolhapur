import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function initHeroAnimations(scope: HTMLElement | null) {
  if (!scope || prefersReducedMotion()) return () => {};

  const ctx = gsap.context(() => {
    gsap.from('.hero-stagger', {
      y: 18,
      duration: 0.65,
      stagger: 0.08,
      ease: 'power3.out',
      clearProps: 'transform',
    });

    gsap.from('.hero-media-card', {
      scale: 0.96,
      y: 14,
      duration: 0.78,
      delay: 0.08,
      ease: 'power3.out',
      clearProps: 'transform',
    });

    gsap.to('.hero-parallax-layer', {
      y: -36,
      ease: 'none',
      scrollTrigger: {
        trigger: scope,
        start: 'top top',
        end: 'bottom top',
        scrub: 0.6,
      },
    });
  }, scope);

  return () => ctx.revert();
}

export function initPizzaCraftTimeline(scope: HTMLElement | null) {
  if (!scope || prefersReducedMotion()) return () => {};

  const ctx = gsap.context(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: scope,
        start: 'top 78%',
        end: 'bottom 45%',
        scrub: 0.65,
      },
    });

    // 1. Flour particles appear and drift outward
    tl.fromTo(
      '.pizza-flour',
      { opacity: 0, scale: 0.2, y: 12 },
      { opacity: 0.95, scale: 1, y: -6, stagger: 0.05, duration: 0.3, ease: 'power1.out' },
      0
    );

    // 2. Dough shape forms
    tl.fromTo(
      '.pizza-dough',
      { scale: 0.42, opacity: 0.3 },
      { scale: 0.78, opacity: 1, duration: 0.3, ease: 'back.out(1.4)' },
      0.12
    );

    // 3. Rolling pin rolls across the dough
    tl.fromTo(
      '.pizza-rolling-pin',
      { x: -110, y: -50, opacity: 0, rotate: -14 },
      { x: 0, y: 0, opacity: 1, rotate: -6, duration: 0.25, ease: 'power2.out' },
      0.26
    )
      .to('.pizza-rolling-pin', { y: 42, x: 18, rotate: 4, duration: 0.22, ease: 'sine.inOut' }, 0.5)
      .to('.pizza-rolling-pin', { x: 130, y: -32, opacity: 0, rotate: 18, duration: 0.22, ease: 'power2.in' }, 0.7);

    // 4. Dough expands into full golden pizza base
    tl.to(
      '.pizza-dough',
      { scale: 1.05, borderColor: '#C68A52', backgroundColor: '#F2C58D', duration: 0.32, ease: 'power2.out' },
      0.48
    );

    // Sauce & cheese rings appear
    tl.fromTo(
      '.pizza-sauce',
      { scale: 0.3, opacity: 0 },
      { scale: 1, opacity: 1, duration: 0.28, ease: 'power2.out' },
      0.66
    );

    // 5. Toppings pop on
    tl.fromTo(
      '.pizza-topping',
      { scale: 0, opacity: 0, rotate: -35 },
      { scale: 1, opacity: 1, rotate: 0, stagger: 0.04, duration: 0.24, ease: 'back.out(1.8)' },
      0.78
    );

    // 6. Final reveal of actual pizza photograph
    tl.fromTo(
      '.pizza-real-card',
      { y: 26, scale: 0.92, opacity: 0.35 },
      { y: 0, scale: 1, opacity: 1, duration: 0.45, ease: 'power3.out' },
      0.68
    );
  }, scope);

  return () => ctx.revert();
}

export function initCakeCraftTimeline(scope: HTMLElement | null) {
  if (!scope || prefersReducedMotion()) return () => {};

  const ctx = gsap.context(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: scope,
        start: 'top 78%',
        end: 'bottom 45%',
        scrub: 0.65,
      },
    });

    // Cake plate & sponge layers arrive individually
    tl.fromTo(
      '.cake-plate',
      { scaleX: 0.5, opacity: 0 },
      { scaleX: 1, opacity: 1, duration: 0.2, ease: 'power2.out' },
      0
    )
      .fromTo(
        '.cake-layer-bottom',
        { y: -42, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.28, ease: 'bounce.out' },
        0.12
      )
      .fromTo(
        '.cake-layer-mid',
        { y: -56, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.28, ease: 'bounce.out' },
        0.28
      )
      .fromTo(
        '.cake-layer-top',
        { y: -70, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.28, ease: 'bounce.out' },
        0.44
      )
      // Cream decoration drips in
      .fromTo(
        '.cake-cream-frost',
        { scaleY: 0, opacity: 0, transformOrigin: 'top center' },
        { scaleY: 1, opacity: 1, duration: 0.28, ease: 'power2.out' },
        0.62
      )
      // Toppings & decorative sparkles animate
      .fromTo(
        '.cake-decor',
        { scale: 0, y: -14, opacity: 0 },
        { scale: 1, y: 0, opacity: 1, stagger: 0.06, duration: 0.22, ease: 'back.out(2)' },
        0.74
      )
      // Final transition reveal to actual cake photograph
      .fromTo(
        '.cake-real-card',
        { y: 26, scale: 0.92, opacity: 0.35 },
        { y: 0, scale: 1, opacity: 1, duration: 0.45, ease: 'power3.out' },
        0.65
      );
  }, scope);

  return () => ctx.revert();
}

export function initRevealChildren(scope: HTMLElement | null, selector = '.reveal-item') {
  if (!scope || prefersReducedMotion()) return () => {};

  const ctx = gsap.context(() => {
    const items = gsap.utils.toArray<HTMLElement>(selector);
    if (!items.length) return;

    // Progressive enhancement: keep elements visible (opacity: 1) at all times
    gsap.from(items, {
      y: 20,
      duration: 0.56,
      stagger: 0.06,
      ease: 'power2.out',
      clearProps: 'transform',
      scrollTrigger: {
        trigger: scope,
        start: 'top 86%',
        once: true,
      },
    });
  }, scope);

  return () => ctx.revert();
}

export function initCounterAnimation(
  el: HTMLElement | null,
  target: number,
  decimals = 0
) {
  if (!el) return () => {};
  // Always display the exact verified value immediately for accuracy and screen readers
  el.textContent = target.toFixed(decimals);
  if (prefersReducedMotion()) return () => {};

  const tween = gsap.from(el, {
    y: 6,
    scale: 0.94,
    duration: 0.5,
    ease: 'power2.out',
    clearProps: 'transform',
    scrollTrigger: {
      trigger: el,
      start: 'top 90%',
      once: true,
    },
  });

  return () => {
    tween.scrollTrigger?.kill();
    tween.kill();
  };
}

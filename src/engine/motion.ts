import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

let lenisInstance: Lenis | null = null;
let tickerBound = false;

export function prefersReducedMotion(): boolean {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function initSmoothScroll(): () => void {
  if (typeof window === 'undefined' || prefersReducedMotion()) {
    return () => {};
  }

  if (!lenisInstance) {
    lenisInstance = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenisInstance.on('scroll', ScrollTrigger.update);

    if (!tickerBound) {
      gsap.ticker.add((time) => {
        lenisInstance?.raf(time * 1000);
      });
      gsap.ticker.lagSmoothing(0);
      tickerBound = true;
    }
  }

  return () => {
    // Keep global Lenis alive across client route swaps; scroll to top on navigation
    lenisInstance?.scrollTo(0, { immediate: true });
  };
}

export function runPageChoreography(container: HTMLElement | null): () => void {
  if (!container || prefersReducedMotion()) {
    // Ensure everything is visible immediately under reduced motion
    container?.querySelectorAll<HTMLElement>('[data-reveal], [data-intro]').forEach((el) => {
      el.style.opacity = '1';
      el.style.transform = 'none';
    });
    return () => {};
  }

  const ctx = gsap.context(() => {
    const intros = gsap.utils.toArray<HTMLElement>('[data-intro]', container);
    if (intros.length > 0) {
      // Animate subtle y-settle without hiding LCP text at opacity 0
      gsap.fromTo(
        intros,
        { y: 14 },
        {
          y: 0,
          duration: 0.7,
          stagger: 0.055,
          ease: 'expo.out',
          clearProps: 'transform',
        },
      );
    }

    const reveals = gsap.utils.toArray<HTMLElement>('[data-reveal]', container);
    for (const el of reveals) {
      gsap.fromTo(
        el,
        { autoAlpha: 0, y: 24 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.85,
          ease: 'expo.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true,
          },
        },
      );
    }
  }, container);

  return () => ctx.revert();
}

export function playCurtainTransition(
  curtainEl: HTMLElement | null,
  onSwap: () => void,
) {
  if (!curtainEl || prefersReducedMotion()) {
    onSwap();
    window.scrollTo(0, 0);
    return;
  }

  const tl = gsap.timeline();
  tl.set(curtainEl, { display: 'block', scaleY: 0, transformOrigin: 'bottom center' })
    .to(curtainEl, {
      scaleY: 1,
      duration: 0.42,
      ease: 'expo.inOut',
    })
    .add(() => {
      onSwap();
      lenisInstance?.scrollTo(0, { immediate: true });
    })
    .to(curtainEl, {
      scaleY: 0,
      transformOrigin: 'top center',
      duration: 0.48,
      delay: 0.06,
      ease: 'expo.inOut',
      onComplete: () => {
        gsap.set(curtainEl, { display: 'none' });
      },
    });
}

import Lenis from 'lenis';
import { prefersReducedMotion } from './motion';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

let lenisInstance: Lenis | null = null;

export const setLenisInstance = (lenis: Lenis | null) => {
  lenisInstance = lenis;
};

export const getLenisInstance = (): Lenis | null => {
  return lenisInstance;
};

export const scrollToSection = (target: string | HTMLElement, offset = 0) => {
  const el = typeof target === 'string' ? (document.querySelector(target) as HTMLElement) : target;
  if (!el) return;

  // Ensure GSAP ScrollTrigger is updated with latest element dimensions
  try {
    ScrollTrigger.refresh();
  } catch (_) {
    // Ignore if ScrollTrigger is not ready
  }

  if (lenisInstance) {
    lenisInstance.scrollTo(el, { offset, duration: 1.1, lock: false });
  } else {
    const top = el.getBoundingClientRect().top + window.pageYOffset + offset;
    window.scrollTo({ top, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
  }
};


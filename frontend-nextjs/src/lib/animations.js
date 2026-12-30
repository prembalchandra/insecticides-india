'use client';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

let registered = false;

/**
 * Register GSAP plugins safely on the client.
 * Note: SplitText is handled via a lightweight GPU-accelerated DOM word splitter
 * helper below so builds succeed identically without requiring a Club GSAP token.
 */
export function ensureGsap() {
  if (typeof window === 'undefined') return gsap;
  if (!registered) {
    gsap.registerPlugin(ScrollTrigger);
    registered = true;
  }
  return gsap;
}

/**
 * Split heading text into animatable spans and reveal smoothly using GSAP.
 */
export function splitTextReveal(element, options = {}) {
  if (!element || typeof window === 'undefined') return null;
  const gsapInstance = ensureGsap();
  const {
    delay = 0,
    duration = 0.72,
    stagger = 0.045,
    y = 28,
    scrollTrigger = false,
  } = options;

  const originalText = element.dataset.splitText || element.textContent.trim();
  element.dataset.splitText = originalText;

  const words = originalText.split(/\s+/);
  element.innerHTML = words
    .map(
      (word) =>
        `<span class="gsap-word-wrap" style="display:inline-block;overflow:hidden;vertical-align:top;margin-right:0.26em;"><span class="gsap-word" style="display:inline-block;will-change:transform,opacity;">${word}</span></span>`
    )
    .join('');

  const wordEls = element.querySelectorAll('.gsap-word');

  return gsapInstance.fromTo(
    wordEls,
    { y, opacity: 0 },
    {
      y: 0,
      opacity: 1,
      duration,
      stagger,
      delay,
      ease: 'power3.out',
      ...(scrollTrigger
        ? {
            scrollTrigger: {
              trigger: element,
              start: 'top 86%',
              once: true,
            },
          }
        : {}),
    }
  );
}

/**
 * Animate staggered cards on scroll using GPU-accelerated transform & opacity.
 */
export function animateStaggerCards(container, selector = '.stagger-card', options = {}) {
  if (!container || typeof window === 'undefined') return null;
  const gsapInstance = ensureGsap();
  const items = container.querySelectorAll(selector);
  if (!items.length) return null;

  return gsapInstance.fromTo(
    items,
    { y: 36, opacity: 0 },
    {
      y: 0,
      opacity: 1,
      duration: options.duration || 0.72,
      stagger: options.stagger || 0.08,
      ease: 'power3.out',
      clearProps: 'transform',
      scrollTrigger: {
        trigger: container,
        start: options.start || 'top 84%',
        once: true,
      },
    }
  );
}

/**
 * Smooth numeric stat counter tied to ScrollTrigger.
 */
export function animateCounter(element, targetValue, options = {}) {
  if (!element || typeof window === 'undefined') return null;
  const gsapInstance = ensureGsap();
  const { prefix = '', suffix = '', decimals = 0, duration = 1.6 } = options;
  const state = { val: 0 };

  return gsapInstance.to(state, {
    val: targetValue,
    duration,
    ease: 'power2.out',
    scrollTrigger: {
      trigger: element,
      start: 'top 88%',
      once: true,
    },
    onUpdate: () => {
      const formatted =
        decimals > 0
          ? state.val.toFixed(decimals)
          : Math.round(state.val).toLocaleString('en-IN');
      element.textContent = `${prefix}${formatted}${suffix}`;
    },
  });
}

export { gsap, ScrollTrigger };

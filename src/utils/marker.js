// Hand-drawn marker strokes (Rough Notation), used for phrases in About and in blog posts
import { annotate } from 'rough-notation';

// Draws a mark on each element the first time it scrolls into view. Returns a clean-up function.
export const markOnView = (elements, options, delay = 0) => {
  const animate = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const marks = new Map();
  const timers = [];

  const observer = new IntersectionObserver(
    entries => {
      entries
        .filter(entry => entry.isIntersecting)
        .forEach(({ target }) => {
          observer.unobserve(target);
          timers.push(setTimeout(() => marks.get(target).show(), delay));
        });
    },
    { rootMargin: '0px 0px -80px 0px' }
  );

  elements.forEach(element => {
    // The drawing is placed against the nearest positioned ancestor. Making that the parent keeps the mark
    // on its words when something higher up the page changes height.
    const parent = element.parentElement;
    if (window.getComputedStyle(parent).position === 'static') parent.style.position = 'relative';

    marks.set(element, annotate(element, { multiline: true, iterations: 1, strokeWidth: 2, padding: 2, ...options, animate }));
    observer.observe(element);
  });

  return () => {
    observer.disconnect();
    timers.forEach(clearTimeout);
    marks.forEach(mark => mark.remove());
  };
};

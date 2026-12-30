import { STARBURST_POINTS } from './starburst';

const DURATION = 600; // matches the .pow-burst animation in index.css
const NAVIGATE_DELAY = 350;
const HALF = 60; // half the burst's size, used to keep it on screen

const clamp = (value, max) => Math.min(Math.max(value, HALF), max - HALF);

const showBurst = (x, y) => {
  const burst = document.createElement('div');
  burst.className = 'pow-burst';
  burst.setAttribute('aria-hidden', 'true');
  burst.style.left = `${clamp(x, window.innerWidth)}px`;
  burst.style.top = `${clamp(y, window.innerHeight)}px`;
  burst.innerHTML = `<svg viewBox="0 0 100 100"><polygon points="${STARBURST_POINTS}" fill="#FFE500" stroke="#0D0D0D" stroke-width="3.5" stroke-linejoin="round"/></svg><span>POW!</span>`;
  document.body.appendChild(burst);
  setTimeout(() => burst.remove(), DURATION);
};

// Click handler for links and buttons that should go "POW!"
export const powClick = event => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const element = event.currentTarget;
  const rect = element.getBoundingClientRect();
  // keyboard "clicks" have no pointer position, so burst from the middle of the element
  const fromKeyboard = event.detail === 0;
  showBurst(fromKeyboard ? rect.left + rect.width / 2 : event.clientX, fromKeyboard ? rect.top + rect.height / 2 : event.clientY);

  // A link that replaces this page would leave before the burst is seen, so hold it back briefly.
  // New-tab clicks and mail links are left to the browser.
  const opensHere = element.tagName === 'A' && element.target !== '_blank' && element.protocol.startsWith('http');
  const plainClick = event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey;
  if (opensHere && plainClick) {
    event.preventDefault();
    setTimeout(() => window.location.assign(element.href), NAVIGATE_DELAY);
  }
};

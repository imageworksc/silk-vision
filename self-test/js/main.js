/* ==========================================================================
   Page behaviour
   Loaded with `defer`, so the document is parsed by the time this runs.

   Everything here is an enhancement. If the file fails to load the page is
   still complete and readable: nothing is hidden by CSS until this script
   says it is safe to hide it.
   ========================================================================== */

'use strict';

const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
const root = document.documentElement;

/* --------------------------------------------------------------------------
   1 · Scroll state — the reading progress bar. The menu has its own script
   (js/menu.js).
   -------------------------------------------------------------------------- */
const setupScroll = () => {
  const bar = document.getElementById('progress');
  let ticking = false;

  const read = () => {
    const y = window.scrollY;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    if (bar) bar.style.setProperty('--p', max > 0 ? (y / max).toFixed(4) : '0');
    ticking = false;
  };

  const request = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(read);
  };

  window.addEventListener('scroll', request, { passive: true });
  window.addEventListener('resize', request);

  read();
};

/* --------------------------------------------------------------------------
   2 · The sticky call bar
   On a phone, once the hero and its two buttons have scrolled away. Hidden
   again at the closing band, which carries the same two actions full size.
   -------------------------------------------------------------------------- */
const setupStickyCta = () => {
  const bar = document.getElementById('stickyCta');
  const hero = document.querySelector('.hero');
  const closing = document.getElementById('contact');
  if (!bar || !hero || !('IntersectionObserver' in window)) return;

  let pastHero = false;
  let atClosing = false;
  const paint = () => { bar.dataset.shown = String(pastHero && !atClosing); };

  new IntersectionObserver(([e]) => {
    pastHero = !e.isIntersecting && e.boundingClientRect.top < 0;
    paint();
  }).observe(hero);

  if (closing) {
    new IntersectionObserver(([e]) => {
      atClosing = e.isIntersecting;
      paint();
    }).observe(closing);
  }
};

setupScroll();
setupStickyCta();

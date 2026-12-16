/* ==========================================================================
   Side menu — version 2 of the services
   Marks the treatment being read and, under 64rem, opens and closes the
   bar. Without this file the menu is a plain list of links that still work.
   ========================================================================== */

'use strict';

const setupSideMenu = () => {
  const menu = document.querySelector('.side-menu');
  if (!menu) return;

  const toggle = menu.querySelector('.side-menu__toggle');
  const label = toggle.querySelector('span');
  const restLabel = label.textContent;
  const links = new Map([...menu.querySelectorAll('a')].map((a) => [a.hash.slice(1), a]));

  // Every place the menu links to, plus the parts that have no link of their
  // own and say in data-menu which one speaks for them (Ziplyft).
  const places = [...document.querySelectorAll('.guide__body [id]')]
    .map((el) => ({ el, link: links.get(el.dataset.menu || el.id) }))
    .filter(({ link }) => link);

  let current = null;
  let ticking = false;

  const mark = () => {
    ticking = false;
    // A little below where a jump lands, so the place jumped to is the one marked.
    const line = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) * 1.4;
    const passed = places.filter(({ el }) => el.getBoundingClientRect().top <= line);
    const next = passed.length ? passed[passed.length - 1].link : null;
    if (next === current) return;

    current?.removeAttribute('aria-current');
    next?.setAttribute('aria-current', 'true');
    label.textContent = next ? next.textContent.trim() : restLabel;
    current = next;
  };

  const request = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(mark);
  };

  const setOpen = (open) => toggle.setAttribute('aria-expanded', String(open));
  const isOpen = () => toggle.getAttribute('aria-expanded') === 'true';

  toggle.addEventListener('click', () => setOpen(!isOpen()));
  menu.addEventListener('click', (e) => { if (e.target.closest('a')) setOpen(false); });
  document.addEventListener('click', (e) => { if (!menu.contains(e.target)) setOpen(false); });
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape' || !isOpen()) return;
    setOpen(false);
    toggle.focus();
  });

  window.addEventListener('scroll', request, { passive: true });
  window.addEventListener('resize', request);

  menu.dataset.ready = '';
  mark();
};

setupSideMenu();

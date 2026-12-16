/* ==========================================================================
   Floating menu — version 2 of the services
   Shows the menu once the services list has scrolled away, marks the
   treatment being read, and opens and closes the list. A jump to a treatment
   also runs a marker behind its title, so the reader sees which one it is.
   ========================================================================== */

'use strict';

const setupFloatMenu = () => {
  const menu = document.querySelector('.float-menu');
  const list = document.querySelector('#services .topics');
  const last = document.getElementById('concerns');
  if (!menu || !list || !last) return;

  const toggle = menu.querySelector('.float-menu__toggle');
  const label = menu.querySelector('.float-menu__label');
  const restLabel = label.textContent;
  const icons = [...menu.querySelectorAll('.float-menu__icons .ico')];
  const groups = [...menu.querySelectorAll('.float-menu__group')];
  const links = new Map([...menu.querySelectorAll('a')].map((a) => [a.hash.slice(1), a]));

  // Every place the menu links to, plus the parts that have no link of their
  // own and say in data-menu which one speaks for them (Ziplyft).
  const places = [...document.querySelectorAll('#sv-main [id]')]
    .map((el) => ({ el, link: links.get(el.dataset.menu || el.id) }))
    .filter(({ link }) => link);

  let current = null;
  let ticking = false;

  const isOpen = () => toggle.getAttribute('aria-expanded') === 'true';
  const setOpen = (open) => toggle.setAttribute('aria-expanded', String(open));

  const mark = (next) => {
    if (next === current) return;
    current?.removeAttribute('aria-current');
    next?.setAttribute('aria-current', 'true');
    label.textContent = next ? next.textContent.trim() : restLabel;
    const group = groups.findIndex((item) => item.contains(next));
    icons.forEach((icon, i) => icon.toggleAttribute('data-current', i === group));
    current = next;
  };

  const update = () => {
    ticking = false;
    const landing = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop);
    const shown = list.getBoundingClientRect().bottom < landing
      && last.getBoundingClientRect().bottom > window.innerHeight / 2;
    menu.dataset.shown = String(shown);
    if (!shown) setOpen(false);

    // A little below where a jump lands, so the place jumped to is the one
    // marked. Treatments side by side share a top: the one jumped to wins.
    const passed = places.filter(({ el }) => el.getBoundingClientRect().top <= landing * 1.4);
    const top = passed.at(-1)?.el.getBoundingClientRect().top;
    const row = passed.filter(({ el }) => Math.abs(el.getBoundingClientRect().top - top) < 2);
    const inConcerns = last.getBoundingClientRect().top <= landing * 1.4;
    const next = row.find(({ el }) => `#${el.id}` === window.location.hash) || row[0];
    mark(inConcerns || !next ? null : next.link);
  };

  const request = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(update);
  };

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
  window.addEventListener('hashchange', request);
  update();
};

/* --------------------------------------------------------------------------
   The marker on the title jumped to
   -------------------------------------------------------------------------- */

const setupFoundMark = () => {
  const SETTLE_MS = 150;  // no scroll for this long: the page has arrived
  const HOLD_MS = 1300;   // the marker's sweep in, and about a second to be seen
  let pending = null;
  let timer = 0;

  // The marker follows the words, line by line, so it needs an inline box.
  const textOf = (title) => {
    let text = title.querySelector('.found');
    if (!text) {
      text = document.createElement('span');
      text.className = 'found';
      text.append(...title.childNodes);
      title.append(text);
    }
    return text;
  };

  const arrive = () => {
    const text = pending;
    pending = null;
    text.dataset.on = '';
    setTimeout(() => delete text.dataset.on, HOLD_MS);
  };
  const wait = () => {
    if (!pending) return;
    clearTimeout(timer);
    timer = setTimeout(arrive, SETTLE_MS);
  };

  // The links of the services list and of the menu: they share their places.
  document.querySelectorAll('#services .topics a[href^="#"], .float-menu a').forEach((link) => {
    const title = document.getElementById(link.hash.slice(1))?.querySelector('h2, h3');
    if (!title) return;
    link.addEventListener('click', () => {
      pending = textOf(title);
      wait();
    });
  });
  window.addEventListener('scroll', wait, { passive: true });
};

setupFloatMenu();
setupFoundMark();

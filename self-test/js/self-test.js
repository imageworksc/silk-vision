/* ==========================================================================
   The self-test
   Without this file the form still works: every question shows and the
   browser checks the required fields. With it, "None of the above" clears
   the other boxes (and the other way round), the contact fields say what is
   wrong in words, and the card asks one question at a time. The list
   version, form.test--list, gets everything but the steps.
   ========================================================================== */

'use strict';

/* --------------------------------------------------------------------------
   One question at a time
   -------------------------------------------------------------------------- */

const setupSteps = (form) => {
  const steps = [...form.querySelectorAll('.test__step')];
  const last = steps.length - 1;
  const stage = form.querySelector('.test__steps');
  const progress = form.querySelector('.test__progress');
  const count = form.querySelector('.test__count');
  const fill = form.querySelector('.test__fill');
  const back = form.querySelector('.test__back');
  const next = form.querySelector('.test__next');
  const send = form.querySelector('.test__send');
  const after = form.querySelector('.test__after');
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)');
  const ADVANCE_MS = 320;  // long enough to see the answer take its colour
  const LEAVE_MS = 220;    // the fade out in css/components.css, .test[data-leaving]
  const RESIZE_MS = 500;
  let resize = null;

  let current = 0;
  let timer = 0;

  const show = (i) => {
    clearTimeout(timer);
    current = Math.min(Math.max(i, 0), last);
    steps.forEach((step, n) => { step.hidden = n !== current; });
    back.hidden = current === 0;
    next.hidden = current === last;
    send.hidden = current !== last;
    after.hidden = current !== last;
    count.textContent = current === last ? 'Last step' : `Question ${current + 1} of ${last}`;
    fill.style.setProperty('--p', (current + 1) / steps.length);
  };

  // Moving puts the focus on the new question, so a screen reader reads it
  // and the next Tab lands on its first answer. The card comes back to the
  // top of the screen only if its top has scrolled away.
  const arrive = (i) => {
    const from = stage.offsetHeight;
    resize?.cancel();  // or the new height is measured mid-way through the last one
    delete form.dataset.leaving;
    form.dataset.moving = '';
    show(i);
    const to = stage.offsetHeight;
    // A longer question opens the card gradually instead of in one jump.
    if (!calm.matches && from !== to) {
      const at = (height) => ({ blockSize: `${height}px`, minBlockSize: 0, overflow: 'clip' });
      resize = stage.animate(
        [at(from), at(to)],
        { duration: RESIZE_MS, easing: 'cubic-bezier(.37, 0, .63, 1)' },
      );
    }
    steps[current].querySelector('.test__title').focus({ preventScroll: true });
    const landing = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop);
    if (form.getBoundingClientRect().top < landing) {
      form.scrollIntoView({ behavior: calm.matches ? 'auto' : 'smooth', block: 'start' });
    }
  };

  // The question fades out before the next one fades in. A second click
  // during the fade restarts it, so it can never skip a question.
  const go = (i) => {
    clearTimeout(timer);
    if (calm.matches) { arrive(i); return; }
    form.dataset.leaving = '';
    timer = setTimeout(() => arrive(i), LEAVE_MS);
  };

  next.addEventListener('click', () => go(current + 1));
  back.addEventListener('click', () => go(current - 1));

  // A tap on a single answer moves on by itself. Only a pointer does it
  // (detail is 0 from the keyboard, where the arrows pass through every
  // answer), and only where there is nothing else to fill in.
  form.addEventListener('click', (e) => {
    if (!e.target.matches('input[type="radio"]') || e.detail === 0) return;
    if (steps[current].querySelector('.field')) return;
    const from = current;
    clearTimeout(timer);
    timer = setTimeout(() => { if (current === from) go(from + 1); }, ADVANCE_MS);
  });

  // Enter in an earlier question's field means "next", not "send".
  form.addEventListener('submit', (e) => {
    if (current === last) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    go(current + 1);
  });

  form.dataset.ready = '';
  progress.hidden = false;
  show(0);
};

/* --------------------------------------------------------------------------
   The form — both versions
   -------------------------------------------------------------------------- */

const setupSelfTest = () => {
  const form = document.getElementById('selftest');
  if (!form) return;
  const status = form.querySelector('.test__status');

  if (form.matches('.test--list')) {
    // Enter in the optional field would send a list still being answered.
    form.querySelector('#f-rx').addEventListener('keydown', (e) => { if (e.key === 'Enter') e.preventDefault(); });
  } else {
    setupSteps(form);
  }

  /* ---------- Answers that rule out the others ---------- */

  form.querySelectorAll('[data-exclusive]').forEach((step) => {
    const solo = step.dataset.exclusive.split('|');
    const boxes = [...step.querySelectorAll('input[type="checkbox"]')];
    step.addEventListener('change', ({ target }) => {
      if (!target.checked) return;
      boxes.forEach((box) => {
        if (box !== target && (solo.includes(target.value) || solo.includes(box.value))) box.checked = false;
      });
    });
  });

  /* ---------- Contact details ---------- */

  const fields = [...form.querySelectorAll('.field[data-required]')];
  const inputOf = (field) => field.querySelector('input');

  const isValid = (field) => {
    const input = inputOf(field);
    const value = input.value.trim();
    if (!value) return false;
    if (input.type === 'email') return input.validity.valid;
    if (input.type === 'tel') return value.replace(/\D/g, '').length >= 10;
    return true;
  };
  const check = (field) => {
    const ok = isValid(field);
    field.toggleAttribute('data-invalid', !ok);
    field.querySelector('.field__error').hidden = ok;
    inputOf(field).setAttribute('aria-invalid', String(!ok));
    return ok;
  };

  fields.forEach((field) => {
    // A field marked wrong clears as soon as it is right. Leaving one that
    // has been filled in checks it; leaving an empty one does not, so
    // tabbing through never paints the form red.
    inputOf(field).addEventListener('input', () => { if (field.hasAttribute('data-invalid')) check(field); });
    inputOf(field).addEventListener('blur', () => { if (inputOf(field).value.trim()) check(field); });
  });

  form.addEventListener('submit', (e) => {
    const wrong = fields.filter((field) => !check(field));
    if (wrong.length) {
      e.preventDefault();
      inputOf(wrong[0]).focus();
      return;
    }
    /* PREVIEW ONLY: the live page posts to the Drupal webform instead. */
    e.preventDefault();
    form.dataset.sent = '';
    status.hidden = false;
    status.textContent = 'Thanks — your answers are in. [Add the approved confirmation message.]';
    status.focus();
  });

  form.noValidate = true;
};

setupSelfTest();

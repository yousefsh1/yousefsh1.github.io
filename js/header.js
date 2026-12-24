// Header pill: open at the top, folds to the name and three dots on scroll, opens on hover / tap.
(() => {
  const AFTER = 60; // px of scroll before it folds
  const hd = document.querySelector('.hd');
  const pill = hd.querySelector('.hd-pill');
  const dots = hd.querySelector('.hd-dots');
  const phone = matchMedia('(max-width: 760px)');
  let held = false, leave;
  const plus = hd.querySelector('.hd-plus');
  const sheet = hd.querySelector('.hd-sheet');

  const update = () => {
    const open = hd.classList.contains('open');
    // on phones the open sheet replaces the menu
    const mini = phone.matches ? !held : !held && !open && scrollY > AFTER;
    hd.classList.toggle('mini', mini);
    dots.setAttribute('aria-expanded', !mini);
  };
  const hold = on => { clearTimeout(leave); held = on; update(); };

  pill.addEventListener('pointerenter', e => e.pointerType === 'mouse' && !phone.matches && hold(true));
  pill.addEventListener('pointerleave', e => {
    if (e.pointerType === 'mouse' && !phone.matches) leave = setTimeout(hold, 250, false);
  });
  dots.addEventListener('click', () => hold(!held));
  pill.addEventListener('focusin', e => e.target.matches(':focus-visible') && hold(true));
  pill.addEventListener('focusout', e => !pill.contains(e.relatedTarget) && !pill.matches(':hover') && hold(false));
  addEventListener('pointerdown', e => !hd.contains(e.target) && (setSheet(false), hold(false)));
  addEventListener('keydown', e => e.key === 'Escape' && (setSheet(false), hold(false)));

  // story cards: progress bars that move through the pictures
  const stories = [...hd.querySelectorAll('.story')].map(el => {
    const bars = [...el.querySelectorAll('.bars i')], pics = [...el.querySelectorAll('img')];
    let at = 0;
    const show = n => {
      at = n;
      pics.forEach((p, i) => p.classList.toggle('on', i === at));
      const { href, name } = pics[at]?.dataset || {};
      if (href) { el.setAttribute('href', href); el.querySelector('.shot-name').textContent = name; }
      bars.forEach((b, i) => { b.className = ''; void b.offsetWidth; b.className = i < at ? 'done' : i === at ? 'now' : ''; });
    };
    el.addEventListener('animationend', () => show((at + 1) % bars.length));
    return show;
  });
  hd.addEventListener('sheet', e => setSheet(e.detail));
  const setSheet = open => {
    hd.classList.toggle('open', open);
    plus.setAttribute('aria-expanded', open);
    if (open) stories.forEach(show => show(0));
    update();
  };
  plus.addEventListener('click', () => {
    const open = !hd.classList.contains('open');
    if (phone.matches) held = false;
    setSheet(open);
  });
  dots.addEventListener('click', () => setSheet(false));
  sheet.addEventListener('click', e => e.target.closest('a') && setSheet(false));
  pill.addEventListener('click', e => e.target.closest('a') && phone.matches && hold(false));
  addEventListener('scroll', update, { passive: true });
  phone.addEventListener('change', () => hold(false));
  update();
})();

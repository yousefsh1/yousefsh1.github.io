/* phone header: burger morphs into X, menu fades over the page */
(() => {
  const mh = document.querySelector('.mh');
  const burger = mh.querySelector('.mh-burger');
  const hd = document.querySelector('.hd');
  const sheet = open => hd.dispatchEvent(new CustomEvent('sheet', { detail: open }));
  const set = (menu, about = false) => {
    mh.classList.toggle('open', menu);
    mh.classList.toggle('about', about);
    burger.setAttribute('aria-expanded', menu || about);
    burger.setAttribute('aria-label', menu || about ? 'Close menu' : 'Open menu');
    document.documentElement.style.overflow = menu ? 'hidden' : '';
  };
  burger.addEventListener('click', () => {
    const wasOpen = mh.classList.contains('open') || mh.classList.contains('about');
    sheet(false);
    set(!wasOpen);
  });
  mh.querySelector('.mm-about').addEventListener('click', e => {
    e.stopPropagation();
    set(false, true);
    sheet(true);
  });
  // the ringed logo opens the story, like a story avatar; the name still goes to the top
  mh.querySelector('.mh-logo img').addEventListener('click', e => {
    e.preventDefault();
    e.stopPropagation();
    const show = !mh.classList.contains('about');
    set(false, show);
    sheet(show);
  });
  mh.addEventListener('click', e => {
    const link = e.target.closest('a');
    if (!link) return;
    if (!link.closest('.mm nav')) return set(false);
    // touch has no hover: let the word roll before the menu leaves
    link.classList.add('hit');
    document.documentElement.style.overflow = '';
    setTimeout(() => { set(false); link.classList.remove('hit'); }, 420);
  });
  // the story sheet also closes by itself (outside tap, Escape, a link inside it)
  new MutationObserver(() => {
    if (mh.classList.contains('about') && !hd.classList.contains('open')) set(false);
  }).observe(hd, { attributes: true, attributeFilter: ['class'] });
  addEventListener('pointerdown', e => mh.contains(e.target) && e.stopPropagation(), true);
  addEventListener('keydown', e => e.key === 'Escape' && set(false));
  matchMedia('(max-width:760px)').addEventListener('change', () => { sheet(false); set(false); });
})();

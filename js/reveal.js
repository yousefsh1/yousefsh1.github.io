/* About title: letters turn white one after another as the page scrolls */
(() => {
  const title = document.querySelector('.about h2');
  if (!title || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  title.setAttribute('aria-label', title.innerText.replace(/\s+/g, ' '));

  const walker = document.createTreeWalker(title, NodeFilter.SHOW_TEXT);
  const texts = [];
  while (walker.nextNode()) texts.push(walker.currentNode);
  texts.forEach(node => node.replaceWith(...[...node.textContent].map(ch => {
    if (/\s/.test(ch)) return ch;
    return Object.assign(document.createElement('i'), { textContent: ch, ariaHidden: 'true' });
  })));
  const letters = [...title.querySelectorAll('i')];
  title.classList.add('fill');

  let queued = false;
  const paint = () => {
    queued = false;
    const box = title.getBoundingClientRect(), vh = innerHeight;
    // starts when the title enters, ends when its bottom reaches mid-screen
    const p = Math.min(Math.max((vh * .85 - box.top) / (box.height + vh * .35), 0), 1);
    const head = p * (letters.length + 8);
    letters.forEach((l, i) => l.style.opacity = .2 + .8 * Math.min(Math.max((head - i) / 8, 0), 1));
  };
  const queue = () => { if (!queued) { queued = true; requestAnimationFrame(paint); } };
  addEventListener('scroll', queue, { passive: true });
  addEventListener('resize', queue);
  document.fonts?.ready.then(queue);
  paint();
})();

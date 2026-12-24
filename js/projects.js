/* selected work: pinned horizontal scroll, drag, "View" / "Drag" cursor */
(() => {
  const section = document.querySelector('.projects');
  const row = section.querySelector('.project-row');
  const desktop = matchMedia('(min-width:768px)');
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const root = document.documentElement;

  const pin = document.createElement('div');
  pin.className = 'pin';
  pin.append(...section.childNodes);
  section.append(pin);

  let on = false, travel = 0, x = 0, raf = 0, last = 0;

  const target = () => {
    const room = section.offsetHeight - pin.offsetHeight;
    const done = room > 0 ? Math.min(Math.max(-section.getBoundingClientRect().top / room, 0), 1) : 0;
    return done * travel;
  };
  const frame = now => {
    const dt = Math.min((now - last) / 1000 || 1 / 60, .05);
    last = now;
    const to = target();
    x += (to - x) * (1 - Math.exp(-10 * dt));
    if (Math.abs(to - x) < .3) x = to;
    row.style.transform = `translate3d(${-x}px,0,0)`;
    raf = x === to ? 0 : requestAnimationFrame(frame);
  };
  const wake = () => { if (on && !raf) { last = performance.now(); raf = requestAnimationFrame(frame); } };

  const layout = () => {
    on = desktop.matches && !calm.matches;
    section.classList.toggle('pinned', on);
    section.style.height = '';
    row.style.transform = '';
    if (!on) return;
    travel = Math.max(row.scrollWidth - row.clientWidth, 0);
    section.style.height = `${pin.offsetHeight + travel}px`;
    x = target();
    row.style.transform = `translate3d(${-x}px,0,0)`;
  };
  addEventListener('scroll', wake, { passive: true });
  addEventListener('resize', layout);
  addEventListener('load', layout);
  document.fonts?.ready.then(layout);
  layout();

  // dragging and sideways trackpad swipes move the page, which moves the row
  const push = dx => scrollBy({ top: dx, behavior: 'instant' });
  let from = null, moved = 0;
  pin.addEventListener('pointerdown', e => {
    if (!on || e.pointerType !== 'mouse' || e.button !== 0) return;
    from = e.clientX; moved = 0;
    pin.setPointerCapture(e.pointerId);
    e.preventDefault();
  });
  pin.addEventListener('pointermove', e => {
    if (from === null) return;
    const dx = from - e.clientX;
    from = e.clientX; moved += Math.abs(dx);
    push(dx * 1.4);
  });
  const release = e => {
    if (from === null) return;
    from = null;
    // a press without movement is a click on the card under the pointer
    if (e.type !== 'pointerup' || moved > 6) return;
    const card = document.elementFromPoint(e.clientX, e.clientY)?.closest('.project');
    if (card?.dataset.case) return window.openCase?.(card.dataset.case, card);
    const link = document.querySelector('[data-link="behance"]')?.getAttribute('href');
    if (card && link && link !== '#') open(link, '_blank', 'noopener');
  };
  pin.addEventListener('pointerup', release);
  pin.addEventListener('pointercancel', release);
  pin.addEventListener('wheel', e => {
    if (!on || Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
    e.preventDefault();
    push(e.deltaX);
  }, { passive: false });

  // cursor label
  if (!matchMedia('(hover:hover) and (pointer:fine)').matches) return;
  const tag = document.body.appendChild(Object.assign(document.createElement('div'), { className: 'pcur', ariaHidden: 'true' }));
  tag.append(document.createElement('span'));
  const to = { x: 0, y: 0 }, at = { x: 0, y: 0 };
  let mode = '', loop = 0, inside = false;

  const follow = () => {
    at.x += (to.x - at.x) * .22; at.y += (to.y - at.y) * .22;
    tag.style.translate = `${at.x}px ${at.y}px`;
    loop = mode || Math.hypot(to.x - at.x, to.y - at.y) > .5 ? requestAnimationFrame(follow) : 0;
  };
  // looked up from the position, because cards also move under a still pointer
  const pick = () => {
    let next = '';
    if (on && inside) {
      const el = document.elementFromPoint(to.x, to.y);
      const box = row.getBoundingClientRect();
      if (el?.closest('.project')) next = 'view';
      else if (el && pin.contains(el) && to.y > box.top - 30 && to.y < box.bottom + 40) next = 'drag';
    }
    if (next === mode) return;
    if (!mode) { at.x = to.x; at.y = to.y; }
    mode = next;
    tag.dataset.mode = next;
    if (next) tag.firstChild.textContent = next === 'view' ? 'View' : 'Drag';
    root.classList.toggle('cur-label', !!next);
    if (!loop) follow();
  };
  addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse') return;
    inside = true; to.x = e.clientX; to.y = e.clientY; pick();
  });
  addEventListener('scroll', () => requestAnimationFrame(pick), { passive: true });
  document.documentElement.addEventListener('pointerleave', () => { inside = false; pick(); });
})();

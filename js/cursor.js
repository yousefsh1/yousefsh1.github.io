/* link text roll + custom cursor */
(() => {
  document.querySelectorAll('.hd-links a, .mm nav a, .foot-links a').forEach(a => {
    const box = document.createElement('span'), text = document.createElement('span');
    box.className = 'roll';
    text.textContent = text.dataset.t = a.textContent.trim();
    box.append(text);
    a.replaceChildren(box);
  });

  if (!matchMedia('(hover:hover) and (pointer:fine)').matches ||
      matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const make = cls => document.body.appendChild(Object.assign(document.createElement('div'), { className: cls, ariaHidden: 'true' }));
  const blob = make('cur'), trail = make('cur cur-trail');
  document.documentElement.classList.add('has-cur');

  const to = { x: 0, y: 0 }, a = { x: 0, y: 0 }, b = { x: 0, y: 0 };
  let size = 1, over = false, raf = 0, last = 0;

  const frame = now => {
    const dt = Math.min((now - last) / 1000 || 1 / 60, .05);
    last = now;
    const ease = rate => 1 - Math.exp(-rate * dt);
    const px = a.x, py = a.y;
    a.x += (to.x - a.x) * ease(16); a.y += (to.y - a.y) * ease(16);
    b.x += (to.x - b.x) * ease(8);  b.y += (to.y - b.y) * ease(8);
    size += ((over ? 3 : 1) - size) * ease(14);
    const vx = a.x - px, vy = a.y - py;
    // squash and stretch along the direction of travel
    const s = over ? 0 : Math.min(Math.hypot(vx, vy) / dt / 2200, .9);
    const angle = Math.atan2(vy, vx);
    blob.style.transform = `translate(${a.x}px,${a.y}px) rotate(${angle}rad) scale(${size * (1 + s)},${size * (1 - s * .5)})`;
    trail.style.transform = `translate(${b.x}px,${b.y}px) scale(${over ? 0 : 1})`;
    const still = Math.hypot(to.x - b.x, to.y - b.y) < .1 && Math.abs((over ? 3 : 1) - size) < .01;
    raf = still ? 0 : requestAnimationFrame(frame);
  };
  const wake = () => { if (!raf) { last = performance.now(); raf = requestAnimationFrame(frame); } };

  addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse') return;
    if (!document.documentElement.classList.contains('cur-on')) {
      a.x = b.x = e.clientX; a.y = b.y = e.clientY;
      document.documentElement.classList.add('cur-on');
    }
    to.x = e.clientX; to.y = e.clientY;
    wake();
  });
  addEventListener('pointerover', e => { over = !!e.target.closest('a:not(.plan-btn):not(.about-actions a), button, summary, [role="button"]'); wake(); });
  document.documentElement.addEventListener('pointerleave', () => document.documentElement.classList.remove('cur-on'));
})();

// fine dust in the hero light, gathered around the glow at the top right
(() => {
  const box = document.querySelector('.hero .sunlight');
  if (!box) return;
  const r = (a, b) => a + Math.random() * (b - a);
  const bell = () => (Math.random() + Math.random() + Math.random()) / 3 - .5; // denser in the middle
  for (let i = 0; i < 70; i++) {
    const d = document.createElement('b'), u = bell() * 30, v = bell() * 22;
    d.style.cssText = `left:${83 + u}%;top:${9 + v - u * .25}%;--s:${r(1, 2.4)}px;--o:${r(.25, .7)};` +
      `--t:${r(5, 11)}s;--d:${-r(0, 11)}s;--mx:${r(-18, 18)}px;--my:${r(-14, 14)}px`;
    box.append(d);
  }

  // brush the dust with the mouse: specks jump out of the way, then drift back home
  if (matchMedia('(prefers-reduced-motion: reduce), (hover: none), (pointer: coarse)').matches) return;
  const hero = box.closest('.hero');
  const specks = [...box.querySelectorAll('b')].map(el => ({ el, x: 0, y: 0, vx: 0, vy: 0 }));
  let last = null, raf = 0;

  const settle = () => {
    let busy = false;
    for (const s of specks) {
      s.vx = (s.vx - s.x * .012) * .92; // soft spring home, with drag
      s.vy = (s.vy - s.y * .012) * .92;
      s.x += s.vx; s.y += s.vy;
      const speed = Math.hypot(s.vx, s.vy);
      if (speed > .03 || Math.hypot(s.x, s.y) > .3) busy = true;
      else s.x = s.y = s.vx = s.vy = 0;
      s.el.style.translate = `${s.x}px ${s.y}px`;
      s.el.style.scale = 1 + Math.min(speed * .25, 1.2); // glints while it flies
    }
    raf = busy ? requestAnimationFrame(settle) : 0;
  };

  hero.addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse') return;
    const r = box.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
    const mx = last ? x - last.x : 0, my = last ? y - last.y : 0;
    last = { x, y };
    for (const s of specks) {
      const dx = s.el.offsetLeft + s.x - x, dy = s.el.offsetTop + s.y - y, d = Math.hypot(dx, dy) || 1;
      if (d > 120) continue;
      const f = (1 - d / 120) ** 2;
      s.vx += dx / d * f * 5 + Math.max(-40, Math.min(40, mx)) * f * .12;
      s.vy += dy / d * f * 5 + Math.max(-40, Math.min(40, my)) * f * .12;
    }
    raf ||= requestAnimationFrame(settle);
  }, { passive: true });
  hero.addEventListener('pointerleave', () => { last = null; });
})();

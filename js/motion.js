// Hover over the person: the whole photo zooms in a touch and drifts away from the cursor,
// with a soft lag. Values measured from the reference video.
(() => {
  const ZOOM = .05;          // how much it grows while hovered
  const DRIFT_X = .010;      // furthest sideways drift, share of the window width
  const DRIFT_Y = .023;      // furthest up/down drift, share of the window height
  const SOFTNESS = 9;        // lower = slower and softer

  const portrait = document.querySelector('.hero .portrait');
  const img = portrait.querySelector('img');
  const hit = portrait.querySelector('.portrait-hit');
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  // one damped spring per value: it starts gently and settles without bouncing
  const axis = () => ({ at: 0, speed: 0, to: 0 });
  const x = axis(), y = axis(), zoom = axis(), all = [x, y, zoom];
  let raf = 0, last = 0;

  const tick = now => {
    const dt = Math.min(.04, (now - last) / 1000 || .016);
    last = now;
    let moving = false;
    for (const a of all) {
      a.speed += (SOFTNESS * SOFTNESS * (a.to - a.at) - 2 * SOFTNESS * a.speed) * dt;
      a.at += a.speed * dt;
      if (Math.abs(a.to - a.at) > 1e-4 || Math.abs(a.speed) > 1e-3) moving = true;
      else { a.at = a.to; a.speed = 0; }
    }
    img.style.translate = `${x.at * DRIFT_X * innerWidth}px ${y.at * DRIFT_Y * innerHeight}px`;
    img.style.scale = 1 + zoom.at * ZOOM;
    raf = moving ? requestAnimationFrame(tick) : (last = 0);
  };
  const aim = (tx, ty, tz) => {
    x.to = tx; y.to = ty; zoom.to = tz;
    if (!raf) raf = requestAnimationFrame(tick);
  };

  const clamp = v => Math.max(-1, Math.min(1, v));
  hit.addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse') return;
    const r = portrait.getBoundingClientRect();
    aim(-clamp((e.clientX - r.left - r.width / 2) / (r.width * .4)),
        -clamp((e.clientY - r.top - r.height / 2) / (r.height * .4)), 1);
  });
  hit.addEventListener('pointerleave', () => aim(0, 0, 0));
  addEventListener('scroll', () => portrait.classList.contains('moving') && aim(0, 0, 0), { passive: true });
})();

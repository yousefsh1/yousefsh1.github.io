// "From idea to launch": the canvas glides after the scroll, so wheel ticks don't make it jump
(() => {
  const sec = document.querySelector('.process');
  if (!sec) return;
  const items = [...sec.querySelectorAll('li')];
  const line = sec.querySelector('.process-line');
  const cursor = sec.querySelector('.process-cursor');
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const room = () => sec.offsetHeight - sec.querySelector('.process-pin').offsetHeight;
  let now = 0, target = 0, raf = 0, last = 0;

  // a short hold at both ends so the first and last stations can be read
  const read = () => {
    const raw = -sec.getBoundingClientRect().top / (room() || 1);
    target = still.matches ? 1 : Math.max(0, Math.min(1, (raw - .06) / .86));
  };

  const paint = () => {
    const f = now * 4, from = Math.min(3, Math.floor(f)), t = f - from;
    const ease = t * t * (3 - 2 * t);
    const step = Math.round(f);
    const mid = li => li.offsetLeft + li.offsetWidth / 2;
    const x = line.clientWidth / 2 - (mid(items[from]) + (mid(items[from + 1]) - mid(items[from])) * ease);
    const air = Math.sin(Math.PI * ease);
    sec.style.setProperty('--p', now);
    line.style.setProperty('--x', `${x}px`);
    // the hop height: desktop derives it from the cursor's own offset, phones from the shorter row,
    // so both get the same proportional lift as the arrow travels between stations
    const lift = Math.max(cursor.offsetTop - 50, line.clientHeight * .1);
    line.style.setProperty('--jump', air * Math.max(0, Math.min(34, lift)));
    line.style.setProperty('--tilt', `${Math.sin(2 * Math.PI * ease) * -7}deg`);
    // phones place the arrow from the active word itself, so it keeps the same small gap above the
    // word at every width and in both languages; desktop keeps its own bottom value in CSS
    const wt = items[step].querySelector('b');
    if (wt) {
      const gap = line.getBoundingClientRect().bottom - wt.getBoundingClientRect().top;
      line.style.setProperty('--cur-b', `${Math.round(gap + 10)}px`);
    }
    sec.dataset.step = step;
    items.forEach((li, i) => {
      li.classList.toggle('done', i <= f + .05);
      li.classList.toggle('on', i === step);
    });
  };

  const tick = time => {
    // same feel on 60Hz and 120Hz screens
    const dt = Math.min(64, time - (last || time - 16));
    last = time;
    now += (target - now) * (1 - Math.exp(-dt / 170));
    if (Math.abs(target - now) < .0005) now = target;
    paint();
    raf = now === target ? 0 : requestAnimationFrame(tick);
  };
  const ask = () => {
    read();
    if (!raf && now !== target) { last = 0; raf = requestAnimationFrame(tick); }
  };
  const reset = () => { read(); now = target; paint(); };

  items.forEach((li, i) => li.querySelector('button').addEventListener('click', () => {
    scrollTo({ top: sec.getBoundingClientRect().top + scrollY + room() * (.06 + .86 * i / 4), behavior: 'smooth' });
  }));
  addEventListener('scroll', ask, { passive: true });
  addEventListener('resize', reset);
  reset();
  document.fonts?.ready.then(reset);
})();

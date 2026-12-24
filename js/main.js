// 1) Put your real links here
const LINKS = {
  behance: 'https://www.behance.net/yousefshehab1',
  email: 'mailto:fabecv10@gmail.com',
  whatsapp: 'https://api.whatsapp.com/send/?phone=201026320810&type=phone_number&app_absent=0',
  facebook: 'https://www.facebook.com/yousef.shehab.7315'
};
document.querySelectorAll('[data-link]').forEach(a => {
  const url = LINKS[a.dataset.link];
  if (!url) return;
  a.href = url;
  if (url.startsWith('http')) { a.target = '_blank'; a.rel = 'noopener'; }
});

// 3) Hero: the title types itself, and shows over the portrait on hover
(() => {
  const SPEED = 55; // ms per letter
  const hero = document.querySelector('.hero');
  const title = hero.querySelector('.hero-title');
  title.setAttribute('aria-label', title.textContent.replace(/\s+/g, ' ').trim());

  // wrap each letter in a span (hidden, so the layout never jumps while typing)
  const split = node => [...node.childNodes].forEach(child => {
    if (child.nodeType !== 3) return split(child);
    const frag = document.createDocumentFragment();
    child.textContent.split(/(\s+)/).forEach(part => {
      if (!part.trim()) return frag.append(part);
      const word = document.createElement('span');
      word.className = 'word';
      word.setAttribute('aria-hidden', 'true');
      for (const ch of part) {
        const c = document.createElement('i');
        c.className = 'char';
        c.style.fontStyle = 'normal';
        c.textContent = ch;
        word.append(c);
      }
      frag.append(word);
    });
    child.replaceWith(frag);
  });
  split(title);
  title.querySelectorAll('.char').forEach((c, i) => c.style.setProperty('--i', i));

  // second copy of the title, above the portrait
  const front = title.cloneNode(true);
  front.classList.add('front');
  front.removeAttribute('data-anim');
  front.removeAttribute('aria-label');
  front.setAttribute('aria-hidden', 'true');
  hero.append(front);

  const layers = [title, front].map(t => t.querySelectorAll('.char'));
  const show = i => layers.forEach(chars => {
    chars[i - 1]?.classList.remove('caret');
    chars[i].classList.add('on', 'caret');
  });

  const type = () => {
    const total = layers[0].length;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      layers.forEach(chars => chars.forEach(c => c.classList.add('on')));
      return;
    }
    let i = 0;
    const timer = setInterval(() => {
      show(i++);
      if (i === total) {
        clearInterval(timer);
        setTimeout(() => layers.forEach(chars => chars[total - 1].classList.remove('caret')), 1600);
      }
    }, SPEED);
  };
  addEventListener('load', () => document.fonts.ready.then(() => setTimeout(type, 900)));

  // mouse: hover over the person. touch: tap to toggle
  const hit = hero.querySelector('.portrait-hit');
  let leave; // small delay so grazing the edge doesn't flicker
  hit.addEventListener('pointerenter', e => {
    if (e.pointerType !== 'mouse') return;
    clearTimeout(leave);
    hero.classList.add('reveal');
  });
  hit.addEventListener('pointerleave', e => {
    if (e.pointerType === 'mouse') leave = setTimeout(() => hero.classList.remove('reveal'), 180);
  });
  hit.addEventListener('pointerup', e => e.pointerType !== 'mouse' && hero.classList.toggle('reveal'));
})();

// 4) Scroll: the portrait moves down and shrinks into the About card
(() => {
  const hero = document.querySelector('.hero');
  const portrait = hero.querySelector('.portrait');
  const card = document.querySelector('.about-card');
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const clamp = v => Math.min(1, Math.max(0, v));
  let from, to, start, end, current = null, last = 0, raf = 0;

  const docPos = el => {
    const r = el.getBoundingClientRect();
    return { x: r.left + scrollX, y: r.top + scrollY };
  };

  const measure = () => {
    portrait.style.transform = '';
    const p = docPos(portrait);
    from = { x: p.x, y: p.y, h: portrait.offsetHeight };
    const c = docPos(card);
    const h = Math.min(card.offsetHeight * 0.92, card.offsetWidth * 0.96 * from.h / portrait.offsetWidth);
    const s = h / from.h;
    to = { x: c.x + (card.offsetWidth - portrait.offsetWidth * s) / 2, y: c.y + card.offsetHeight - h - 1, s };
    // wait until the visitor has scrolled a bit and can see the end of the hero
    const heroEnd = docPos(hero).y + hero.offsetHeight;
    start = Math.max(heroEnd - innerHeight + 80, innerHeight * 0.25);
    end = Math.max(start + 300, c.y + card.offsetHeight / 2 - innerHeight / 2); // card centred on screen
  };

  const off = () => calm.matches || getComputedStyle(portrait).display === 'none';

  const progress = () => clamp((scrollY - start) / (end - start));

  const draw = p => {
    const soft = p * p * (3 - 2 * p);
    const side = 1 - Math.pow(1 - p, 2.2); // goes left a bit early, away from the text
    const x = (to.x - from.x) * side;
    const y = (to.y - from.y) * soft;
    const s = 1 + (to.s - 1) * soft;
    portrait.style.transform = `translate3d(${x}px, ${y}px, 0) scale(${s})`;
    portrait.classList.toggle('moving', p > 0.02);
    card.classList.toggle('filled', p > 0.85);
    if (p > 0.02) hero.classList.remove('reveal');
  };

  const tick = now => {
    const target = progress();
    const dt = Math.min(50, now - last || 16);
    last = now;
    current += (target - current) * (1 - Math.exp(-dt / 130)); // easing behind the scroll
    if (Math.abs(target - current) < 0.0005) current = target;
    draw(current);
    raf = current === target ? (last = 0) : requestAnimationFrame(tick);
  };
  const wake = () => { if (!raf && !off()) raf = requestAnimationFrame(tick); };

  const reset = () => {
    cancelAnimationFrame(raf);
    raf = last = 0;
    if (off()) {
      portrait.style.transform = '';
      portrait.classList.remove('moving');
      card.classList.remove('filled');
      return;
    }
    measure();
    current = progress();
    draw(current);
  };

  addEventListener('scroll', wake, { passive: true });
  addEventListener('resize', reset);
  addEventListener('load', () => document.fonts.ready.then(reset));
})();

// 5) Next section animations go here (hooks: [data-section] and [data-anim])

// skill bars: refill each time the tools come into view
(() => {
  const grid = document.querySelector('.tool-grid');
  if (!grid || !('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  grid.classList.add('meters');
  new IntersectionObserver(([e]) => {
    if (e.intersectionRatio >= .6) grid.classList.add('go');
    else if (!e.isIntersecting) grid.classList.remove('go');
  }, { threshold: [0, .6] }).observe(grid);
})();

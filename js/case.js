/* case study: the card's screen flies out and tells the story while you scroll */
(() => {
  const cases = window.CASES || {};
  const root = document.documentElement;
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const EASE = 'cubic-bezier(.65,0,.15,1)';
  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text) n.textContent = text;
    return n;
  };
  let open = null;

  // buttons for the project's Behance case study and, when it is live, its store or site
  const links = data => {
    const set = data.links || {};
    const list = [
      set.behance && ['View case study on Behance', set.behance],
      set.googlePlay && ['Get it on Google Play', set.googlePlay],
      set.appStore && ['Download on the App Store', set.appStore],
      set.website && ['Visit the website', set.website]
    ].filter(Boolean);
    const box = el('div', 'case-links');
    list.forEach(([label, url]) => {
      const a = el('a', '', label);
      a.href = url; a.target = '_blank'; a.rel = 'noopener';
      const arrow = el('i', '', '↗'); arrow.setAttribute('aria-hidden', 'true');
      a.append(arrow);
      box.append(a);
    });
    return box;
  };

  const build = (data) => {
    const box = el('div', `case is-${data.device}${data.shape ? ` is-${data.shape}` : ''}`);
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-modal', 'true');
    box.setAttribute('aria-label', data.title);
    const shut = el('button', 'case-x');
    shut.type = 'button';
    shut.setAttribute('aria-label', 'Close project');
    const rail = el('nav', 'case-rail');
    const scroll = el('div', 'case-scroll');
    scroll.tabIndex = -1;
    const stage = el('div', 'case-stage');
    const side = el('div', 'case-side');
    const device = el('div', 'case-device');
    const view = el('div', 'case-view');
    if (data.device === 'laptop') {
      const bar = el('div', 'case-bar');
      bar.append(el('i'), el('i'), el('i'), el('span', '', data.url || data.title));
      device.append(bar);
    }
    device.append(view);
    const url = name => `${data.base}${name}.webp`;
    const norm = shot => !Array.isArray(shot) ? { name: shot } : typeof shot[1] === 'number' ? { name: shot[0], at: shot[1] } : { name: shot[0], spot: shot[1] };
    const names = [...new Set(data.chapters.flatMap(c => c.shots.map(x => norm(x).name)))];
    names.forEach((name, i) => {
      const img = el('img');
      img.src = url(name); img.alt = `${data.title}: ${name.replace(/-/g, ' ')}`; img.dataset.name = name;
      if (!i) img.className = 'on';
      view.append(img);
    });
    const spot = el('i', 'case-spot');
    view.append(spot);
    side.append(device);

    const story = el('div', 'case-story');
    const chapters = data.chapters.map((c, i) => {
      const s = el('section', 'case-ch');
      const body = el('div');
      if (!i) {
        body.append(el('p', 'case-tag', data.tag), el('h2', 'case-title', data.title));
      }
      body.append(el('p', 'case-label', `${String(i + 1).padStart(2, '0')} — ${c.label}`), el('h3', '', c.heading));
      if (c.text) body.append(el('p', 'case-text', c.text));
      if (c.list) {
        const ul = el('ul');
        c.list.forEach(t => ul.append(el('li', '', t)));
        body.append(ul);
      }
      if (!i) {
        const dl = el('dl');
        data.meta.forEach(([k, v]) => { const d = el('div'); d.append(el('dt', '', k), el('dd', '', v)); dl.append(d); });
        body.append(dl, links(data), el('p', 'case-hint', 'Scroll to follow the story ↓'));
      }
      if (c.shots.length > 1) {
        const dots = el('div', 'case-dots');
        c.shots.forEach(() => dots.append(el('i')));
        body.append(dots);
        s.style.setProperty('--n', c.shots.length);
      }
      s.append(body);
      story.append(s);
      const b = el('button');
      b.type = 'button';
      b.append(el('span', '', c.label));
      b.addEventListener('click', () => s.scrollIntoView({ behavior: calm.matches ? 'auto' : 'smooth', block: 'center' }));
      rail.append(b);
      return s;
    });
    stage.append(side, story);
    scroll.append(stage);

    // the unfolded part: one flow at a time, stacked then dealt out
    const end = el('section', 'case-spread');
    end.append(el('h3', '', data.flowsTitle || 'Every screen, by flow.'));
    const tabs = el('div', 'case-tabs');
    const row = el('div', 'case-row');
    const deal = i => {
      [...tabs.children].forEach((t, n) => { t.classList.toggle('on', n === i); t.setAttribute('aria-pressed', n === i); });
      end.classList.remove('dealt');
      row.textContent = '';
      row.classList.toggle('is-phone', data.flows[i].shape === 'phone');
      data.flows[i].screens.forEach((name, n) => {
        const f = el('figure');
        f.style.setProperty('--i', n);
        const img = el('img');
        img.src = url(name); img.alt = name.replace(/-/g, ' '); img.draggable = false; img.loading = 'lazy';
        img.addEventListener('load', () => {
          const long = img.naturalHeight / img.naturalWidth / (932 / 430);
          if (long > 1.04 && (data.device === 'phone' || row.classList.contains('is-phone'))) {
            f.classList.add('tall');
            f.style.setProperty('--dur', `${Math.min(24, 3 + long * 2.2).toFixed(1)}s`);
          }
        });
        f.append(img);
        row.append(f);
      });
      row.scrollLeft = 0;
      if (end.classList.contains('open')) { row.offsetWidth; end.classList.add('dealt'); }
    };
    data.flows.forEach((flow, i) => {
      const t = el('button', '', flow.name);
      t.type = 'button';
      t.append(el('small', '', String(flow.screens.length)));
      t.addEventListener('click', () => deal(i));
      tabs.append(t);
    });
    end.append(tabs, row);
    deal(0);
    const ids = Object.keys(cases);
    const foot = el('button', 'case-next');
    foot.type = 'button';
    end.append(links(data), foot);
    scroll.append(end);
    box.append(scroll, rail, shut);
    return { box, shut, rail, scroll, device, view, spot, chapters, row, end, foot, ids, norm };
  };

  // which chapter is in the middle of the screen
  const follow = (ui, data) => {
    const mid = innerHeight * (matchMedia('(max-width:860px)').matches ? .72 : .5);
    let now = 0, best = 1e9;
    ui.chapters.forEach((s, i) => {
      const r = s.firstChild.getBoundingClientRect();
      const d = Math.abs(r.top + r.height / 2 - mid);
      s.style.setProperty('--lit', Math.max(.14, 1 - Math.max(0, d - innerHeight * .12) / (innerHeight * .4)).toFixed(3));
      if (d < best) { best = d; now = i; }
    });
    // a chapter with several screens steps through them as it scrolls by
    const c = data.chapters[now], box = ui.chapters[now].getBoundingClientRect();
    const narrow = matchMedia('(max-width:860px)').matches;
    const line = innerHeight * (narrow ? .72 : .5);
    const step = Math.min(c.shots.length - 1, Math.max(0, Math.floor((line - box.top) / box.height * c.shots.length)));
    const shot = ui.norm(c.shots[step]);
    [...ui.rail.children].forEach((b, i) => b.classList.toggle('on', i === now));
    ui.chapters[now].querySelectorAll('.case-dots i').forEach((d, i) => d.classList.toggle('on', i === step));
    ui.device.querySelectorAll('img').forEach(img => img.classList.toggle('on', img.dataset.name === shot.name));
    if (shot.at != null) {
      // glide the page inside the browser to the part being talked about
      const img = ui.view.querySelector('img.on'), h = img.offsetHeight;
      img.style.transform = `translateY(${-Math.max(0, Math.min(shot.at * h, h - ui.view.clientHeight))}px)`;
    }
    if (data.device === 'phone') {
      // a screen taller than the phone scrolls inside it, so the whole of it gets seen
      const img = ui.view.querySelector('img.on'), room = img.offsetHeight - ui.view.clientHeight;
      const passed = (line - box.top) / box.height * c.shots.length - step;
      const p = shot.spot || room < 8 ? 0 : Math.max(0, Math.min(1, (passed - .15) / .7));
      img.style.transform = `translateY(${-p * Math.max(0, room)}px)`;
    }
    ui.spot.classList.toggle('on', !!shot.spot);
    if (shot.spot && data.device === 'phone') ['left', 'top', 'width', 'height'].forEach((k, i) => { ui.spot.style[k] = `${shot.spot[i]}%`; });
    else if (shot.spot) {
      // on the web screens the spot is measured on the page itself: scroll it into view, then frame it
      const img = ui.view.querySelector('img.on'), w = ui.view.clientWidth, vh = ui.view.clientHeight;
      const h = img.offsetHeight, [x, y, sw, sh] = shot.spot;
      const ty = Math.max(0, Math.min((y + sh / 2) / 100 * h - vh / 2, h - vh));
      img.style.transform = `translateY(${-ty}px)`;
      Object.assign(ui.spot.style, { left: `${x / 100 * w}px`, width: `${sw / 100 * w}px`, top: `${y / 100 * h - ty}px`, height: `${sh / 100 * h}px` });
    }
    const spread = ui.end.getBoundingClientRect().top;
    if (spread < innerHeight * .65) ui.end.classList.add('open', 'dealt');
    ui.rail.classList.toggle('gone', spread < innerHeight * .5);
  };

  // move a copy of the screen between the card and the device
  const fly = (img, from, to) => {
    const ghost = el('img', 'case-ghost');
    ghost.src = img.src;
    Object.assign(ghost.style, { left: `${to.left}px`, top: `${to.top}px`, width: `${to.width}px`, height: `${to.height}px` });
    document.body.append(ghost);
    const a = ghost.animate([
      { transform: `translate(${from.left - to.left}px,${from.top - to.top}px) scale(${from.width / to.width},${from.height / to.height})` },
      { transform: 'none' }
    ], { duration: 850, easing: EASE, fill: 'both' });
    return a.finished.then(() => ghost);
  };

  const show = (id, card) => {
    const data = cases[id];
    if (!data || open) return;
    const ui = build(data);
    const main = ui.device.querySelector('img');
    const thumb = card?.querySelector(`img[src="${main.getAttribute('src')}"]`) || card?.querySelector('.screens img');
    const from = thumb?.getBoundingClientRect();
    open = { id, card, ui, thumb };
    document.body.append(ui.box);
    root.classList.add('case-open');
    root.classList.remove('cur-label');
    ui.scroll.focus({ preventScroll: true });

    const next = ui.ids[(ui.ids.indexOf(id) + 1) % ui.ids.length];
    ui.foot.textContent = next === id ? 'Back to all work ↑' : `Next: ${cases[next].title} →`;
    ui.foot.addEventListener('click', () => {
      if (next === id) return hide();
      const keep = open.card;
      open.ui.box.remove(); open = null;
      history.replaceState({ case: next }, '', `#work/${next}`);
      show(next, document.querySelector(`[data-case="${next}"]`) || keep);
    });
    ui.shut.addEventListener('click', () => hide());

    let raf = 0;
    const tick = () => { raf ||= requestAnimationFrame(() => { raf = 0; follow(ui, data); }); };
    ui.scroll.addEventListener('scroll', tick, { passive: true });
    open.tick = tick;
    ui.view.querySelectorAll('img').forEach(img => img.addEventListener('load', tick));
    addEventListener('resize', tick);
    follow(ui, data);
    drag(ui.row);

    if (location.hash !== `#work/${id}`) history.pushState({ case: id }, '', `#work/${id}`);
    requestAnimationFrame(() => ui.box.classList.add('in'));
    if (from && !calm.matches) {
      main.decode().catch(() => {}).then(() => {
        const to = ui.view.getBoundingClientRect();
        ui.device.style.visibility = 'hidden';
        fly(main, from, to).then(g => { ui.device.style.visibility = ''; g.remove(); ui.box.classList.add('ready'); });
      });
    } else ui.box.classList.add('ready');
  };

  const hide = (fromHistory) => {
    if (!open) return;
    const { ui, thumb, card, tick } = open;
    open = null;
    removeEventListener('resize', tick);
    if (!fromHistory && history.state?.case) history.back();
    else if (!fromHistory) history.replaceState(null, '', location.pathname);
    const done = () => { ui.box.remove(); if (!open) root.classList.remove('case-open', 'cur-label'); };
    const to = thumb?.getBoundingClientRect();
    const main = ui.device.querySelector('img.on');
    ui.box.classList.remove('in', 'ready');
    if (!calm.matches && to && ui.scroll.scrollTop < innerHeight * .6 && to.right > 0 && to.left < innerWidth) {
      const from = ui.view.getBoundingClientRect();
      ui.device.style.visibility = 'hidden';
      fly(main, from, to).then(g => { g.remove(); done(); });
    } else setTimeout(done, calm.matches ? 0 : 450);
    card?.focus({ preventScroll: true });
  };

  // the unfolded row can be dragged, with the same "Drag" circle as the work section
  const drag = row => {
    let from = null;
    const tag = () => document.querySelector('.pcur');
    row.addEventListener('pointerdown', e => {
      if (e.pointerType !== 'mouse' || e.button !== 0) return;
      from = e.clientX; row.setPointerCapture(e.pointerId); e.preventDefault();
    });
    row.addEventListener('pointermove', e => {
      if (from !== null) { row.scrollLeft += (from - e.clientX) * 1.3; from = e.clientX; }
      const t = tag();
      if (!t || e.pointerType !== 'mouse') return;
      t.dataset.mode = 'drag'; t.firstChild.textContent = 'Drag';
      t.style.translate = `${e.clientX}px ${e.clientY}px`;
      root.classList.add('cur-label');
    });
    const stop = () => { from = null; };
    row.addEventListener('pointerup', stop);
    row.addEventListener('pointercancel', stop);
    row.addEventListener('pointerleave', () => {
      const t = tag();
      if (t) t.dataset.mode = '';
      root.classList.remove('cur-label');
    });
  };

  addEventListener('keydown', e => { if (e.key === 'Escape') hide(); });
  addEventListener('popstate', () => {
    const id = location.hash.match(/^#work\/(.+)/)?.[1];
    if (id && !open) show(id, document.querySelector(`[data-case="${id}"]`));
    else if (!id) hide(true);
  });

  document.querySelectorAll('[data-case]').forEach(card => {
    card.tabIndex = 0;
    card.setAttribute('role', 'button');
    card.addEventListener('click', () => show(card.dataset.case, card));
    card.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); show(card.dataset.case, card); }
    });
  });
  window.openCase = show;
  const first = location.hash.match(/^#work\/(.+)/)?.[1];
  if (first) show(first, document.querySelector(`[data-case="${first}"]`));
})();

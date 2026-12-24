/* plans: the light on a card and the fill of its button follow the pointer */
(() => {
  const at = (el, e, x, y) => {
    const box = el.getBoundingClientRect();
    el.style.setProperty(x, `${e.clientX - box.left}px`);
    el.style.setProperty(y, `${e.clientY - box.top}px`);
  };
  document.querySelectorAll('.plan').forEach(card =>
    card.addEventListener('pointermove', e => at(card, e, '--mx', '--my')));
  document.querySelectorAll('.plan-btn, .about-actions a, .btn, .cta-btn').forEach(btn => {
    // the fill grows from where the pointer came in and drains to where it left
    btn.addEventListener('pointerenter', e => at(btn, e, '--bx', '--by'));
    btn.addEventListener('pointerleave', e => at(btn, e, '--bx', '--by'));
  });
})();

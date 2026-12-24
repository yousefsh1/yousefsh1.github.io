/* contact title: rotating word */
(() => {
  const words = [...document.querySelectorAll('.ft-words>span')];
  let at = 0;
  setInterval(() => {
    words.forEach(w => w.classList.remove('out'));
    words[at].classList.replace('on', 'out');
    at = (at + 1) % words.length;
    words[at].classList.add('on');
  }, 2000);
})();

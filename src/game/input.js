// Pointer, keyboard and pause handling
import { app } from '../core/state.js';
import { $, $$ } from '../core/utils.js';
import { cardTap } from './cards.js';
import { bd, start } from './engine.js';
import { patTap } from './pattern.js';
import { seqTap } from './sequence.js';
import { go } from '../ui/navigation.js';

function pauseT(f) {
  const g = app.G;
  if (!g || g.end) return;
  g.paused = f === undefined ? !g.paused : f;
  $('#po').classList.toggle('on', !!g.paused);
}

export function initInput() {
  $('#bd').onclick = (e) => {
    const b = e.target.closest('button'),
      g = app.G;
    if (!b || !g || g.paused || g.lk || g.prev || g.end || g.rst) return;
    (({ sequence: seqTap, pattern: patTap })[g.mode] || cardTap)(b);
  };
  $('#bd').onkeydown = (e) => {
    const d = {
      ArrowRight: 1,
      ArrowLeft: -1,
      ArrowDown: +e.currentTarget.dataset.c,
      ArrowUp: -e.currentTarget.dataset.c,
    }[e.key];
    if (!d) return;
    e.preventDefault();
    const bs = $$('#bd button'),
      i = bs.indexOf(document.activeElement);
    (bs[i + d] || bs[i])?.focus();
  };
  $('#pause').onclick = () => pauseT();
  $('#rsm').onclick = () => pauseT(false);
  $('#qt').onclick = () => go('home');
  $('#rst').onclick = () => {
    const g = app.G;
    start(g.mode, { ...g.o, fresh: 1 });
  };
  addEventListener('keydown', (e) => {
    if (e.key === 'Escape' || e.key.toLowerCase() === 'p') pauseT();
  });
  document.addEventListener('visibilitychange', () => document.hidden && pauseT(true));
}

export { pauseT };

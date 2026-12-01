// Pattern Recall mode
import { app } from '../core/state.js';
import { $$, R } from '../core/utils.js';
import { bd, round, rwin, shake, sleep, tiles } from './engine.js';
import { hud } from './hud.js';
import { finish } from './results.js';
import { SND, buzz } from '../systems/sound.js';
import { banner } from '../ui/feedback.js';

async function patRound() {
  const g = app.G,
    n = g.lvl < 5 ? 4 : g.lvl < 10 ? 5 : 6,
    k = Math.min(2 + g.lvl, Math.floor(n * n * 0.45));
  g.lk = 1;
  g.t = null;
  g.mv = 0;
  bd(n, n, tiles(n));
  g.tg = new Set();
  while (g.tg.size < k) g.tg.add(R(n * n));
  g.got = new Set();
  const T = $$('.tile');
  banner('Memorize');
  await sleep(600);
  g.tg.forEach((i) => T[i].classList.add('lit'));
  await sleep(Math.max(900, 2000 - g.lvl * 40) + k * 120);
  T.forEach((t) => t.classList.remove('lit'));
  banner('Recreate it');
  g.lk = 0;
  hud();
}

function patTap(b) {
  const g = app.G,
    i = +b.dataset.i;
  if (g.got.has(i) || b.classList.contains('bad')) return;
  if (g.tg.has(i)) {
    g.got.add(i);
    b.classList.add('ok');
    g.hit++;
    app.S.stats.matches++;
    SND.ok();
    buzz(10);
    hud();
    if (g.got.size === g.tg.size) {
      g.lk = 1;
      rwin(g.tg.size * 30);
    }
  } else {
    g.miss++;
    g.rm++;
    g.lives--;
    b.classList.add('bad');
    SND.bad();
    buzz([40, 30, 40]);
    shake();
    g.lk = 1;
    hud();
    $$('.tile').forEach((t, j) => g.tg.has(j) && !g.got.has(j) && t.classList.add('lit'));
    sleep(1400)
      .then(() => (g.lives > 0 ? ((g.redo = 1), round()) : finish(false, 'mistake')))
      .catch(() => {});
  }
}

export { patRound, patTap };

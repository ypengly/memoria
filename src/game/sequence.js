// Sequence Memory mode
import { app } from '../core/state.js';
import { $$, R } from '../core/utils.js';
import { bd, round, rwin, shake, sleep, tiles } from './engine.js';
import { hud } from './hud.js';
import { finish } from './results.js';
import { SND, buzz, tone } from '../systems/sound.js';
import { banner } from '../ui/feedback.js';

async function seqRound(re) {
  const g = app.G,
    n = g.lvl < 8 ? 3 : 4;
  g.lk = 1;
  g.t = null;
  g.mv = 0;
  bd(n, n, tiles(n));
  if (!g.seq) g.seq = [];
  if (!re) {
    let x;
    do x = R(n * n);
    while (g.seq.length > 1 && g.seq.slice(-2).every((v) => v === x));
    g.seq.push(x);
  }
  g.pos = 0;
  const T = $$('.tile'),
    d = Math.max(220, 650 - g.lvl * 30);
  banner(re ? 'Try again' : 'Watch closely');
  await sleep(900);
  for (const i of g.seq) {
    T[i].classList.add('lit');
    tone(300 + i * 45, 0.2, 'triangle');
    await sleep(d);
    T[i].classList.remove('lit');
    await sleep(d / 2);
  }
  banner('Your turn');
  g.lk = 0;
  hud();
}

function seqTap(b) {
  const g = app.G,
    i = +b.dataset.i;
  b.classList.add('lit');
  setTimeout(() => b.classList.remove('lit'), 160);
  tone(300 + i * 45, 0.2, 'triangle');
  buzz(8);
  if (i === g.seq[g.pos]) {
    g.hit++;
    g.pos++;
    app.S.stats.matches++;
    hud();
    if (g.pos === g.seq.length) {
      g.lk = 1;
      rwin(g.seq.length * 25);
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
    sleep(1000)
      .then(() => (g.lives > 0 ? ((g.redo = 1), round()) : finish(false, 'mistake')))
      .catch(() => {});
  }
}

export { seqRound, seqTap };

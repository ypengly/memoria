// In-game HUD rendering
import { app } from '../core/state.js';
import { $ } from '../core/utils.js';

function hud() {
  const g = app.G;
  if (!g) return;
  const m = g.mode,
    T = g.t != null;
  $('#vL').textContent = m === 'classic' ? g.o.diff : g.lvl;
  $('#vS').textContent = g.score;
  $('#pT').hidden = !T;
  $('#vT').textContent = T ? Math.ceil(g.t) : '';
  $('#pT').classList.toggle('ice', g.fr > 0);
  $('#pT').classList.toggle('low', T && g.t <= 10);
  $('#pM').hidden = !g.mv;
  $('#vM').textContent = Math.max(g.mv - g.rmv, 0);
  $('#pH').hidden = !['survival', 'sequence', 'pattern'].includes(m);
  $('#vH').textContent = '♥'.repeat(Math.max(g.lives, 0));
  $('#pC').hidden = !['classic', 'speed', 'survival'].includes(m);
  $('#vC').textContent = '×' + Math.min(1 + (g.combo >> 1), 8);
  $('#pb').style.width =
    (m === 'sequence'
      ? g.seq
        ? g.pos / g.seq.length
        : 0
      : m === 'pattern'
        ? g.tg
          ? g.got.size / g.tg.size
          : 0
        : g.n
          ? (g.n - g.left) / g.n
          : 0) *
      100 +
    '%';
}

export { hud };

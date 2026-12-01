// Results screen, XP, coins, stats and badges
import { app } from '../core/state.js';
import { save } from '../core/storage.js';
import { $ } from '../core/utils.js';
import { DF } from '../data/config.js';
import { start } from './engine.js';
import { hud } from './hud.js';
import { ACH, dk, lvlInfo } from '../systems/progression.js';
import { SND } from '../systems/sound.js';
import { confetti } from '../ui/feedback.js';
import { go } from '../ui/navigation.js';

function finish(w, why) {
  const g = app.G;
  if (g.end) return;
  g.end = 1;
  g.rst = 1;
  clearInterval(app.tick);
  const st = app.S.stats,
    tot = g.hit + g.miss,
    acc = tot ? Math.round((g.hit / tot) * 100) : 0;
  const dw = g.o.daily && (w || (g.mode === 'speed' && g.score >= 1500));
  let xp = Math.round(g.score / 12) + (w ? 30 : 0) + g.pc * 20,
    co = g.hit * 2 + (w ? 20 : 0) + g.pc * 25,
    dn = '';
  if (dw && app.S.daily.date !== dk()) {
    app.S.daily.streak =
      app.S.daily.date === dk(new Date(Date.now() - 864e5)) ? app.S.daily.streak + 1 : 1;
    app.S.daily.date = dk();
    xp += 60;
    co += 100 + app.S.daily.streak * 10;
    dn = 'Daily challenge complete! ' + app.S.daily.streak + '-day streak';
  }
  const L0 = lvlInfo().l;
  app.S.xp += xp;
  app.S.coins += co;
  const L1 = lvlInfo().l,
    key = g.mode + (g.mode === 'classic' ? '-' + g.o.diff : ''),
    rec = g.score > (app.S.best[key] || 0);
  if (rec) app.S.best[key] = g.score;
  st.games++;
  st.accSum += acc;
  st.accN++;
  st.streak = Math.max(st.streak, g.best);
  st.highLevel = Math.max(st.highLevel, g.lvl);
  if (w && g.mode === 'classic') {
    const t = Math.round(g.el);
    if (!st.bestTime || t < st.bestTime) st.bestTime = t;
    if (['hard', 'expert'].includes(g.o.diff)) st.master = 1;
    if (t < 45) st.fast = 1;
  }
  if (g.mode === 'survival') app.S.surv = g.lvl;
  const nw = ACH.filter((a) => !app.S.ach[a[0]] && a[3](st));
  nw.forEach((a) => (app.S.ach[a[0]] = 1));
  save();
  const cards = ['classic', 'speed', 'survival'].includes(g.mode),
    nx =
      w && g.mode === 'classic' && g.o.diff !== 'expert'
        ? Object.keys(DF)[Object.keys(DF).indexOf(g.o.diff) + 1]
        : null,
    tile = (a, b) => `<div class=gl><small>${a}</small><b>${b}</b></div>`;
  $('#res').innerHTML =
    `<div class=w><h2>${w ? 'Victory! 🎉' : 'Game over'}</h2><p>${w ? 'You cleared the board.' : { time: 'Time ran out before the last pair.', moves: 'You used every move before finishing.', mistake: 'You ran out of lives after a wrong tap.' }[why] || 'Run ended.'}</p>
 ${rec && g.score ? '<div class="gl rec">🏆 New personal record!</div>' : ''}${dn ? `<div class="gl rec">${dn}</div>` : ''}${L1 > L0 ? `<div class="gl rec">⬆ Level up! You are now level ${L1}</div>` : ''}${nw.map((a) => `<div class="gl rec">🏅 Badge unlocked: <b>${a[1]}</b></div>`).join('')}
 <div class=grid>${tile('Score', g.score)}${tile('Accuracy', acc + '%')}${tile('Time', Math.round(g.el) + 's')}${tile(cards ? 'Moves' : 'Rounds', cards ? g.moves : g.lvl - (w ? 0 : 1))}${tile('XP earned', '+' + xp)}${tile('Coins', '+' + co)}</div>
 ${nx ? `<button class=pri id=rN>Next: ${nx}</button>` : ''}<div class=row><button class="${nx ? '' : 'pri'}" id=rR style="flex:1">Retry</button><button id=rH style="flex:1">Home</button></div></div>`;
  $('#rR').onclick = () => start(g.mode, { ...g.o, fresh: 1 });
  $('#rH').onclick = () => go('home');
  if (nx) $('#rN').onclick = () => start('classic', { diff: nx, fresh: 1 });
  go('res');
  w || dw ? SND.win() : SND.over();
  if (w || rec || nw.length || L1 > L0) confetti(60);
  if (nw.length) setTimeout(SND.ach, 500);
  hud();
}

export { finish };

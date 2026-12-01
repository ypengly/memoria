// Home screen
import { app, sel } from '../core/state.js';
import { $ } from '../core/utils.js';
import { DF, MODES } from '../data/config.js';
import { start, win } from '../game/engine.js';
import { dk, lvlInfo, today } from '../systems/progression.js';
import { go } from './navigation.js';

function homeUI() {
  const L = lvlInfo(),
    d = today(),
    dn = app.S.daily.date === dk();
  $('#lv').textContent = L.l;
  $('#coins').textContent = app.S.coins;
  $('#ds').textContent = app.S.daily.streak;
  $('#xpb').style.width = (L.x / L.n) * 100 + '%';
  $('#xpt').textContent = L.x + ' / ' + L.n + ' XP';
  const k = sel.mode + (sel.mode === 'classic' ? '-' + sel.diff : '');
  $('#bestT').textContent = 'Best: ' + (app.S.best[k] || 0);
  $('#dly').innerHTML =
    `<div class=row><b>Daily challenge: ${d[0]}</b><span>${dn ? '✅ Done' : 'Play'}</span></div><small>${d[4]}. ${dn ? 'Come back tomorrow to keep your streak.' : 'First win earns 100+ bonus coins.'}</small>`;
  $('#modes').innerHTML = Object.entries(MODES)
    .map(([k, v]) => `<button data-m=${k} aria-pressed=${sel.mode === k}>${v[0]}</button>`)
    .join('');
  $('#mdesc').textContent = MODES[sel.mode][1];
  $('#diffs').innerHTML =
    sel.mode === 'classic'
      ? Object.entries(DF)
          .map(
            ([k, v]) =>
              `<button data-d=${k} aria-pressed=${sel.diff === k}>${k} ${v[0]}×${v[1]}</button>`,
          )
          .join('')
      : '';
  const l = app.S.last;
  $('#cont').disabled = !l;
  $('#cont').textContent = l
    ? 'Continue: ' + MODES[l.mode][0] + (l.mode === 'survival' ? ' L' + app.S.surv : '')
    : 'Continue';
}

export function initHome() {
  $('#modes').onclick = (e) => {
    const b = e.target.closest('button');
    if (b) {
      sel.mode = b.dataset.m;
      homeUI();
    }
  };
  $('#diffs').onclick = (e) => {
    const b = e.target.closest('button');
    if (b) {
      sel.diff = b.dataset.d;
      homeUI();
    }
  };
  $('#play').onclick = () => start(sel.mode, { diff: sel.diff, fresh: 1 });
  $('#cont').onclick = () => app.S.last && start(app.S.last.mode, { diff: app.S.last.diff });
  $('#dly').onclick = () => {
    const d = today();
    start(d[1], { diff: d[2], mods: d[3], daily: 1, fresh: 1 });
  };
  $('#bSt').onclick = () => go('stats');
  $('#bRw').onclick = () => go('rewards');
  $('#bSe').onclick = () => go('settings');
}

export { homeUI };

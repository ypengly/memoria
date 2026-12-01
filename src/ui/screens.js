// Stats, rewards and settings screens
import { app } from '../core/state.js';
import { Store, save } from '../core/storage.js';
import { $ } from '../core/utils.js';
import { MODES, SET } from '../data/config.js';
import { ACH, BK, TH, lvlInfo } from '../systems/progression.js';
import { apply, toast } from './feedback.js';
import { go } from './navigation.js';

function statsUI() {
  const s = app.S.stats,
    m = Object.entries(s.modes).sort((a, b) => b[1] - a[1])[0];
  const r = [
    ['Games played', s.games],
    ['Total matches', s.matches],
    ['Best classic time', s.bestTime ? s.bestTime + 's' : '-'],
    ['Highest level', s.highLevel],
    ['Average accuracy', (s.accN ? Math.round(s.accSum / s.accN) : 0) + '%'],
    ['Longest streak', s.streak],
    ['Favorite mode', m ? MODES[m[0]][0] : '-'],
    ['Perfect rounds', s.perfect],
  ];
  $('#sg').innerHTML = r
    .map((x) => `<div class=gl><small>${x[0]}</small><b>${x[1]}</b></div>`)
    .join('');
}

function rwUI() {
  const L = lvlInfo().l;
  $('#rl').innerHTML =
    '<h3>Badges</h3>' +
    ACH.map(
      (a) =>
        `<div class="gl ${app.S.ach[a[0]] ? 'got' : 'lock'}">${app.S.ach[a[0]] ? '🏅' : '🔒'} <b>${a[1]}</b><br><small>${a[2]}</small></div>`,
    ).join('') +
    '<h3>Themes</h3><div class=chips>' +
    Object.entries(TH)
      .map(
        ([k, t]) =>
          `<button data-th=${k} aria-pressed=${app.S.theme === k} ${L < t[0] ? 'disabled' : ''}>${L < t[0] ? '🔒 Level ' + t[0] : t[1]}</button>`,
      )
      .join('') +
    '</div><h3>Card backs</h3><div class=chips>' +
    BK.map(
      (b) =>
        `<button data-bk="${b[1]}" aria-pressed=${app.S.back === b[1]} ${L < b[0] ? 'disabled' : ''}>${L < b[0] ? '🔒 Level ' + b[0] : b[1]}</button>`,
    ).join('') +
    '</div>';
}

function setUI() {
  $('#sl').innerHTML = SET.map(
    ([k, n, o]) =>
      `<div class=row><span>${n}</span>${o ? `<span class=chips>${o.map(([v, l]) => `<button data-k=${k} data-v=${v} aria-pressed=${app.S[k] === v}>${l}</button>`).join('')}</span>` : `<button data-k=${k} aria-pressed=${!!app.S[k]}>${app.S[k] ? 'On' : 'Off'}</button>`}</div>`,
  ).join('');
}

export function initScreens() {
  ['stB', 'rwB', 'seB'].forEach((i) => ($('#' + i).onclick = () => go('home')));
  $('#rl').onclick = (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    if (b.dataset.th) app.S.theme = b.dataset.th;
    if (b.dataset.bk) app.S.back = b.dataset.bk;
    save();
    apply();
    rwUI();
  };
  $('#sl').onclick = (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    const k = b.dataset.k;
    app.S[k] = b.dataset.v !== undefined ? b.dataset.v : +!app.S[k];
    save();
    apply();
    setUI();
  };
  $('#fs').onclick = () => {
    try {
      document.fullscreenElement
        ? document.exitFullscreen()
        : document.documentElement.requestFullscreen();
    } catch (e) {}
  };
  $('#rs').onclick = () => {
    if (confirm('Erase all progress, coins and badges? This cannot be undone.')) {
      app.S = Store.def();
      save();
      apply();
      toast('Progress reset');
      go('home');
    }
  };
}

export { statsUI, rwUI, setUI };

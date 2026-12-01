// Card-based modes: classic, speed, survival
import { app } from '../core/state.js';
import { $, $$, R, sh } from '../core/utils.js';
import { DF, DM, EMO, SZ } from '../data/config.js';
import { bd, lose, shake, sleep, win } from './engine.js';
import { hud } from './hud.js';
import { SND, buzz } from '../systems/sound.js';
import { banner, toast } from '../ui/feedback.js';

async function cardRound() {
  const g = app.G,
    m = g.mode;
  let c,
    r,
    tm = null,
    mv = 0,
    mods = g.o.mods || [];
  const f = DM[app.S.diff];
  if (m === 'classic') {
    [c, r, mv, tm] = DF[g.o.diff];
    mv = Math.round(mv * f);
    tm = Math.round(tm * f);
    g.t = tm;
  } else if (m === 'speed') {
    [c, r] = [
      [4, 3],
      [4, 4],
      [5, 4],
      [6, 4],
    ][Math.min(g.lvl - 1, 3)];
    if (g.lvl === 1) g.t = Math.round(60 * f);
  } else {
    [c, r] = SZ[Math.min(g.lvl - 1, SZ.length - 1)];
    const p = (c * r) / 2;
    mv = Math.round(Math.ceil(p * 2.6) * f);
    g.t = Math.round(Math.max(20, p * 8 - g.lvl * 3) * f);
    mods = [g.lvl > 1 && 'mys', g.lvl > 3 && 'dark', g.lvl > 5 && 'shift'].filter(Boolean);
  }
  g.mv = mv;
  g.mods = mods;
  const n = (c * r) / 2,
    sy = sh(EMO.slice()).slice(0, n),
    deck = sh([...sy, ...sy]);
  g.n = g.left = n;
  g.myst = new Set(mods.includes('mys') ? sh(sy.slice()).slice(0, n > 12 ? 2 : 1) : []);
  bd(
    c,
    r,
    deck
      .map(
        (s, i) =>
          `<button class="card${g.myst.has(s) ? ' mys' : ''}" data-s="${s}" aria-label="Card ${i + 1}"><div class=in><span class="f back">${app.S.back}</span><span class="f front">${s}</span></div></button>`,
      )
      .join(''),
  );
  g.prev = 1;
  hud();
  banner('Memorize!');
  $$('.card').forEach((e) => e.classList.add('on'));
  await sleep(Math.min(3200, 900 + n * 70) * (mods.includes('dark') ? 0.6 : 1));
  $$('.card').forEach((e) => e.classList.remove('on'));
  await sleep(380);
  g.prev = 0;
  g.lk = 0;
  g.lastM = g.el;
  banner(
    mods.length
      ? 'Go! Twists: ' +
          mods.map((x) => ({ dark: 'Dark', shift: 'Shifting', mys: 'Mystery' })[x]).join(', ')
      : 'Go!',
  );
}

function cardTap(b) {
  const g = app.G;
  if (b.classList.contains('on')) return;
  SND.flip();
  buzz(8);
  b.classList.add('on');
  g.open.push(b);
  if (g.open.length < 2) return;
  g.moves++;
  g.rmv++;
  const [a, c] = g.open;
  if (a.dataset.s === c.dataset.s) {
    g.open = [];
    a.classList.add('done');
    c.classList.add('done');
    g.hit++;
    g.left--;
    g.combo++;
    g.best = Math.max(g.best, g.combo);
    app.S.stats.matches++;
    const mu = Math.min(1 + (g.combo >> 1), 8),
      fast = g.mode === 'speed' && g.el - g.lastM < 2 ? 50 : 0;
    g.lastM = g.el;
    g.score += 100 * mu + fast;
    SND.ok();
    buzz(20);
    if (g.mode === 'speed') g.t += 2;
    if (g.myst.has(a.dataset.s)) {
      const k = R(3);
      if (k === 0) {
        g.fr = 5;
        toast('❄ Time Freeze: 5 seconds');
      } else if (k === 1) {
        g.score += 300;
        toast('✨ Mystery bonus +300');
      } else {
        g.lives < 3 ? g.lives++ : (g.score += 200);
        toast('💖 Mystery boost');
      }
    }
    hud();
    if (!g.left) return win();
    if (g.mv && g.rmv >= g.mv) lose('moves');
  } else {
    g.lk = 1;
    g.miss++;
    g.rm++;
    g.combo = 0;
    SND.bad();
    buzz([40, 30, 40]);
    shake();
    hud();
    setTimeout(
      () => {
        if (app.G !== g || g.rst) return;
        a.classList.remove('on');
        c.classList.remove('on');
        g.open = [];
        g.lk = 0;
        if (g.mods.includes('shift') && g.rm % 3 === 0) shift();
        if (g.mv && g.rmv >= g.mv) lose('moves');
      },
      g.mods.includes('dark') ? 350 : 750,
    );
  }
}

function shift() {
  const u = $$('.card:not(.done)'),
    s = sh(u.map((e) => e.dataset.s));
  u.forEach((e, i) => {
    e.dataset.s = s[i];
    e.querySelector('.front').textContent = s[i];
    e.classList.toggle('mys', app.G.myst.has(s[i]));
    e.classList.add('sf');
    setTimeout(() => e.classList.remove('sf'), 500);
  });
  toast('🔀 Cards shifted');
}

export { cardRound, cardTap, shift };

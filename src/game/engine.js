// Core game loop, rounds, scoring, win and lose handling
import { app } from '../core/state.js';
import { save } from '../core/storage.js';
import { $ } from '../core/utils.js';
import { cardRound } from './cards.js';
import { hud } from './hud.js';
import { patRound } from './pattern.js';
import { finish } from './results.js';
import { seqRound } from './sequence.js';
import { SND } from '../systems/sound.js';
import { banner, confetti, toast } from '../ui/feedback.js';
import { go } from '../ui/navigation.js';

const sleep = async (ms) => {
  const me = app.G;
  for (let t = 0; t < ms; t += 50) {
    await new Promise((r) => setTimeout(r, 50));
    while (me.paused && app.G === me) await new Promise((r) => setTimeout(r, 100));
    if (app.G !== me) throw 0;
  }
};

const bd = (c, r, h) => {
  const e = $('#bd');
  e.style.setProperty('--c', c);
  e.style.setProperty('--r', r);
  e.dataset.c = c;
  e.innerHTML = h;
  $('#bw').firstChild.nextSibling;
  e.firstChild && e.firstChild.focus({ preventScroll: true });
};

const tiles = (n) =>
  Array.from(
    { length: n * n },
    (_, i) => `<button class=tile data-i=${i} aria-label="Tile ${i + 1}"></button>`,
  ).join('');

function start(mode, o = {}) {
  clearInterval(app.tick);
  app.G = {
    mode,
    o,
    score: 0,
    moves: 0,
    hit: 0,
    miss: 0,
    combo: 0,
    best: 0,
    lives: 3,
    lvl: mode === 'survival' && !o.fresh ? app.S.surv : 1,
    el: 0,
    paused: 0,
    fr: 0,
    lk: 1,
    open: [],
    rm: 0,
    rmv: 0,
    pc: 0,
    t: null,
    mv: 0,
    mods: [],
    left: 0,
    n: 0,
  };
  if (!o.daily) app.S.last = { mode, diff: o.diff || 'easy' };
  app.S.stats.modes[mode] = (app.S.stats.modes[mode] || 0) + 1;
  save();
  go('game');
  $('#po').classList.remove('on');
  round();
  app.tick = setInterval(loop, 100);
}

function round() {
  const g = app.G;
  g.open = [];
  g.rst = 0;
  const re = g.redo;
  g.redo = 0;
  if (!re) g.rm = 0;
  g.rmv = 0;
  hud();
  (g.mode === 'sequence' ? seqRound(re) : g.mode === 'pattern' ? patRound() : cardRound()).catch(
    () => {},
  );
}

function shake() {
  const e = $('#bd');
  e.classList.remove('shk');
  void e.offsetWidth;
  e.classList.add('shk');
}

function perfect() {
  const g = app.G;
  if (!g.rm) {
    g.score += 150;
    g.pc++;
    app.S.stats.perfect++;
    toast('⭐ Perfect Round +150');
    confetti(20);
  }
}

function win() {
  const g = app.G;
  g.lk = 1;
  g.rst = 1;
  perfect();
  if (g.mode === 'classic') {
    g.score += Math.round(g.t || 0) * 5;
    app.S.stats.levels++;
    return finish(true);
  }
  if (g.mode === 'speed') g.t += 10;
  rwin(g.mode === 'survival' ? g.lvl * 50 : 50);
}

function rwin(p) {
  const g = app.G;
  g.lk = 1;
  g.rst = 1;
  if (g.mode !== 'classic' && g.mode !== 'speed') perfect();
  g.score += p;
  g.lvl++;
  app.S.stats.levels++;
  if (g.mode === 'survival') {
    app.S.surv = g.lvl;
    app.S.stats.surv = Math.max(app.S.stats.surv, g.lvl);
  }
  SND.win();
  banner('Level ' + g.lvl);
  hud();
  save();
  sleep(900)
    .then(round)
    .catch(() => {});
}

function lose(why) {
  const g = app.G;
  if (g.end || g.rst) return;
  g.lk = 1;
  g.rst = 1;
  if (g.mode === 'survival' && --g.lives > 0) {
    toast('Life lost: ' + (why === 'time' ? 'time ran out' : 'out of moves'));
    SND.bad();
    hud();
    sleep(1000)
      .then(() => {
        g.redo = 1;
        round();
      })
      .catch(() => {});
    return;
  }
  finish(false, why);
}

function loop() {
  const g = app.G;
  if (!g || g.paused || g.end || g.rst || g.prev) return;
  g.el += 0.1;
  if (g.t == null) return;
  if (g.fr > 0) g.fr -= 0.1;
  else {
    const p = Math.ceil(g.t);
    g.t -= 0.1;
    if (g.t <= 10 && g.t > 0 && Math.ceil(g.t) < p) SND.warn();
  }
  if (g.t <= 0) {
    g.t = 0;
    hud();
    return lose('time');
  }
  hud();
}

export { sleep, bd, tiles, start, round, shake, perfect, win, rwin, lose, loop };

// Persistent save data (localStorage)
import { app } from './state.js';
import { perfect } from '../game/engine.js';

const Store = {
  k: 'memoria.v1',
  def: () => ({
    xp: 0,
    coins: 0,
    sfx: 1,
    music: 0,
    haptic: 1,
    anim: 'full',
    light: 0,
    diff: 'std',
    theme: 'neon',
    back: '◆',
    surv: 1,
    last: null,
    best: {},
    ach: {},
    daily: { date: '', streak: 0 },
    stats: {
      games: 0,
      matches: 0,
      bestTime: 0,
      highLevel: 0,
      accSum: 0,
      accN: 0,
      streak: 0,
      modes: {},
      perfect: 0,
      levels: 0,
      master: 0,
      fast: 0,
      surv: 0,
    },
  }),
  load() {
    try {
      const d = this.def(),
        s = JSON.parse(localStorage.getItem(this.k)) || {};
      return { ...d, ...s, stats: { ...d.stats, ...s.stats } };
    } catch (e) {
      return this.def();
    }
  },
};

app.S = Store.load();
const save = () => {
  try {
    localStorage.setItem(Store.k, JSON.stringify(app.S));
  } catch (e) {}
};

export { Store, save };

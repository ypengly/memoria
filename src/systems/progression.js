// XP, levels, themes, badges and the daily challenge
import { app } from '../core/state.js';
import { perfect, round } from '../game/engine.js';

const need = (l) => 100 + l * 50;

const lvlInfo = () => {
  let x = app.S.xp,
    l = 1;
  while (x >= need(l)) {
    x -= need(l);
    l++;
  }
  return { l, x, n: need(l) };
};

const TH = {
    neon: [1, 'Neon', '#22e6ff', '#8b5cf6', '#0b0a22'],
    aurora: [3, 'Aurora', '#4ade80', '#38bdf8', '#06192b'],
    ember: [6, 'Ember', '#fb923c', '#f43f5e', '#1f0a14'],
  },
  BK = [
    [1, '◆'],
    [4, '✦'],
    [8, '◈'],
  ];

const ACH = [
  ['first', 'First Match', 'Match your first pair', (s) => s.matches >= 1],
  ['ten', '10 Perfect Matches', 'Chain 10 matches in a row', (s) => s.streak >= 10],
  ['master', 'Memory Master', 'Win a Hard or Expert board', (s) => s.master],
  ['speed', 'Speed Demon', 'Win a Classic board in under 45s', (s) => s.fast],
  ['nm', 'No Mistakes', 'Finish a perfect round', (s) => s.perfect >= 1],
  ['h', '100 Levels Completed', 'Clear 100 rounds', (s) => s.levels >= 100],
  ['sv', 'Survival Champion', 'Reach Survival level 10', (s) => s.surv >= 10],
];

const dk = (d = new Date()) => d.toLocaleDateString('en-CA');

const DAILY = [
  ['Dark Duel', 'classic', 'medium', ['dark'], 'Medium board, cards hide fast'],
  ['Shifting Sands', 'classic', 'hard', ['shift'], 'Hard board, cards move after mistakes'],
  ['Mystery Box', 'classic', 'easy', ['mys'], 'Easy board with hidden effects'],
  ['Blitz', 'speed', '', ['mys'], 'Score 1500 before time runs out'],
  ['Triple Threat', 'classic', 'medium', ['dark', 'shift', 'mys'], 'Every twist at once'],
];

const today = () => {
  let h = 0;
  for (const c of dk()) h = (h * 31 + c.charCodeAt(0)) % 997;
  return DAILY[h % DAILY.length];
};

export { need, lvlInfo, TH, BK, ACH, dk, DAILY, today };

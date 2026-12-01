// Static game configuration
import { round } from '../game/engine.js';
import { flash } from '../ui/feedback.js';

const MODES = {
  classic: ['Classic', 'Flip pairs before moves or time run out.'],
  sequence: ['Sequence', 'Repeat the glowing order. Each round adds a step.'],
  pattern: ['Pattern', 'Memorize the flash, then recreate it.'],
  speed: ['Speed', 'Beat the clock and chain combos for big multipliers.'],
  survival: ['Survival', 'Endless levels, less time, three lives.'],
};

const DF = {
    easy: [4, 4, 24, 120],
    medium: [5, 4, 28, 150],
    hard: [6, 6, 44, 300],
    expert: [8, 8, 70, 600],
  },
  DM = { chill: 1.3, std: 1, tough: 0.8 };

const SZ = [
  [3, 4],
  [4, 4],
  [4, 4],
  [5, 4],
  [5, 4],
  [6, 4],
  [6, 5],
  [6, 6],
];

const EMO = Array.from('🚀🌙⭐🔥💎🎯🎲🎵🍀🌈⚡🐙🦊🐼🍉🍕🎈🔔🧩🪐🌵🍄🦋🐳🎸🏆🔮🧊🍩🛸🦉🍒');

const SET = [
  ['sfx', 'Sound effects'],
  ['music', 'Background music'],
  ['haptic', 'Vibration'],
  ['light', 'Light theme'],
  [
    'anim',
    'Animations',
    [
      ['full', 'Full'],
      ['low', 'Low'],
      ['off', 'Off'],
    ],
  ],
  [
    'diff',
    'Difficulty',
    [
      ['chill', 'Relaxed'],
      ['std', 'Standard'],
      ['tough', 'Tough'],
    ],
  ],
];

export { MODES, DF, DM, SZ, EMO, SET };

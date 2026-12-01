// Sound effects, music and haptics (Web Audio)
import { app } from '../core/state.js';
import { R } from '../core/utils.js';
import { win } from '../game/engine.js';

let AC;
const tone = (f, d = 0.12, ty = 'sine', v = 0.12, t0 = 0, m) => {
  if (!(m ? app.S.music : app.S.sfx)) return;
  try {
    AC = AC || new (window.AudioContext || window.webkitAudioContext)();
    const o = AC.createOscillator(),
      g = AC.createGain(),
      t = AC.currentTime + t0;
    o.type = ty;
    o.frequency.value = f;
    g.gain.setValueAtTime(v, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + d);
    o.connect(g);
    g.connect(AC.destination);
    o.start(t);
    o.stop(t + d);
  } catch (e) {}
};

const arp = (a, d, ty, v) => a.forEach((f, i) => tone(f, d, ty, v, i * 0.09));

const SND = {
  flip: () => tone(520, 0.06, 'triangle'),
  ok: () => arp([660, 880], 0.14, 'sine', 0.12),
  bad: () => tone(150, 0.25, 'sawtooth', 0.09),
  win: () => arp([523, 659, 784, 1047], 0.2, 'triangle', 0.12),
  ach: () => arp([784, 988, 1175, 1568], 0.25, 'sine', 0.12),
  warn: () => tone(900, 0.05, 'square', 0.05),
  over: () => arp([400, 300, 200], 0.3, 'sawtooth', 0.08),
};

const buzz = (n) => app.S.haptic && navigator.vibrate && navigator.vibrate(n);

export function initSound() {
  setInterval(() => {
    if (app.S.music && !document.hidden)
      tone([262, 330, 392, 523, 392, 330][R(6)], 1.2, 'sine', 0.03, 0, 1);
  }, 900);
}

export { tone, arp, SND, buzz };

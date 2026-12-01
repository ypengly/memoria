// Toasts, banners, confetti and theme application
import { app } from '../core/state.js';
import { $, R } from '../core/utils.js';
import { TH } from '../systems/progression.js';

function flash(e, t, ms = 2000) {
  e.textContent = t;
  e.classList.remove('on');
  void e.offsetWidth;
  e.classList.add('on');
}

const banner = (t) => flash($('#banner'), t),
  toast = (t) => flash($('#toast'), t);

function confetti(n = 45) {
  if (app.S.anim === 'off') return;
  const c = ['#22e6ff', '#8b5cf6', '#3b82f6', '#fbbf24', '#f43f5e'];
  for (let i = 0; i < n; i++) {
    const e = document.createElement('i');
    e.style.cssText = `left:${R(100)}vw;background:${c[R(5)]};--x:${R(200) - 100}px;animation-delay:${R(400)}ms`;
    $('#fx').appendChild(e);
    setTimeout(() => e.remove(), 2200);
  }
}

function apply() {
  document.body.classList.toggle('light', !!app.S.light);
  document.body.dataset.an = app.S.anim;
  const t = TH[app.S.theme] || TH.neon,
    r = document.documentElement.style;
  r.setProperty('--a', t[2]);
  r.setProperty('--b', t[3]);
  r.setProperty('--bg', app.S.light ? '#eef2ff' : t[4]);
  app.ACC = t[2];
}

export { flash, banner, toast, confetti, apply };

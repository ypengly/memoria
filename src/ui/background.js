// Animated particle background
import { app } from '../core/state.js';
import { $ } from '../core/utils.js';

export function initBackground() {
  const c = $('#bg'),
    x = c.getContext('2d');
  let P = [];
  const rs = () => {
    c.width = innerWidth;
    c.height = innerHeight;
    P = Array.from({ length: innerWidth < 600 ? 26 : 50 }, () => ({
      x: Math.random() * c.width,
      y: Math.random() * c.height,
      r: Math.random() * 2 + 0.6,
      v: Math.random() * 0.35 + 0.1,
    }));
  };
  rs();
  addEventListener('resize', rs);
  (function f() {
    x.clearRect(0, 0, c.width, c.height);
    if (
      app.S.anim !== 'off' &&
      !(app.G && app.G.mode !== 'home' && innerWidth < 500 && app.S.anim === 'low')
    ) {
      x.fillStyle = app.ACC;
      x.globalAlpha = 0.45;
      P.forEach((p) => {
        p.y -= p.v;
        if (p.y < 0) {
          p.y = c.height;
          p.x = Math.random() * c.width;
        }
        x.beginPath();
        x.arc(p.x, p.y, p.r, 0, 7);
        x.fill();
      });
    }
    requestAnimationFrame(f);
  })();
}

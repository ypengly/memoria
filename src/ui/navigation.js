// Screen switching
import { app } from '../core/state.js';
import { $, $$ } from '../core/utils.js';
import { homeUI } from './home.js';
import { rwUI, setUI, statsUI } from './screens.js';

function go(id) {
  if (id !== 'game' && id !== 'res') {
    app.G = null;
    clearInterval(app.tick);
    $('#po').classList.remove('on');
  }
  $$('.screen').forEach((s) => s.classList.toggle('on', s.id === id));
  ({ home: homeUI, stats: statsUI, rewards: rwUI, settings: setUI })[id]?.();
}

export { go };

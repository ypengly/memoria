// Shared mutable state. Import `app` and `sel` instead of using globals.
// app.S = saved profile, app.G = active game (null on menus), app.tick = loop timer, app.ACC = theme accent colour.
export const app = { S: null, G: null, tick: 0, ACC: '#22e6ff' };
// Current home-screen selection.
export const sel = { mode: 'classic', diff: 'easy' };

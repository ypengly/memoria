import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import fs from 'node:fs';

const html = fs.readFileSync('index.html', 'utf8');
const body = html.match(/<body[^>]*>([\s\S]*?)<script type="module"/)[1];
const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
const wait = (ms) => vi.advanceTimersByTimeAsync(ms);
let app;

beforeEach(async () => {
  vi.useFakeTimers();
  vi.resetModules();
  localStorage.clear();
  document.body.innerHTML = body;
  HTMLCanvasElement.prototype.getContext = () => ({
    clearRect() {},
    beginPath() {},
    arc() {},
    fill() {},
  });
  window.requestAnimationFrame = globalThis.requestAnimationFrame = () => 0;
  await import('../src/main.js');
  app = (await import('../src/core/state.js')).app;
});
afterEach(() => vi.useRealTimers());

describe('MEMORIA', () => {
  it('renders the home screen', () => {
    expect($('#home').classList.contains('on')).toBe(true);
    expect($('#lv').textContent).toBe('1');
    expect($$('#modes button')).toHaveLength(5);
  });
  it('scores a matching pair and flips back a wrong pair', async () => {
    $('#play').click();
    await wait(4500);
    const c = $$('.card');
    expect(c).toHaveLength(16);
    const a = c[0],
      same = c.find((x, i) => i && x.dataset.s === a.dataset.s);
    a.click();
    same.click();
    expect(a.classList.contains('done')).toBe(true);
    expect(app.G.score).toBe(100);
    const x = c.find((e) => !e.classList.contains('done')),
      y = c.find((e) => e !== x && !e.classList.contains('done') && e.dataset.s !== x.dataset.s);
    x.click();
    y.click();
    await wait(900);
    expect(x.classList.contains('on')).toBe(false);
    expect(app.G.miss).toBe(1);
  });
  it('wins a classic board and saves progress', async () => {
    $('#play').click();
    await wait(4500);
    const seen = {};
    $$('.card').forEach((e) => (seen[e.dataset.s] ??= []).push(e));
    Object.values(seen).forEach((p) => {
      p[0].click();
      p[1].click();
    });
    expect($('#res').textContent).toContain('Victory');
    expect(JSON.parse(localStorage.getItem('memoria.v1')).stats.games).toBe(1);
  });
  it('plays a sequence round', async () => {
    $('#modes [data-m=sequence]').click();
    $('#play').click();
    await wait(6000);
    expect($$('.tile')).toHaveLength(9);
    app.G.seq.forEach((i) => $$('.tile')[i].click());
    expect(app.G.lvl).toBe(2);
  });
  it('plays a pattern round and pauses', async () => {
    $('#modes [data-m=pattern]').click();
    $('#play').click();
    await wait(5000);
    [...app.G.tg].forEach((i) => $$('.tile')[i].click());
    expect(app.G.lvl).toBe(2);
    $('#pause').click();
    expect($('#po').classList.contains('on')).toBe(true);
  });
});

// DOM and random helpers

const $ = (s) => document.querySelector(s),
  $$ = (s) => [...document.querySelectorAll(s)],
  R = (n) => (Math.random() * n) | 0;

const sh = (a) => {
  for (let i = a.length; --i > 0;) {
    const j = R(i + 1);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

export { $, $$, R, sh };

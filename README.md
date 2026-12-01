# MEMORIA

A browser memory game: five modes, special challenges, XP, coins, badges, unlockable themes and daily challenges. No account needed; progress is stored in `localStorage`.

## Run it

```bash
npm install
npm run dev       # local dev server
npm run build     # production build in dist/ (deploy to any static host)
npm run preview   # serve the production build
npm test          # smoke tests (Vitest + jsdom)
```

## Structure

```
index.html            screens markup (home, game, results, stats, rewards, settings)
public/favicon.svg
src/
  main.js             entry point: applies theme, runs init functions
  styles/main.css    all styling and themes
  core/
    utils.js          $, $$, R (random), sh (shuffle)
    state.js          shared state: app.S (profile), app.G (active game), sel
    storage.js        save/load via localStorage
  data/config.js      modes, difficulty grids, symbols, settings list
  systems/
    sound.js          Web Audio effects, music, haptics
    progression.js    XP/levels, themes, card backs, badges, daily challenge
  game/
    engine.js         rounds, timer loop, win/lose, scoring
    cards.js          Classic, Speed and Survival boards (dark, shifting, mystery)
    sequence.js       Sequence Memory
    pattern.js        Pattern Recall
    hud.js            in-game HUD
    input.js          clicks, keyboard, pause
    results.js        results screen, XP, coins, stats, badges
  ui/
    navigation.js     screen switching
    home.js, screens.js   home, stats, rewards, settings
    feedback.js       toasts, banners, confetti, theme
    background.js     particle background
tests/smoke.test.js   gameplay smoke tests
```

## Adding things

- New card symbols or grid sizes: `src/data/config.js`
- New badge: add a row to `ACH` in `src/systems/progression.js`
- New theme: add to `TH` in the same file
- New mode: add to `MODES`, create `src/game/<mode>.js`, and route it in `round()` and `input.js`

Mobile tip: open the dev or preview URL on your phone (same Wi-Fi) for the full touch experience.

# 🧠 MEMORIA

<div align="center">

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-Vanilla-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Vitest](https://img.shields.io/badge/Vitest-0A9EDC?style=for-the-badge&logo=vitest&logoColor=white)
![Web Audio](https://img.shields.io/badge/Web_Audio-Synthesized-FF6B6B?style=for-the-badge)
![No Accounts](https://img.shields.io/badge/No-Accounts-4CAF50?style=for-the-badge)
![LocalStorage](https://img.shields.io/badge/Save-LocalStorage-FFA500?style=for-the-badge)
![5 Modes](https://img.shields.io/badge/Modes-5-8B5CF6?style=for-the-badge)
![Mobile Ready](https://img.shields.io/badge/Mobile-Touch_Ready-0EA5E9?style=for-the-badge)

**A browser memory game.**

*Five modes · Special challenges · XP · Coins · Badges · Unlockable themes · Daily challenges*

[🚀 Run It](#-run-it) • [🎮 Modes](#-modes) • [🏗️ Architecture](#-structure) • [🔧 Adding Things](#-adding-things)

</div>

---

## 📖 Overview

**MEMORIA** is a **browser memory game** with **five modes**, **special challenges**, **XP**, **coins**, **badges**, **unlockable themes**, and **daily challenges**.

### Core Idea

> **No account needed. Progress is stored in `localStorage`.**
>
> **Five modes. Real progression. Real challenge.**

### The Game Flow

```mermaid
flowchart LR
    Home["🏠 Home<br/>pick a mode"] --> Game["🎮 Game<br/>rounds · timer"]
    Game --> Win{"Win or lose?"}
    Win -->|Win| Results["🏆 Results<br/>XP · coins · stats"]
    Win -->|Lose| Results
    Results --> Badges["🏅 Badges<br/><em>if unlocked</em>"]
    Results --> Rewards["🎁 Rewards<br/>themes · card backs"]
    Rewards --> Home
    Badges --> Home
    Home --> Daily["📅 Daily Challenge<br/><em>once per day</em>"]

    style Home fill:#61DAFB,color:#000
    style Game fill:#8B5CF6,color:#fff
    style Win fill:#FFB454,color:#000
    style Results fill:#22C55E,color:#fff
    style Badges fill:#FFD700,color:#000
    style Rewards fill:#FF6B6B,color:#fff
    style Daily fill:#0EA5E9,color:#fff
```

---

## 🚀 Run It

```bash
npm install
npm run dev       # local dev server
npm run build     # production build in dist/ (deploy to any static host)
npm run preview   # serve the production build
npm test          # smoke tests (Vitest + jsdom)
```

### 📱 Mobile Tip

> **Open the dev or preview URL on your phone** *(same Wi-Fi)* **for the full touch experience.**

---

## 🎮 Modes

> **Five modes, each with its own challenge.**

<div align="center">

| Mode | What It Tests |
|:----:|--------------|
| **🃏 Classic** | **Match pairs** — the classic memory game |
| **⚡ Speed** | **Match pairs against the clock** |
| **❤️ Survival** | **Keep going as long as you can** |
| **🌑 Shifting** | **Cards that move or change** *(dark, shifting boards)* |
| **❓ Mystery** | **Hidden information, harder to track** |
| **🔢 Sequence Memory** | **Remember and repeat a sequence** |
| **🎯 Pattern Recall** | **Reproduce a pattern from memory** |

</div>

> 💡 **Difficulty grids scale with you** — **and new symbols can be added in `src/data/config.js`.**

---

## ✨ Features

<div align="center">

| 🎮 Five Modes | 🏅 XP and Levels |
|:---:|:---:|
| **Classic · Speed · Survival · Shifting · Mystery** | **Earn XP to level up** |
| **🪙 Coins** | **🏅 Badges** |
| **Earn coins from runs** | **Unlock achievements** |
| **🎨 Unlockable Themes** | **🃏 Unlockable Card Backs** |
| **Customize the look** | **Customize your deck** |
| **📅 Daily Challenge** | **🔊 Synthesized Audio** |
| **A fresh challenge every day** | **Web Audio effects and music** · **haptics** |
| **📊 Stats** | **💾 Persistence** |
| **Track your progress** | **Progress saved in `localStorage`** |

</div>

---

## 🏗️ Structure

### System Overview

```mermaid
flowchart TB
    subgraph SHELL["📄 Shell"]
        HTML["index.html<br/>screens markup<br/>(home · game · results<br/>stats · rewards · settings)"]
        CSS["styles/main.css<br/>all styling and themes"]
    end

    subgraph CORE["⚙️ Core"]
        Utils["utils.js<br/>$ · $$ · R · sh"]
        State["state.js<br/>shared state<br/>app.S · app.G · sel"]
        Storage["storage.js<br/>save/load via localStorage"]
    end

    subgraph DATA["📦 Data"]
        Config["config.js<br/>modes · difficulty grids<br/>symbols · settings"]
    end

    subgraph SYSTEMS["🔧 Systems"]
        Sound["sound.js<br/>Web Audio · music · haptics"]
        Progression["progression.js<br/>XP/levels · themes<br/>card backs · badges<br/>daily challenge"]
    end

    subgraph GAME["🎮 Game"]
        Engine["engine.js<br/>rounds · timer · win/lose<br/>scoring"]
        Cards["cards.js<br/>Classic · Speed · Survival<br/>(dark, shifting, mystery)"]
        Sequence["sequence.js<br/>Sequence Memory"]
        Pattern["pattern.js<br/>Pattern Recall"]
        HUD["hud.js<br/>in-game HUD"]
        Input["input.js<br/>clicks · keyboard · pause"]
        Results["results.js<br/>results · XP · coins<br/>stats · badges"]
    end

    subgraph UI["🖥️ UI"]
        Navigation["navigation.js<br/>screen switching"]
        Screens["home.js · screens.js<br/>home · stats · rewards<br/>settings"]
        Feedback["feedback.js<br/>toasts · banners<br/>confetti · theme"]
        Background["background.js<br/>particle background"]
    end

    subgraph ENTRY["🚀 Entry"]
        Main["main.js<br/>applies theme<br/>runs init functions"]
    end

    ENTRY --> SHELL
    ENTRY --> CORE
    ENTRY --> SYSTEMS
    ENTRY --> GAME
    ENTRY --> UI

    style SHELL fill:#E34F26,color:#fff
    style CORE fill:#61DAFB,color:#000
    style DATA fill:#22C55E,color:#fff
    style SYSTEMS fill:#8B5CF6,color:#fff
    style GAME fill:#FFB454,color:#000
    style UI fill:#FF6B6B,color:#fff
    style ENTRY fill:#0f3460,color:#fff
```

### 📂 Project Structure

```
memoria/
├── index.html            screens markup
│                         (home, game, results, stats,
│                          rewards, settings)
├── public/
│   └── favicon.svg
│
├── src/
│   ├── main.js           entry point: applies theme,
│   │                     runs init functions
│   ├── styles/
│   │   └── main.css      all styling and themes
│   │
│   ├── core/
│   │   ├── utils.js      $ · $$ · R (random) · sh (shuffle)
│   │   ├── state.js      shared state:
│   │   │                 app.S (profile) · app.G (active game) · sel
│   │   └── storage.js    save/load via localStorage
│   │
│   ├── data/
│   │   └── config.js     modes · difficulty grids
│   │                     symbols · settings list
│   │
│   ├── systems/
│   │   ├── sound.js      Web Audio effects · music · haptics
│   │   └── progression.js XP/levels · themes · card backs
│   │                     badges · daily challenge
│   │
│   ├── game/
│   │   ├── engine.js     rounds · timer loop · win/lose · scoring
│   │   ├── cards.js      Classic · Speed · Survival boards
│   │   │                 (dark, shifting, mystery)
│   │   ├── sequence.js   Sequence Memory
│   │   ├── pattern.js    Pattern Recall
│   │   ├── hud.js        in-game HUD
│   │   ├── input.js      clicks · keyboard · pause
│   │   └── results.js    results screen · XP · coins · stats · badges
│   │
│   └── ui/
│       ├── navigation.js screen switching
│       ├── home.js       home screen
│       ├── screens.js    stats · rewards · settings
│       ├── feedback.js   toasts · banners · confetti · theme
│       └── background.js particle background
│
└── tests/
    └── smoke.test.js     gameplay smoke tests
```

### Design Principles

<div align="center">

| Principle | Implementation |
|:---------:|---------------|
| **🧩 Systems are separated** | **Core · Data · Systems · Game · UI** — each folder has one job |
| **📊 Config is data** | **Modes · grids · symbols · settings** live in `src/data/config.js` |
| **🔧 Progression is one file** | **XP, levels, themes, card backs, badges, and the daily challenge** all live in `src/systems/progression.js` |
| **🎮 Modes are pluggable** | **Each mode is its own module** — **Classic, Speed, Survival, Shifting, Mystery, Sequence, Pattern** |
| **💾 No backend** | **Progress saved in `localStorage`** — **no accounts needed** |
| **🔊 Audio is synthesized** | **Web Audio effects and music** — **no audio files** |
| **📱 Touch-first** | **Mobile is a first-class experience** — **test it on your phone** |
| **🧪 Smoke tests** | **Vitest + jsdom** — **gameplay is verified in CI** |

</div>

---

## 🔧 Adding Things

> **Four concrete extension paths — most additions need only one file.**

<div align="center">

| What to Add | Where |
|:-----------:|-------|
| **🎨 New card symbols or grid sizes** | **`src/data/config.js`** |
| **🏅 New badge** | **Add a row to `ACH` in `src/systems/progression.js`** |
| **🎨 New theme** | **Add to `TH` in the same file** |
| **🎮 New mode** | **1. Add to `MODES`**<br/>**2. Create `src/game/<mode>.js`**<br/>**3. Route it in `round()` and `input.js`** |

</div>

---

## 🗺️ Roadmap

### ✅ Current

- [x] HTML5 + CSS3 + vanilla JavaScript foundation
- [x] Vite dev server, production build, and preview
- [x] Vitest + jsdom smoke tests
- [x] **Five core modes** — Classic, Speed, Survival, Shifting, Mystery
- [x] **Two special modes** — Sequence Memory, Pattern Recall
- [x] **Difficulty grids** that scale with the player
- [x] **XP and levels**
- [x] **Coins** earned from runs
- [x] **Badges** unlocked by achievements
- [x] **Unlockable themes** — customize the look
- [x] **Unlockable card backs** — customize your deck
- [x] **Daily challenge** — a fresh challenge each day
- [x] **Stats screen** — track your progress
- [x] **Rewards screen** — see what you've unlocked
- [x] **Settings screen**
- [x] **Synthesized audio** via Web Audio — no audio files
- [x] **Music**
- [x] **Haptics** on supported devices
- [x] **Progress saved in `localStorage`** — no accounts needed
- [x] **Mobile-friendly touch experience**
- [x] **Particle background**
- [x] **Toasts, banners, confetti, theme system**
- [x] **Keyboard input and pause**
- [x] **Separated architecture** — core, data, systems, game, and UI
- [x] **Config-driven content** — symbols, grids, modes, and settings
- [x] **Pluggable mode architecture** — new modes are one file plus wiring

### 🔜 Future Ideas

- [ ] **Additional modes** beyond the current seven
- [ ] **Additional themes** and card backs
- [ ] **Additional badges**
- [ ] **Local leaderboards** — best scores per mode
- [ ] **Ghost replay** — see how you lost
- [ ] **Accessibility options** — colorblind palettes, reduced motion
- [ ] **PWA support** — install and play offline
- [ ] **Localization** — bilingual UI
- [ ] **Cloud sync** *(opt-in)* — for progress across devices
- [ ] **Daily challenge streaks** — track consecutive days

---

## 🤝 Contributing

Contributions are welcome. Please:

1. Fork the repository
2. **Keep the folder separation** — core, data, systems, game, and UI each have one job
3. **Keep content in `src/data/config.js`** — symbols, grids, modes, and settings are data
4. **Keep progression in `src/systems/progression.js`** — XP, levels, themes, badges, and the daily challenge live together
5. **Keep modes pluggable** — each mode should be one file plus wiring
6. **Preserve `localStorage` compatibility** without a migration path
7. **Keep audio synthesized** — no audio files
8. **Add smoke tests for any new mode or rule**
9. **Test on your phone** before submitting
10. Submit a Pull Request

### Guidelines

- **Never require an account** — the game must work from `localStorage`
- **Never add a backend** — the game must run from any static host
- **Never break the mode structure** — each mode is a module
- **Never break existing saves** without a migration path
- **Never present a stub as a feature**

---

## 📜 License

MIT — see [LICENSE](LICENSE) for details.

---

## 🙏 Acknowledgments

- **Web Audio API** — for effects and music with no audio files
- **Vitest + jsdom** — for tests that run in a second
- **Every memory game that ever made you stare at a card longer than you meant to** — this one's for you

---

<div align="center">

### 🧠 MATCH. REMEMBER. LEVEL UP. UNLOCK.

**A browser memory game.**

**Five modes. Real progression. No account needed.**

<br>

> 💾 **Progress saved in `localStorage`.** **Open it on your phone for the full touch experience.**

<br>

⭐ If MEMORIA kept your memory sharp, consider giving it a star.

<br>

[⬆ Back to Top](#-memoria)

</div>

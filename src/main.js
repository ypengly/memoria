import './styles/main.css';
import './core/storage.js';
import { apply } from './ui/feedback.js';
import { homeUI, initHome } from './ui/home.js';
import { initScreens } from './ui/screens.js';
import { initInput } from './game/input.js';
import { initSound } from './systems/sound.js';
import { initBackground } from './ui/background.js';

apply();
initHome();
initScreens();
initInput();
initSound();
initBackground();
homeUI();

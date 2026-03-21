import './styles.css';

import { createHomeTab } from './tabs/home.js';
import { createMenuTab } from './tabs/menu.js';

createHomeTab();

document.getElementById('home-btn').addEventListener('click', createHomeTab);
document.getElementById('menu-btn').addEventListener('click', createMenuTab);

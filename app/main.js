// Router and shell behaviour: maps a hash route to its view, marks the active nav link,
// and toggles the phone menu.

import { overview, population, economy, labourView, regionsView, sources } from './views.js';

const routes = {
  '/': { title: 'Overview', view: overview },
  '/population': { title: 'Population', view: population },
  '/economy': { title: 'Economy', view: economy },
  '/labour': { title: 'Labour', view: labourView },
  '/regions': { title: 'Regions', view: regionsView },
  '/sources': { title: 'Sources', view: sources },
};

const content = document.getElementById('content');
const nav = document.getElementById('nav');
const menuBtn = document.getElementById('menuBtn');

function currentPath() {
  const raw = location.hash.replace(/^#/, '');
  return routes[raw] ? raw : '/';
}

function render() {
  const path = currentPath();
  const route = routes[path];
  content.innerHTML = route.view();
  document.title = `${route.title} — Valdoria Statistical Office`;
  for (const link of nav.querySelectorAll('a')) {
    const target = link.getAttribute('href').replace(/^#/, '') || '/';
    if (target === path) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  }
  closeMenu();
  content.focus({ preventScroll: true });
  window.scrollTo(0, 0);
}

function closeMenu() {
  nav.classList.remove('open');
  menuBtn.setAttribute('aria-expanded', 'false');
}

menuBtn.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', String(open));
});

// Close the phone menu when a link inside it is chosen.
nav.addEventListener('click', (e) => {
  if (e.target.closest('a')) closeMenu();
});

window.addEventListener('hashchange', render);
render();
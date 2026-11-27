// A deal finder: every deal and a page for each, on hash routes. The deals are in
// data.js, so the site needs no network to show them; each deal links out to its store.
//
//   #/            the list, with search, filters and sorting
//   #/deal/<id>   one deal, with its signal and any same-product comparison
//
// window.__shotReady is false while a page renders and true once it is on screen, so a
// screenshot script knows when to capture.

import { deals } from './data.js';
import { deal, list, missing, rows } from './views.js';

const app = document.getElementById('app');

const state = { q: '', category: 'All categories', store: 'All stores', minOff: 'Any discount', sort: 'Biggest % off' };

// A filtered view is shareable: ?q=OLED, ?category=TVs, ?store=Amazon,
// ?minOff=40%25%20off%20or%20more and ?sort=Lowest%20price preset the controls.
{
  const params = new URLSearchParams(location.search);
  const q = params.get('q');
  if (q) state.q = q;
  const category = params.get('category');
  if (category) state.category = category;
  const store = params.get('store');
  if (store) state.store = store;
  const minOff = params.get('minOff');
  if (minOff) state.minOff = minOff;
  const sort = params.get('sort');
  if (sort) state.sort = sort;
}

const MIN_OFF = { 'Any discount': 0, '20% off or more': 20, '30% off or more': 30, '40% off or more': 40, '50% off or more': 50 };
const SIGNAL_ORDER = { 'new-low': 0, strong: 1, routine: 2 };
const pct = (d) => Math.round((1 - d.price / d.was) * 100);

function filtered() {
  const q = state.q.trim().toLowerCase();
  const min = MIN_OFF[state.minOff] ?? 0;
  let out = deals.filter(
    (d) =>
      (state.category === 'All categories' || d.category === state.category) &&
      (state.store === 'All stores' || d.store === state.store) &&
      pct(d) >= min &&
      (q === '' || `${d.title} ${d.store} ${d.category}`.toLowerCase().includes(q)),
  );
  if (state.sort === 'Biggest % off') out = [...out].sort((a, b) => pct(b) - pct(a) || a.price - b.price);
  else if (state.sort === 'Biggest $ saving') out = [...out].sort((a, b) => b.was - b.price - (a.was - a.price));
  else if (state.sort === 'Lowest price') out = [...out].sort((a, b) => a.price - b.price);
  else if (state.sort === 'Highest price') out = [...out].sort((a, b) => b.price - a.price);
  else if (state.sort === 'New lows first')
    out = [...out].sort((a, b) => SIGNAL_ORDER[a.signal] - SIGNAL_ORDER[b.signal] || pct(b) - pct(a));
  return out;
}

function counts() {
  return {
    total: deals.length,
    newLow: deals.filter((d) => d.signal === 'new-low').length,
    biggestSaving: Math.max(...deals.map((d) => d.was - d.price)),
    categories: [...new Set(deals.map((d) => d.category))].sort(),
    stores: [...new Set(deals.map((d) => d.store))].sort(),
  };
}

function renderList() {
  app.innerHTML = list(filtered(), state, counts(), deals);
  const grid = app.querySelector('.grid');
  const count = app.querySelector('.count');
  const refresh = () => {
    const shown = filtered();
    grid.innerHTML = rows(shown, deals);
    count.innerHTML = `<strong>${shown.length}</strong> deal${shown.length === 1 ? '' : 's'} shown · ${counts().newLow} new lows · biggest saving $${counts().biggestSaving.toLocaleString('en-US')}`;
  };
  app.querySelector('#q').addEventListener('input', (e) => {
    state.q = e.target.value;
    refresh();
  });
  app.querySelector('#category').addEventListener('change', (e) => {
    state.category = e.target.value;
    refresh();
  });
  app.querySelector('#store').addEventListener('change', (e) => {
    state.store = e.target.value;
    refresh();
  });
  app.querySelector('#minOff').addEventListener('change', (e) => {
    state.minOff = e.target.value;
    refresh();
  });
  app.querySelector('#sort').addEventListener('change', (e) => {
    state.sort = e.target.value;
    refresh();
  });
}

function render() {
  window.__shotReady = false;
  const match = location.hash.match(/^#\/deal\/([^/?]+)/);
  if (match) {
    const found = deals.find((d) => d.id === decodeURIComponent(match[1]));
    document.title = `${found ? found.title : 'Not found'} | Bargain Radar`;
    app.innerHTML = found ? deal(found, deals) : missing();
  } else {
    document.title = 'Bargain Radar — Black Friday deal finder';
    renderList();
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener('hashchange', render);
render();

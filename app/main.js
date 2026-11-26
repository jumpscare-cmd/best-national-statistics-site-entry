// Router and page wiring for Japan by the Numbers. Hash routes:
//
//   #/                overview dashboard
//   #/population      population and age structure
//   #/prefectures     sortable, searchable table of all 47 prefectures
//   #/economy         GDP, trade and employment
//   #/sources         where every figure came from
//
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

import { economy, missing, overview, population, prefecturesTable, sourcesPage } from './views.js';

const app = document.getElementById('app');
const navLinks = [...document.querySelectorAll('nav a[data-route]')];

// State for the prefecture table: kept while the visitor stays on the page.
const tableState = { sortKey: 'pop', sortDir: 'desc', query: '' };

function currentRoute() {
  const hash = location.hash.replace(/^#/, '');
  if (hash === '' || hash === '/') return 'overview';
  const name = hash.replace(/^\//, '').split('/')[0];
  return ['population', 'prefectures', 'economy', 'sources'].includes(name) ? name : 'missing';
}

function render() {
  window.__shotReady = false;
  const route = currentRoute();
  const titles = {
    overview: 'Japan by the Numbers',
    population: 'Population & Age | Japan by the Numbers',
    prefectures: 'Prefectures | Japan by the Numbers',
    economy: 'Economy | Japan by the Numbers',
    sources: 'Sources | Japan by the Numbers',
    missing: 'Not found | Japan by the Numbers',
  };
  document.title = titles[route];
  navLinks.forEach((a) => {
    const on = a.dataset.route === route || (route === 'missing' && a.dataset.route === 'overview');
    a.classList.toggle('active', on);
    if (on) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
  if (route === 'overview') app.innerHTML = overview();
  else if (route === 'population') app.innerHTML = population();
  else if (route === 'prefectures') app.innerHTML = prefecturesTable(tableState);
  else if (route === 'economy') app.innerHTML = economy();
  else if (route === 'sources') app.innerHTML = sourcesPage();
  else app.innerHTML = missing();
  if (route === 'prefectures') wireTable();
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

// Sorting and filtering for the prefecture table. Re-rendering keeps the
// visitor's sort and search, and keeps focus in the search box.
function wireTable() {
  const search = document.getElementById('pref-search');
  app.querySelectorAll('button[data-sort]').forEach((button) => {
    button.addEventListener('click', () => {
      const key = button.dataset.sort;
      if (tableState.sortKey === key) {
        tableState.sortDir = tableState.sortDir === 'asc' ? 'desc' : 'asc';
      } else {
        tableState.sortKey = key;
        tableState.sortDir = key === 'name' || key === 'capital' ? 'asc' : 'desc';
      }
      render();
    });
  });
  if (search) {
    search.addEventListener('input', () => {
      tableState.query = search.value;
      const caret = search.selectionStart;
      render();
      const again = document.getElementById('pref-search');
      if (again) {
        again.focus();
        again.setSelectionRange(caret, caret);
      }
    });
  }
}

window.addEventListener('hashchange', render);
render();

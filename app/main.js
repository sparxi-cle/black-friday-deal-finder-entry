// DealHunt: a Black Friday deal finder. One page, two hash routes, all data local.
//
//   #/            the deal list, with search and filters
//   #/deal/<id>   one deal, with its full check record
//
// window.__shotReady is false while a page renders and true once it is on screen, so a screenshot
// script knows when to capture.

import { deals } from './deals.js';
import { categories, filterDeals, sortDeals, stores } from './filters.js';
import { dealPage, listPage, missingPage } from './views.js';

const app = document.getElementById('app');
const cats = categories(deals);
const storeList = stores(deals);

const state = { query: '', category: 'All', store: 'All', minDiscount: 0, sort: 'best' };

function shownDeals() {
  return sortDeals(filterDeals(deals, state), state.sort);
}

function render() {
  window.__shotReady = false;
  const match = location.hash.match(/^#\/deal\/([^/?]+)/);
  if (match) {
    const found = deals.find((d) => d.id === decodeURIComponent(match[1]));
    document.title = `${found ? found.title : 'Deal not found'} | DealHunt`;
    app.innerHTML = found ? dealPage(found) : missingPage();
  } else {
    document.title = 'DealHunt — Black Friday deal finder';
    app.innerHTML = listPage(state, shownDeals(), deals.length, cats, storeList);
    wireList();
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

function wireList() {
  const search = document.getElementById('search');
  search.addEventListener('input', () => {
    state.query = search.value;
    render();
    const again = document.getElementById('search');
    again.focus();
    again.setSelectionRange(again.value.length, again.value.length);
  });
  document.querySelectorAll('.chips').forEach((box) => {
    box.addEventListener('click', (event) => {
      const button = event.target.closest('button[data-filter]');
      if (!button) return;
      const kind = box.dataset.kind;
      const value = button.dataset.filter;
      if (kind === 'category') state.category = value;
      else if (kind === 'store') state.store = value;
      else if (kind === 'discount') state.minDiscount = Number(value);
      render();
    });
  });
  document.getElementById('sort').addEventListener('change', (event) => {
    state.sort = event.target.value;
    render();
  });
}

window.addEventListener('hashchange', render);
render();

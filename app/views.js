// HTML for the deal finder, built from the deal data. Every value is escaped before it goes into the page.
// The list shows each deal as a card; the detail page shows one deal with its full check record.

import { CHECKED_LABEL } from './deals.js';
import { percentOff, saved, verdict } from './filters.js';

const escape = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const usd = (n) => `$${n.toLocaleString('en-US', { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 })}`;
const checkedLine = (d) => `${CHECKED_LABEL} · ${escape(d.source)}`;

function chip(value, current, label) {
  const on = value === current ? ' aria-pressed="true" class="chip on"' : ' class="chip"';
  return `<button type="button" data-filter="${escape(value)}"${on}>${escape(label)}</button>`;
}

export function filterBar(state, cats, storeList) {
  const catChips = ['All', ...cats].map((c) => chip(c, state.category, c)).join('');
  const storeChips = ['All', ...storeList].map((s) => chip(s, state.store, s)).join('');
  const discChips = [0, 20, 40, 50]
    .map((n) => chip(String(n), String(state.minDiscount), n === 0 ? 'Any discount' : `${n}% off or more`))
    .join('');
  return `<section class="filters" aria-label="Search and filters">
  <label class="search">Search deals
    <input type="search" id="search" value="${escape(state.query)}" placeholder="Try “TV”, “headphones”, “Walmart”…" autocomplete="off">
  </label>
  <div class="group"><span class="group-label">Category</span><div class="chips" data-kind="category">${catChips}</div></div>
  <div class="group"><span class="group-label">Store</span><div class="chips" data-kind="store">${storeChips}</div></div>
  <div class="group"><span class="group-label">Discount</span><div class="chips" data-kind="discount">${discChips}</div></div>
  <label class="sort">Sort by
    <select id="sort">
      <option value="best"${state.sort === 'best' ? ' selected' : ''}>Biggest discount first</option>
      <option value="saving"${state.sort === 'saving' ? ' selected' : ''}>Most dollars saved</option>
      <option value="price"${state.sort === 'price' ? ' selected' : ''}>Lowest price first</option>
      <option value="name"${state.sort === 'name' ? ' selected' : ''}>Name A to Z</option>
    </select>
  </label>
</section>`;
}

export function dealCard(d) {
  const v = verdict(d);
  return `<article class="card">
  <div class="card-top"><span class="store">${escape(d.store)}</span><span class="cat">${escape(d.category)}</span></div>
  <h2><a href="#/deal/${encodeURIComponent(d.id)}">${escape(d.title)}</a></h2>
  <p class="prices"><span class="now">${usd(d.price)}</span> <s class="was">${usd(d.was)}</s> <span class="off">${percentOff(d)}% off</span></p>
  <p class="save">You save ${usd(saved(d))}</p>
  <p class="verdict ${v.level}">${v.label}</p>
  <p class="note">${escape(d.note)}</p>
  <p class="checked">${checkedLine(d)}</p>
  <p class="actions"><a class="go" href="${escape(d.url)}" target="_blank" rel="noopener">View at ${escape(d.store)} ↗</a></p>
</article>`;
}

export function dealList(shown, total) {
  if (shown.length === 0) {
    return `<p class="empty">No deal matches those filters. Try clearing the search or picking a lower discount.</p>`;
  }
  return `<p class="count">Showing <strong>${shown.length}</strong> of ${total} verified deals · sorted by biggest discount</p>
<div class="grid">${shown.map(dealCard).join('')}</div>`;
}

export function listPage(state, shown, total, cats, storeList) {
  return `<h1>Black Friday deal finder</h1>
<p class="intro">46 real deals, every price checked tonight at the store — sale price, usual price, discount and check time on each card. Prices were verified Sat 28 Nov 2026; confirm the price on the store page before you buy.</p>
${filterBar(state, cats, storeList)}
${dealList(shown, total)}`;
}

export function dealPage(d) {
  const v = verdict(d);
  return `<p class="back"><a href="#/">&larr; All 46 deals</a></p>
<article class="detail">
  <div class="card-top"><span class="store">${escape(d.store)}</span><span class="cat">${escape(d.category)}</span></div>
  <h1>${escape(d.title)}</h1>
  <p class="prices big"><span class="now">${usd(d.price)}</span> <s class="was">${usd(d.was)}</s> <span class="off">${percentOff(d)}% off</span></p>
  <p class="save">You save ${usd(saved(d))} off the usual price.</p>
  <p class="verdict ${v.level}">${v.label} — ${percentOff(d)}% below the usual price of ${usd(d.was)}.</p>
  <p class="note">${escape(d.note)}</p>
  <dl class="facts">
    <dt>Store</dt><dd>${escape(d.store)}</dd>
    <dt>Category</dt><dd>${escape(d.category)}</dd>
    <dt>Sale price</dt><dd>${usd(d.price)}</dd>
    <dt>Usual price</dt><dd>${usd(d.was)}</dd>
    <dt>Discount</dt><dd>${percentOff(d)}% off, ${usd(saved(d))} saved</dd>
    <dt>Price checked</dt><dd>${CHECKED_LABEL}</dd>
    <dt>Read in</dt><dd>${escape(d.source)}</dd>
  </dl>
  <p class="actions"><a class="go" href="${escape(d.url)}" target="_blank" rel="noopener">View at ${escape(d.store)} ↗</a></p>
  <p class="fine">Prices move during Black Friday. This price was verified at the time above; the store page is the final word.</p>
</article>`;
}

export function missingPage() {
  return `<h1>Deal not found</h1>
<p>There is no deal at this address. <a href="#/">See all 46 deals</a>.</p>`;
}

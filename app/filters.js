// Filtering and sorting for the deal finder. Pure functions: given the deals and a state, return the deals
// to show, in order. Nothing here touches the page.

/** The discount of a deal, as a whole percent. */
export function percentOff(d) {
  return Math.round((1 - d.price / d.was) * 100);
}

/** How much money a deal saves, in dollars. */
export function saved(d) {
  return Math.round((d.was - d.price) * 100) / 100;
}

/** The honest verdict for a deal, from its discount alone. */
export function verdict(d) {
  const p = percentOff(d);
  if (p >= 50) return { label: 'Big saving', level: 'big' };
  if (p >= 30) return { label: 'Strong deal', level: 'strong' };
  if (p >= 20) return { label: 'Good deal', level: 'good' };
  return { label: 'Modest saving', level: 'modest' };
}

/** The distinct categories present, in first-seen order. */
export function categories(deals) {
  const seen = [];
  for (const d of deals) if (!seen.includes(d.category)) seen.push(d.category);
  return seen;
}

/** The distinct stores present, in first-seen order. */
export function stores(deals) {
  const seen = [];
  for (const d of deals) if (!seen.includes(d.store)) seen.push(d.store);
  return seen;
}

/**
 * Filter the deals by the state: a search string, a category, a store and a minimum discount.
 * The search matches the title, store and category, case-insensitively.
 */
export function filterDeals(deals, state) {
  const q = state.query.trim().toLowerCase();
  return deals.filter((d) => {
    if (q !== '' && !`${d.title} ${d.store} ${d.category}`.toLowerCase().includes(q)) return false;
    if (state.category !== 'All' && d.category !== state.category) return false;
    if (state.store !== 'All' && d.store !== state.store) return false;
    if (percentOff(d) < state.minDiscount) return false;
    return true;
  });
}

/**
 * Sort the filtered deals. 'best' puts the biggest discount first (then the biggest saving); 'price' the
 * cheapest first; 'saving' the most dollars saved first; 'name' A to Z.
 */
export function sortDeals(shown, sort) {
  const list = [...shown];
  if (sort === 'price') list.sort((a, b) => a.price - b.price || percentOff(b) - percentOff(a));
  else if (sort === 'saving') list.sort((a, b) => saved(b) - saved(a) || percentOff(b) - percentOff(a));
  else if (sort === 'name') list.sort((a, b) => a.title.localeCompare(b.title));
  else list.sort((a, b) => percentOff(b) - percentOff(a) || saved(b) - saved(a));
  return list;
}

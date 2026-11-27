// HTML for each page, built from the deal data. Every value is escaped before it goes
// into the page. A deal card shows everything a shopper needs at a glance: product,
// store, sale price, usual price, discount, the honest signal and when it was checked.

const escape = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const usd = (n) => `$${Number(n).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).replace(/\.00$/, '')}`;
const percentOff = (d) => Math.round((1 - d.price / d.was) * 100);
const saved = (d) => d.was - d.price;
const day = (iso) => new Date(iso).toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'UTC' }) + ' UTC';

const SIGNAL_LABEL = { 'new-low': 'NEW LOW', strong: 'STRONG PRICE', routine: 'ROUTINE SALE' };

export function signalBadge(d) {
  return `<span class="signal ${escape(d.signal)}">${escape(SIGNAL_LABEL[d.signal] || d.signal)}</span>`;
}

export function card(d) {
  return `<article class="card">
  <h3><a href="#/deal/${encodeURIComponent(d.id)}">${escape(d.title)}</a></h3>
  <p class="meta"><span class="store">${escape(d.store)}</span> · <span class="cat">${escape(d.category)}</span></p>
  <p class="price"><strong>${usd(d.price)}</strong> <s>${usd(d.was)}</s> <span class="off">${percentOff(d)}% off</span></p>
  <p class="save">You save ${usd(saved(d))}</p>
  <p>${signalBadge(d)}</p>
  <p class="note">${escape(d.note)}</p>
  <p class="checked">Checked ${day(d.checked)} · ${escape(d.source)}</p>
  <p><a class="buy" href="${escape(d.url)}" rel="noopener" target="_blank">View at ${escape(d.store)} ↗</a></p>
</article>`;
}

export function rows(deals) {
  if (deals.length === 0) return '<p class="empty">No deal matches. Try a different search or filter.</p>';
  return deals.map(card).join('');
}

export function sameProduct(d, all) {
  const others = all.filter((x) => x.title === d.title && x.id !== d.id).sort((a, b) => a.price - b.price);
  if (others.length === 0) return '';
  const lines = others
    .map(
      (x) =>
        `<li><strong>${usd(x.price)}</strong> at ${escape(x.store)} (usually ${usd(x.was)}, ${percentOff(x)}% off) — <a href="#/deal/${encodeURIComponent(x.id)}">see it</a></li>`,
    )
    .join('');
  return `<h2>Same product at another store</h2><ul class="compare">${lines}</ul>`;
}

export function list(deals, state, counts) {
  const catOptions = ['All categories', ...counts.categories]
    .map((c) => `<option${state.category === c ? ' selected' : ''}>${escape(c)}</option>`)
    .join('');
  const storeOptions = ['All stores', ...counts.stores]
    .map((s) => `<option${state.store === s ? ' selected' : ''}>${escape(s)}</option>`)
    .join('');
  const offOptions = ['Any discount', '20% off or more', '30% off or more', '40% off or more', '50% off or more']
    .map((o) => `<option${state.minOff === o ? ' selected' : ''}>${escape(o)}</option>`)
    .join('');
  const sortOptions = ['Biggest % off', 'Biggest $ saving', 'Lowest price', 'Highest price']
    .map((o) => `<option${state.sort === o ? ' selected' : ''}>${escape(o)}</option>`)
    .join('');
  return `<h1>Black Friday deal finder</h1>
<p class="intro">${counts.total} real deals, checked today — every price read on 27 November 2026 from a deals source that names its store. Prices can change or sell out; confirm at the store before you buy.</p>
<form class="controls" onsubmit="return false">
  <label>Search <input type="search" id="q" value="${escape(state.q)}" placeholder="Try “OLED”, “laptop”, “Dyson”…"></label>
  <label>Category <select id="category">${catOptions}</select></label>
  <label>Store <select id="store">${storeOptions}</select></label>
  <label>Discount <select id="minOff">${offOptions}</select></label>
  <label>Sort by <select id="sort">${sortOptions}</select></label>
</form>
<p class="count"><strong>${deals.length}</strong> deal${deals.length === 1 ? '' : 's'} shown · ${counts.newLow} new lows · biggest saving ${usd(counts.biggestSaving)}</p>
<section class="grid">${rows(deals)}</section>`;
}

export function deal(d, all) {
  return `<p><a href="#/">&larr; All deals</a></p>
<h1>${escape(d.title)}</h1>
<p class="meta"><span class="store">${escape(d.store)}</span> · <span class="cat">${escape(d.category)}</span></p>
<p class="price big"><strong>${usd(d.price)}</strong> <s>${usd(d.was)}</s> <span class="off">${percentOff(d)}% off</span></p>
<p class="save">You save ${usd(saved(d))} off the usual ${usd(d.was)}.</p>
<p>${signalBadge(d)}</p>
<h2>Is it really a deal?</h2>
<p>${escape(d.note)}</p>
<dl>
  <dt>Store</dt><dd>${escape(d.store)}</dd>
  <dt>Category</dt><dd>${escape(d.category)}</dd>
  <dt>Price</dt><dd>${usd(d.price)}, usually ${usd(d.was)} (${percentOff(d)}% off)</dd>
  <dt>Checked</dt><dd>${day(d.checked)}</dd>
  <dt>Read in</dt><dd>${escape(d.source)}</dd>
</dl>
<p><a class="buy" href="${escape(d.url)}" rel="noopener" target="_blank">View it at ${escape(d.store)} ↗</a></p>
${sameProduct(d, all)}`;
}

export function missing() {
  return `<h1>Not found</h1>
<p>There is no deal at this address. <a href="#/">See all deals</a>.</p>`;
}

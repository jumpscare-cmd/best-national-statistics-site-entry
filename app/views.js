// HTML for each page of the site, built from the data in data.js and the
// charts in charts.js. Every value shown is escaped before it goes into the
// page; numbers come from data.js, never from the address bar.

import { ageStructure, exportGoods, gdpSeries, headline, populationCensus, prefectures, sectorShares, sources, trade2024, unemploymentSeries } from './data.js';
import { barChart, donutChart, lineChart, stackedBars } from './charts.js';

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const fmt = (n) => n.toLocaleString('en-US');
const signed = (n) => (n > 0 ? `+${n.toFixed(2)}%` : `${n.toFixed(2)}%`);

function kpiCard(item) {
  return `<article class="kpi">
    <p class="kpi-value">${esc(item.value)}</p>
    <h3>${esc(item.label)}</h3>
    <p class="kpi-detail">${esc(item.detail)}</p>
    <p class="kpi-source">Source: ${esc(item.source)}</p>
  </article>`;
}

function sourceNote(text) {
  return `<p class="source-note">Source: ${esc(text)}</p>`;
}

export function overview() {
  const top5 = [...prefectures].slice(0, 5).map((p) => ({
    label: p.name, value: p.pop, display: `${(p.pop / 1000000).toFixed(2)}m`,
  }));
  const popLine = lineChart(
    populationCensus.map((d) => ({ label: String(d.year), value: d.pop })),
    { unit: 'm', decimals: 1, aria: 'Japan population by census year, 1950 to 2025, in millions' },
  );
  const top5Bars = barChart(top5, { aria: 'Five largest prefectures by population in 2025' });
  return `<h1>Japan by the numbers</h1>
<p class="lede">The population, the economy and the 47 prefectures of Japan — from the
country's own published statistics, kept in one place and kept up to date.</p>

<section class="kpi-grid" aria-label="Headline figures">
  ${kpiCard(headline.population)}
  ${kpiCard(headline.olderShare)}
  ${kpiCard(headline.gdp)}
  ${kpiCard(headline.unemployment)}
</section>

<div class="two-col">
  <section class="card">
    <h2>Population: peak and decline</h2>
    <p>Japan's population peaked at 128.1 million in the 2010 census and has
    fallen at every census since. The 2025 count is the steepest five-year
    fall on record.</p>
    ${popLine}
    ${sourceNote('Statistics Bureau of Japan, Population Census 1950–2025 (2025: preliminary count).')}
    <p><a href="#/population">See the full population story &rarr;</a></p>
  </section>
  <section class="card">
    <h2>Largest prefectures</h2>
    <p>Tokyo alone holds 14.25 million people — 11.6% of the country. The top
    five prefectures together hold more than half of Japan.</p>
    ${top5Bars}
    ${sourceNote('Statistics Bureau of Japan, 2025 Population Census, preliminary counts.')}
    <p><a href="#/prefectures">All 47 prefectures, sortable &rarr;</a></p>
  </section>
</div>

<section class="card">
  <h2>Economy at a glance</h2>
  <p>Nominal GDP was $4.19 trillion in 2024 — the world's fourth-largest
  economy — with GDP per capita of $33,797. Unemployment, at 2.5%, is among
  the lowest in the developed world, and exports of goods reached $707.4
  billion against imports of $742.7 billion.</p>
  <p><a href="#/economy">GDP, trade and jobs in detail &rarr;</a></p>
</section>

<section class="card">
  <h2>How to use this site</h2>
  <ul>
    <li><a href="#/population">Population &amp; age</a> — the census trend, the ageing of the country, and what it means.</li>
    <li><a href="#/prefectures">Prefectures</a> — all 47, with population, five-year change and density. Sort any column, or search by name.</li>
    <li><a href="#/economy">Economy</a> — GDP, unemployment, trade and what Japan makes and sells.</li>
    <li><a href="#/sources">Sources</a> — every figure traced to the publication it came from.</li>
  </ul>
</section>`;
}

export function population() {
  const popLine = lineChart(
    populationCensus.map((d) => ({ label: String(d.year), value: d.pop })),
    { unit: 'm', decimals: 1, aria: 'Japan population by census year, 1950 to 2025, in millions' },
  );
  const ageBars = stackedBars(ageStructure, { aria: 'Share of the population by age group, 1970 to 2024' });
  const latest = ageStructure[ageStructure.length - 1];
  const donut = donutChart([
    { label: 'Under 15', value: latest.young, colour: '#7ba05b' },
    { label: '15–64', value: latest.working, colour: '#1e2a52' },
    { label: '65 and over', value: latest.older, colour: '#b3402e' },
  ], { centre: '29.3%', centreLabel: 'aged 65+', aria: 'Age structure of Japan in 2024' });
  return `<p class="crumb"><a href="#/">&larr; Overview</a></p>
<h1>Population &amp; age</h1>
<p class="lede">Japan is shrinking and ageing faster than any other large country.
The census counts the fall; the age structure explains it.</p>

<section class="kpi-grid" aria-label="Population facts">
  ${kpiCard(headline.population)}
  ${kpiCard(headline.medianAge)}
  ${kpiCard(headline.fertility)}
  ${kpiCard(headline.lifeExpectancy)}
</section>

<section class="card">
  <h2>Population by census, 1950–2025</h2>
  <p>Growth ran unbroken from 1950 to the 2010 peak of 128.1 million. Since
  then the total has fallen at every census, and the 2020–2025 fall of 3.10
  million people is the largest five-year drop since the census began.</p>
  ${popLine}
  ${sourceNote('Statistics Bureau of Japan, Population Census 1950–2025 (2025: preliminary count, 29 May 2026).')}
</section>

<div class="two-col">
  <section class="card">
    <h2>Age structure in 2024</h2>
    <p>Almost three in ten residents are 65 or older, and only about one in
    nine is a child under 15.</p>
    ${donut}
    ${sourceNote('Statistics Bureau of Japan, Population Estimates as of 1 Oct 2024.')}
  </section>
  <section class="card">
    <h2>How the age mix has shifted</h2>
    <p>In 1970, children outnumbered older people more than three to one.
    By 2024 the older group was nearly three times the size of the young one.</p>
    ${ageBars}
    ${sourceNote('Statistics Bureau of Japan, Population Estimates; Cabinet Office, Annual Report on the Ageing Society FY2024. Shares may not sum to 100 due to rounding.')}
  </section>
</div>

<section class="card">
  <h2>What the numbers mean</h2>
  <ul>
    <li><strong>Births are at a record low.</strong> The fertility rate is 1.2 children per woman (2023), far below the 2.1 needed to hold the population steady.</li>
    <li><strong>People live long.</strong> Life expectancy at birth is about 84 years, among the highest in the world.</li>
    <li><strong>The working-age share is shrinking.</strong> The 15–64 group fell from 68.9% of the population in 1970 to 59.6% in 2024, so each worker supports more retirees than before.</li>
    <li><strong>Only Tokyo and Okinawa grew</strong> between the 2020 and 2025 censuses; the other 45 prefectures all shrank.</li>
  </ul>
</section>`;
}

export function prefecturesTable(state) {
  const rows = [...prefectures];
  const key = state.sortKey;
  const dir = state.sortDir === 'desc' ? -1 : 1;
  rows.sort((a, b) => {
    const av = a[key];
    const bv = b[key];
    if (typeof av === 'string') return av.localeCompare(bv) * dir;
    return (av - bv) * dir;
  });
  const q = state.query.trim().toLowerCase();
  const shown = q
    ? rows.filter((p) => p.name.toLowerCase().includes(q) || p.capital.toLowerCase().includes(q))
    : rows;
  const arrow = (k) => (state.sortKey === k ? (state.sortDir === 'asc' ? ' ▲' : ' ▼') : '');
  const th = (k, label) => `<th><button type="button" data-sort="${k}" aria-sort="${state.sortKey === k ? (state.sortDir === 'asc' ? 'ascending' : 'descending') : 'none'}">${label}${arrow(k)}</button></th>`;
  const body = shown.map((p, i) => `<tr>
    <td>${i + 1}</td>
    <td><strong>${esc(p.name)}</strong></td>
    <td>${esc(p.capital)}</td>
    <td class="num">${fmt(p.pop)}</td>
    <td class="num">${fmt(p.pop2020)}</td>
    <td class="num ${p.changePct >= 0 ? 'up' : 'down'}">${signed(p.changePct)}</td>
    <td class="num">${fmt(p.density)}</td>
  </tr>`).join('');
  return `<p class="crumb"><a href="#/">&larr; Overview</a></p>
<h1>Prefectures</h1>
<p class="lede">All 47 prefectures, ranked by the 2025 census. Click a column
heading to sort; type in the box to filter by prefecture or capital.</p>

<div class="table-tools">
  <label>Search <input id="pref-search" type="search" value="${esc(state.query)}" placeholder="e.g. Kyoto" aria-label="Filter prefectures by name or capital"></label>
  <p class="table-count">${shown.length} of 47 prefectures shown</p>
</div>

<div class="table-wrap">
<table>
  <thead><tr>
    <th>#</th>
    ${th('name', 'Prefecture')}
    ${th('capital', 'Capital')}
    ${th('pop', 'Population 2025')}
    ${th('pop2020', 'Population 2020')}
    ${th('changePct', 'Change 2020–25')}
    ${th('density', 'Density /km²')}
  </tr></thead>
  <tbody>${body || '<tr><td colspan="7">No prefecture matches that search.</td></tr>'}</tbody>
</table>
</div>
${sourceNote('Statistics Bureau of Japan, 2025 Population Census, preliminary counts (29 May 2026). Only Tokyo (+1.41%) and Okinawa (+0.05%) grew between 2020 and 2025; the other 45 prefectures shrank. Density is the 2025 population per km².')}
<section class="card">
  <h2>Reading the table</h2>
  <ul>
    <li><strong>Concentration:</strong> the top 8 prefectures hold 63.6 million people — more than half the country.</li>
    <li><strong>The fastest falls</strong> are in the north and west: Akita −8.07%, Aomori −7.88%, Yamagata −7.01% over five years.</li>
    <li><strong>Density spans a hundredfold:</strong> Tokyo at 6,493 people per km² against Hokkaido at 60.</li>
  </ul>
</section>`;
}

export function economy() {
  const gdpLine = lineChart(
    gdpSeries.map((d) => ({ label: String(d.year), value: d.gdp })),
    { unit: '', decimals: 0, aria: 'Japan nominal GDP in billions of US dollars, 2010 to 2024' },
  );
  const unempLine = lineChart(
    unemploymentSeries.map((d) => ({ label: String(d.year), value: d.rate })),
    { unit: '%', decimals: 1, colour: '#1e2a52', aria: 'Japan unemployment rate, 2015 to 2024, percent of labour force' },
  );
  const tradeBars = barChart([
    { label: 'Exports of goods', value: trade2024.exports, display: `$${trade2024.exports}bn`, colour: '#1e2a52' },
    { label: 'Imports of goods', value: trade2024.imports, display: `$${trade2024.imports}bn`, colour: '#b3402e' },
  ], { aria: 'Japan exports and imports of goods in 2024, billions of US dollars' });
  const goodsBars = barChart(
    exportGoods.map((g) => ({ label: g.good, value: g.share, display: `${g.share.toFixed(1)}%` })),
    { aria: 'Main export goods of Japan in 2025, share of goods exports' },
  );
  const sectorBars = barChart(
    sectorShares.map((s) => ({ label: s.sector, value: s.share, display: `${s.share.toFixed(1)}%` })),
    { aria: 'Shares of GDP by sector in 2024' },
  );
  return `<p class="crumb"><a href="#/">&larr; Overview</a></p>
<h1>Economy</h1>
<p class="lede">The world's fourth-largest economy: large, export-driven, and
running on a labour market with almost no slack.</p>

<section class="kpi-grid" aria-label="Economy facts">
  ${kpiCard(headline.gdp)}
  ${kpiCard(headline.gdpPerCapita)}
  ${kpiCard(headline.unemployment)}
  ${kpiCard({ value: '$707.4bn', label: 'Exports of goods', detail: '2024; imports were $742.7bn', source: 'Destatis / UN Comtrade' })}
</section>

<section class="card">
  <h2>GDP, nominal, 2010–2024</h2>
  <p>Measured in US dollars, GDP fell from $5.76 trillion in 2010 to $4.19
  trillion in 2024 — mostly the yen's fall against the dollar, not a smaller
  real economy. In yen, nominal GDP reached a record ¥609 trillion in 2024.
  In purchasing-power terms the economy is about $6.5 trillion.</p>
  ${gdpLine}
  ${sourceNote('World Bank, World Development Indicators, GDP (current US$), billions. Cabinet Office for the yen figure.')}
</section>

<div class="two-col">
  <section class="card">
    <h2>Unemployment, 2015–2024</h2>
    <p>Unemployment has stayed between 2.4% and 3.4% for a decade — low by
    any international comparison — even as the labour force aged.</p>
    ${unempLine}
    ${sourceNote('World Bank / ILO modelled estimate, % of total labour force.')}
  </section>
  <section class="card">
    <h2>Trade in goods, 2024</h2>
    <p>Japan imported $35.3 billion more goods than it exported in 2024, a
    deficit driven largely by energy imports.</p>
    ${tradeBars}
    ${sourceNote('Destatis country profile: Japan, from UN Comtrade, US$ billions.')}
  </section>
</div>

<div class="two-col">
  <section class="card">
    <h2>What Japan sells</h2>
    <p>Transport equipment, machinery and electrical machinery together make
    up three-fifths of goods exports.</p>
    ${goodsBars}
    ${sourceNote('Ministry of Finance trade statistics, 2025, via “Economy of Japan”.')}
  </section>
  <section class="card">
    <h2>What the economy is made of</h2>
    <p>Services dominate, as in every advanced economy; manufacturing — the
    industry slice that includes cars and electronics — is still unusually
    large at about 19% of GDP.</p>
    ${sectorBars}
    ${sourceNote('World Bank, World Development Indicators, shares of GDP, 2024. Manufacturing (18.8%) is part of industry.')}
  </section>
</div>`;
}

export function sourcesPage() {
  const items = sources.map((s) => `<li><strong>${esc(s.name)}</strong><br>${esc(s.what)}</li>`).join('');
  return `<p class="crumb"><a href="#/">&larr; Overview</a></p>
<h1>Sources</h1>
<p class="lede">Every figure on this site comes from one of the publications
below. Nothing here is estimated by this site, and nothing is copied from
another statistics site.</p>
<ol class="sources">${items}</ol>
<p>Figures are the latest available at the time of writing (November 2026).
The 2025 census figures are preliminary counts and may be revised when the
Statistics Bureau publishes the final tabulation. World Bank figures are
from the World Development Indicators as published in 2026.</p>
<p><a href="#/">Back to the overview &rarr;</a></p>`;
}

export function missing() {
  return `<h1>Not found</h1>
<p>There is no page at this address. Try one of these:</p>
<ul>
  <li><a href="#/">Overview</a></li>
  <li><a href="#/population">Population &amp; age</a></li>
  <li><a href="#/prefectures">Prefectures</a></li>
  <li><a href="#/economy">Economy</a></li>
  <li><a href="#/sources">Sources</a></li>
</ul>`;
}

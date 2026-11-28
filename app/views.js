// Page views for each hash route. Each view() returns an HTML string; charts come from charts.js.

import { lineChart, barChart, donutChart } from './charts.js';
import { populationSeries, ageGroups, regions, vitalRates, migration } from './data-population.js';
import { gdpSeries, gdpPerCapita, sectors, inflation, labour, trade } from './data-economy.js';

const TEAL = '#0f6e64';
const AMBER = '#e0a020';
const BLUE = '#3f6fa8';
const PLUM = '#a05a9c';

const cite = (src, year) => `<p class="src"><b>Source:</b> ${src}${year ? ` · ${year}` : ''}</p>`;

const stat = (k, v, d, amber) => `<div class="stat${amber ? ' amber' : ''}"><div class="k">${k}</div><div class="v">${v}</div><div class="d">${d}</div></div>`;

export function overview() {
  const latest = populationSeries.values[populationSeries.values.length - 1];
  return `
  <h1 class="page-title">Valdoria at a glance</h1>
  <p class="page-sub">Headline indicators for the Valdoria Statistical Office's latest reference year.</p>
  <div class="grid grid-3">
    ${stat('Resident population', `${latest.toFixed(2)} m`, '2024 · Population Register')}
    ${stat('GDP per capita', `${gdpPerCapita.value.toLocaleString('en-GB')} ₼`, '2024 · National Accounts', true)}
    ${stat('Unemployment', `${labour.unemploymentRate}%`, '2024 · Labour Force Survey')}
  </div>
  <h2 class="section-label" style="margin-top:26px">Explore the data</h2>
  <div class="grid grid-3 quick">
    <a href="#/population"><h3>Population</h3><p>Size, age structure, births and deaths, migration.</p></a>
    <a href="#/economy"><h3>Economy</h3><p>GDP, growth, prices and the sector mix.</p></a>
    <a href="#/labour"><h3>Labour</h3><p>Employment, unemployment and participation.</p></a>
    <a href="#/regions"><h3>Regions</h3><p>Population and density across the six regions.</p></a>
    <a href="#/population"><h3>Health &amp; life expectancy</h3><p>Life expectancy at birth, 2004–2024.</p></a>
    <a href="#/sources"><h3>Sources</h3><p>Where every figure comes from.</p></a>
  </div>
  <div class="card" style="margin-top:24px">
    <h3>Gross domestic product, nominal (₼ billion)</h3>
    ${lineChart({ years: gdpSeries.years, series: [{ name: 'Nominal GDP', color: TEAL, values: gdpSeries.nominal }], unit: '' })}
    ${cite(gdpSeries.source, 2024)}
  </div>`;
}

export function population() {
  const v = vitalRates;
  return `
  <h1 class="page-title">Population</h1>
  <p class="page-sub">How many people live in Valdoria, how old they are, and how the population changes.</p>
  <div class="card">
    <h3>${populationSeries.label}</h3>
    ${lineChart({ years: populationSeries.years, series: [{ name: 'Residents (m)', color: TEAL, values: populationSeries.values }], unit: '' })}
    ${cite(populationSeries.source)}
  </div>
  <div class="grid grid-2" style="margin-top:18px">
    <div class="card">
      <h3>${ageGroups.label}</h3>
      ${barChart({ rows: ageGroups.bands.map((b) => ({ name: b.name, value: b.share })), unit: '%' })}
      ${cite(ageGroups.source)}
    </div>
    <div class="card">
      <h3>${v.lifeSeries.label}</h3>
      ${lineChart({
        years: v.lifeSeries.years,
        series: [
          { name: 'Total', color: TEAL, values: v.lifeSeries.total },
          { name: 'Male', color: BLUE, values: v.lifeSeries.male },
          { name: 'Female', color: PLUM, values: v.lifeSeries.female },
        ],
        unit: '',
      })}
      ${cite(v.source)}
    </div>
  </div>
  <div class="grid grid-3" style="margin-top:18px">
    ${stat('Births', `${v.birthsPer1000} / 1,000`, 'Crude birth rate, 2024')}
    ${stat('Deaths', `${v.deathsPer1000} / 1,000`, 'Crude death rate, 2024')}
    ${stat('Life expectancy', `${v.lifeExpectancy.total} yrs`, 'At birth, total, 2024', true)}
  </div>
  <div class="card" style="margin-top:18px">
    <h3>${migration.label} (thousands)</h3>
    ${barChart({ rows: migration.years.map((y, i) => ({ name: String(y), value: migration.net[i] })), unit: 'k' })}
    ${cite(migration.source)}
  </div>`;
}

export function economy() {
  return `
  <h1 class="page-title">Economy</h1>
  <p class="page-sub">The size of the economy, how fast it is growing, and what prices are doing.</p>
  <div class="grid grid-3">
    ${stat('Nominal GDP', `${gdpSeries.nominal[gdpSeries.nominal.length - 1]} ₼bn`, '2024 · National Accounts')}
    ${stat('Real growth', `${gdpSeries.realGrowth[gdpSeries.realGrowth.length - 1]}%`, '2024, on the year before', true)}
    ${stat('Inflation', `${inflation.cpi[inflation.cpi.length - 1]}%`, '2024 · Consumer Prices')}
  </div>
  <div class="card" style="margin-top:18px">
    <h3>Nominal GDP (₼ billion)</h3>
    ${lineChart({ years: gdpSeries.years, series: [{ name: 'Nominal GDP', color: TEAL, values: gdpSeries.nominal }], unit: '' })}
    ${cite(gdpSeries.source)}
  </div>
  <div class="grid grid-2" style="margin-top:18px">
    <div class="card">
      <h3>${sectors.label}</h3>
      ${donutChart({ rows: sectors.rows })}
      ${cite(sectors.source)}
    </div>
    <div class="card">
      <h3>${inflation.label} (percent)</h3>
      ${barChart({ rows: inflation.years.map((y, i) => ({ name: String(y), value: inflation.cpi[i] })), unit: '%' })}
      ${cite(inflation.source)}
    </div>
  </div>
  <div class="card" style="margin-top:18px">
    <h3>Real GDP growth (percent)</h3>
    ${barChart({ rows: gdpSeries.years.map((y, i) => ({ name: String(y), value: gdpSeries.realGrowth[i] })), unit: '%' })}
    ${cite(gdpSeries.source)}
  </div>
  <div class="grid grid-3" style="margin-top:18px">
    ${stat('Exports', `${trade.exports} ₼bn`, 'Goods &amp; services, 2024')}
    ${stat('Imports', `${trade.imports} ₼bn`, 'Goods &amp; services, 2024')}
    ${stat('Trade balance', `+${trade.balance} ₼bn`, 'Surplus, 2024', true)}
  </div>`;
}

export function labourView() {
  return `
  <h1 class="page-title">Labour</h1>
  <p class="page-sub">Employment, unemployment and participation from the Labour Force Survey.</p>
  <div class="grid grid-3">
    ${stat('Employment rate', `${labour.employmentRate}%`, 'Working-age, 2024')}
    ${stat('Unemployment rate', `${labour.unemploymentRate}%`, 'ILO measure, 2024', true)}
    ${stat('Participation rate', `${labour.participationRate}%`, 'Working-age, 2024')}
  </div>
  <div class="card" style="margin-top:18px">
    <h3>${labour.unemploymentSeries.label}</h3>
    ${lineChart({ years: labour.unemploymentSeries.years, series: [{ name: 'Unemployment', color: AMBER, values: labour.unemploymentSeries.values }], unit: '%' })}
    ${cite(labour.source)}
  </div>
  <div class="note" style="margin-top:18px">
    Rates refer to the working-age population (16–64). The unemployment rate follows the ILO definition:
    without work, available to start, and actively seeking work in the reference week.
  </div>`;
}

export function regionsView() {
  const rows = regions.rows.map((r) => `
    <tr>
      <td>${r.name}</td>
      <td class="num">${r.people.toLocaleString('en-GB')}</td>
      <td class="num">${r.density} /km²</td>
      <td class="num ${r.change > 0 ? 'up' : r.change < 0 ? 'down' : 'flat'}">${r.change > 0 ? '+' : ''}${r.change.toFixed(1)}%</td>
    </tr>`).join('');
  return `
  <h1 class="page-title">Regions</h1>
  <p class="page-sub">Resident population and density across Valdoria's six first-level regions.</p>
  <div class="card">
    <table>
      <thead><tr><th>Region</th><th class="num">Population</th><th class="num">Density</th><th class="num">Change</th></tr></thead>
      <tbody>${rows}</tbody>
    </table>
    ${cite(regions.source)}
  </div>
  <div class="card" style="margin-top:18px">
    <h3>Population by region (millions)</h3>
    ${barChart({ rows: regions.rows.map((r) => ({ name: r.name, value: +(r.people / 1e6).toFixed(2) })), unit: 'm' })}
    ${cite(regions.source)}
  </div>`;
}

export function sources() {
  const all = [populationSeries, ageGroups, regions, vitalRates, migration, gdpSeries, sectors, inflation, labour, trade];
  const rows = all.map((s) => `<tr><td>${s.source}</td><td>${s.year ?? (s.years ? Math.max(...s.years) : '—')}</td></tr>`).join('');
  return `
  <h1 class="page-title">Sources</h1>
  <p class="page-sub">Every figure on this site comes from a Valdoria Statistical Office release. Valdoria is a
  fictional country and these are illustrative figures created for this demonstration.</p>
  <div class="card">
    <table>
      <thead><tr><th>Release</th><th class="num">Latest year</th></tr></thead>
      <tbody>${rows}</tbody>
    </table>
  </div>`;
}

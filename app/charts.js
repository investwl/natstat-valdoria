// Small dependency-free SVG chart builders. Each returns an SVG string sized to its
// container, with a fixed viewBox so the mark scales cleanly on a phone.

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

// Multi-series line chart. series: [{name, color, values}], years: [labels].
export function lineChart({ years, series, unit = '', height = 220 }) {
  const w = 640, h = height, pad = { t: 16, r: 16, b: 30, l: 44 };
  const all = series.flatMap((s) => s.values);
  const min = Math.min(...all), max = Math.max(...all);
  const span = max - min || 1;
  const lo = min - span * 0.12, hi = max + span * 0.12;
  const x = (i) => pad.l + (i * (w - pad.l - pad.r)) / Math.max(1, years.length - 1);
  const y = (v) => pad.t + (1 - (v - lo) / (hi - lo)) * (h - pad.t - pad.b);
  const ticks = [0, 0.5, 1].map((f) => lo + f * (hi - lo));
  let g = '';
  for (const t of ticks) {
    g += `<line x1="${pad.l}" x2="${w - pad.r}" y1="${y(t)}" y2="${y(t)}" class="grid"/>`;
    g += `<text x="${pad.l - 6}" y="${y(t) + 4}" class="tick" text-anchor="end">${t.toFixed(1)}${unit}</text>`;
  }
  years.forEach((yr, i) => {
    if (i % Math.ceil(years.length / 6) === 0 || i === years.length - 1) {
      g += `<text x="${x(i)}" y="${h - 8}" class="tick" text-anchor="middle">${yr}</text>`;
    }
  });
  for (const s of series) {
    const pts = s.values.map((v, i) => `${x(i)},${y(v)}`).join(' ');
    g += `<polyline points="${pts}" fill="none" stroke="${s.color}" stroke-width="2.5" stroke-linejoin="round"/>`;
    s.values.forEach((v, i) => { g += `<circle cx="${x(i)}" cy="${y(v)}" r="3" fill="${s.color}"/>`; });
  }
  const legend = series.map((s) => `<span class="lg"><i style="background:${s.color}"></i>${esc(s.name)}</span>`).join('');
  return `<svg viewBox="0 0 ${w} ${h}" role="img" class="chart">${g}</svg><div class="legend">${legend}</div>`;
}

// Horizontal bar chart. rows: [{name, value}], valueFmt formats each label.
export function barChart({ rows, unit = '', height, valueFmt }) {
  const fmt = valueFmt || ((v) => `${v}${unit}`);
  const w = 640;
  const max = Math.max(...rows.map((r) => r.value)) || 1;
  const rowH = 34;
  const h = height || rows.length * rowH + 8;
  let g = '';
  rows.forEach((r, i) => {
    const y = i * rowH + 4;
    const bw = (r.value / max) * (w - 210);
    g += `<text x="0" y="${y + 16}" class="bar-label">${esc(r.name)}</text>`;
    g += `<rect x="140" y="${y}" width="${Math.max(2, bw)}" height="22" rx="3" class="bar"/>`;
    g += `<text x="${140 + Math.max(2, bw) + 8}" y="${y + 16}" class="bar-value">${esc(fmt(r.value))}</text>`;
  });
  return `<svg viewBox="0 0 ${w} ${h}" role="img" class="chart">${g}</svg>`;
}

// Donut chart for share-of-total. rows: [{name, share}].
export function donutChart({ rows, centerLabel }) {
  const size = 220, cx = size / 2, cy = size / 2, r = 84, inner = 52;
  const palette = ['#0f6e64', '#e0a020', '#3f6fa8', '#a05a9c', '#5a8a5a', '#c0563f'];
  const total = rows.reduce((a, b) => a + b.share, 0) || 1;
  let angle = -Math.PI / 2, paths = '', legend = '';
  rows.forEach((row, i) => {
    const sweep = (row.share / total) * Math.PI * 2;
    const a0 = angle, a1 = angle + sweep;
    angle = a1;
    const large = sweep > Math.PI ? 1 : 0;
    const p = [
      `M ${cx + r * Math.cos(a0)} ${cy + r * Math.sin(a0)}`,
      `A ${r} ${r} 0 ${large} 1 ${cx + r * Math.cos(a1)} ${cy + r * Math.sin(a1)}`,
      `L ${cx + inner * Math.cos(a1)} ${cy + inner * Math.sin(a1)}`,
      `A ${inner} ${inner} 0 ${large} 0 ${cx + inner * Math.cos(a0)} ${cy + inner * Math.sin(a0)}`,
      'Z',
    ].join(' ');
    paths += `<path d="${p}" fill="${palette[i % palette.length]}"/>`;
    legend += `<div class="dr"><i style="background:${palette[i % palette.length]}"></i>${esc(row.name)} <b>${row.share}${rows[0].unit ?? '%'}</b></div>`;
  });
  return `<div class="donut-wrap"><svg viewBox="0 0 ${size} ${size}" class="donut" role="img">
    ${paths}<text x="${cx}" y="${cy - 2}" class="donut-c">${esc(centerLabel || '')}</text>
    <text x="${cx}" y="${cy + 16}" class="donut-s">2024</text></svg>
    <div class="donut-legend">${legend}</div></div>`;
}
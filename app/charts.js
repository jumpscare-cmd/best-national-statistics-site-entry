// Small SVG chart builders, written for this site. No chart library: each
// function takes plain data and returns an SVG string with labelled axes,
// gridlines and values, so a chart stays readable when it is shrunk.

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const fmt = (n) => n.toLocaleString('en-US');

// A line chart with points, value labels and a labelled x axis.
// data: [{label, value}], opts: {width, height, unit, decimals, colour}
export function lineChart(data, opts = {}) {
  const w = opts.width ?? 640;
  const h = opts.height ?? 300;
  const padL = 52;
  const padR = 14;
  const padT = 26;
  const padB = 34;
  const values = data.map((d) => d.value);
  let min = Math.min(...values);
  let max = Math.max(...values);
  if (min === max) { min -= 1; max += 1; }
  const span = max - min;
  min -= span * 0.12;
  max += span * 0.12;
  const x = (i) => padL + ((w - padL - padR) * i) / (data.length - 1);
  const y = (v) => padT + ((h - padT - padB) * (max - v)) / (max - min);
  const decimals = opts.decimals ?? 1;
  const unit = opts.unit ?? '';
  const grid = [0.25, 0.5, 0.75].map((f) => {
    const v = min + (max - min) * f;
    return `<line x1="${padL}" y1="${y(v)}" x2="${w - padR}" y2="${y(v)}" stroke="#e3ddd2" stroke-width="1"/>
      <text x="${padL - 8}" y="${y(v) + 4}" text-anchor="end" font-size="11" fill="#6b6558">${esc(v.toFixed(decimals))}${unit}</text>`;
  }).join('');
  const points = data.map((d, i) => `${x(i).toFixed(1)},${y(d.value).toFixed(1)}`).join(' ');
  const dots = data.map((d, i) => `<circle cx="${x(i)}" cy="${y(d.value)}" r="3.5" fill="${opts.colour ?? '#b3402e'}"/>`).join('');
  const labels = data.map((d, i) => `<text x="${x(i)}" y="${y(d.value) - 10}" text-anchor="middle" font-size="11" font-weight="600" fill="#1c2433">${esc(d.value.toFixed(decimals))}${unit}</text>`).join('');
  const years = data.map((d, i) => `<text x="${x(i)}" y="${h - 12}" text-anchor="middle" font-size="11" fill="#6b6558">${esc(d.label)}</text>`).join('');
  return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(opts.aria ?? 'Line chart')}" class="chart-svg">
    ${grid}
    <line x1="${padL}" y1="${h - padB}" x2="${w - padR}" y2="${h - padB}" stroke="#b9b2a2" stroke-width="1"/>
    <polyline points="${points}" fill="none" stroke="${opts.colour ?? '#b3402e'}" stroke-width="2.5" stroke-linejoin="round"/>
    ${dots}${labels}${years}
  </svg>`;
}

// A horizontal bar chart, longest bar first unless the data is already
// ordered. data: [{label, value, display}], opts: {unit, colour}
export function barChart(data, opts = {}) {
  const w = opts.width ?? 640;
  const rowH = 34;
  const h = opts.height ?? data.length * rowH + 30;
  const padL = 132;
  const padR = 74;
  const max = Math.max(...data.map((d) => d.value));
  const rows = data.map((d, i) => {
    const y = 14 + i * rowH;
    const bw = ((w - padL - padR) * d.value) / max;
    const shown = d.display ?? `${fmt(d.value)}${opts.unit ?? ''}`;
    return `<text x="${padL - 10}" y="${y + 15}" text-anchor="end" font-size="12" fill="#1c2433">${esc(d.label)}</text>
      <rect x="${padL}" y="${y}" width="${bw.toFixed(1)}" height="20" rx="3" fill="${d.colour ?? opts.colour ?? '#1e2a52'}"/>
      <text x="${padL + bw + 8}" y="${y + 15}" font-size="12" font-weight="600" fill="#1c2433">${esc(shown)}</text>`;
  }).join('');
  return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(opts.aria ?? 'Bar chart')}" class="chart-svg">${rows}</svg>`;
}

// A donut chart of parts that sum to about 100. parts: [{label, value, colour}]
export function donutChart(parts, opts = {}) {
  const size = opts.size ?? 260;
  const cx = size / 2;
  const cy = size / 2;
  const r = size / 2 - 14;
  const total = parts.reduce((a, p) => a + p.value, 0);
  let angle = -90;
  const slices = parts.map((p) => {
    const frac = p.value / total;
    const a0 = (angle * Math.PI) / 180;
    angle += frac * 360;
    const a1 = (angle * Math.PI) / 180;
    const large = frac > 0.5 ? 1 : 0;
    const x0 = cx + r * Math.cos(a0);
    const y0 = cy + r * Math.sin(a0);
    const x1 = cx + r * Math.cos(a1);
    const y1 = cy + r * Math.sin(a1);
    return `<path d="M ${cx} ${cy} L ${x0.toFixed(1)} ${y0.toFixed(1)} A ${r} ${r} 0 ${large} 1 ${x1.toFixed(1)} ${y1.toFixed(1)} Z" fill="${p.colour}"/>`;
  }).join('');
  const hole = `<circle cx="${cx}" cy="${cy}" r="${r * 0.52}" fill="#faf7f2"/>`;
  const legend = parts.map((p) => `<li><span class="swatch" style="background:${p.colour}"></span>${esc(p.label)} — <strong>${p.value.toFixed(1)}%</strong></li>`).join('');
  return `<div class="donut-wrap">
    <svg viewBox="0 0 ${size} ${size}" role="img" aria-label="${esc(opts.aria ?? 'Donut chart')}" class="chart-svg donut">${slices}${hole}
      <text x="${cx}" y="${cy - 4}" text-anchor="middle" font-size="22" font-weight="700" fill="#1c2433">${esc(opts.centre ?? '')}</text>
      <text x="${cx}" y="${cy + 18}" text-anchor="middle" font-size="12" fill="#6b6558">${esc(opts.centreLabel ?? '')}</text>
    </svg>
    <ul class="legend">${legend}</ul>
  </div>`;
}

// Stacked 100% bars, one per year, for age-structure shares.
// rows: [{year, young, working, older}]
export function stackedBars(rows, opts = {}) {
  const w = opts.width ?? 640;
  const rowH = 40;
  const h = rows.length * rowH + 46;
  const padL = 52;
  const padR = 10;
  const colours = { young: '#7ba05b', working: '#1e2a52', older: '#b3402e' };
  const bars = rows.map((r, i) => {
    const y = 12 + i * rowH;
    const bw = w - padL - padR;
    const total = r.young + r.working + r.older;
    const wy = (bw * r.young) / total;
    const ww = (bw * r.working) / total;
    const wo = (bw * r.older) / total;
    return `<text x="${padL - 8}" y="${y + 16}" text-anchor="end" font-size="12" fill="#1c2433">${r.year}</text>
      <rect x="${padL}" y="${y}" width="${wy.toFixed(1)}" height="22" fill="${colours.young}"/>
      <rect x="${padL + wy}" y="${y}" width="${ww.toFixed(1)}" height="22" fill="${colours.working}"/>
      <rect x="${padL + wy + ww}" y="${y}" width="${wo.toFixed(1)}" height="22" fill="${colours.older}"/>
      <text x="${padL + wy / 2}" y="${y + 15}" text-anchor="middle" font-size="11" fill="#fff">${r.young.toFixed(1)}%</text>
      <text x="${padL + wy + ww / 2}" y="${y + 15}" text-anchor="middle" font-size="11" fill="#fff">${r.working.toFixed(1)}%</text>
      <text x="${padL + wy + ww + wo / 2}" y="${y + 15}" text-anchor="middle" font-size="11" fill="#fff">${r.older.toFixed(1)}%</text>`;
  }).join('');
  const legend = `<div class="legend-inline">
    <span><span class="swatch" style="background:${colours.young}"></span>Under 15</span>
    <span><span class="swatch" style="background:${colours.working}"></span>15–64</span>
    <span><span class="swatch" style="background:${colours.older}"></span>65 and over</span>
  </div>`;
  return `${legend}<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(opts.aria ?? 'Stacked bar chart of age shares')}" class="chart-svg">${bars}</svg>`;
}

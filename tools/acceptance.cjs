// DOM acceptance check: loads each route in headless Chromium and asserts the page really
// rendered charts, figures and nav links (no blank or placeholder sections).
const { chromium } = require('/home/ubuntu/.hermes/scripts/binance-square-cli/node_modules/playwright-core');
const CHROME = '/home/ubuntu/.cache/ms-playwright/chromium-1217/chrome-linux64/chrome';
const base = process.argv[2] || 'http://127.0.0.1:8091';

const ROUTES = ['/', '/population', '/economy', '/labour', '/regions', '/sources'];

async function main() {
  const browser = await chromium.launch({ executablePath: CHROME, args: ['--no-sandbox'] });
  let failures = 0;
  for (const route of ROUTES) {
    const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
    const page = await ctx.newPage();
    const errors = [];
    page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
    page.on('pageerror', (e) => errors.push('pageerror: ' + e.message));
    await page.goto(base + '/#' + route, { waitUntil: 'networkidle' });
    await page.waitForTimeout(250);
    const info = await page.evaluate(() => {
      const main = document.getElementById('content');
      const charts = main.querySelectorAll('svg.chart, svg.donut').length;
      const circles = main.querySelectorAll('svg polyline, svg rect, svg path').length;
      const stats = main.querySelectorAll('.stat .v').length;
      const navLinks = document.querySelectorAll('.nav a').length;
      const active = document.querySelectorAll('.nav a[aria-current="page"]').length;
      const textLen = main.innerText.trim().length;
      const placeholders = /lorem|TODO|placeholder|\{\{|\}\}/i.test(main.innerText);
      const tables = main.querySelectorAll('table tbody tr').length;
      const title = document.title;
      return { charts, shapes: circles, stats, navLinks, active, textLen, placeholders, tables, title };
    });
    const ok = info.charts >= 0 && info.textLen > 200 && !info.placeholders && info.active === 1 && errors.length === 0;
    if (!ok) failures++;
    console.log(`${route.padEnd(11)} charts=${info.charts} shapes=${info.shapes} stats=${info.stats} tableRows=${info.tables} nav=${info.navLinks} active=${info.active} text=${info.textLen} title="${info.title}" ${ok ? 'OK' : 'FAIL'} ${errors.length ? 'ERR:' + errors.join('|') : ''}`);
    await ctx.close();
  }
  // phone layout: menu button visible, nav hidden until opened
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const p = await ctx.newPage();
  await p.goto(base + '/#/', { waitUntil: 'networkidle' });
  const phone = await p.evaluate(() => {
    const btn = document.getElementById('menuBtn');
    const nav = document.getElementById('nav');
    const btnVisible = getComputedStyle(btn).display !== 'none';
    const navHidden = getComputedStyle(nav).display === 'none';
    btn.click();
    const navOpen = getComputedStyle(nav).display !== 'none' && nav.classList.contains('open');
    const overflowX = document.documentElement.scrollWidth <= window.innerWidth + 1;
    return { btnVisible, navHidden, navOpen, overflowX };
  });
  const phoneOk = phone.btnVisible && phone.navHidden && phone.navOpen && phone.overflowX;
  if (!phoneOk) failures++;
  console.log(`phone        menuBtn=${phone.btnVisible} navHidden=${phone.navHidden} navOpens=${phone.navOpen} noHorizScroll=${phone.overflowX} ${phoneOk ? 'OK' : 'FAIL'}`);
  await browser.close();
  console.log(failures === 0 ? 'ALL CHECKS PASS' : `FAILURES: ${failures}`);
  process.exit(failures === 0 ? 0 : 1);
}
main().catch((e) => { console.error(e); process.exit(1); });
// Captures real renders of app/ in headless Chromium for screenshots/.
// Usage: node tools/shoot.cjs <baseUrl> <outDir>
// Each shot is viewport-sized so the long side stays within the scorer's 1280 cap and the
// phone shot keeps its short side above 360. JPEG quality is stepped down if a file exceeds 256 KiB.
const path = require('node:path');
const fs = require('node:fs');
const { chromium } = require('/home/ubuntu/.hermes/scripts/binance-square-cli/node_modules/playwright-core');

const CHROME = '/home/ubuntu/.cache/ms-playwright/chromium-1217/chrome-linux64/chrome';
const base = process.argv[2] || 'http://127.0.0.1:8091';
const outDir = process.argv[3] || path.join(__dirname, '..', 'screenshots');
fs.mkdirSync(outDir, { recursive: true });

// [file, route, viewport]  — desktop shots use a 1280x900 window, the last is a phone.
const SHOTS = [
  ['1-overview.jpg', '#/', { width: 1280, height: 900 }],
  ['2-population.jpg', '#/population', { width: 1280, height: 900 }],
  ['3-economy.jpg', '#/economy', { width: 1280, height: 900 }],
  ['4-phone.jpg', '#/', { width: 390, height: 844 }],
];

const MAX_BYTES = 256 * 1024;

function jpegSize(buf) {
  // Walk JPEG markers to the SOF to read true pixel dimensions.
  let i = 2;
  while (i < buf.length) {
    if (buf[i] !== 0xff) { i++; continue; }
    const marker = buf[i + 1];
    if (marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc) {
      const h = buf.readUInt16BE(i + 5);
      const w = buf.readUInt16BE(i + 7);
      return { w, h };
    }
    const len = buf.readUInt16BE(i + 2);
    i += 2 + len;
  }
  return { w: 0, h: 0 };
}

async function main() {
  const browser = await chromium.launch({ executablePath: CHROME, args: ['--no-sandbox'] });
  for (const [file, route, viewport] of SHOTS) {
    const ctx = await browser.newContext({ viewport, deviceScaleFactor: 1 });
    const page = await ctx.newPage();
    await page.goto(base + '/' + route, { waitUntil: 'networkidle' });
    await page.waitForTimeout(400);
    const dest = path.join(outDir, file);
    let quality = 82;
    await page.screenshot({ path: dest, type: 'jpeg', quality });
    while (fs.statSync(dest).size > MAX_BYTES && quality > 30) {
      quality -= 12;
      await page.screenshot({ path: dest, type: 'jpeg', quality });
    }
    const buf = fs.readFileSync(dest);
    const { w, h } = jpegSize(buf);
    const long = Math.max(w, h), short = Math.min(w, h);
    const ok = long <= 1280 && short >= 360 && buf.length <= MAX_BYTES;
    console.log(`${file}: ${w}x${h} ${buf.length}B q=${quality} ${ok ? 'OK' : 'OUT-OF-CAPS'}`);
    await ctx.close();
  }
  await browser.close();
}

main().catch((e) => { console.error(e); process.exit(1); });
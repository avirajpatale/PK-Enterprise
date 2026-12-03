import puppeteer from 'puppeteer-core';
import { mkdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.dirname(fileURLToPath(import.meta.url));
const outDir = path.join(root, '..', '..', '.screenshots');
await mkdir(outDir, { recursive: true });

const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const BASE = process.env.BASE_URL || 'http://localhost:5173';

const pages = ['/', '/about', '/services', '/projects', '/gallery', '/contact', '/nonexistent'];
const widths = [1440, 390];

const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: true,
  args: ['--hide-scrollbars', '--force-device-scale-factor=1'],
});

const errors = [];
for (const w of widths) {
  for (const p of pages) {
    const page = await browser.newPage();
    page.on('console', (m) => {
      if (m.type() === 'error') errors.push(`[${p} @${w}] console: ${m.text()}`);
    });
    page.on('pageerror', (e) => errors.push(`[${p} @${w}] pageerror: ${e.message}`));
    page.on('requestfailed', (r) =>
      errors.push(`[${p} @${w}] reqfail: ${r.url()} ${r.failure()?.errorText}`)
    );
    await page.setViewport({ width: w, height: 900 });
    await page.goto(`${BASE}${p}`, { waitUntil: 'networkidle0', timeout: 30000 });
    await new Promise((r) => setTimeout(r, 1200));
    // scroll through page to trigger whileInView reveals & lazy images
    await page.evaluate(async () => {
      await new Promise((res) => {
        let y = 0;
        const t = setInterval(() => {
          y += 700;
          window.scrollTo(0, y);
          if (y >= document.body.scrollHeight) {
            clearInterval(t);
            res();
          }
        }, 60);
      });
    });
    await new Promise((r) => setTimeout(r, 800));
    await page.evaluate(() => window.scrollTo(0, 0));
    await new Promise((r) => setTimeout(r, 400));
    const name = `${w}-${p === '/' ? 'home' : p.slice(1).replace(/\//g, '_')}.png`;
    await page.screenshot({ path: path.join(outDir, name), fullPage: true });
    console.log('saved', name);
    await page.close();
  }
}

await browser.close();
if (errors.length) {
  console.log('\n=== ERRORS ===');
  errors.forEach((e) => console.log(e));
} else {
  console.log('\nNo console/page/request errors.');
}

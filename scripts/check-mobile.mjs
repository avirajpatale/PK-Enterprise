import puppeteer from 'puppeteer-core';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.dirname(fileURLToPath(import.meta.url));
const outDir = path.join(root, '..', '.screenshots');
const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const BASE = 'http://localhost:5173';

const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: true,
  args: ['--hide-scrollbars'],
});

const pages = ['/', '/about', '/services', '/projects', '/gallery', '/contact'];
for (const w of [360, 390, 768, 1024]) {
  for (const p of pages) {
    const page = await browser.newPage();
    await page.setViewport({ width: w, height: 800 });
    await page.goto(`${BASE}${p}`, { waitUntil: 'networkidle0' });
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth
    );
    if (overflow > 0) console.log(`OVERFLOW ${overflow}px @ ${w}px ${p}`);
    await page.close();
  }
}
console.log('Overflow check done.');

// Mobile nav test at 390
const page = await browser.newPage();
await page.setViewport({ width: 390, height: 844 });
await page.goto(BASE, { waitUntil: 'networkidle0' });
await page.click('button[aria-label="Open menu"]');
await new Promise((r) => setTimeout(r, 700));
await page.screenshot({ path: path.join(outDir, '390-nav-open.png') });
// scrolled navbar state
await page.goto(BASE, { waitUntil: 'networkidle0' });
await page.evaluate(() => window.scrollTo(0, 900));
await new Promise((r) => setTimeout(r, 600));
await page.screenshot({ path: path.join(outDir, '390-nav-scrolled.png') });
console.log('nav shots saved');

await browser.close();

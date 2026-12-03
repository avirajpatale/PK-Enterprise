import puppeteer from 'puppeteer-core';
import { mkdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.dirname(fileURLToPath(import.meta.url));
const out = path.join(root, '..', '..', '.screenshots', 'mobile');
await mkdir(out, { recursive: true });

const b = await puppeteer.launch({
  executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  headless: true,
  args: ['--hide-scrollbars'],
});

const pg = await b.newPage();
const W = parseInt(process.env.W || '390');
const url = process.env.URL || 'http://localhost:5173/';
const tag = process.env.TAG || 'home';
await pg.setViewport({ width: W, height: 844, isMobile: true, hasTouch: true });
await pg.goto(url, { waitUntil: 'networkidle0' });
await new Promise((r) => setTimeout(r, 1500));

const height = await pg.evaluate(() => document.body.scrollHeight);
let i = 0;
for (let y = 0; y < height; y += 700) {
  await pg.evaluate((yy) => window.scrollTo(0, yy), y);
  await new Promise((r) => setTimeout(r, 900));
  await pg.screenshot({ path: path.join(out, `${tag}-${W}-${String(i).padStart(2, '0')}.png`) });
  i++;
}
console.log(`saved ${i} segments for ${tag} @${W}px`);
await b.close();

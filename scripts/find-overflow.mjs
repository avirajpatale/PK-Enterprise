import puppeteer from 'puppeteer-core';

const b = await puppeteer.launch({
  executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  headless: true,
});
const pg = await b.newPage();
await pg.setViewport({ width: 360, height: 800 });
await pg.goto('http://localhost:5173/', { waitUntil: 'networkidle0' });
await pg.evaluate(async () => {
  await new Promise((res) => {
    let y = 0;
    const t = setInterval(() => {
      y += 600;
      window.scrollTo(0, y);
      if (y >= document.body.scrollHeight) { clearInterval(t); res(); }
    }, 50);
  });
});
const bad = await pg.evaluate(() => {
  const vw = window.innerWidth;
  const out = [];
  document.querySelectorAll('*').forEach((el) => {
    const r = el.getBoundingClientRect();
    if (r.right > vw + 0.5 || r.left < -0.5) {
      out.push(`${el.tagName}.${el.className?.toString().slice(0, 80)} left=${Math.round(r.left)} right=${Math.round(r.right)}`);
    }
  });
  return out.slice(0, 20);
});
console.log(bad.join('\n') || 'none found');
await b.close();

import fs from 'node:fs';
import path from 'node:path';

const files = [];
const walk = (d) =>
  fs.readdirSync(d, { withFileTypes: true }).forEach((e) =>
    e.isDirectory() ? walk(path.join(d, e.name)) : files.push(path.join(d, e.name))
  );
walk('src');

const re = /['"(](\/images\/[^'")]+)/g;
const used = new Set();
for (const f of files) {
  const c = fs.readFileSync(f, 'utf8');
  let m;
  while ((m = re.exec(c))) used.add(m[1]);
}

let missing = 0;
for (const u of used) {
  if (!fs.existsSync(path.join('public', u))) {
    console.log('MISSING:', u);
    missing++;
  }
}
console.log('Referenced:', used.size, '| Missing:', missing);

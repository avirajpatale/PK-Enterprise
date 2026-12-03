import sharp from 'sharp';
import { mkdir, readdir } from 'node:fs/promises';
import { writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.dirname(fileURLToPath(import.meta.url));
const dir = path.join(root, '..', '.hd-candidates');
await mkdir(dir, { recursive: true });

const ids = process.argv.slice(2);
for (const id of ids) {
  const url = `https://images.unsplash.com/${id}?w=1600&q=82&fm=jpg&fit=max`;
  try {
    const res = await fetch(url);
    if (!res.ok) { console.log('FAIL', id, res.status); continue; }
    const buf = Buffer.from(await res.arrayBuffer());
    await writeFile(path.join(dir, `${id}.jpg`), buf);
    console.log('ok', id);
  } catch (e) {
    console.log('ERR', id, e.message);
  }
}
console.log('done');

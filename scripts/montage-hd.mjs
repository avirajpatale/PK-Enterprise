import sharp from 'sharp';
import { readdir, mkdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.dirname(fileURLToPath(import.meta.url));
const dir = path.join(root, '..', '.hd-candidates');
const out = path.join(root, '..', '.image-review');
await mkdir(out, { recursive: true });

const files = (await readdir(dir)).filter((f) => f.endsWith('.jpg')).sort();
const per = 16;
for (let s = 0; s * per < files.length; s++) {
  const batch = files.slice(s * per, (s + 1) * per);
  const thumbs = await Promise.all(
    batch.map((f) =>
      sharp(path.join(dir, f)).resize(360, 240, { fit: 'cover' }).jpeg({ quality: 78 }).toBuffer()
    )
  );
  const cols = 4;
  const rows = Math.ceil(batch.length / cols);
  const composites = thumbs.map((buf, i) => ({
    input: buf,
    left: (i % cols) * 360,
    top: Math.floor(i / cols) * 240,
  }));
  await sharp({
    create: { width: cols * 360, height: rows * 240, channels: 3, background: '#111' },
  })
    .composite(composites)
    .jpeg({ quality: 80 })
    .toFile(path.join(out, `hd-${s + 1}.jpg`));
  console.log(`sheet ${s + 1}:`, batch.map((f) => f.replace('.jpg', '')).join(', '));
}
console.log('done');

import sharp from 'sharp';
import { readdir, mkdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.dirname(fileURLToPath(import.meta.url));
const src = path.join(root, '..', 'image-originals');
const out = path.join(root, '..', 'public', 'images');
const montDir = path.join(root, '..', '.image-review');

await mkdir(out, { recursive: true });
await mkdir(montDir, { recursive: true });

const files = (await readdir(src)).filter((f) => f.endsWith('.png'));

for (const file of files) {
  const name = path.basename(file, '.png');
  const img = sharp(path.join(src, file));
  const meta = await img.metadata();
  const width = Math.min(meta.width, 1600);
  await img
    .resize({ width, withoutEnlargement: true })
    .webp({ quality: 80 })
    .toFile(path.join(out, `${name}.webp`));
}

// Hero variant of gb1: crop the left-edge watermark strip.
const gb1 = sharp(path.join(src, 'gb1.png'));
const gb1meta = await gb1.metadata();
await gb1
  .extract({ left: 200, top: 0, width: gb1meta.width - 200, height: gb1meta.height })
  .webp({ quality: 82 })
  .toFile(path.join(out, 'gb1-hero.webp'));

// Review montages grouped by prefix so we can inspect every asset quickly.
const groups = {};
for (const file of files) {
  const key = file.replace(/[0-9-]+\.png$/, '').replace('.png', '');
  (groups[key] ||= []).push(file);
}

for (const [prefix, list] of Object.entries(groups)) {
  const thumbs = await Promise.all(
    list.sort().map(async (f) =>
      sharp(path.join(src, f))
        .resize(400, 300, { fit: 'cover' })
        .jpeg({ quality: 80 })
        .toBuffer()
    )
  );
  const cols = Math.min(4, thumbs.length);
  const rows = Math.ceil(thumbs.length / cols);
  const composites = thumbs.map((buf, i) => ({
    input: buf,
    left: (i % cols) * 400,
    top: Math.floor(i / cols) * 300,
  }));
  await sharp({
    create: {
      width: cols * 400,
      height: rows * 300,
      channels: 3,
      background: '#111111',
    },
  })
    .composite(composites)
    .jpeg({ quality: 82 })
    .toFile(path.join(montDir, `${prefix || 'misc'}.jpg`));
  console.log(`${prefix}: ${list.join(', ')}`);
}

console.log('Done.');

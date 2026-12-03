import sharp from 'sharp';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.dirname(fileURLToPath(import.meta.url));
const src = path.join(root, '..', '.hd-candidates');
const out = path.join(root, '..', 'public', 'images', 'hd');

const map = {
  'hero-1m': 'photo-1600210491892-03d54c0aaf87',
  'hero-2m': 'photo-1600494603989-9650cf6ddd3d',
  'hero-3m': 'photo-1616137466211-f939a420be84',
  'hero-4m': 'photo-1615873968403-89e068629265',
};

for (const [name, id] of Object.entries(map)) {
  await sharp(path.join(src, `${id}.jpg`))
    .resize(900, 1200, { fit: 'cover', position: 'attention' })
    .webp({ quality: 82 })
    .toFile(path.join(out, `${name}.webp`));
  console.log('wrote', name);
}

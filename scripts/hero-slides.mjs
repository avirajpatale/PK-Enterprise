import sharp from 'sharp';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.dirname(fileURLToPath(import.meta.url));
const src = path.join(root, '..', '.hd-candidates');
const out = path.join(root, '..', 'public', 'images', 'hd');

const map = {
  'hero-1': 'photo-1600210491892-03d54c0aaf87',
  'hero-2': 'photo-1600494603989-9650cf6ddd3d',
  'hero-3': 'photo-1616137466211-f939a420be84',
  'hero-4': 'photo-1613977257363-707ba9348227',
  'svc-pop': 'photo-1616486338812-3dadae4b4ace',
  'hero-gallery': 'photo-1519710164239-da123dc03ef4',
};

for (const [name, id] of Object.entries(map)) {
  await sharp(path.join(src, `${id}.jpg`))
    .resize(1600, null, { withoutEnlargement: true })
    .webp({ quality: 82 })
    .toFile(path.join(out, `${name}.webp`));
  console.log('wrote', name);
}

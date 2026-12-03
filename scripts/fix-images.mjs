import sharp from 'sharp';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.dirname(fileURLToPath(import.meta.url));
const src = path.join(root, '..', '.hd-candidates');
const out = path.join(root, '..', 'public', 'images', 'hd');

const map = {
  'svc-drywall': 'photo-1600607687920-4e2a09cf159d',
  'svc-interior': 'photo-1600607687939-ce8a6c25118c',
  'svc-decorative': 'photo-1615529182904-14819c35db37',
  'hero-projects': 'photo-1600585154340-be6161a56a0c',
  'gal-villa': 'photo-1613977257363-707ba9348227',
  'hero-4': 'photo-1615873968403-89e068629265',
};

for (const [name, id] of Object.entries(map)) {
  await sharp(path.join(src, `${id}.jpg`))
    .resize(1600, null, { withoutEnlargement: true })
    .webp({ quality: 82 })
    .toFile(path.join(out, `${name}.webp`));
  console.log('wrote', name);
}

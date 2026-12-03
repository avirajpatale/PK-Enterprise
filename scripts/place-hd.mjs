import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.dirname(fileURLToPath(import.meta.url));
const src = path.join(root, '..', '.hd-candidates');
const out = path.join(root, '..', 'public', 'images', 'hd');
await mkdir(out, { recursive: true });

const map = {
  // Section / hero imagery
  'hero-interior': 'photo-1521017432531-fbd92d768814',
  'about-main': 'photo-1600210492486-724fe5c67fb0',
  'about-alt': 'photo-1615875605825-5eb9bb5d52ac',
  'cta-bg': 'photo-1512917774080-9991f1c4c750',
  // Services
  'svc-drywall': 'photo-1600585154340-be6161a56a0c',
  'svc-falseceiling': 'photo-1517248135467-4c7edcad34c4',
  'svc-pop': 'photo-1600210491892-03d54c0aaf87',
  'svc-ceiling': 'photo-1497366216548-37526070297c',
  'svc-interior': 'photo-1600585154526-990dced4db0d',
  'svc-decorative': 'photo-1600607687939-ce8a6c25118c',
  // Projects
  'proj-balmoral': 'photo-1486406146926-c627a92ad1ab',
  'proj-office': 'photo-1541746972996-4e0b0f43e02a',
  'proj-residential': 'photo-1600121848594-d8644e57abab',
  'proj-panchasheel': 'photo-1497366754035-f200968a6e72',
  'proj-bungalow': 'photo-1600047509807-ba8f99d2cdde',
  'proj-decorative': 'photo-1445116572660-236099ec97a0',
  // Page heroes
  'hero-about': 'photo-1618221195710-dd6b41faaea6',
  'hero-services': 'photo-1497366811353-6870744d04b2',
  'hero-projects': 'photo-1600566752355-35792bedcfea',
  'hero-gallery': 'photo-1600494603989-9650cf6ddd3d',
  'hero-contact': 'photo-1503387762-592deb58ef4e',
  // Gallery extras
  'gal-sofa': 'photo-1583847268964-b28dc8f51f92',
  'gal-chair': 'photo-1586023492125-27b2c045efd7',
  'gal-tvwall': 'photo-1594026112284-02bb6f3352fe',
  'gal-bedroom-green': 'photo-1615874959474-d609969a20ed',
  'gal-bedroom-dark': 'photo-1616594039964-ae9021a400a0',
  'gal-bedroom-garden': 'photo-1617104678098-de229db51175',
  'gal-kitchen': 'photo-1556912167-f556f1f39fdf',
  'gal-villa': 'photo-1600607687920-4e2a09cf159d',
  'gal-office': 'photo-1556761175-b413da4baf72',
  'gal-site': 'photo-1504307651254-35680f356dfd',
  'gal-aerial': 'photo-1541888946425-d81bb19240f5',
  'gal-electrician': 'photo-1621905251189-08b45d6a269e',
  'gal-sketch': 'photo-1581092918056-0c4c3acd3789',
  'gal-entry': 'photo-1628744448840-55bdb2497bd4',
  'gal-cream': 'photo-1616486338812-3dadae4b4ace',
  'gal-cafe': 'photo-1524758631624-e2822e304c36',
};

for (const [name, id] of Object.entries(map)) {
  await sharp(path.join(src, `${id}.jpg`))
    .resize(1600, null, { withoutEnlargement: true })
    .webp({ quality: 82 })
    .toFile(path.join(out, `${name}.webp`));
  console.log('wrote', name);
}
console.log('done', Object.keys(map).length);

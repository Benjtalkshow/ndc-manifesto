// Link-preview pictures (1200x630): the party logo beside each book's photo.
// Run with `node scripts/og.mjs` after the photos in public/img change.
import sharp from 'sharp';
import fs from 'node:fs';

const W = 1200;
const H = 630;
const SIDE = 420;
fs.mkdirSync('public/og', { recursive: true });

const logo = await sharp('public/img/ndc-logo.png').resize({ width: 230 }).toBuffer();
const lm = await sharp(logo).metadata();
const frame = Buffer.from(
  `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
    <rect width="${SIDE}" height="${H}" fill="#f0f1ec"/>
    <rect x="${SIDE}" width="14" height="${H}" fill="#ea3035"/>
    <rect y="${H - 16}" width="${SIDE}" height="16" fill="#414199"/>
  </svg>`,
);

const photos = fs.readdirSync('public/img').filter((f) => /\.webp$/.test(f) && !/-b\.webp$|texture|cover-art/.test(f));
for (const f of photos) {
  const name = f === 'cover-full.webp' ? 'default' : f.replace('.webp', '');
  // the cover is tall: show it whole on its own paper colour instead of cropping the faces
  const photo =
    name === 'default'
      ? await sharp(`public/img/${f}`).resize(W - SIDE - 14, H, { fit: 'contain', background: '#f0f1ec' }).toBuffer()
      : await sharp(`public/img/${f}`).resize(W - SIDE - 14, H, { fit: 'cover', position: 'attention' }).toBuffer();
  await sharp({ create: { width: W, height: H, channels: 3, background: '#0b0b0d' } })
    .composite([
      { input: photo, left: SIDE + 14, top: 0 },
      { input: frame, left: 0, top: 0 },
      { input: logo, left: Math.round((SIDE - lm.width) / 2), top: Math.round((H - 16 - lm.height) / 2) },
    ])
    .jpeg({ quality: 86 })
    .toFile(`public/og/${name}.jpg`);
  console.log(`og/${name}.jpg`);
}

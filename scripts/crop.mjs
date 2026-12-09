// Crops photos out of 300dpi page renders. Boxes are in 924x1308 preview coords.
import sharp from 'sharp';
import fs from 'node:fs';
const S = 2481 / 924;
const opener = [0, 428, 924, 1086];
const boxes = {
  foreword: [3, [0, 0, 924, 395]],
  state: [4, [0, 0, 924, 420]],
  believe: [8, [0, 0, 924, 420]],
  judged: [10, [0, 0, 924, 420]],
  'pillar-01': [11, opener], 'pillar-01-b': [15, [75, 731, 849, 1190]],
  'pillar-02': [16, opener], 'pillar-02-b': [20, [75, 518, 849, 1190]],
  'pillar-03': [21, opener], 'pillar-03-b': [25, [75, 499, 849, 1190]],
  'pillar-04': [26, opener],
  'pillar-05': [30, opener], 'pillar-05-b': [36, [75, 538, 849, 1190]],
  'pillar-06': [37, opener], 'pillar-06-b': [40, [75, 776, 849, 1190]],
  'pillar-07': [41, opener],
  'pillar-08': [45, opener], 'pillar-08-b': [48, [75, 628, 849, 1190]],
  'pillar-09': [49, opener],
  'pillar-10': [52, opener], 'pillar-10-b': [56, [75, 730, 849, 1190]],
  'pillar-11': [57, opener], 'pillar-11-b': [61, [75, 842, 849, 1190]],
  'pillar-12': [62, opener],
  pay: [71, [75, 538, 849, 1100]],
  days: [73, [75, 706, 849, 1145]],
  record: [75, [0, 0, 924, 420]],
  covenant: [77, [0, 0, 924, 474]],
};
const only = process.argv[2];
for (const [name, [page, b]] of Object.entries(boxes)) {
  if (only && !name.startsWith(only)) continue;
  const src = `_extract/pages/p-${String(page).padStart(2, '0')}.jpg`;
  const left = Math.round(b[0] * S), top = Math.round(b[1] * S);
  const width = Math.min(2481 - left, Math.round((b[2] - b[0]) * S));
  const height = Math.round((b[3] - b[1]) * S);
  await sharp(src).extract({ left, top, width, height }).resize({ width: 1800, withoutEnlargement: true })
    .webp({ quality: 80 }).toFile(`public/img/${name}.webp`);
}
// cover art (OK + candidates) from the embedded cover jpeg, and logos
await sharp('_extract/images/cover-000.jpg').extract({ left: 0, top: 548, width: 2480, height: 2062 }).resize({ width: 1800 }).webp({ quality: 84 }).toFile('public/img/cover-art.webp');
await sharp('_extract/images/cover-000.jpg').resize({ width: 1200 }).webp({ quality: 82 }).toFile('public/img/cover-full.webp');
await sharp('_extract/images/raw-003.png').png().toFile('public/img/ndc-logo.png');
{
  // Park 360 wordmark: colour from one image, transparency from its mask
  const a = await sharp('_extract/images/raw-001.png').removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const m = await sharp('_extract/images/raw-002.png').toColourspace('b-w').raw().toBuffer({ resolveWithObject: true });
  const n = a.info.width * a.info.height;
  const out = Buffer.alloc(n * 4);
  for (let i = 0; i < n; i++) {
    out[i * 4] = a.data[i * 3];
    out[i * 4 + 1] = a.data[i * 3 + 1];
    out[i * 4 + 2] = a.data[i * 3 + 2];
    out[i * 4 + 3] = m.data[i * m.info.channels];
  }
  await sharp(out, { raw: { width: a.info.width, height: a.info.height, channels: 4 } }).resize({ width: 480 }).png().toFile('public/img/park360.png');
}
// contact sheet for checking
const names = fs.readdirSync('public/img').filter(f => f.endsWith('.webp') && !f.startsWith('cover-full'));
const tiles = await Promise.all(names.map(async n => ({ n, buf: await sharp(`public/img/${n}`).resize(400, 280, { fit: 'contain', background: '#f0f' }).png().toBuffer() })));
const cols = 5, rows = Math.ceil(tiles.length / cols);
await sharp({ create: { width: cols * 400, height: rows * 280, channels: 3, background: '#000' } })
  .composite(tiles.map((t, i) => ({ input: t.buf, left: (i % cols) * 400, top: Math.floor(i / cols) * 280 }))).jpeg().toFile('_extract/contact.jpg');
console.log(names.join(' '));

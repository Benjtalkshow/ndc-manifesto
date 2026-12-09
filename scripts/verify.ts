/**
 * Word-for-word check: every manifesto string in src/content must appear in the PDF text.
 * Run: npx tsx scripts/verify.ts
 * Comparison ignores whitespace, punctuation and line-break hyphens (letters, digits, ₦ $ % only).
 */
import { readFileSync } from 'node:fs';
import { cover, sections, questionDoors } from '../src/content/index';

const SKIP = new Set(['k', 'src', 'alt', 'tone', 'slug', 'kind', 'img', 'imgAlt']);
const KEEP = /[\p{L}\p{N}₦$%]/u;

const read = (f: string) => readFileSync(new URL(`../_extract/src/${f}`, import.meta.url), 'utf8');
const norm = (s: string) =>
  [...s.replace(/\*\*/g, '').replace(/\*/g, '')].filter((c) => KEEP.test(c)).join('');

// Three extractions of the same PDF. Two-column pages come out interleaved in some of
// them, so a string passes if any one extraction contains it.
// raw.txt: pdftotext -raw (content order). halves.txt: left half then right half of each page.
const refs = ['raw.txt', 'halves.txt', 'plain.txt'].map((f) => ({ f, text: norm(read(f)) }));

// coverage is measured against the content-order extraction
const raw = read('raw.txt');
let pdf = '';
const map: number[] = [];
for (let i = 0; i < raw.length; i++) {
  const c = raw[i];
  if (KEEP.test(c)) {
    pdf += c;
    map.push(i);
  }
}

const covered = new Uint8Array(pdf.length);
const misses: { where: string; text: string }[] = [];
let checked = 0;

// Wording that exists only inside the cover artwork (an image in the PDF, so no text to compare).
const IMAGE_ONLY = new Set(['cover.titleB', 'cover.taglineBold', 'cover.tagline']);
const imageOnly: string[] = [];
const split: string[] = [];

const found = (n: string) => refs.some((r) => r.text.includes(n));
function mark(n: string) {
  if (n.length < 8) return;
  let at = pdf.indexOf(n);
  while (at >= 0) {
    covered.fill(1, at, at + n.length);
    at = pdf.indexOf(n, at + 1);
  }
}

/**
 * A paragraph that runs over a page or column break is extracted in two or three runs with
 * headings and footers between them. Accept it only if it divides into at most three
 * consecutive pieces that are each present in full, so every character is still checked.
 */
function pieces(n: string, left = 3): string[] | null {
  if (found(n)) return [n];
  if (left === 1) return null;
  let lo = 0;
  let hi = n.length;
  while (lo < hi) {
    const mid = (lo + hi + 1) >> 1;
    if (found(n.slice(0, mid))) lo = mid;
    else hi = mid - 1;
  }
  if (lo < 15) return null;
  const rest = pieces(n.slice(lo), left - 1);
  return rest && rest.every((r) => r.length >= 15) ? [n.slice(0, lo), ...rest] : null;
}

function check(text: string, where: string) {
  const n = norm(text);
  if (!n) return;
  if (IMAGE_ONLY.has(where)) {
    imageOnly.push(`${where}: ${text}`);
    return;
  }
  checked++;
  const ps = pieces(n);
  if (!ps) {
    misses.push({ where, text });
    return;
  }
  if (ps.length > 1) split.push(where);
  ps.forEach(mark);
}

function walk(v: unknown, where: string) {
  if (typeof v === 'string') check(v, where);
  else if (Array.isArray(v)) v.forEach((x, i) => walk(x, `${where}[${i}]`));
  else if (v && typeof v === 'object')
    for (const [key, val] of Object.entries(v)) if (!SKIP.has(key)) walk(val, `${where}.${key}`);
}

walk(cover, 'cover');
for (const s of sections) walk(s, s.slug);
questionDoors.forEach((d, i) => check(d.q, `questionDoors[${i}]`));

console.log(`Checked ${checked} strings. ${misses.length} not found in the PDF.`);
console.log(`${split.length} of them run over a page or column break and were matched in consecutive pieces.`);
console.log(`${imageOnly.length} cover lines exist only in the cover artwork and were transcribed by eye:`);
imageOnly.forEach((x) => console.log(`  ${x}`));
console.log('');
for (const m of misses) {
  // show how far the string matches, to point at the drift
  const n = norm(m.text);
  let lo = 0;
  let hi = n.length;
  while (lo < hi) {
    const mid = (lo + hi + 1) >> 1;
    if (refs.some((r) => r.text.includes(n.slice(0, mid)))) lo = mid;
    else hi = mid - 1;
  }
  console.log(`✗ ${m.where}\n  ${m.text.slice(0, 160)}\n  matches up to: …${n.slice(Math.max(0, lo - 40), lo)}|${n.slice(lo, lo + 40)}\n`);
}

// PDF text that no content string accounts for
const gaps: string[] = [];
let i = 0;
while (i < pdf.length) {
  if (covered[i]) {
    i++;
    continue;
  }
  let j = i;
  while (j < pdf.length && !covered[j]) j++;
  if (j - i >= 12) gaps.push(raw.slice(map[i], map[j - 1] + 1).replace(/\s+/g, ' '));
  i = j;
}
const pct = (100 * covered.reduce((a, b) => a + b, 0)) / pdf.length;
console.log(`PDF text accounted for: ${pct.toFixed(2)}%. Unaccounted runs (12+ characters): ${gaps.length}\n`);
for (const g of gaps) console.log(`· ${g.slice(0, 300)}`);

process.exit(misses.length ? 1 : 0);

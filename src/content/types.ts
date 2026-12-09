// Content model for the manifesto.
// Every string in these content files is copied verbatim from the PDF.
// Inline markup: **bold** and *italic* only. `scripts/verify.mjs` checks the wording against the PDF.

export type Item = string | { t: string; sub: string[] };

export type Block =
  | { k: 'lead'; t: string }
  | { k: 'p'; t: string }
  | { k: 'h2'; t: string }
  | { k: 'h3'; t: string }
  | { k: 'label'; t: string }
  | { k: 'ul'; items: Item[] }
  | { k: 'ol'; items: string[] }
  | { k: 'promise'; head: [string, string, string]; rows: [string, string, string][] }
  | { k: 'measure'; head: [string, string, string]; rows: [string, string, string][] }
  | { k: 'table'; head: string[]; rows: string[][]; tone?: 'zone' | 'pay' | 'risk' }
  | { k: 'datatable'; head: string[]; groups: { h: string; rows: string[][] }[] }
  | { k: 'stats'; items: { v: string; t: string; tone: 'ink' | 'blue' | 'paper' }[] }
  | { k: 'bars'; title: string; sub: string; tone: 'red' | 'blue'; rows: { l: string; v: string; pct: number }[] }
  | { k: 'note'; t: string }
  | { k: 'facts'; intro: string; items: { n: string; t: string }[] }
  | { k: 'band'; t: string }
  | { k: 'banner'; t: string }
  | { k: 'convictions'; items: { n: string; h: string; t: string }[] }
  | { k: 'checks'; items: string[] }
  | { k: 'img'; src: string; alt: string }
  | { k: 'sign'; people: { name: string; role: string }[]; org: string }
  | { k: 'finance'; labels: [string, string, string]; items: { n: string; source: string; accent?: string; what: string; scale: string }[] }
  | { k: 'rules'; items: { n: string; t: string }[] }
  | { k: 'dumbbell'; title: string; sub: string; legend: [string, string]; rows: { l: string; a: string; b: string; av: number; bv: number }[] }
  | { k: 'timeline'; phases: { h: string; items: { n: string; t: string; sub?: string[] }[] }[] }
  | { k: 'score'; head: [string, string]; items: { n: string; t: string; tag: string }[] }
  | { k: 'record'; head: [string, string]; rows: [string, string, string][] }
  | { k: 'quote'; t: string }
  | { k: 'close'; a: string; b: string }
  | { k: 'sources'; groups: { h: string; items: string[] }[] };

export interface Section {
  slug: string;
  kind: 'front' | 'pillar' | 'back';
  /** two-digit pillar number, pillars only */
  n?: string;
  eyebrow?: string;
  title: string;
  img?: string;
  /** alt text is descriptive only and is not manifesto wording */
  imgAlt?: string;
  blocks: Block[];
}

export const PROMISE_HEAD: [string, string, string] = [`What the APC promised`, `What it delivered`, `What we will do`];
export const MEASURE_HEAD: [string, string, string] = [`Measure`, `Where we start`, `End-of-term goal`];

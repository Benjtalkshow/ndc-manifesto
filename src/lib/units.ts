import type { Block, Item, Section } from '@/content/types';

/**
 * Splits a block into the addressable passages the page renders.
 * `whole` is the block itself (id b-{i}); `parts` are its rows or items (ids b-{i}-{j}).
 * The Renderer numbers rows the same way, so search results land on the right passage.
 */
const item = (it: Item) => (typeof it === 'string' ? it : [it.t, ...it.sub].join(' '));

export function units(b: Block): { whole?: string; parts?: string[] } {
  switch (b.k) {
    case 'lead':
    case 'p':
    case 'h2':
    case 'h3':
    case 'label':
    case 'note':
    case 'band':
    case 'banner':
    case 'quote':
      return { whole: b.t };
    case 'ul':
      return { parts: b.items.map(item) };
    case 'ol':
    case 'checks':
      return { parts: b.items };
    case 'promise':
    case 'measure':
    case 'record':
    case 'table':
      return { parts: b.rows.map((r) => r.join(' · ')) };
    case 'datatable':
      return { parts: b.groups.flatMap((g) => g.rows.map((r) => r.join(' · '))) };
    case 'stats':
      return { parts: b.items.map((s) => `${s.v} ${s.t}`) };
    case 'bars':
      return { whole: `${b.title} ${b.sub}`, parts: b.rows.map((r) => `${r.l} ${r.v}`) };
    case 'facts':
      return { whole: b.intro, parts: b.items.map((f) => f.t) };
    case 'convictions':
      return { parts: b.items.map((c) => `${c.h} ${c.t}`) };
    case 'sign':
      return { whole: [...b.people.map((p) => `${p.name}, ${p.role}`), b.org].join(' · ') };
    case 'finance':
      return { parts: b.items.map((f) => [f.source, f.accent, f.what, f.scale].filter(Boolean).join(' ')) };
    case 'rules':
      return { parts: b.items.map((r) => r.t) };
    case 'dumbbell':
      return { whole: `${b.title} ${b.sub}` };
    case 'timeline':
      return { parts: b.phases.flatMap((p) => p.items.map((it) => [it.t, ...(it.sub ?? [])].join(' '))) };
    case 'score':
      return { parts: b.items.map((s) => `${s.t} ${s.tag}`) };
    case 'close':
      return { whole: `${b.a} ${b.b}` };
    case 'sources':
      return { parts: b.groups.flatMap((g) => g.items) };
    case 'img':
      return {};
  }
}

export const plain = (s: string) => s.replace(/\*\*/g, '').replace(/\*/g, '');

export interface Hit {
  s: string; // section slug
  id: string; // element id
  t: string; // passage text
}

export function buildIndex(sections: Section[]): Hit[] {
  const out: Hit[] = [];
  for (const sec of sections) {
    sec.blocks.forEach((b, i) => {
      const u = units(b);
      if (u.whole) out.push({ s: sec.slug, id: `b-${i}`, t: plain(u.whole) });
      u.parts?.forEach((p, j) => out.push({ s: sec.slug, id: `b-${i}-${j}`, t: plain(p) }));
    });
  }
  return out;
}

/** Short label for a section: "Pillar 01" or nothing. */
export const pillarTag = (s: Section) => (s.kind === 'pillar' && s.n ? `Pillar ${s.n}` : '');

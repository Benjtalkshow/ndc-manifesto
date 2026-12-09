import Link from 'next/link';
import type { ReactNode } from 'react';
import type { Item, Section } from '@/content/types';
import { Inline } from './Inline';

/* eslint-disable @next/next/no-img-element */

export type Tone = 'paper' | 'white' | 'blue' | 'ink' | 'red' | 'photo';

/** The smallest thing a page can hold: a paragraph, a list item, a table row, a figure. */
export interface Atom {
  id?: string;
  cls: string;
  /** keep with the atom that follows (labels, intros) */
  kwn?: boolean;
  /** raw text, present only for paragraphs, which may be divided between two pages */
  t?: string;
  tone?: Tone;
  node?: ReactNode;
}

/**
 * A run of atoms that share a heading. `flow` and `wide` groups are paginated to fit the
 * screen; in a `solo` group every atom is a page of its own.
 */
export interface Group {
  key: string;
  layout: 'flow' | 'wide' | 'solo';
  cls?: string;
  tone?: Tone;
  h2?: string;
  h3?: string;
  head?: ReactNode;
  atoms: Atom[];
  /** first group under a new main heading: marked on the rail */
  start?: boolean;
  /** ids of headings and containers that should land on this group's first page */
  alias: string[];
}

export type Doors = Record<string, { slug: string; n?: string; title: string }>;

const Li = ({ it, n }: { it: Item; n?: number }) => (
  <>
    {n ? <span className="li-n">{n}</span> : <span className="li-dot" />}
    <div>
      <Inline t={typeof it === 'string' ? it : it.t} />
      {typeof it !== 'string' && (
        <ul className="sub">
          {it.sub.map((s, k) => (
            <li key={k}>
              <Inline t={s} />
            </li>
          ))}
        </ul>
      )}
    </div>
  </>
);

const Cols = ({ head, cls }: { head: string[]; cls: string }) => (
  <div className={`cols ${cls}`} aria-hidden="true">
    {head.map((h, i) => (
      <span key={i}>{h}</span>
    ))}
  </div>
);

const Cells = ({ row, head }: { row: string[]; head: string[] }) => (
  <>
    {row.map((c, k) => (
      <div key={k} data-label={head[k]}>
        <Inline t={c} />
      </div>
    ))}
  </>
);

/** "Pillar 6, 10" with each number linked to its pillar. The tag text is unchanged. */
function Tag({ tag }: { tag: string }) {
  return (
    <span className="chip">
      {tag.split(/(\d+)/).map((b, i) =>
        /^\d+$/.test(b) ? (
          <Link key={i} href={`/pillar-${b.padStart(2, '0')}/`}>
            {b}
          </Link>
        ) : (
          b
        ),
      )}
    </span>
  );
}

export function buildGroups(s: Section, doors: Doors): Group[] {
  const out: Group[] = [];
  let h2: string | undefined;
  let h3: string | undefined;
  let cur: Group | null = null;
  let start = false;
  let alias: string[] = [];

  const open = (g: Partial<Group> & Pick<Group, 'layout'>): Group => {
    const made: Group = { key: `g${out.length}`, h2, h3, atoms: [], ...g, start: g.start ?? start, alias: [...alias, ...(g.alias ?? [])] };
    start = false;
    alias = [];
    out.push(made);
    return made;
  };
  const flow = () => (cur ??= open({ layout: 'flow' }));
  const add = (g: Partial<Group> & Pick<Group, 'layout'>) => {
    cur = null;
    return open(g);
  };

  s.blocks.forEach((b, i) => {
    const id = `b-${i}`;
    const rid = (j: number) => `${id}-${j}`;

    switch (b.k) {
      case 'h2':
        h2 = b.t;
        h3 = undefined;
        cur = null;
        start = true;
        alias.push(id);
        break;
      case 'h3':
        h3 = b.t;
        cur = null;
        alias.push(id);
        break;
      case 'lead':
        flow().atoms.push({ id, cls: 't t-lead', t: b.t });
        break;
      case 'p':
        flow().atoms.push({ id, cls: 't t-p', t: b.t });
        break;
      case 'label':
        flow().atoms.push({ id, cls: 't-label', kwn: true, node: <span>{b.t}</span> });
        break;
      case 'note':
        flow().atoms.push({ id, cls: 't-note', node: <Inline t={b.t} /> });
        break;
      case 'ul':
      case 'ol':
        flow().alias.push(id);
        b.items.forEach((it, j) => flow().atoms.push({ id: rid(j), cls: 't-li', node: <Li it={it} n={b.k === 'ol' ? j + 1 : undefined} /> }));
        break;
      case 'sign':
        flow().atoms.push({
          id,
          cls: 'sign',
          node: (
            <>
              {b.people.map((p) => (
                <div key={p.name}>
                  <strong>{p.name}</strong>
                  <span>{p.role}</span>
                </div>
              ))}
              <p>{b.org}</p>
            </>
          ),
        });
        break;
      case 'promise':
        add({ layout: 'wide', cls: 'g-promise', head: <Cols head={b.head} cls="c3" />, alias: [id] }).atoms = b.rows.map((r, j) => ({
          id: rid(j),
          cls: 'row c3',
          node: <Cells row={r} head={b.head} />,
        }));
        break;
      case 'table':
        add({ layout: 'wide', cls: `g-table g-${b.tone ?? 'plain'}`, head: <Cols head={b.head} cls="c2" />, alias: [id] }).atoms = b.rows.map(
          (r, j) => ({ id: rid(j), cls: 'row c2', node: <Cells row={r} head={b.head} /> }),
        );
        break;
      case 'measure':
        add({ layout: 'wide', cls: 'g-measure', head: <Cols head={[b.head[0], b.head[1], '', b.head[2]]} cls="cm" />, alias: [id] }).atoms =
          b.rows.map((r, j) => ({
            id: rid(j),
            cls: 'row cm',
            node: (
              <>
                <div className="m-name">
                  <Inline t={r[0]} />
                </div>
                <div className="m-start" data-label={b.head[1]}>
                  <Inline t={r[1]} />
                </div>
                <div className="m-line" aria-hidden="true">
                  <i />
                </div>
                <div className="m-goal" data-label={b.head[2]}>
                  <Inline t={r[2]} />
                </div>
              </>
            ),
          }));
        break;
      case 'datatable': {
        let n = 0;
        b.groups.forEach((g, gi) => {
          add({ layout: 'wide', cls: 'g-data', h3: g.h, head: <Cols head={b.head} cls="c4" />, alias: gi === 0 ? [id] : [] }).atoms = g.rows.map(
            (r) => ({ id: rid(n++), cls: 'row c4', node: <Cells row={r} head={b.head} /> }),
          );
        });
        break;
      }
      case 'stats':
        add({ layout: 'solo', cls: 'g-stat', alias: [id] }).atoms = b.items.map((st, j) => ({
          id: rid(j),
          cls: 'stat',
          tone: st.tone === 'paper' ? 'paper' : st.tone,
          node: (
            <>
              <b data-count>{st.v}</b>
              <p>
                <Inline t={st.t} />
              </p>
            </>
          ),
        }));
        break;
      case 'bars':
        add({ layout: 'solo', cls: 'g-fig', tone: 'white' }).atoms = [
          {
            id,
            cls: `bars bars-${b.tone}`,
            node: (
              <figure>
                <figcaption>
                  <strong>{b.title}</strong>
                  <span>{b.sub}</span>
                </figcaption>
                {b.rows.map((r, j) => (
                  <div key={j} className="bar-row">
                    <span className="bar-l">{r.l}</span>
                    <span className="bar-track">
                      <i style={{ width: `${r.pct}%`, transitionDelay: `${0.25 + j * 0.15}s` }} />
                    </span>
                    <span className="bar-v">{r.v}</span>
                  </div>
                ))}
              </figure>
            ),
          },
        ];
        break;
      case 'dumbbell':
        add({ layout: 'solo', cls: 'g-fig', tone: 'white' }).atoms = [
          {
            id,
            cls: 'dumbbell',
            node: (
              <figure>
                <figcaption>
                  <strong>{b.title}</strong>
                  <span>{b.sub}</span>
                  <span className="db-legend">
                    <i className="dot a" /> {b.legend[0]} <i className="dot b" /> {b.legend[1]}
                  </span>
                </figcaption>
                {b.rows.map((r, j) => {
                  const a = (r.av / 60) * 100;
                  const z = (r.bv / 60) * 100;
                  return (
                    <div key={j} className="db-row" style={{ ['--a' as string]: `${a}%`, ['--b' as string]: `${z}%`, ['--d' as string]: `${0.2 + j * 0.12}s` }}>
                      <span className="db-l">{r.l}</span>
                      <span className="db-track">
                        <i className="db-link" data-dir={z > a ? 'up' : 'down'} style={{ left: `${Math.min(a, z)}%`, width: `${Math.abs(z - a)}%` }} />
                        <i className="dot a" />
                        <i className="dot b" />
                      </span>
                      <span className="db-v">
                        {r.a} <span aria-hidden="true">→</span> <b>{r.b}</b>
                      </span>
                    </div>
                  );
                })}
              </figure>
            ),
          },
        ];
        break;
      case 'facts':
        add({ layout: 'solo', cls: 'g-numbered', h3: b.intro, alias: [id] }).atoms = b.items.map((f, j) => ({
          id: rid(j),
          cls: 'numbered',
          tone: (['ink', 'blue', 'red'] as const)[j % 3],
          node: (
            <>
              <span className="numeral" aria-hidden="true">
                {f.n}
              </span>
              <p>
                <Inline t={f.t} />
              </p>
            </>
          ),
        }));
        break;
      case 'convictions':
        add({ layout: 'solo', cls: 'g-numbered', alias: [id] }).atoms = b.items.map((c, j) => ({
          id: rid(j),
          cls: 'numbered',
          tone: (['paper', 'blue', 'paper', 'ink'] as const)[j % 4],
          node: (
            <>
              <span className="numeral" aria-hidden="true">
                {c.n}
              </span>
              <h3>
                <Inline t={c.h} />
              </h3>
              <p>
                <Inline t={c.t} />
              </p>
            </>
          ),
        }));
        break;
      case 'band':
        add({ layout: 'solo', cls: 'g-big', tone: 'blue' }).atoms = [{ id, cls: 'big', node: <Inline t={b.t} /> }];
        break;
      case 'banner':
        add({ layout: 'solo', cls: 'g-big', tone: 'ink' }).atoms = [{ id, cls: 'big', node: <Inline t={b.t} /> }];
        break;
      case 'quote':
        add({ layout: 'solo', cls: 'g-big', tone: 'red' }).atoms = [{ id, cls: 'big quote', node: <Inline t={b.t} /> }];
        break;
      case 'close':
        add({ layout: 'solo', cls: 'g-close', tone: 'paper' }).atoms = [
          {
            id,
            cls: 'close',
            node: (
              <>
                <span>{b.a}</span>
                <strong>{b.b}</strong>
              </>
            ),
          },
        ];
        break;
      case 'img':
        add({ layout: 'solo', cls: 'g-photo', tone: 'photo' }).atoms = [{ id, cls: 'photo', node: <img src={b.src} alt={b.alt} loading="lazy" /> }];
        break;
      case 'checks':
        add({ layout: 'wide', cls: 'g-checks', alias: [id] }).atoms = b.items.map((c, j) => {
          const to = doors[c];
          return {
            id: rid(j),
            cls: 'check',
            node: (
              <>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M4 12.5l5 5L20 6.5" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span>
                  <Inline t={c} />
                </span>
                {to && (
                  <Link className="check-to" href={`/${to.slug}/`} title={to.title}>
                    Pillar {to.n} →
                  </Link>
                )}
              </>
            ),
          };
        });
        break;
      case 'finance':
        add({ layout: 'solo', cls: 'g-fin', alias: [id] }).atoms = b.items.map((f, j) => ({
          id: rid(j),
          cls: 'fin',
          tone: j % 2 ? 'white' : 'paper',
          node: (
            <>
              <span className="numeral" aria-hidden="true">
                {f.n}
              </span>
              <div className="fin-source">
                <small>{b.labels[0]}</small>
                <h3>
                  <Inline t={f.source} />
                  {f.accent && <em>{f.accent}</em>}
                </h3>
              </div>
              <div className="fin-what">
                <small>{b.labels[1]}</small>
                <p>
                  <Inline t={f.what} />
                </p>
              </div>
              <div className="fin-scale">
                <small>{b.labels[2]}</small>
                <p>
                  <Inline t={f.scale} />
                </p>
              </div>
            </>
          ),
        }));
        break;
      case 'rules':
        add({ layout: 'wide', cls: 'g-rules', alias: [id] }).atoms = b.items.map((r, j) => ({
          id: rid(j),
          cls: 'rule',
          node: (
            <>
              <span className="rule-n" aria-hidden="true">
                {r.n}
              </span>
              <p>
                <Inline t={r.t} />
              </p>
            </>
          ),
        }));
        break;
      case 'timeline': {
        let n = 0;
        b.phases.forEach((p, pi) => {
          add({ layout: 'wide', cls: 'g-timeline', h2: p.h, h3: undefined, start: true, alias: pi === 0 ? [id] : [] }).atoms = p.items.map((it) => ({
            id: rid(n++),
            cls: 'tl',
            node: (
              <>
                <span className="tl-n" aria-hidden="true">
                  {it.n}
                </span>
                <div>
                  <p>
                    <Inline t={it.t} />
                  </p>
                  {it.sub && (
                    <ul className="sub">
                      {it.sub.map((x, k) => (
                        <li key={k}>
                          <Inline t={x} />
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </>
            ),
          }));
        });
        break;
      }
      case 'score':
        add({ layout: 'wide', cls: 'g-score', head: <Cols head={[b.head[0], b.head[1]]} cls="cs" />, alias: [id] }).atoms = b.items.map((x, j) => ({
          id: rid(j),
          cls: 'score',
          node: (
            <>
              <span className="score-n" aria-hidden="true">
                {x.n}
              </span>
              <p>
                <Inline t={x.t} />
              </p>
              <Tag tag={x.tag} />
            </>
          ),
        }));
        break;
      case 'record':
        add({ layout: 'solo', cls: 'g-record', tone: 'paper', alias: [id] }).atoms = b.rows.map((r, j) => ({
          id: rid(j),
          cls: 'rec',
          node: (
            <>
              <h3>{r[0]}</h3>
              <div className="rec-a">
                <small>{b.head[0]}</small>
                <p>
                  <Inline t={r[1]} />
                </p>
              </div>
              <div className="rec-b">
                <small>{b.head[1]}</small>
                <p>
                  <Inline t={r[2]} />
                </p>
              </div>
            </>
          ),
        }));
        break;
      case 'sources': {
        let n = 0;
        b.groups.forEach((g, gi) => {
          add({ layout: 'wide', cls: 'g-sources', h2: g.h, h3: undefined, start: true, alias: gi === 0 ? [id] : [] }).atoms = g.items.map((x) => ({
            id: rid(n++),
            cls: 'source',
            node: <Inline t={x} />,
          }));
        });
        break;
      }
    }
  });

  return out.filter((g) => g.atoms.length);
}

/* ───────── pagination ───────── */

export interface Metrics {
  cap: number;
  gap: number;
  hs: number[];
}
export interface Page {
  key: string;
  g: Group;
  atoms: Atom[];
  part: number;
  parts: number;
}

/** Divides a paragraph into runs of whole sentences, never inside bold or italic. */
function splitText(t: string, parts: number): string[] {
  const sentences: string[] = [];
  let from = 0;
  for (let i = 0; i < t.length - 1; i++) {
    if ('.!?'.includes(t[i]) && t[i + 1] === ' ') {
      const piece = t.slice(from, i + 2);
      if (((sentences.length ? '' : '') + t.slice(0, i + 1)).split('**').length % 2 === 1) {
        sentences.push(piece);
        from = i + 2;
      }
    }
  }
  sentences.push(t.slice(from));
  if (sentences.length < 2) return [t];
  const target = t.length / parts;
  const out: string[] = [];
  let acc = '';
  for (const s of sentences) {
    if (acc && out.length < parts - 1 && acc.length + s.length / 2 > target) {
      out.push(acc.trimEnd());
      acc = '';
    }
    acc += s;
  }
  out.push(acc.trimEnd());
  return out;
}

export function paginate(groups: Group[], metrics: Record<string, Metrics> | null): Page[] {
  const pages: Page[] = [];
  for (const g of groups) {
    const mine: Atom[][] = [];
    const m = metrics?.[g.key];
    if (g.layout === 'solo') g.atoms.forEach((a) => mine.push([a]));
    else if (!m || m.cap < 80) mine.push(g.atoms);
    else {
      let page: { a: Atom; h: number }[] = [];
      const used = () => page.reduce((s, x) => s + x.h, 0) + Math.max(0, page.length - 1) * m.gap;
      const flush = () => {
        if (page.length) mine.push(page.map((x) => x.a));
        page = [];
      };
      g.atoms.forEach((a, idx) => {
        const h = m.hs[idx] ?? 0;
        if (h > m.cap && a.t) {
          // a paragraph taller than the page: continue it on the next one
          const carry = page.length && page[page.length - 1].a.kwn ? page.splice(-1) : [];
          flush();
          const chunks = splitText(a.t, Math.ceil(h / (m.cap * 0.82)));
          chunks.forEach((c, ci) => {
            page = [...(ci === 0 ? carry : []), { a: { ...a, t: c, id: ci === 0 ? a.id : undefined, cls: `${a.cls}${ci ? ' cont' : ''}` }, h: (h * c.length) / a.t!.length + 24 }];
            if (ci < chunks.length - 1) flush();
          });
          return;
        }
        if (page.length && used() + m.gap + h > m.cap) {
          const carry: typeof page = [];
          while (page.length > 1 && page[page.length - 1].a.kwn) carry.unshift(page.pop()!);
          flush();
          page = carry;
        }
        page.push({ a, h });
      });
      flush();
    }
    mine.forEach((atoms, i) => pages.push({ key: `${g.key}-${i}`, g, atoms, part: i + 1, parts: mine.length }));
  }
  return pages;
}

export function AtomView({ a, ghost }: { a: Atom; ghost?: boolean }) {
  return (
    <div className={`atom ${a.cls}`} id={ghost ? undefined : a.id}>
      {a.t !== undefined ? <Inline t={a.t} /> : a.node}
    </div>
  );
}

/** One page of a section. The same markup is used off-screen to measure what fits. */
export function PageView({ page, title, ghost }: { page: Page; title: string; ghost?: boolean }) {
  const { g } = page;
  const first = page.part === 1;
  const H = first && g.start && !ghost ? 'h2' : 'p';
  return (
    <div className={`page page-${g.layout} ${g.cls ?? ''}`} data-g={ghost ? g.key : undefined}>
      <header className="page-head">
        <H className={`page-h2${g.h2 ? '' : ' is-section'}`}>
          <Inline t={g.h2 ?? title} />
        </H>
        {g.h3 && (
          <p className="page-h3">
            <Inline t={g.h3} />
          </p>
        )}
        {page.parts > 1 && g.layout !== 'solo' && (
          <span className="page-part" aria-hidden="true">
            {page.part}/{page.parts}
          </span>
        )}
        {g.head}
      </header>
      <div className="page-body">
        {page.atoms.map((a, i) => (
          <AtomView key={i} a={a} ghost={ghost} />
        ))}
      </div>
    </div>
  );
}

'use client';

import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import type { Section } from '@/content/types';
import { buildGroups, paginate, PageView } from './atoms';
import type { Doors, Metrics } from './atoms';
import { useChrome } from './Chrome';
import { Deck } from './Deck';
import type { DeckHandle, SlideDef } from './Deck';

/* eslint-disable @next/next/no-img-element */

export const LAST_KEY = 'ndc-manifesto:last';
export interface Last {
  slug: string;
  title: string;
  n?: string;
  id: string;
  f: number;
}
interface Near {
  slug: string;
  title: string;
  n?: string;
}

/**
 * One section of the manifesto as a deck of pages. The text is laid out off-screen at the
 * real page size, measured, and dealt onto as many pages as it needs, so nothing scrolls
 * and nothing is cut. It is laid out again whenever the window changes.
 */
export function SectionDeck({
  section: s,
  doors,
  prev,
  next,
  pillarWord,
  pillarCount,
}: {
  section: Section;
  doors: Doors;
  prev?: Near;
  next?: Near;
  pillarWord: string;
  pillarCount: number;
}) {
  const { go: travel } = useChrome();
  const deck = useRef<DeckHandle>(null);
  const ghost = useRef<HTMLDivElement>(null);
  const [metrics, setMetrics] = useState<Record<string, Metrics> | null>(null);
  const ready = useRef(false);
  const wrote = useRef('');

  const groups = useMemo(() => buildGroups(s, doors), [s, doors]);
  const pages = useMemo(() => paginate(groups, metrics), [groups, metrics]);

  const measure = useCallback(() => {
    const m: Record<string, Metrics> = {};
    ghost.current?.querySelectorAll<HTMLElement>('[data-g]').forEach((el) => {
      const body = el.querySelector<HTMLElement>('.page-body');
      if (!body) return;
      m[el.dataset.g!] = {
        cap: body.clientHeight - 2,
        gap: parseFloat(getComputedStyle(body).rowGap) || 0,
        hs: Array.from(body.children).map((c) => (c as HTMLElement).offsetHeight),
      };
    });
    setMetrics(m);
  }, []);

  useEffect(() => {
    let t: ReturnType<typeof setTimeout>;
    const soon = () => {
      clearTimeout(t);
      t = setTimeout(measure, 140);
    };
    const raf = requestAnimationFrame(measure);
    document.fonts?.ready.then(soon);
    window.addEventListener('resize', soon);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(t);
      window.removeEventListener('resize', soon);
    };
  }, [measure, groups]);

  const slides = useMemo<SlideDef[]>(() => {
    const hero: SlideDef = {
      key: 'hero',
      tone: s.kind === 'pillar' ? 'blue' : 'paper',
      cls: 'slide-hero',
      title: s.title,
      mark: true,
      node: (
        <div className={`hero hero-${s.kind}${s.img ? '' : ' no-img'}`}>
          <div className="hero-text">
            {s.kind === 'pillar' ? (
              <>
                <p className="hero-tag">
                  {pillarWord} {s.n} / {pillarCount}
                </p>
                <span className="numeral extrude" aria-hidden="true">
                  {s.n}
                </span>
              </>
            ) : (
              s.eyebrow && <p className="hero-tag">{s.eyebrow}</p>
            )}
            <h1>{s.title}</h1>
          </div>
          {s.img && (
            <figure className="hero-img">
              <img src={s.img} alt={s.imgAlt ?? ''} />
            </figure>
          )}
        </div>
      ),
    };
    return [
      hero,
      ...pages.map<SlideDef>((p) => ({
        key: p.key,
        tone: p.atoms[0]?.tone ?? p.g.tone ?? (p.g.layout === 'wide' ? 'white' : 'paper'),
        title: p.part === 1 ? (p.g.h3 ?? p.g.h2) : undefined,
        mark: p.part === 1 && !!p.g.start,
        node: <PageView page={p} title={s.title} />,
      })),
    ];
  }, [pages, s, pillarWord, pillarCount]);

  // where every linkable id lives, and the id that stands for each page
  const { where, first } = useMemo(() => {
    const where = new Map<string, number>();
    const first: string[] = [''];
    pages.forEach((p, i) => {
      if (p.part === 1) p.g.alias.forEach((a) => where.has(a) || where.set(a, i + 1));
      p.atoms.forEach((a) => a.id && where.set(a.id, i + 1));
      first.push(p.atoms.find((a) => a.id)?.id ?? p.g.alias[0] ?? '');
    });
    return { where, first };
  }, [pages]);

  // The address bar always names the page being read, so a new layout (a resized window,
  // a rotated phone) reopens at the same passage, and any page can be shared as it is.
  useLayoutEffect(() => {
    // last resort for a page whose content still does not fit: set it slightly smaller
    document.querySelectorAll<HTMLElement>('.deck .page').forEach((page) => {
      const body = page.querySelector<HTMLElement>('.page-body');
      if (!body || body.querySelector('.photo')) return;
      page.style.removeProperty('--k');
      body.classList.remove('scrolly');
      for (const k of [0.94, 0.88, 0.82, 0.76, 0.7]) {
        if (body.scrollHeight <= body.clientHeight + 1) return;
        page.style.setProperty('--k', String(k));
      }
      if (body.scrollHeight > body.clientHeight + 1) body.classList.add('scrolly');
    });

    if (!metrics) return;
    ready.current = true;
    const open = () => {
      const id = decodeURIComponent(location.hash.slice(1));
      if (!id) return;
      const i = id === 'end' ? pages.length : where.get(id);
      if (i === undefined) return;
      deck.current?.jump(i);
      if (id === wrote.current || id === 'end') return;
      // arrived by a link to one passage: point it out
      const el = document.getElementById(id);
      el?.classList.remove('flash');
      void el?.offsetWidth;
      el?.classList.add('flash');
    };
    open();
    window.addEventListener('hashchange', open);
    return () => window.removeEventListener('hashchange', open);
  }, [pages, where, metrics]);

  const onChange = useCallback(
    (i: number) => {
      if (!ready.current) return;
      const id = first[i] ?? '';
      const want = id ? `#${id}` : '';
      wrote.current = id;
      if (location.hash !== want) history.replaceState(null, '', want || location.pathname);
      if (i > 0 && id)
        try {
          localStorage.setItem(LAST_KEY, JSON.stringify({ slug: s.slug, title: s.title, n: s.n, id, f: i / pages.length } satisfies Last));
        } catch {}
    },
    [first, pages.length, s],
  );

  const onEdge = useCallback(
    (dir: 1 | -1) => {
      const to = dir > 0 ? next : prev;
      if (to) travel(`/${to.slug}/${dir < 0 ? '#end' : ''}`, null, { n: to.n, title: to.title, tone: to.n ? 'blue' : 'ink' });
      else travel(dir > 0 ? '/#back' : '/#library', null, { title: '', tone: 'ink' });
    },
    [next, prev, travel],
  );

  return (
    <>
      <Deck
        ref={deck}
        slides={slides}
        onChange={onChange}
        onEdge={onEdge}
        prevLabel={prev ? prev.title : 'Contents'}
        nextLabel={next ? next.title : undefined}
        folio={
          <>
            {s.n && <b>{s.n}</b>}
            <span>{s.title}</span>
          </>
        }
      />
      <div className="ghost" ref={ghost} aria-hidden="true">
        {groups
          .filter((g) => g.layout !== 'solo')
          .map((g) => (
            <div key={g.key} className="slide">
              <PageView ghost title={s.title} page={{ key: g.key, g, atoms: g.atoms, part: 1, parts: 2 }} />
            </div>
          ))}
      </div>
    </>
  );
}

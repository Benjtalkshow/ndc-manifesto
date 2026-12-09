'use client';

import Link from 'next/link';
import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react';
import type { CSSProperties } from 'react';
import gsap from 'gsap';
import { DoorLink, useChrome } from './Chrome';
import { Deck } from './Deck';
import type { DeckHandle, GuideDef, SlideDef } from './Deck';
import { LAST_KEY, READ_KEY, type Last } from './SectionDeck';

/* eslint-disable @next/next/no-img-element */

export interface Book {
  slug: string;
  title: string;
  kind: 'front' | 'pillar' | 'back';
  n?: string;
  img?: string;
}
export interface Question {
  q: string;
  slug: string;
  n?: string;
  title: string;
}
export interface CoverText {
  kicker: string;
  titleA: string;
  titleB: string;
  titleYears: string;
  taglineBold: string;
  tagline: string;
  contents: string;
  pillars: string;
  pillar: string;
  closeA: string;
  closeB: string;
  party: string;
  motto: string;
  preparedBy: string;
}

/* ───────── the cover: a pleated curtain ───────── */

const STRIPS = 12;
const FOLD = 84;

/**
 * Sets the curtain at p (0 closed, 1 drawn). The cover is cut into vertical strips. Each
 * half gathers toward its own edge of the stage: neighbouring strips turn opposite ways
 * and stay joined edge to edge, so the cover pleats like cloth instead of sliding as a slab.
 */
function drape(el: HTMLElement, p: number, still = false) {
  const strips = el.querySelectorAll<HTMLElement>('.strip');
  const n = strips.length;
  const half = n / 2;
  const w = el.clientWidth / n;
  const th = (p * FOLD * Math.PI) / 180;
  const c = Math.cos(th);
  const z = -w * Math.sin(th);
  const out = Math.pow(p, 4) * (half * w * Math.cos((FOLD * Math.PI) / 180) + 40);
  strips.forEach((st, i) => {
    const left = i < half;
    const j = left ? i : n - 1 - i;
    const odd = j % 2 === 1;
    // while the cloth only breathes the halves must not part at the centre
    const x = still ? 0 : left ? j * w * (c - 1) - out : j * w * (1 - c) + out;
    const turn = (left ? 1 : -1) * (odd ? -1 : 1) * p * FOLD;
    st.style.transform = `translate3d(${x.toFixed(2)}px,0,${odd ? z.toFixed(2) : 0}px) rotateY(${turn.toFixed(2)}deg)`;
  });
  el.style.setProperty('--p', p.toFixed(3));
}

const state = new WeakMap<HTMLElement, { p: number }>();
const fabric = (el: HTMLElement) => state.get(el) ?? (state.set(el, { p: 0 }), state.get(el)!);

function Face({ c }: { c: CoverText }) {
  return (
    <div className="face">
      <p className="kicker">{c.kicker}</p>
      <img className="face-art" src="/img/cover-art.webp" alt="OK. Peter Obi and Rabiu Musa Kwankwaso, from the manifesto cover" />
      <h1>
        <span>{c.titleA}</span> {c.titleB} <b>{c.titleYears}</b>
      </h1>
      <p className="tagline">
        <strong>{c.taglineBold}</strong> {c.tagline}
      </p>
    </div>
  );
}

function Cover({ c, onOpen }: { c: CoverText; onOpen: () => void }) {
  return (
    <div className="cover" onClick={onOpen}>
      <div className="cover-flat">
        <Face c={c} />
      </div>
      <div className="strips" aria-hidden="true">
        {Array.from({ length: STRIPS }, (_, i) => (
          <div key={i} className={`strip${i < STRIPS / 2 ? ' l' : ' r'}${(i < STRIPS / 2 ? i : STRIPS - 1 - i) % 2 ? ' odd' : ''}`} style={{ ['--i' as string]: i }}>
            <div className="strip-in">
              <Face c={c} />
            </div>
          </div>
        ))}
      </div>
      <button type="button" className="open-cue">
        <span>Open the library</span>
        <i />
      </button>
    </div>
  );
}

/* ───────── the library: a shelf of twenty-two volumes ───────── */

const noop = () => () => {};
const readLast = () => {
  try {
    return localStorage.getItem(LAST_KEY);
  } catch {
    return null;
  }
};

/** The printed manifesto itself, as the PDF it was published in. */
const PDF = '/NDC_Manifesto_2027-2031.pdf';
function Download({ className = 'dl' }: { className?: string }) {
  return (
    <a className={className} href={PDF} download>
      <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
        <path d="M12 4v11M7 11l5 5 5-5M5 20h14" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span>
        Download the manifesto <small>PDF · 9.6 MB</small>
      </span>
    </a>
  );
}

/** Shelf labels and the library's own guide. Interface text, not manifesto text. */
const RUNS = ['Shelf 1 · Before the pillars', 'Shelf 2 · Pillars 01 to 06', 'Shelf 3 · Pillars 07 to 12', 'Shelf 4 · After the pillars'];
const readMarks = () => {
  try {
    return localStorage.getItem(READ_KEY);
  } catch {
    return null;
  }
};
const GUIDE: GuideDef = {
  id: 'library',
  at: 1,
  steps: [
    {
      sel: '.shelf',
      title: 'This is a library',
      text: 'The manifesto is shelved here as 22 books. Each book is one part of the plan, with every word and picture of the printed edition.',
    },
    {
      sel: '.run-1',
      title: 'Pick a book to read it',
      text: 'Point at a book to pull it off the shelf, then click anywhere on it to open it. On a phone, just tap the book. The numbered books are the twelve pillars.',
    },
    {
      sel: '.run-0',
      title: 'Read in any order',
      text: 'The pale books come before the pillars, starting with the foreword. The black books come after them, ending with the sources. Start wherever you like.',
    },
    {
      sel: '[data-tour="bar"]',
      title: 'Search and Contents',
      text: 'Search looks through every line of the manifesto. Contents lists all 22 books in order.',
    },
    {
      sel: '.library-side .dl',
      title: 'Download the manifesto',
      text: 'This button saves the whole printed manifesto to your phone or computer as a PDF, to read offline, print, or send to someone.',
    },
    {
      sel: '[data-tour="turn"]',
      title: 'There is more after the shelf',
      text: 'These arrows turn the page. So do a swipe, a scroll, and the arrow keys. The next page holds ten questions; each one opens a pillar.',
    },
    {
      sel: '[data-tour="help"]',
      title: 'See this guide again',
      text: 'Press this button, or the ? key, whenever you want the guide back.',
    },
  ],
};

function Shelf({ books, c }: { books: Book[]; c: CoverText }) {
  const [on, setOn] = useState<number | null>(null);
  const raw = useSyncExternalStore(noop, readLast, () => null);
  const last = useMemo<Last | null>(() => {
    try {
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }, [raw]);

  const rawRead = useSyncExternalStore(noop, readMarks, () => null);
  const read = useMemo<Record<string, number>>(() => {
    try {
      return rawRead ? JSON.parse(rawRead) : {};
    } catch {
      return {};
    }
  }, [rawRead]);
  const finished = books.filter((b) => (read[b.slug] ?? 0) >= 1).length;

  const runs = useMemo(() => {
    const idx = books.map((b, i) => ({ b, i }));
    const pil = idx.filter((x) => x.b.kind === 'pillar');
    const mid = Math.ceil(pil.length / 2);
    return [idx.filter((x) => x.b.kind === 'front'), pil.slice(0, mid), pil.slice(mid), idx.filter((x) => x.b.kind === 'back')];
  }, [books]);

  const tones = ['blue', 'ink', 'red'];
  const picked = on === null ? null : books[on];


  return (
    <div className="library">
      <header className="library-head">
        <div className="library-title">
          <h2>{c.contents}</h2>
          <p className="library-intro">
            <strong>Welcome to the NDC Manifesto Library.</strong> Every part of the manifesto is a book on these shelves. Pick any book, as you would in a library, to open it and read.
            {finished > 0 && (
              <b>
                {' '}
                You have read {finished} of {books.length}.
              </b>
            )}
          </p>
        </div>
        <div className="library-side">
        {last && (
          <Link className="resume" href={`/${last.slug}/#${last.id}`}>
            <small>Continue reading</small>
            <span>
              {last.n && <b>{last.n}</b>}
              {last.title}
            </span>
            <i style={{ width: `${Math.round(last.f * 100)}%` }} />
          </Link>
        )}
          <Download />
        </div>
      </header>

      <div className="shelf" data-scroll onMouseLeave={() => setOn(null)}>
        {runs.map((run, r) => (
          <div key={r} className={`run run-${r}`}>
            {run.map(({ b, i }, k) => {
              const tone = b.kind === 'pillar' ? tones[(k + (r === 2 ? run.length : 0)) % 3] : b.kind === 'front' ? 'cream' : 'ink';
              const done = (read[b.slug] ?? 0) >= 1;
              const begun = (read[b.slug] ?? 0) > 0;
              const style = {
                ['--tall' as string]: [0.94, 1, 0.9, 0.97, 0.92, 1, 0.95, 0.89, 0.98, 0.93, 1, 0.91][(i * 5) % 12],
                ['--far' as string]: i / (books.length - 1),
              } as CSSProperties;
              return (
                <DoorLink
                  key={b.slug}
                  href={`/${b.slug}/`}
                  curtain={{ n: b.n, title: b.title, tone: tone === 'cream' ? 'ink' : tone }}
                  className={`slot${on === i ? ' out' : ''}`}
                  style={style}
                  onMouseEnter={() => setOn(i)}
                  onFocus={() => setOn(i)}
                  aria-label={`${b.n ? `${c.pillar} ${b.n}: ${b.title}` : b.title}${done ? ' (read)' : begun ? ' (started)' : ''}`}
                >
                  <span className={`book book-${b.kind} bk-${tone}`}>
                  {(done || begun) && <i className={`ribbon${done ? '' : ' part'}`} aria-hidden="true" />}
                  <span className="book-spine">
                    {b.n && <b>{b.n}</b>}
                    <span>{b.title}</span>
                  </span>
                  <span className="book-cover" aria-hidden="true">
                    {b.img && <img src={b.img} alt="" loading="lazy" />}
                    {b.n && <b>{b.n}</b>}
                    <strong>{b.title}</strong>
                  </span>
                  <span className="book-top" aria-hidden="true" />
                  </span>
                </DoorLink>
              );
            })}
            <span className="plank" aria-hidden="true" />
            <span className="run-label">{RUNS[r]}</span>
          </div>
        ))}
      </div>

      <p className="plate" aria-live="polite">
        {picked ? (
          <>
            {picked.n && (
              <b>
                {c.pillar} {picked.n}
              </b>
            )}
            <span>{picked.title}</span>
          </>
        ) : (
          <em>
            Pick a book to open it ·{' '}
            {books.filter((b) => b.kind === 'pillar').length} {c.pillars.toLowerCase()} · {books.length} volumes
          </em>
        )}
      </p>
    </div>
  );
}

/* ───────── ten questions: cards that turn over ───────── */

function Questions({ qs, heading, pillar }: { qs: Question[]; heading: string; pillar: string }) {
  const [on, setOn] = useState<number | null>(null);
  return (
    <div className="asks">
      <h2>{heading}</h2>
      <p className="asks-intro">Ten questions. Point at a card, or tap it, to turn it over. Then open the pillar on its other side.</p>
      <ol className="ask-grid">
        {qs.map((x, i) => (
          <li key={i} className={`ask${on === i ? ' on' : ''}`} onMouseEnter={() => setOn(i)} onMouseLeave={() => setOn(null)}>
            <div className="ask-in">
              <button type="button" className="ask-front" onClick={() => setOn(on === i ? null : i)} aria-expanded={on === i}>
                <span>{String(i + 1).padStart(2, '0')}</span>
                <strong>{x.q}</strong>
              </button>
              <DoorLink href={`/${x.slug}/`} curtain={{ n: x.n, title: x.title, tone: 'blue' }} className="ask-back" tabIndex={on === i ? 0 : -1}>
                <b>{x.n}</b>
                <small>
                  {pillar} {x.n}
                </small>
                <span>{x.title}</span>
                <i aria-hidden="true">→</i>
              </DoorLink>
            </div>
          </li>
        ))}
      </ol>
      <p className="asks-note">The questions are the manifesto’s. Which pillar each card opens is this edition’s pairing.</p>
    </div>
  );
}

/* ───────── the home deck ───────── */

export function HomeDeck({ c, books, questions, judged }: { c: CoverText; books: Book[]; questions: Question[]; judged: string }) {
  const deck = useRef<DeckHandle>(null);
  const { openSearch } = useChrome();
  const names = useMemo(() => ['', 'library', 'questions', 'back'], []);
  const ready = useRef(false);

  const slides = useMemo<SlideDef[]>(
    () => [
      {
        key: 'cover',
        tone: 'paper',
        cls: 'slide-cover',
        title: `${c.titleA} ${c.titleB} ${c.titleYears}`,
        mark: true,
        node: <Cover c={c} onOpen={() => deck.current?.go(1)} />,
        turn: (el, fwd) => {
          const f = fabric(el);
          gsap.killTweensOf(f);
          el.classList.add('pleated');
          return gsap.fromTo(f, { p: fwd ? f.p : 1 }, { p: fwd ? 1 : 0, duration: 1.5, ease: 'power2.inOut', onUpdate: () => drape(el, f.p) });
        },
        rest: (el, turned, active) => {
          const f = fabric(el);
          gsap.killTweensOf(f);
          f.p = turned ? 1 : 0;
          drape(el, f.p);
          el.classList.toggle('pleated', false);
          // at rest the cloth breathes a little, so it reads as a curtain before it is touched
          if (active && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            el.classList.add('pleated');
            gsap.to(f, { p: 0.05, duration: 2.6, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: 0.6, onUpdate: () => drape(el, f.p, true) });
          }
        },
      },
      { key: 'library', tone: 'ink', cls: 'slide-library', title: c.contents, mark: true, node: <Shelf books={books} c={c} /> },
      { key: 'questions', tone: 'paper', cls: 'slide-asks', title: judged, mark: true, node: <Questions qs={questions} heading={judged} pillar={c.pillar} /> },
      {
        key: 'back',
        tone: 'paper',
        cls: 'slide-back',
        title: c.closeB,
        mark: true,
        node: (
          <div className="backcover">
            <p className="close">
              <span>{c.closeA}</span>
              <strong>{c.closeB}</strong>
            </p>
            <div className="backcover-row">
              <div className="party">
                <img src="/img/ndc-logo.png" alt="Nigeria Democratic Congress logo" width="64" height="83" />
                <div>
                  <strong>{c.party}</strong>
                  <span>{c.motto}</span>
                </div>
              </div>
              <button type="button" className="back-search alt" onClick={() => deck.current?.go(1)}>
                Back to the shelf
              </button>
              <button type="button" className="back-search" onClick={openSearch}>
                Search the manifesto
              </button>
              <Download className="back-search alt dl-back" />
              <div className="prepared">
                <span>{c.preparedBy}</span>
                <img src="/img/park360.png" alt="Park 360" height="30" />
              </div>
            </div>
            <p className="edition">This is the back cover. Go back to the shelf to pick another book, or search for a word. Reading edition of the printed manifesto. The wording is as printed.</p>
          </div>
        ),
      },
    ],
    [c, books, questions, judged, openSearch],
  );

  useEffect(() => {
    const open = () => {
      const i = names.indexOf(location.hash.slice(1));
      if (i > 0) deck.current?.jump(i);
    };
    open();
    ready.current = true;
    window.addEventListener('hashchange', open);
    return () => window.removeEventListener('hashchange', open);
  }, [names]);

  return (
    <Deck
      ref={deck}
      slides={slides}
      onChange={(i) => {
        if (!ready.current) return;
        const want = names[i] ? `#${names[i]}` : '';
        if (location.hash !== want) history.replaceState(null, '', want || location.pathname);
      }}
      folio={<span>{c.party}</span>}
      guide={GUIDE}
      listTitle="This library"
    />
  );
}

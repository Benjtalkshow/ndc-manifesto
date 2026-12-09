'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import type { MouseEvent, ReactNode } from 'react';
import gsap from 'gsap';

export interface NavItem {
  slug: string;
  title: string;
  kind: 'front' | 'pillar' | 'back';
  n?: string;
}
interface Hit {
  s: string;
  id: string;
  t: string;
}
interface Curtain {
  n?: string;
  title: string;
  tone?: string;
}
interface Ctx {
  go: (href: string, from: HTMLElement | null, c: Curtain) => void;
  openSearch: () => void;
  openMap: () => void;
  toast: (m: string) => void;
}

const ChromeCtx = createContext<Ctx>({ go: () => {}, openSearch: () => {}, openMap: () => {}, toast: () => {} });
export const useChrome = () => useContext(ChromeCtx);

const reduced = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** A link that opens its section with the curtain: the clicked card grows to fill the screen. */
export function DoorLink({
  href,
  curtain,
  className,
  children,
  ...rest
}: {
  href: string;
  curtain: Curtain;
  className?: string;
  children: ReactNode;
} & Record<string, unknown>) {
  const { go } = useChrome();
  const onClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    go(href, e.currentTarget, curtain);
  };
  return (
    <Link href={href} className={className} onClick={onClick} {...rest}>
      {children}
    </Link>
  );
}

export function SearchButton({ className, children }: { className?: string; children: ReactNode }) {
  const { openSearch } = useChrome();
  return (
    <button type="button" className={className} onClick={openSearch}>
      {children}
    </button>
  );
}

export function Chrome({
  nav,
  brand,
  labels,
  children,
}: {
  nav: NavItem[];
  brand: string;
  labels: { contents: string; pillars: string };
  children: ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const [panel, setPanel] = useState<null | 'map' | 'search'>(null);
  const [prefsOpen, setPrefsOpen] = useState(false);
  const [prefs, setPrefs] = useState({ z: 1, hc: false });
  // text size and contrast: the reader's choice, kept on their device
  useEffect(() => {
    const raf = requestAnimationFrame(() => {
      try {
        const p = JSON.parse(localStorage.getItem('ndc-manifesto:prefs') ?? 'null');
        if (p) setPrefs({ z: Number(p.z) || 1, hc: !!p.hc });
      } catch {}
    });
    return () => cancelAnimationFrame(raf);
  }, []);
  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--z', String(prefs.z));
    root.classList.toggle('hc', prefs.hc);
    // pages are dealt out again at the new size
    window.dispatchEvent(new Event('resize'));
  }, [prefs]);
  const savePrefs = (p: { z: number; hc: boolean }) => {
    setPrefs(p);
    try {
      localStorage.setItem('ndc-manifesto:prefs', JSON.stringify(p));
    } catch {}
  };
  useEffect(() => {
    if (!prefsOpen) return;
    const shut = (e: Event) => !(e.target as HTMLElement).closest?.('.prefs-wrap') && setPrefsOpen(false);
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setPrefsOpen(false);
    document.addEventListener('pointerdown', shut);
    window.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', shut);
      window.removeEventListener('keydown', onKey);
    };
  }, [prefsOpen]);
  const [q, setQ] = useState('');
  const [index, setIndex] = useState<Hit[] | null>(null);
  const [note, setNote] = useState('');
  const curtain = useRef<HTMLDivElement>(null);
  const curtainN = useRef<HTMLSpanElement>(null);
  const curtainT = useRef<HTMLSpanElement>(null);
  const pending = useRef(false);
  const input = useRef<HTMLInputElement>(null);
  const noteTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const current = pathname.replace(/\//g, '');
  const titles = useMemo(() => Object.fromEntries(nav.map((n) => [n.slug, n])), [nav]);

  const toast = useCallback((m: string) => {
    setNote(m);
    clearTimeout(noteTimer.current);
    noteTimer.current = setTimeout(() => setNote(''), 2200);
  }, []);

  const lift = useCallback(() => {
    const c = curtain.current;
    if (!c) return;
    pending.current = false;
    gsap.to(c, {
      rotationY: -108,
      transformPerspective: 2400,
      transformOrigin: 'left center',
      duration: 0.95,
      ease: 'power2.inOut',
      delay: 0.15,
      onComplete: () => gsap.set(c, { display: 'none', rotationY: 0 }),
    });
  }, []);

  const go = useCallback(
    (href: string, from: HTMLElement | null, cur: Curtain) => {
      const c = curtain.current;
      setPanel(null);
      if (!c || reduced() || href.split('#')[0].replace(/\//g, '') === current) {
        router.push(href);
        return;
      }
      const r = from ? from.getBoundingClientRect() : { top: 0, left: window.innerWidth, width: window.innerWidth, height: window.innerHeight };
      if (curtainN.current) curtainN.current.textContent = cur.n ?? '';
      if (curtainT.current) curtainT.current.textContent = cur.title;
      c.dataset.tone = cur.tone ?? 'blue';
      gsap.killTweensOf(c);
      gsap.set(c, { display: 'flex', rotationY: 0, top: r.top, left: r.left, width: r.width, height: r.height });
      gsap.fromTo(c.children, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.45, delay: 0.25, stagger: 0.06 });
      gsap.to(c, {
        top: 0,
        left: 0,
        width: window.innerWidth,
        height: window.innerHeight,
        duration: 0.6,
        ease: 'power3.inOut',
        onComplete: () => {
          gsap.set(c, { width: '100%', height: '100%' });
          pending.current = true;
          router.push(href);
          // never leave the reader behind the curtain if navigation stalls
          setTimeout(() => pending.current && lift(), 4000);
        },
      });
    },
    [current, lift, router],
  );

  // the new room has rendered: raise the curtain
  useEffect(() => {
    if (pending.current) lift();
  }, [pathname, lift]);

  // keyboard: "/" or Cmd/Ctrl+K searches, Esc closes
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const typing = /^(INPUT|TEXTAREA)$/.test((e.target as HTMLElement)?.tagName ?? '');
      if ((e.key === 'k' && (e.metaKey || e.ctrlKey)) || (e.key === '/' && !typing)) {
        e.preventDefault();
        setPanel('search');
      } else if (e.key === 'Escape') setPanel(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('locked', panel !== null);
    if (panel === 'search') {
      input.current?.focus();
      if (!index)
        fetch('/search.json')
          .then((r) => r.json())
          .then(setIndex)
          .catch(() => setIndex([]));
    }
  }, [panel, index]);

  const results = useMemo(() => {
    const tokens = q.toLowerCase().split(/\s+/).filter((t) => t.length > 1);
    if (!index || !tokens.length) return null;
    const hits = index.filter((h) => {
      const low = h.t.toLowerCase();
      return tokens.every((t) => low.includes(t));
    });
    return { total: hits.length, shown: hits.slice(0, 60), tokens };
  }, [q, index]);

  const snippet = (text: string, tokens: string[]) => {
    const low = text.toLowerCase();
    const first = Math.max(0, Math.min(...tokens.map((t) => low.indexOf(t)).filter((i) => i >= 0)));
    const start = Math.max(0, first - 70);
    const cut = (start > 0 ? '… ' : '') + text.slice(start, start + 230) + (start + 230 < text.length ? ' …' : '');
    const re = new RegExp(`(${tokens.map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`, 'gi');
    return cut.split(re).map((p, i) => (i % 2 ? <mark key={i}>{p}</mark> : p));
  };

  const ctx = useMemo<Ctx>(
    () => ({ go, toast, openSearch: () => setPanel('search'), openMap: () => setPanel('map') }),
    [go, toast],
  );

  const group = (kind: NavItem['kind']) => nav.filter((n) => n.kind === kind);
  const row = (n: NavItem) => (
    <li key={n.slug}>
      <DoorLink
        href={`/${n.slug}/`}
        curtain={{ n: n.n, title: n.title, tone: n.kind === 'pillar' ? 'blue' : 'ink' }}
        className={n.slug === current ? 'on' : undefined}
        aria-current={n.slug === current ? 'page' : undefined}
      >
        {n.n && <b>{n.n}</b>}
        <span>{n.title}</span>
      </DoorLink>
    </li>
  );

  return (
    <ChromeCtx.Provider value={ctx}>
      <a className="skip" href="#main">
        Skip to the text
      </a>
      <header className="bar">
        <Link href="/" className="bar-brand" aria-label={`${brand}: back to the entrance`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/img/ndc-logo.png" alt="" width="28" height="36" />
          <span>{brand}</span>
        </Link>
        <nav className="bar-actions" aria-label="Library tools" data-tour="bar">
          <button type="button" onClick={() => setPanel('search')} aria-label="Search the manifesto">
            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
              <circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" strokeWidth="2.4" />
              <path d="M16.5 16.5L21 21" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
            </svg>
            <span>Search</span>
            <kbd>/</kbd>
          </button>
          <div className="prefs-wrap">
            <button type="button" onClick={() => setPrefsOpen(!prefsOpen)} aria-expanded={prefsOpen} aria-label="Text size and contrast" title="Text size and contrast">
              <b aria-hidden="true">Aa</b>
            </button>
            {prefsOpen && (
              <div className="prefs" role="group" aria-label="Text size and contrast">
                <small>Text size</small>
                <div className="prefs-row">
                  {[
                    [1, 'Normal'],
                    [1.14, 'Large'],
                    [1.3, 'Largest'],
                  ].map(([z, name]) => (
                    <button key={name} type="button" className={prefs.z === z ? 'on' : ''} aria-pressed={prefs.z === z} onClick={() => savePrefs({ ...prefs, z: z as number })} style={{ fontSize: 12 * (z as number) }}>
                      {name}
                    </button>
                  ))}
                </div>
                <small>Contrast</small>
                <div className="prefs-row">
                  <button type="button" className={!prefs.hc ? 'on' : ''} aria-pressed={!prefs.hc} onClick={() => savePrefs({ ...prefs, hc: false })}>
                    Standard
                  </button>
                  <button type="button" className={prefs.hc ? 'on' : ''} aria-pressed={prefs.hc} onClick={() => savePrefs({ ...prefs, hc: true })}>
                    High contrast
                  </button>
                </div>
              </div>
            )}
          </div>
          <button type="button" className="solid" onClick={() => setPanel('map')} aria-haspopup="dialog">
            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
              <path d="M4 7h16M4 12h16M4 17h10" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
            </svg>
            <span>{labels.contents}</span>
          </button>
        </nav>
      </header>

      <main id="main">{children}</main>

      {panel === 'map' && (
        <div className="overlay map" role="dialog" aria-modal="true" aria-label={labels.contents}>
          <div className="overlay-top">
            <strong>{labels.contents}</strong>
            <button type="button" onClick={() => setPanel(null)} aria-label="Close">
              Close <kbd>Esc</kbd>
            </button>
          </div>
          <div className="map-grid">
            <ul className="map-list">{group('front').map(row)}</ul>
            <div>
              <p className="map-label">{labels.pillars}</p>
              <ul className="map-list pillars">{group('pillar').map(row)}</ul>
            </div>
            <ul className="map-list">{group('back').map(row)}</ul>
          </div>
        </div>
      )}

      {panel === 'search' && (
        <div className="overlay search" role="dialog" aria-modal="true" aria-label="Search the manifesto">
          <div className="overlay-top">
            <strong>Search the manifesto</strong>
            <button type="button" onClick={() => setPanel(null)} aria-label="Close">
              Close <kbd>Esc</kbd>
            </button>
          </div>
          <input
            ref={input}
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Try: police, school meals, electricity, tax…"
            aria-label="Words to find"
            autoComplete="off"
            spellCheck={false}
          />
          <p className="search-count" aria-live="polite">
            {!index
              ? 'Opening the index…'
              : !results
                ? 'Every passage is indexed in the manifesto’s own words.'
                : results.total === 0
                  ? 'No passage contains all of those words.'
                  : `${results.total} passage${results.total === 1 ? '' : 's'}${results.total > 60 ? ', showing the first 60' : ''}`}
          </p>
          <ol className="search-results">
            {results?.shown.map((h) => {
              const sec = titles[h.s];
              return (
                <li key={h.s + h.id}>
                  <Link
                    href={`/${h.s}/#${h.id}`}
                    onClick={() => {
                      setPanel(null);
                      setTimeout(() => window.dispatchEvent(new Event('hashchange')), 80);
                    }}
                  >
                    <span className="search-where">
                      {sec?.n && <b>{sec.n}</b>}
                      {sec?.title}
                    </span>
                    <span className="search-text">{snippet(h.t, results.tokens)}</span>
                  </Link>
                </li>
              );
            })}
          </ol>
        </div>
      )}

      <div className="curtain" ref={curtain} aria-hidden="true">
        <span className="numeral" ref={curtainN} />
        <span className="curtain-title" ref={curtainT} />
      </div>
      <div className={`toast${note ? ' on' : ''}`} role="status">
        {note}
      </div>
    </ChromeCtx.Provider>
  );
}

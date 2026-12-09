'use client';

import { useCallback, useEffect, useImperativeHandle, useLayoutEffect, useRef, useState } from 'react';
import type { ReactNode, Ref } from 'react';
import gsap from 'gsap';
import { markTourSeen, Tour, tourSeen, useVoice } from './Guide';
import type { Step } from './Guide';

export interface SlideDef {
  key: string;
  node: ReactNode;
  tone?: string;
  cls?: string;
  /** shown on the rail */
  title?: string;
  /** start of a new part: drawn taller on the rail */
  mark?: boolean;
  /** replaces the page turn for this slide (the cover's curtain) */
  turn?: (el: HTMLElement, forward: boolean) => gsap.core.Animation;
  /** puts a slide with its own turn into its resting state */
  rest?: (el: HTMLElement, turned: boolean, active: boolean) => void;
}
export interface DeckHandle {
  jump: (i: number) => void;
  go: (i: number) => void;
}

const TURN = -112;
const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const locked = () => /\b(locked|guiding)\b/.test(document.documentElement.className);

/** A way out of this deck, listed at the top of the page list. */
export interface Way {
  label: string;
  sub?: string;
  onClick: () => void;
}
export interface GuideDef {
  id: string;
  /** the slide the guide belongs to; without one it can open anywhere */
  at?: number;
  steps: Step[];
}

/** Counts up to a figure, then puts the printed text back exactly as it was. */
function countUp(el: HTMLElement) {
  const final = el.dataset.final ?? el.textContent ?? '';
  el.dataset.final = final;
  const m = final.match(/\d[\d,]*(\.\d+)?/);
  if (!m || m.index === undefined || reduced()) return;
  const target = parseFloat(m[0].replace(/,/g, ''));
  const decimals = m[1] ? m[1].length - 1 : 0;
  const commas = m[0].includes(',');
  const pre = final.slice(0, m.index);
  const post = final.slice(m.index + m[0].length);
  const o = { v: 0 };
  gsap.killTweensOf(o);
  gsap.to(o, {
    v: target,
    duration: 1.5,
    delay: 0.35,
    ease: 'power2.out',
    onStart: () => void (el.textContent = pre + (0).toFixed(decimals) + post),
    onUpdate: () => void (el.textContent = pre + (commas ? Math.round(o.v).toLocaleString('en-US') : o.v.toFixed(decimals)) + post),
    onComplete: () => void (el.textContent = final),
  });
}

/**
 * A stack of full-screen pages. One is shown at a time; going forward swings the page
 * on its left edge like a leaf of a book and uncovers the next one.
 * Wheel, swipe, arrow keys, the rail and the two arrows all turn pages.
 */
export function Deck({
  slides,
  ref,
  folio,
  prevLabel,
  nextLabel,
  onChange,
  onEdge,
  guide,
  listen,
  ways,
  listTitle,
  onShare,
}: {
  slides: SlideDef[];
  ref?: Ref<DeckHandle>;
  folio?: ReactNode;
  prevLabel?: string;
  nextLabel?: string;
  onChange?: (i: number) => void;
  onEdge?: (dir: 1 | -1) => void;
  guide?: GuideDef;
  /** offer to read the pages aloud */
  listen?: boolean;
  ways?: Way[];
  listTitle?: string;
  /** offer to share the page that is showing */
  onShare?: () => void;
}) {
  const [cur, setCur] = useState(0);
  const [touring, setTouring] = useState(false);
  const [listing, setListing] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const els = useRef<(HTMLElement | null)[]>([]);
  const busy = useRef(false);
  const n = slides.length;
  const at = Math.max(0, Math.min(cur, n - 1));
  const live = useRef({ cur: at, slides, onEdge, onChange });
  useEffect(() => {
    live.current = { cur: at, slides, onEdge, onChange };
  });

  // resting state: everything before the current page is turned, only the current one shows
  useLayoutEffect(() => {
    els.current.length = n;
    els.current.forEach((el, i) => {
      if (!el) return;
      gsap.killTweensOf(el);
      const def = slides[i];
      if (def?.rest) {
        gsap.set(el, { clearProps: 'visibility,transform', '--shade': 0 });
        def.rest(el, i < at, i === at);
      } else gsap.set(el, { rotationY: i < at ? TURN : 0, scale: 1, '--shade': 0, clearProps: 'visibility' });
    });
    busy.current = false;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [at, n]);

  useEffect(() => {
    onChange?.(at);
    els.current[at]?.querySelectorAll<HTMLElement>('[data-count]').forEach(countUp);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [at, n]);

  const go = useCallback((to: number) => {
    const { cur: from, slides: all, onEdge: edge } = live.current;
    if (busy.current || locked()) return;
    if (to < 0) return edge?.(-1);
    if (to >= all.length) return edge?.(1);
    if (to === from) return;
    const fwd = to > from;
    const top = els.current[fwd ? from : to];
    const under = els.current[fwd ? to : from];
    const def = all[fwd ? from : to];
    if (!top || !under || reduced()) return setCur(to);

    busy.current = true;
    gsap.set([top, under], { visibility: 'visible' });
    const d = def.turn ? 1.5 : 0.95;
    const tl = gsap.timeline({ defaults: { duration: d, ease: 'power2.inOut' }, onComplete: () => setCur(to) });
    if (def.turn) tl.add(def.turn(top, fwd), 0);
    else
      tl.fromTo(top, { rotationY: fwd ? 0 : TURN }, { rotationY: fwd ? TURN : 0 }, 0).fromTo(
        top,
        { '--shade': fwd ? 0 : 0.5 },
        { '--shade': fwd ? 0.5 : 0 },
        0,
      );
    tl.fromTo(under, { '--shade': fwd ? 0.65 : 0, scale: fwd ? 0.93 : 1 }, { '--shade': fwd ? 0 : 0.65, scale: fwd ? 1 : 0.93 }, 0);
  }, []);

  useImperativeHandle(
    ref,
    () => ({
      go,
      jump: (i: number) => {
        const to = Math.max(0, Math.min(live.current.slides.length - 1, i));
        if (to !== live.current.cur) setCur(to);
      },
    }),
    [go],
  );

  // read aloud: at the end of a page the deck turns and the reading carries on
  const voice = useVoice(
    () => els.current[live.current.cur] ?? null,
    () => {
      const more = live.current.cur < live.current.slides.length - 1;
      if (more) go(live.current.cur + 1);
      return more;
    },
  );
  const speaking = voice.state === 'on';
  const { read: readPage } = voice;
  useEffect(() => {
    if (!speaking) return;
    const t = setTimeout(readPage, 350);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [at]);

  // the guide opens by itself once, the first time its slide is shown
  useEffect(() => {
    if (!guide || tourSeen(guide.id) || (guide.at !== undefined && guide.at !== at)) return;
    const t = setTimeout(() => {
      if (!locked()) setTouring(true);
    }, 1300);
    return () => clearTimeout(t);
  }, [guide, at]);
  const closeTour = useCallback(() => {
    if (guide) markTourSeen(guide.id);
    setTouring(false);
  }, [guide]);
  const openTour = () => {
    if (!guide) return;
    setListing(false);
    if (guide.at !== undefined && guide.at !== at) setCur(guide.at);
    setTouring(true);
  };

  useEffect(() => {
    if (!listing) return;
    document.documentElement.classList.add('guiding');
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setListing(false);
    window.addEventListener('keydown', onKey);
    return () => {
      document.documentElement.classList.remove('guiding');
      window.removeEventListener('keydown', onKey);
    };
  }, [listing]);

  useEffect(() => {
    const step = (dir: 1 | -1) => go(live.current.cur + dir);
    const inScroller = (t: EventTarget | null) => {
      const el = t as HTMLElement | null;
      if (el?.closest?.('.scrolly, .overlay, [data-noswipe]')) return true;
      // a shelf that is taller than its slide scrolls; one that fits does not hold the wheel
      const s = el?.closest?.<HTMLElement>('[data-scroll]');
      return !!s && s.scrollHeight > s.clientHeight + 2;
    };

    // one page per wheel gesture: a trackpad's momentum must not skip pages
    let last = 0;
    let armed = true;
    let peak = 0;
    const onWheel = (e: WheelEvent) => {
      if (locked() || inScroller(e.target)) return;
      const now = performance.now();
      const mag = Math.abs(e.deltaY) > Math.abs(e.deltaX) ? Math.abs(e.deltaY) : Math.abs(e.deltaX);
      if (now - last > 200 || mag > peak * 2.2 + 30) armed = true;
      last = now;
      peak = armed ? mag : Math.max(peak * 0.92, mag);
      if (!armed || mag < 12 || busy.current) return;
      armed = false;
      peak = mag;
      const delta = Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
      step(delta > 0 ? 1 : -1);
    };

    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (locked() || /^(INPUT|TEXTAREA|SELECT)$/.test(t?.tagName ?? '') || e.metaKey || e.ctrlKey || e.altKey) return;
      if (['ArrowRight', 'ArrowDown', 'PageDown'].includes(e.key) || (e.key === ' ' && !/^(BUTTON|A)$/.test(t.tagName))) {
        e.preventDefault();
        step(1);
      } else if (['ArrowLeft', 'ArrowUp', 'PageUp'].includes(e.key)) {
        e.preventDefault();
        step(-1);
      } else if (e.key === 'Home') go(0);
      else if (e.key === '?') document.querySelector<HTMLElement>('[data-tour="help"]')?.click();
      else if (e.key === 'End') go(live.current.slides.length - 1);
    };

    let sx = 0;
    let sy = 0;
    let swiping = false;
    let sideways = false;
    const onStart = (e: TouchEvent) => {
      // inside something that scrolls, only a sideways swipe turns the page
      sideways = inScroller(e.target) && !(e.target as HTMLElement).closest?.('.overlay, [data-noswipe]');
      swiping = !locked() && (sideways || !inScroller(e.target)) && e.touches.length === 1;
      sx = e.touches[0].clientX;
      sy = e.touches[0].clientY;
    };
    const onEnd = (e: TouchEvent) => {
      if (!swiping) return;
      const dx = e.changedTouches[0].clientX - sx;
      const dy = e.changedTouches[0].clientY - sy;
      if (sideways && Math.abs(dy) >= Math.abs(dx)) return;
      const d = Math.abs(dx) > Math.abs(dy) ? dx : dy;
      if (Math.abs(d) > 48) step(d < 0 ? 1 : -1);
    };

    // the pointer leans the 3D scenes
    let raf = 0;
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch' || raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        root.current?.style.setProperty('--mx', ((e.clientX / window.innerWidth) * 2 - 1).toFixed(3));
        root.current?.style.setProperty('--my', ((e.clientY / window.innerHeight) * 2 - 1).toFixed(3));
      });
    };

    window.addEventListener('wheel', onWheel, { passive: true });
    window.addEventListener('keydown', onKey);
    window.addEventListener('touchstart', onStart, { passive: true });
    window.addEventListener('touchend', onEnd, { passive: true });
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('touchstart', onStart);
      window.removeEventListener('touchend', onEnd);
      window.removeEventListener('pointermove', onMove);
    };
  }, [go]);

  const two = (x: number) => String(x).padStart(2, '0');

  return (
    <div className="deck" ref={root} data-tone={slides[at]?.tone ?? 'paper'}>
      {slides.map((s, i) => (
        <section
          key={s.key}
          ref={(el) => {
            els.current[i] = el;
          }}
          className={`slide tone-${s.tone ?? 'paper'} ${s.cls ?? ''}`}
          data-active={i === at || undefined}
          aria-hidden={i !== at}
          inert={i !== at}
          style={{ zIndex: n - i }}
        >
          {s.node}
        </section>
      ))}

      <div className="rail">
        {folio && <div className="folio">{folio}</div>}
        <div className="ticks" role="group" aria-label="Pages">
          {slides.map((s, i) => (
            <button
              key={s.key}
              type="button"
              className={`${i === at ? 'on' : i < at ? 'done' : ''}${s.mark ? ' mark' : ''}`}
              onClick={() => go(i)}
              title={s.title}
              aria-label={`Page ${i + 1}${s.title ? `: ${s.title}` : ''}`}
              aria-current={i === at ? 'step' : undefined}
            />
          ))}
        </div>
        <div className="tools">
          <button type="button" className="tool" data-tour="pages" onClick={() => setListing(true)} aria-haspopup="dialog" title="Every page here, and the ways out">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M4 5h4v4H4zM4 15h4v4H4zM11 7h9M11 17h9" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span>Pages</span>
          </button>
          {onShare && (
            <button type="button" className="tool" data-tour="share" onClick={onShare} title="Share the link to this page">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 15V4M8 8l4-4 4 4M5 13v6h14v-6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span>Share</span>
            </button>
          )}
          {listen && voice.ok && (
            <>
              <button
                type="button"
                className={`tool${voice.state !== 'off' ? ' live' : ''}`}
                data-tour="listen"
                onClick={() => (voice.state === 'on' ? voice.pause() : voice.state === 'paused' ? voice.resume() : voice.read())}
                aria-label={voice.state === 'on' ? 'Pause the reading' : voice.state === 'paused' ? 'Carry on reading aloud' : 'Read this page aloud'}
                title={voice.state === 'on' ? 'Pause' : 'Read this page aloud'}
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  {voice.state === 'on' ? (
                    <path d="M8 5v14M16 5v14" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                  ) : voice.state === 'paused' ? (
                    <path d="M8 5l11 7-11 7z" fill="currentColor" />
                  ) : (
                    <path d="M4 9.5v5h3.5L12 18V6L7.5 9.5zM15.5 9a4 4 0 010 6M18 6.5a7.5 7.5 0 010 11" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
                  )}
                </svg>
                <span>{voice.state === 'on' ? 'Pause' : voice.state === 'paused' ? 'Resume' : 'Listen'}</span>
              </button>
              {voice.state !== 'off' && (
                <button type="button" className="tool" onClick={voice.stop} aria-label="Stop the reading" title="Stop">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M7 7h10v10H7z" fill="currentColor" />
                  </svg>
                </button>
              )}
            </>
          )}
          {guide && (
            <button type="button" className="tool" data-tour="help" onClick={openTour} aria-label="How to use this library" title="How to use this library (?)">
              <b aria-hidden="true">?</b>
            </button>
          )}
        </div>
        <span className="count" aria-live="polite">
          {two(at + 1)}
          <i>/</i>
          {two(n)}
        </span>
        <div className="turners" data-tour="turn">
        <button type="button" className="arrow" onClick={() => go(at - 1)} aria-label={at === 0 && prevLabel ? prevLabel : 'Previous page'} title={at === 0 ? prevLabel : undefined} disabled={at === 0 && !prevLabel}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M14.5 5l-7 7 7 7" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        <button type="button" className="arrow next" onClick={() => go(at + 1)} aria-label={at === n - 1 && nextLabel ? nextLabel : 'Next page'} title={at === n - 1 ? nextLabel : undefined} disabled={at === n - 1 && !nextLabel}>
          {at === n - 1 && nextLabel && <span>{nextLabel}</span>}
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M9.5 5l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        </div>
      </div>

      {listing && (
        <div className="sheet-wrap" onClick={() => setListing(false)}>
          <div className="sheet" data-noswipe role="dialog" aria-modal="true" aria-label="Pages" onClick={(e) => e.stopPropagation()}>
            <div className="sheet-top">
              <strong>{listTitle ?? 'Pages'}</strong>
              <button type="button" onClick={() => setListing(false)} aria-label="Close">
                Close <kbd>Esc</kbd>
              </button>
            </div>
            {ways && ways.length > 0 && (
              <div className="ways">
                {ways.map((w) => (
                  <button
                    key={w.label + (w.sub ?? '')}
                    type="button"
                    onClick={() => {
                      setListing(false);
                      voice.stop();
                      w.onClick();
                    }}
                  >
                    <small>{w.label}</small>
                    {w.sub && <span>{w.sub}</span>}
                  </button>
                ))}
              </div>
            )}
            <ol className="sheet-list">
              {slides.map((sl, i) => {
                let name = sl.title;
                let cont = false;
                for (let k = i; !name && k >= 0; k--) {
                  name = slides[k].title;
                  cont = true;
                }
                return (
                  <li key={sl.key}>
                    <button
                      type="button"
                      className={i === at ? 'on' : ''}
                      aria-current={i === at ? 'page' : undefined}
                      onClick={() => {
                        setListing(false);
                        go(i);
                      }}
                    >
                      <b>{two(i + 1)}</b>
                      <span>{name}</span>
                      {i === at ? <em>You are here</em> : cont && <em>continued</em>}
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      )}

      {touring && guide && <Tour steps={guide.steps} onClose={closeTour} />}
    </div>
  );
}

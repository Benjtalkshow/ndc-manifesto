'use client';

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';

/**
 * Everything on this page is the library's own interface: the guided tour and the
 * read-aloud voice. None of it is manifesto text. The voice reads what is printed
 * on the page, as printed, using the voices built into the reader's device.
 */

export interface Step {
  /** element the step points at; with none, the card sits in the middle */
  sel?: string;
  title: string;
  text: string;
}

const seenKey = (id: string) => `ndc-manifesto:tour:${id}`;
export const tourSeen = (id: string) => {
  try {
    return localStorage.getItem(seenKey(id)) === '1';
  } catch {
    return true;
  }
};
export const markTourSeen = (id: string) => {
  try {
    localStorage.setItem(seenKey(id), '1');
  } catch {}
};

function target(sel?: string): DOMRect | null {
  if (!sel) return null;
  for (const el of document.querySelectorAll<HTMLElement>(sel)) {
    if (el.closest('.ghost, [inert]')) continue;
    const r = el.getBoundingClientRect();
    if (r.width > 4 && r.height > 4) return r;
  }
  return null;
}

/** A short walk through the controls: one thing is lit at a time and explained. */
export function Tour({ steps, onClose }: { steps: Step[]; onClose: () => void }) {
  // a step whose control is not on this screen (no voice on this device, say) is left out
  const [list] = useState(() => steps.filter((s) => !s.sel || target(s.sel)));
  const [i, setI] = useState(0);
  const [rect, setRect] = useState<DOMRect | null>(null);
  const card = useRef<HTMLDivElement>(null);
  const step = list[i];

  useLayoutEffect(() => {
    const place = () => setRect(target(step?.sel));
    place();
    const t = setTimeout(place, 350);
    window.addEventListener('resize', place);
    return () => {
      clearTimeout(t);
      window.removeEventListener('resize', place);
    };
  }, [step]);

  useEffect(() => {
    document.documentElement.classList.add('guiding');
    return () => document.documentElement.classList.remove('guiding');
  }, []);

  const next = useCallback(() => (i >= list.length - 1 ? onClose() : setI(i + 1)), [i, list.length, onClose]);
  const back = useCallback(() => setI(Math.max(0, i - 1)), [i]);

  useEffect(() => {
    card.current?.querySelector<HTMLElement>('.tour-next')?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowRight') next();
      else if (e.key === 'ArrowLeft') back();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [next, back, onClose]);

  if (!step) return null;
  const pad = 8;
  const vw = typeof window === 'undefined' ? 0 : window.innerWidth;
  const vh = typeof window === 'undefined' ? 0 : window.innerHeight;
  const hole = rect && {
    left: Math.max(4, rect.left - pad),
    top: Math.max(4, rect.top - pad),
    width: Math.min(vw - 8, rect.width + pad * 2),
    height: Math.min(vh - 8, rect.height + pad * 2),
  };
  // the card goes under the lit control when there is room, otherwise over it
  const below = hole ? hole.top + hole.height + 230 < vh : false;
  const over = hole ? hole.top > 240 : false;
  const cardStyle = hole
    ? {
        left: Math.max(12, Math.min(vw - 12 - Math.min(380, vw - 24), hole.left + hole.width / 2 - Math.min(380, vw - 24) / 2)),
        ...(below ? { top: hole.top + hole.height + 16 } : over ? { bottom: vh - hole.top + 16 } : { top: Math.max(12, vh / 2 - 110) }),
      }
    : undefined;

  return (
    <div className="tour" role="dialog" aria-modal="true" aria-label="How to use this library">
      {hole ? <div className="tour-hole" style={hole} /> : <div className="tour-dim" />}
      <div className={`tour-card${hole ? '' : ' mid'}`} style={cardStyle} ref={card}>
        <p className="tour-step">
          Guide · {i + 1} of {list.length}
        </p>
        <h3>{step.title}</h3>
        <p>{step.text}</p>
        <div className="tour-row">
          <button type="button" className="tour-skip" onClick={onClose}>
            {i >= list.length - 1 ? 'Close' : 'Skip the guide'}
          </button>
          {i > 0 && (
            <button type="button" className="tour-back" onClick={back}>
              Back
            </button>
          )}
          <button type="button" className="tour-next" onClick={next}>
            {i >= list.length - 1 ? 'Start reading' : 'Next'}
          </button>
        </div>
      </div>
    </div>
  );
}

/* ───────── read aloud ───────── */

interface Bit {
  el: HTMLElement;
  text: string;
}

/** The printed text of a page, block by block, in reading order. */
function bits(root: HTMLElement): Bit[] {
  const out: Bit[] = [];
  const counted = new Set<HTMLElement>();
  const walk = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  let cur: HTMLElement | null = null;
  let buf = '';
  const flush = () => {
    const text = buf.replace(/\s+/g, ' ').trim();
    if (cur && /[\p{L}\p{N}]/u.test(text)) {
      // short pieces: some browsers stop part-way through a long passage
      const parts = text.match(/[^.!?;:]+[.!?;:]*\s*/g) ?? [text];
      let piece = '';
      for (const p of parts) {
        if (piece && (piece + p).length > 200) {
          out.push({ el: cur, text: piece.trim() });
          piece = '';
        }
        piece += p;
      }
      if (piece.trim()) out.push({ el: cur, text: piece.trim() });
    }
    buf = '';
  };
  for (let n = walk.nextNode(); n; n = walk.nextNode()) {
    const parent = n.parentElement;
    if (!parent || parent.closest('[aria-hidden="true"], [data-ui], button') || !parent.getClientRects().length) continue;
    let text = n.nodeValue ?? '';
    // a figure that counts up on screen is read at its printed value
    const c = parent.closest<HTMLElement>('[data-count]');
    if (c?.dataset.final) {
      if (counted.has(c)) continue;
      counted.add(c);
      text = c.dataset.final;
    }
    let block: HTMLElement = c ?? parent;
    while (block !== root && getComputedStyle(block).display.startsWith('inline') && block.parentElement) block = block.parentElement;
    if (block !== cur) {
      flush();
      cur = block;
    }
    buf += ' ' + text;
  }
  flush();
  return out;
}

export type VoiceState = 'off' | 'on' | 'paused';

/**
 * Reads the page that is showing. `page` is called for the element to read; `done` when
 * the page has been read to its end (the deck turns to the next one).
 */
export function useVoice(page: () => HTMLElement | null, done: () => boolean) {
  const [state, setState] = useState<VoiceState>('off');
  const [ok, setOk] = useState(false);
  const v = useRef({ list: [] as Bit[], i: 0, run: 0, lit: null as HTMLElement | null, from: null as HTMLElement | null });
  const cb = useRef({ page, done });
  useEffect(() => {
    cb.current = { page, done };
  });

  useEffect(() => {
    const has = typeof window !== 'undefined' && 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;
    const raf = requestAnimationFrame(() => setOk(has));
    if (has) window.speechSynthesis.getVoices();
    return () => {
      cancelAnimationFrame(raf);
      if (has) window.speechSynthesis.cancel();
    };
  }, []);

  const light = (el: HTMLElement | null) => {
    v.current.lit?.classList.remove('reading');
    el?.classList.add('reading');
    v.current.lit = el;
  };

  const again = useRef<(i: number) => void>(() => {});
  const say = useCallback((i: number) => {
    const s = v.current;
    const run = ++s.run;
    window.speechSynthesis.cancel();
    if (i >= s.list.length) {
      light(null);
      // false: that was the last page, so the reading ends here
      if (!cb.current.done()) setState('off');
      return;
    }
    s.i = i;
    const b = s.list[i];
    const u = new SpeechSynthesisUtterance(b.text);
    const voices = window.speechSynthesis.getVoices();
    const pick = voices.find((x) => x.lang === 'en-NG') ?? voices.find((x) => x.lang === 'en-GB') ?? voices.find((x) => x.lang.startsWith('en'));
    if (pick) u.voice = pick;
    u.lang = pick?.lang ?? 'en-GB';
    u.rate = 0.97;
    u.onend = () => void (s.run === run && again.current(i + 1));
    u.onerror = (e) => void (s.run === run && e.error !== 'interrupted' && e.error !== 'canceled' && again.current(i + 1));
    light(b.el);
    window.speechSynthesis.speak(u);
  }, []);

  useEffect(() => {
    again.current = say;
  }, [say]);

  /** Start (or start again) from the top of the page that is showing. */
  const read = useCallback(() => {
    const el = cb.current.page();
    if (!el) return;
    v.current.from = el;
    v.current.list = bits(el);
    setState('on');
    say(0);
  }, [say]);

  const pause = useCallback(() => {
    v.current.run++;
    window.speechSynthesis.cancel();
    setState('paused');
  }, []);

  const resume = useCallback(() => {
    // still on the page that was being read: carry on from the same sentence
    if (cb.current.page() === v.current.from && v.current.list.length) {
      setState('on');
      say(v.current.i);
    } else read();
  }, [read, say]);

  const stop = useCallback(() => {
    v.current.run++;
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) window.speechSynthesis.cancel();
    light(null);
    setState('off');
  }, []);

  return { state, ok, read, pause, resume, stop };
}

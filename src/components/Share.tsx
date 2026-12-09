'use client';

import { useEffect, useState } from 'react';
import { useChrome } from './Chrome';

/**
 * Sharing is by link. A link to a book carries its own preview (title, description and
 * picture) from the page's metadata, so it shows properly wherever it is pasted.
 */

/** Hands a link to the device's share menu, or copies it where there is none. */
export async function shareLink(url: string, title: string, toast: (m: string) => void) {
  if (typeof navigator.share === 'function') {
    try {
      await navigator.share({ title, url });
      return;
    } catch (e) {
      if ((e as Error)?.name === 'AbortError') return;
    }
  }
  try {
    await navigator.clipboard.writeText(url);
    toast('Link copied');
  } catch {
    toast('Could not copy the link');
  }
}

interface Pick {
  id: string;
  x: number;
  y: number;
}

/** Tap a line of a page to get a link straight to it. */
export function SharePicker({ book }: { book: string }) {
  const { toast } = useChrome();
  const [pick, setPick] = useState<Pick | null>(null);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      if (t.closest('.sharebar')) return;
      const el = t.closest<HTMLElement>('.slide[data-active] [id^="b-"]');
      document.querySelector('.picked')?.classList.remove('picked');
      if (!el || t.closest('a, button, .rail, .sheet-wrap, .tour') || window.getSelection()?.toString()) return setPick(null);
      const r = el.getBoundingClientRect();
      el.classList.add('picked');
      setPick({ id: el.id, x: Math.min(window.innerWidth - 120, Math.max(120, r.left + r.width / 2)), y: r.top < 150 ? Math.min(window.innerHeight - 150, r.bottom + 12) : r.top - 58 });
    };
    const close = () => {
      document.querySelector('.picked')?.classList.remove('picked');
      setPick(null);
    };
    const onKey = (e: KeyboardEvent) => e.key !== 'Tab' && e.key !== 'Enter' && e.key !== ' ' && close();
    document.addEventListener('click', onClick);
    window.addEventListener('keydown', onKey);
    window.addEventListener('wheel', close, { passive: true });
    window.addEventListener('touchmove', close, { passive: true });
    window.addEventListener('resize', close);
    return () => {
      document.removeEventListener('click', onClick);
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('wheel', close);
      window.removeEventListener('touchmove', close);
      window.removeEventListener('resize', close);
      close();
    };
  }, []);

  if (!pick) return null;
  const url = `${location.origin}${location.pathname}#${pick.id}`;
  return (
    <div className="sharebar" style={{ left: pick.x, top: pick.y }} role="group" aria-label="Share this line">
      <button
        type="button"
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(url);
            toast('Link to this line copied');
          } catch {
            toast('Could not copy the link');
          }
        }}
      >
        Copy link
      </button>
      {typeof navigator !== 'undefined' && typeof navigator.share === 'function' && (
        <button type="button" onClick={() => shareLink(url, book, toast)}>
          Share link
        </button>
      )}
    </div>
  );
}

'use client';

import { useCallback, useEffect, useState } from 'react';
import { useChrome } from './Chrome';

/**
 * Tap a line of a page to share it: a link straight to it, or a picture carrying the
 * words exactly as printed. Interface only; nothing here adds to the manifesto.
 */

interface Pick {
  id: string;
  text: string;
  x: number;
  y: number;
}

const W = 1080;
const H = 1350;

function wrap(ctx: CanvasRenderingContext2D, text: string, max: number) {
  const lines: string[] = [];
  let line = '';
  for (const word of text.split(' ')) {
    const next = line ? `${line} ${word}` : word;
    if (line && ctx.measureText(next).width > max) {
      lines.push(line);
      line = word;
    } else line = next;
  }
  if (line) lines.push(line);
  return lines;
}

/** Draws the card. Returns null when the passage is too long to set in full. */
async function card(text: string, book: string, url: string): Promise<Blob | null> {
  const cv = document.createElement('canvas');
  cv.width = W;
  cv.height = H;
  const ctx = cv.getContext('2d');
  if (!ctx) return null;
  const font = getComputedStyle(document.body).fontFamily;
  await document.fonts?.ready;
  const pad = 84;

  ctx.fillStyle = '#f0f1ec';
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = '#ea3035';
  ctx.fillRect(0, 0, W, 22);
  ctx.fillStyle = '#414199';
  ctx.fillRect(pad + 14, 150 + 14, W - pad * 2, H - 150 - 330);
  ctx.fillStyle = '#fbfbf8';
  ctx.fillRect(pad, 150, W - pad * 2, H - 150 - 330);
  ctx.lineWidth = 5;
  ctx.strokeStyle = '#0b0b0d';
  ctx.strokeRect(pad, 150, W - pad * 2, H - 150 - 330);

  ctx.fillStyle = '#0b0b0d';
  ctx.textBaseline = 'alphabetic';
  ctx.font = `800 30px ${font}`;
  ctx.fillText('NIGERIA WILL BE OK', pad, 108);

  // the passage, as large as the panel allows, never cut short
  const boxW = W - pad * 2 - 96;
  const boxH = H - 150 - 330 - 96;
  let size = 68;
  let lines: string[] = [];
  for (; size >= 26; size -= 2) {
    ctx.font = `700 ${size}px ${font}`;
    lines = wrap(ctx, text, boxW);
    if (lines.length * size * 1.28 <= boxH) break;
  }
  if (size < 26) return null;
  const lh = size * 1.28;
  let y = 150 + 48 + (boxH - lines.length * lh) / 2 + size;
  for (const l of lines) {
    ctx.fillText(l, pad + 48, y);
    y += lh;
  }

  const by = H - 250;
  ctx.fillStyle = '#414199';
  ctx.font = `800 34px ${font}`;
  let b = book;
  while (ctx.measureText(b).width > W - pad * 2 - 130 && b.length > 8) b = b.slice(0, -2);
  const logo = new Image();
  logo.src = '/img/ndc-logo.png';
  await logo.decode().catch(() => {});
  if (logo.naturalWidth) ctx.drawImage(logo, pad, by - 36, 86, (86 * logo.naturalHeight) / logo.naturalWidth);
  ctx.fillText(b === book ? b : `${b.trim()}…`, pad + 112, by + 8);
  ctx.fillStyle = '#0b0b0d';
  ctx.font = `600 26px ${font}`;
  ctx.fillText('From the Nigeria Democratic Congress manifesto, as printed', pad + 112, by + 52);
  ctx.fillStyle = '#5a5b63';
  ctx.font = `500 22px ${font}`;
  let u = url.replace(/^https?:\/\//, '');
  while (ctx.measureText(u).width > W - pad * 2 && u.length > 8) u = u.slice(0, -2);
  ctx.fillText(u, pad, H - 70);

  return new Promise((res) => cv.toBlob(res, 'image/png'));
}

export function SharePicker({ book }: { book: string }) {
  const { toast } = useChrome();
  const [pick, setPick] = useState<Pick | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      if (t.closest('.sharebar')) return;
      const el = t.closest<HTMLElement>('.slide[data-active] [id^="b-"]');
      document.querySelector('.picked')?.classList.remove('picked');
      if (!el || t.closest('a, button, .rail, .sheet-wrap, .tour') || window.getSelection()?.toString()) return setPick(null);
      const r = el.getBoundingClientRect();
      el.classList.add('picked');
      const text = (el.innerText || el.textContent || '').replace(/\s+/g, ' ').trim();
      setPick({ id: el.id, text, x: Math.min(window.innerWidth - 170, Math.max(170, r.left + r.width / 2)), y: r.top < 150 ? Math.min(window.innerHeight - 150, r.bottom + 12) : r.top - 58 });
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

  const url = pick ? `${location.origin}${location.pathname}#${pick.id}` : '';

  const copy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(url);
      toast('Link to this line copied');
    } catch {
      toast('Could not copy the link');
    }
  }, [url, toast]);

  const picture = useCallback(async () => {
    if (!pick) return;
    setBusy(true);
    try {
      const blob = await card(pick.text, book, url);
      if (!blob) {
        await navigator.clipboard.writeText(url).catch(() => {});
        return toast('Too long for a picture. Link copied instead');
      }
      const file = new File([blob], 'nigeria-will-be-ok.png', { type: 'image/png' });
      if (navigator.canShare?.({ files: [file] })) {
        await navigator.share({ files: [file], text: url }).catch(() => {});
      } else {
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = file.name;
        a.click();
        setTimeout(() => URL.revokeObjectURL(a.href), 4000);
        toast('Picture saved');
      }
    } finally {
      setBusy(false);
    }
  }, [pick, book, url, toast]);

  if (!pick) return null;
  return (
    <div className="sharebar" style={{ left: pick.x, top: pick.y }} role="group" aria-label="Share this line">
      <button type="button" onClick={copy}>
        Copy link
      </button>
      <button type="button" onClick={picture} disabled={busy}>
        {busy ? 'Making…' : 'Share as picture'}
      </button>
    </div>
  );
}

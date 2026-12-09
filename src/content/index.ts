import { believe, cover, foreword, judged, state } from './front';
import { p01, p02, p03, p04 } from './pillars-a';
import { p05, p06, p07, p08 } from './pillars-b';
import { p09, p10, p11, p12 } from './pillars-c';
import { covenant, days, pay, record, scorecard, sources } from './back';
import type { Section } from './types';

export { cover };
export type { Block, Item, Section } from './types';

export const front: Section[] = [foreword, state, believe, judged];
export const pillars: Section[] = [p01, p02, p03, p04, p05, p06, p07, p08, p09, p10, p11, p12];
export const back: Section[] = [pay, days, scorecard, record, covenant, sources];

/** Reading order, as in the printed manifesto. */
export const sections: Section[] = [...front, ...pillars, ...back];

export const bySlug = (slug: string) => sections.find((s) => s.slug === slug);

/**
 * The ten questions from "How we ask to be judged", each pointed at the pillar that
 * answers it. The questions are the manifesto's words; the pairing is an editorial
 * choice made for navigation and is not part of the manifesto.
 */
export const questionDoors: { q: string; slug: string }[] = [
  { q: `Can families travel and farm without fear?`, slug: 'pillar-01' },
  { q: `Are our children in school, safe and learning?`, slug: 'pillar-06' },
  { q: `Is food cheaper compared with what families earn?`, slug: 'pillar-02' },
  { q: `Is corruption falling?`, slug: 'pillar-08' },
  { q: `Are our institutions reformed, stronger and working for citizens?`, slug: 'pillar-11' },
  { q: `Do more Nigerians have decent jobs?`, slug: 'pillar-04' },
  { q: `Are our hospitals affordable, and are they saving more mothers and babies?`, slug: 'pillar-10' },
  { q: `Is there electricity in the home and in the factory?`, slug: 'pillar-05' },
  { q: `Is every vote counted as it is cast?`, slug: 'pillar-08' },
  { q: `Is the gap between rich and poor, and between regions, getting smaller?`, slug: 'pillar-12' },
];

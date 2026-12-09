import { existsSync } from 'node:fs';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { bySlug, cover, pillars, questionDoors, sections } from '@/content';
import { SectionDeck } from '@/components/SectionDeck';

export const dynamicParams = false;

export function generateStaticParams() {
  return sections.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const s = bySlug(slug);
  if (!s) return {};
  const title = s.n ? `${cover.pillar.charAt(0)}${cover.pillar.slice(1).toLowerCase()} ${s.n}: ${s.title}` : s.title;
  // the description is the book's own opening words, as printed, cut at a word if long
  const first = s.blocks.map((b) => (b as { t?: unknown }).t).find((t): t is string => typeof t === 'string' && t.length > 40) ?? '';
  const plain = first.replace(/\*+/g, '').replace(/\s+/g, ' ').trim();
  const description = plain.length > 200 ? `${plain.slice(0, plain.lastIndexOf(' ', 197))}…` : plain || `${cover.taglineBold} ${cover.tagline}`;
  const name = s.img?.match(/([\w-]+)\.webp$/)?.[1];
  const image = name && existsSync(`public/og/${name}.jpg`) ? `/og/${name}.jpg` : '/og/default.jpg';
  return {
    title: s.n ? `${s.n} ${s.title}` : s.title,
    description,
    openGraph: {
      type: 'article',
      siteName: cover.footer,
      title,
      description,
      url: `/${s.slug}/`,
      images: [{ url: image, width: 1200, height: 630, alt: s.imgAlt ?? s.title }],
    },
    twitter: { card: 'summary_large_image', title, description, images: [image] },
  };
}

export default async function SectionPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = bySlug(slug);
  if (!s) notFound();

  const at = sections.indexOf(s);
  const near = (x?: (typeof sections)[number]) => (x ? { slug: x.slug, title: x.title, n: x.n } : undefined);
  const doors = Object.fromEntries(
    questionDoors.flatMap((d) => {
      const to = bySlug(d.slug);
      return to ? [[d.q, { slug: to.slug, n: to.n, title: to.title }]] : [];
    }),
  );

  return (
    <SectionDeck
      key={s.slug}
      section={s}
      doors={s.slug === 'how-we-ask-to-be-judged' ? doors : {}}
      prev={near(sections[at - 1])}
      next={near(sections[at + 1])}
      pillarWord={cover.pillar}
      pillarCount={pillars.length}
    />
  );
}

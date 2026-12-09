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
  return s ? { title: s.n ? `${s.n} ${s.title}` : s.title } : {};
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

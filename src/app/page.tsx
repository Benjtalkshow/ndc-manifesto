import { bySlug, cover, questionDoors, sections } from '@/content';
import { HomeDeck } from '@/components/HomeDeck';

export default function Home() {
  const books = sections.map((s) => ({ slug: s.slug, title: s.title, kind: s.kind, n: s.n, img: s.img }));
  const questions = questionDoors.flatMap((d) => {
    const to = bySlug(d.slug);
    return to ? [{ q: d.q, slug: to.slug, n: to.n, title: to.title }] : [];
  });
  return <HomeDeck c={cover} books={books} questions={questions} judged={bySlug('how-we-ask-to-be-judged')?.title ?? ''} />;
}

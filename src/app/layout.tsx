import type { Metadata, Viewport } from 'next';
import { Poppins } from 'next/font/google';
import { cover, sections } from '@/content';
import { Chrome } from '@/components/Chrome';
import './globals.css';

const poppins = Poppins({
  subsets: ['latin', 'latin-ext'],
  weight: ['300', '400', '500', '600', '700', '800', '900'],
  style: ['normal', 'italic'],
  variable: '--font-poppins',
  display: 'swap',
});

export const metadata: Metadata = {
  title: { default: `${cover.footer}: ${cover.titleA} ${cover.titleB} ${cover.titleYears}`, template: `%s · ${cover.footer}` },
  description: `${cover.taglineBold} ${cover.tagline}`,
};

export const viewport: Viewport = { themeColor: '#F0F1EC', width: 'device-width', initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const nav = sections.map((s) => ({ slug: s.slug, title: s.title, kind: s.kind, n: s.n }));
  return (
    <html lang="en" className={poppins.variable} suppressHydrationWarning>
      <body>
        <Chrome nav={nav} brand={cover.footer} labels={{ contents: cover.contents, pillars: cover.pillars }}>
          {children}
        </Chrome>
      </body>
    </html>
  );
}

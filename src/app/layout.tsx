import type { Metadata, Viewport } from 'next';
import { Poppins } from 'next/font/google';
import { cover, sections } from '@/content';
import { Analytics } from '@vercel/analytics/next';
import { Chrome } from '@/components/Chrome';
import './globals.css';

const poppins = Poppins({
  subsets: ['latin', 'latin-ext'],
  weight: ['300', '400', '500', '600', '700', '800', '900'],
  style: ['normal', 'italic'],
  variable: '--font-poppins',
  display: 'swap',
});

const LIVE = 'https://ndc-manifesto-nu.vercel.app';
/** The address link previews point at. A missing or malformed setting falls back to the live site. */
function siteUrl() {
  const set = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (set && /^https?:\/\//.test(set) && URL.canParse(set)) return new URL(set);
  return new URL(LIVE);
}

export const metadata: Metadata = {
  title: { default: `${cover.footer}: ${cover.titleA} ${cover.titleB} ${cover.titleYears}`, template: `%s · ${cover.footer}` },
  description: `${cover.taglineBold} ${cover.tagline}`,
  // Link previews need full addresses. NEXT_PUBLIC_SITE_URL overrides the live address if it moves.
  metadataBase: siteUrl(),
  openGraph: {
    type: 'website',
    siteName: cover.footer,
    title: `${cover.footer}: ${cover.titleA} ${cover.titleB} ${cover.titleYears}`,
    description: `${cover.taglineBold} ${cover.tagline}`,
    url: '/',
    images: [{ url: '/og/default.jpg', width: 1200, height: 630, alt: 'Nigeria Democratic Congress logo beside the manifesto cover' }],
  },
  twitter: { card: 'summary_large_image' },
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
        {/* visitor counts on Vercel: no cookies, nothing sent when run locally */}
        <Analytics />
      </body>
    </html>
  );
}

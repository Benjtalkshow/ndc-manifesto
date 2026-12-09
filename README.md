# Nigeria will be OK: reading edition

The NDC manifesto (2027-2031) as a website you can walk through like a library. The wording is the printed manifesto's, unchanged.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
```

## Build it

```bash
npm run build      # static site in out/
```

`out/` is plain HTML, CSS and JS. Any static host can serve it; nothing runs on a server.

## Check the wording

```bash
npm run verify
```

Compares every manifesto string in `src/content` with the text of the PDF and lists anything that differs, plus any PDF text the site does not carry. Run it after every content edit. It needs `_extract/src/` (the PDF and its text extractions).

## Where things are

| Path | What it holds |
| --- | --- |
| `src/content/` | The manifesto, section by section. Edit text here and nowhere else. |
| `src/content/index.ts` | Reading order, and the pairing of the ten questions with pillars. |
| `src/components/atoms.tsx` | How each kind of block (table, list, chart, timeline) is drawn, and how a section is cut into slides that fit the screen. |
| `src/components/Deck.tsx` | The slide engine: page turns, wheel, swipe and keyboard input, the page rail. |
| `src/components/SectionDeck.tsx` | One section as a deck: title slide, paginated pages, deep links, reading bookmark. |
| `src/components/HomeDeck.tsx` | The cover and its folding curtain, the 3D bookshelf, the question cards, the back cover. |
| `src/components/Guide.tsx` | The first-visit guide. Also holds the read-aloud voice, which is switched off: pass `listen` to `Deck` in `SectionDeck.tsx` to bring it back. Interface text only, never manifesto text. |
| `src/components/Share.tsx` | Share the link to a page or to a single line. |
| `scripts/og.mjs` | Builds the link-preview pictures in `public/og/` (logo beside each book's photo). Run after photos change. |
| `src/components/Chrome.tsx` | Top bar, contents overlay, search, the transition between sections. |
| `src/app/globals.css` | Colours, type and layout. |
| `public/img/` | Photos and logos, cropped from the PDF by `scripts/crop.mjs`. |

## Three things that are not the manifesto's words

- Navigation labels such as "Start here", "The library is open" and "In this section".
- Image descriptions for screen readers.
- The pairing of each "How we ask to be judged" question with a pillar.

## Link previews

Every page carries a title, a description (the book's own opening words) and a preview picture, so a shared link shows properly in WhatsApp, X, Facebook and LinkedIn. Previews use the live address, https://ndc-manifesto-nu.vercel.app. If the site moves, build with the new one:

```
NEXT_PUBLIC_SITE_URL=https://your-domain.example npm run build
```

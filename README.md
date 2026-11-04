# Ishique Atelier website

A one-page website for **Ishique** (`@ishique.atelier`), a handmade candle atelier in Baku.
It's built with Vue 3, TypeScript and Vite, and uses no UI framework or animation library.

## What's on the page

| Section | Notes |
| --- | --- |
| **Opening sequence** | The ISHIQUE letters rise in, the divider draws out from the star, *A WORLD OF SENSES* fades up, then a spark lights the flame over the **I**. It plays on every visit, but only starts once the page is really on screen (the tab is visible, the page is in view, and the logo font has loaded), so apps that preload the page don't use it up. With Reduce Motion it plays as a gentle fade. Tap, Esc or Skip ends it early; "Replay intro" in the footer plays it again. |
| Hero | Headline, two photos with parallax, and a warm glow that follows the cursor on desktop. |
| Collections | Five product cards (zodiac jar, Limon, Rose, Emmental, Fındıq) that switch to a second photo on hover, plus a detail drawer (a bottom sheet on phones). |
| **Unboxing** | A scroll-driven 3D gift box. The lid swings open, tissue lifts, and three lemon candles rise out and float. The lemons are cut out of the atelier's own basket photo and relit. |
| **Personalised candle** | Live builder for the zodiac affirmation jar. You enter a name and pick a sign and a label language. "Order" copies a ready-made message and opens Instagram Direct. |
| Gifting, Atelier, Instagram, Footer | Packaging, the story of the name (*işıq* = light), how a candle is made, candle care, and a photo grid. |

- **Languages:** Azerbaijani (the default), Russian and English. The site remembers what the visitor chooses.
- **Type:** Noto Serif Display for headings and Manrope for text, both with full Azerbaijani and Cyrillic support. The ISHIQUE wordmark keeps the logo's own face. All sizes and spacing come from one scale in `src/styles/tokens.css`.
- **Palette:** cream in every system theme, with one deep amber band for the personalised-candle builder.
- **Motion:** custom ease-out curves, interruptible CSS transitions, and hover effects only on devices that can hover. Everything respects `prefers-reduced-motion`.

## Develop

```bash
npm install
npm run dev
```

## Build

```bash
npm run build            # standard build → dist/
npm run build:single     # JS and CSS inlined into one HTML file → dist-single/
npm run build:artifact   # dist-single/artifact.html as a body fragment, for hosts that add their own <head>
```

Photos live in `public/images/`. All text is in `src/i18n/messages.ts`, and product data is in `src/data/products.ts`.

## Before going live: check with the client

- Product names (*Limon*, *Emmental*, *Fındıq*) and descriptions are placeholders written from the photos.
- The story of the name ("işıq + French chic") is my reading of the brand name and needs the owner's confirmation.
- The Azerbaijani and Russian copy should be proofread by a native speaker.
- Prices, delivery terms and a WhatsApp or phone number are not on the site yet.
- The rose photo is the original rose candle, cut out of the CANDLAB.AZ card photo and placed on a cream backdrop. The other brand's card is not shown.

# Kazahana Hakuba

Website for Kazahana, a small ski resort and ryokan in Hakuba, Japan, built from the Kazahana Hakuba Figma design. It is a concept: the resort, its rooms, prices, runs and snow figures are invented.

**Stack:** React 19 · TypeScript · Vite · Tailwind CSS v4 · GSAP (ScrollTrigger) · Lenis smooth scroll · Nucleo icons

## Motion

- Kazahana means snow in a blue sky: a few flakes drift sideways through the hero and settle as thin lines of snow on the edges of the cards
- The new snow number fills from the ground up beside a measuring stake
- 風花 is written stroke by stroke, in brush order
- A chosen run on the trail map is drawn from the top down
- Parallax and scale-on-scroll taken from the Figma layer names, and a marquee
- When `prefers-reduced-motion` is set, all of this is turned off

## Pages

`/` · `/mountain` · `/snow-report` · `/trail-map` · `/ski-school` · `/ryokan` · `/ryokan/:slug` · `/onsen` · `/dining` · `/lift-passes` · `/packages` · `/book` · `/our-story` · `/journal` · `/journal/:slug` · `/getting-to-hakuba` · `/summer` · `/faq` · `/contact` · `/ja` · `/privacy` · `/terms`

## Good to know

- Forms check what you type and then answer on the page. Nothing is sent or stored.
- The snow report, lift status and trail map are sample data. Do not use them in real mountains.
- Shippori Mincho is cut down to the characters on the site. Run `npm run optimize:fonts` after adding Japanese text.
- Photos come from the Figma design and from [Lummi](https://www.lummi.ai).

## Scripts

```bash
npm install
npm run dev
npm run build
npm run optimize:images  # 640px copies and the size list for the photos
npm run optimize:fonts   # Japanese font files with only the characters in use
```

## License

MIT © 2026 Seeam Ahmod

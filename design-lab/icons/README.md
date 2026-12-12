# Digi Growth original icon system — design lab

Created in the independent `digigrowth-design-lab` branch. The production `main` branch, original logo and homepage hero were **not changed**.

## What is actually built

- **16 original SVG icons:** Intelligence, Communication, Innovation, Growth, Business Audits, Market Research, Business Strategy, Digital Marketing, Branding, Creative Production, AI, Technology, Analytics, Sales, International Business and Training.
- **Consistent brand construction:** rounded navy contours with precise accent colors from the existing Digi Growth logo SVGs; green terminal dots represent Growth as the objective.
- **Web animations:** icon geometry, accent and growth point are distinct SVG components so each can move independently. The icon studio has a replay button; section icons have restrained hover/focus responses.
- **Deployed in the COPIED project only:** four cards below the existing homepage hero, twelve service links and four group headings in the Expertise directory, and service page header symbols. The same JavaScript and CSS is loaded in the Arabic pages.
- **Original logo assets are untouched.** The icon studio displays the repository's actual `assets/logo/logo.svg`; no generated replacement wordmark is used.

## How to inspect

- Full gallery: `design-lab/icons/index.html`
- Full expertise page with icon integrations: `expertise/index.html`
- Homepage four disciplines: `index.html` section below the hero
- Arabic directory: `ar/expertise/index.html`
- Reusable icon components: `design-lab/dg-icons.js` (reference source); SVG assets: `design-lab/icons/svg/*.svg`
- Shared styling and motion: `design-lab/site-polish.css` / `site-polish.js`

For a dependable local preview, download the entire `digigrowth-design-lab` branch as a ZIP, extract, then open `design-lab/icons/index.html` in your browser. Relative script/style paths work in a project checkout.

## Reference studied

Apple WWDC23 [Create animated symbols](https://developer.apple.com/la/videos/play/wwdc2023/10257/) describes animation presets, animating custom symbols, symbol components and compatibility. It demonstrates an approach for Apple platforms; it does **not** provide a web-ready Digi Growth icon library. We translated the principles into our own SVG/CSS/JS components; no Apple SF Symbol, original Apple glyph, or Apple-branded logo asset has been copied.

The existing Digi Growth logo colors and geometry were verified against:
- `assets/logo/mark.svg`
- `assets/logo/logo.svg`

## Design rules

1. All icons should remain recognizable at 24–32px; current large illustrative symbols target ~40–96px and need small-size tuning before use as navigation UI.
2. Navy `#0B1545` is the base structure. Accent colors are only `#FFC700`, `#FF4D5E`, `#B03BE8`, `#0066FF`, `#12D6A0`.
3. Green dots represent Growth and should be semantically meaningful, not random decoration.
4. Do not substitute the original logo or wordmark with new icon shapes.
5. `prefers-reduced-motion: reduce` disables all icon animation.
6. The hero's original markup, animations and stylesheet remain untouched.

## QA status

JavaScript syntax and source integration were inspected. Full visual/browser/device QA is **not complete** because the current environment could not retrieve the GitHub working branch for headless browser rendering. Do not merge/publish without review.

## Reliability update

Following feedback that icons did not render in the preview, the entire copy was updated so that **all 38 pages contain actual static `<img>` references**, and the icon gallery's 16 cards are in HTML at initial paint. The prior dynamic icon loader was removed. A browser preview provider may cache earlier branch versions; prefer an exact commit URL or download the project zip.

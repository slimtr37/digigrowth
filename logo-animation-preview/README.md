# Digi Growth — Signature Flow (Concept A)

This is an **isolated, standalone, unmerged preview**, not a homepage redesign.

## Open the preview

- Preview source: [index.html](./index.html)
- Try it through [HTMLPreview](https://htmlpreview.github.io/?https://raw.githubusercontent.com/slimtr37/digigrowth/logo-signature-flow-preview/logo-animation-preview/index.html) (third-party browser preview, availability not guaranteed).
- Alternatively download `index.html` and open it in a modern browser. The original logo is embedded, so the animation itself needs no hosted assets or packages.

## What moves

1. Navy `d`/`g` stems are drawn with the original SVG paths.
2. Yellow-to-coral ribbon flows in, followed by coral-to-purple-to-blue and blue-to-green sections.
3. The green dot arrives and settles.
4. The precise original full vector logo (including original wordmark) replaces the construction strokes and holds still.

The complete sequence runs once in approximately 3.5 seconds. The **Replay animation** button restarts it. No animation is required to read the page. With `prefers-reduced-motion: reduce`, the final original logo is displayed immediately.

## Implementation notes

- The paths, gradients, fills, geometry, and original wordmark are copied directly from `assets/logo/mark.svg` and `assets/logo/logo.svg` on `main`. The originals are not modified.
- CSS animation with measured SVG path lengths; plain JavaScript, no animation dependencies.
- No audio, looping background motion, complex parallax or forced scroll effects.
- The hero text and contact actions are **design-preview placeholders only**. Nothing here has been deployed to the actual homepage.

## QA checklist before integrating

- Visually inspect Safari, Chrome and Firefox on desktop/mobile.
- Test repeated replay, first paint and the animation duration.
- Test reduced motion, keyboard focus and contrast.
- If approved, integrate the mark reveal into the existing hero rather than copying the entire preview page.

The repository's production branch `main` remains unchanged.

# Digi Growth — Full Website Design Lab

**This Git branch is a full copy of the public project. The live website on `main` is unchanged.**

## What this experiment actually updates

Unlike the earlier logo/hero-only experiment, the **design lab now changes downstream sections and internal pages** across all 38 English/Arabic HTML pages. The existing homepage hero markup, hero-specific CSS and hero animation scripts are **not edited**.

The common styles live in:

- `design-lab/site-polish.css` — premium editorial hierarchy, adaptive spacing, section surfaces, refined cards, legible typography and subtle interactive states.
- `design-lab/site-polish.js` — progressive, IntersectionObserver-based downstream section reveals, with reduced-motion fallback. Not applied to the hero.
- Every existing HTML page adds the shared lab CSS and JS using an appropriate relative path. Page content, links, logo assets, navigation structure, forms and original headings remain unchanged.

## Inspect the copy

GitHub branch: https://github.com/slimtr37/digigrowth/tree/digigrowth-design-lab

To preview the site reliably, download the full branch ZIP from GitHub, unzip it, and open `index.html` or any internal page in a modern browser. The correct relative paths to styles and assets are included. A preview hosted through an external raw-file service is not guaranteed to load.

Review pages representing different content structures:

1. `index.html` — **hero unchanged**, redesigned sections below it.
2. `expertise/index.html` — specialty groups and navigation.
3. `our-approach/index.html` — ten-step methodology.
4. `our-collective/index.html` — editorial sections and expertise.
5. `industries/index.html` — industry layouts.
6. `contact/index.html` — clearer form visual states; contact behavior is unchanged.
7. `ar/index.html` and `ar/expertise/index.html` — RTL and Arabic fonts/layout.

## Design source material and standards

- [Brand principles](../design-system/brand-principles.md)
- [Motion language](../design-system/motion-language.md)
- [Apple design research](../design-system/apple-design-references.md)
- [Accessibility, responsive and performance QA](../design-system/quality-checklist.md)

Apple-inspired principles being **adapted**: clear hierarchy, adaptable layout, continuity between states, accessibility, restrained purposeful motion. No Apple code, assets or UI are copied.

## Status and release boundary

Source checks confirmed that page content and hero markup are unchanged except for a `lab-site` body class and the new CSS/script references. A browser-based visual QA has not yet been completed. **Nothing is published or merged to `main`.**

The previous isolated growth-led hero study is not part of this section-focused lab branch. It remains separately archived in its earlier draft branch/PR and is not the subject of this experiment.

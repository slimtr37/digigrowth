# Digi Growth — project instructions for design and development agents

This repository is the independent, multidisciplinary Digi Growth website. The `digigrowth-design-lab` branch is an experimental **full copy of production as of 2026-12-12**, not a place to publish without approval.

## Safety and release
1. Never modify `main` or publish a preview without clear owner approval.
2. Keep shared experimental CSS/JS in `design-lab/`; the copied branch may load them on its pages, but keep `main` and the live website untouched until approval.
3. Before touching a source file, inspect its current version, preserve existing links, Arabic content, assets, SEO and accessibility.
4. Provide a reviewable **full website copy** with all relative links and assets intact, plus a download option and clear checklist. Never rely on a third-party preview service as the only inspection path.
5. Do not claim cross-browser testing unless a browser was actually used; report what was source-checked separately.
6. Do not invent client work, impact metrics, case studies or credentials.

## Current project scope — sections and pages
- The owner has expressly requested redesign **below the existing homepage hero**. Do not modify the homepage hero's markup, CSS or JavaScript, or add a new hero animation in this lab.
- Apply Apple-inspired clarity and quality to internal pages, services, process, content cards, imagery placement, responsive rhythms, navigation affordances and accessible micro-interactions.
- If any scoped global styles might affect the hero, narrow their selectors to downstream elements.

## Identity and storytelling
- Slogan: **Be found. Be trusted. Grow.**
- Multidisciplinary collective of senior specialists; no single founder is the brand's main hero.
- All businesses require tailored thinking, not a recycled marketing package.
- Four pillars: **Intelligence (yellow), Communication (coral/pink), Innovation (purple/blue), Growth (green/teal)**.
- The **green dot represents Growth**: the objective leading the whole process and the outcome all disciplines support.
- Respect the **exact original logo** at `assets/logo/mark.svg` and `assets/logo/logo.svg`: preserve path geometries, wordmark, palette and proportions.
- Preferred motion narrative: green dot leads → travels real DG curves, color by color → full logo appears → logo softens to a subtle background layer → hero headline and CTA become primary.

## Visual principles
- Inspired by carefully studied, documented product-design principles, **not copied Apple UI or Apple intellectual property**.
- Editorial clarity; deliberate spacing; crisp type; high contrast; restrained illustration; motion communicates change and hierarchy.
- Use Alexandria font already in `assets/fonts/`.
- Premium means **precise**, not busy: avoid unnecessary glass panels, decorative cards, spinning objects, gimmicks or constant floating.
- Prefer original SVG + CSS transforms/opacity. Use JavaScript only for sequencing and logic that CSS cannot do safely.

## Accessibility and quality
- Respect `prefers-reduced-motion` and include an immediate static hero state.
- Never keep the headline or CTA inaccessible if JS fails; focus must not land on hidden CTA elements.
- Provide **Skip** and **Replay** during an optional extended intro.
- Animation should run at most once on page load and then settle, unless explicitly replayed.
- No forced scroll or content blocking for returning visitors.
- Test 320px–1440px+ widths, real mobile browsers, keyboard, touch, contrast, links, performance, layout shift and slow network.
- Define an upper bound on intro duration and keep important content and CTAs quickly available.

## Working references
Read `design-system/brand-principles.md`, `design-system/motion-language.md`, `design-system/apple-design-references.md`, `design-system/animation-storyboards.md`, and `design-system/quality-checklist.md` before changing animations.

## Technical notes
- Current site is static HTML/CSS/JS, English and Arabic pages.
- `index.html`, `v2.css`, `style.css`, and `main.js` provide the current live English experience.
- Production contact page currently uses `mailto`; don't imply it is a backend form.
- When proposing integration, make changes narrowly scoped and reversible.

# Digi Growth — Design-Lab Staging and P1.1 QA

Status: **staging preview verified for navigation; NOT a production deployment**.
Date: 2026-12-13
Tested branch commit: `312c04887ca01abb08b1b8757cbc398bd4a448eb`
Production: `main`, **untouched** by P1.1.

## Preview URLs

These are browser-tested third-party developer previews of the public branch (GitHack proxy), not a separately hosted production-quality staging environment.

- [English homepage](https://raw.githack.com/slimtr37/digigrowth/digigrowth-design-lab/index.html)
- [Arabic homepage](https://raw.githack.com/slimtr37/digigrowth/digigrowth-design-lab/ar/index.html)
- [English specialist application](https://raw.githack.com/slimtr37/digigrowth/digigrowth-design-lab/join-collective/index.html)
- [Arabic specialist application](https://raw.githack.com/slimtr37/digigrowth/digigrowth-design-lab/ar/join-collective/index.html)

**Preview security:** GitHack explicitly proxies unreviewed public repository content. Do not enter sensitive data, passwords or financial details in staging. The application is a static email-draft flow, not a secure data collection system. External proxy availability/caching is not guaranteed. Preview sites should never be used as final user-facing deployment.

### Reproducibility

The files tested are present at `312c04887ca01abb08b1b8757cbc398bd4a448eb`. GitHub source for exact snapshot: https://github.com/slimtr37/digigrowth/tree/312c04887ca01abb08b1b8757cbc398bd4a448eb

A pinned `rawcdn.githack.com` URL was attempted, but it displayed an **External Content Notice** on first access instead of directly rendering the page. Therefore **do not advertise the pinned CDN as a frictionless staging deployment**.

To get a permanent first-party staging site, connect and authorize a separate static hosting provider or a separate GitHub Pages staging repository; do not repoint production GitHub Pages publishing source or modify `main`.

## P1.1 evidence — external read-only rendered browser checks

- **English homepage** loaded; header "For specialists" visible; section "Great business solutions need the right minds." rendered; CTA correctly linked to `/join-collective/index.html`.
- **English application** loaded; fields include name, email, country/time zone, languages, specialty, experience, portfolio, availability, project evidence, consent. Button accurately says "Prepare my application email". **Form not submitted**.
- **Arabic homepage** loaded with `dir=rtl`; recruiter section "الحلول الجيدة تحتاج إلى الخبرات المناسبة." appeared and linked to `/ar/join-collective/index.html`.
- **Arabic application** loaded with Arabic navigation, corresponding fields, and explicit email-draft consent. **Form not submitted**.
- **Mobile 390px**: inspection confirmed menu links are hidden until hamburger opens; main contact CTA remains visible at 390px. Complete manual tap-target and viewport screenshot QA is still outstanding.
- **SVG checks**: an initial rendered-browser report flagged four service icons as broken (`intelligence.svg`, `communication.svg`, `innovation.svg`, `growth.svg`). Follow-up direct URL checks returned **HTTP 200 / image/svg+xml**, and GitHub verified all four files exist. The discrepancy may be timing/proxy/rendering-related; **do not mark image QA passed** without a repeat visual inspection.
- **Production** GitHub `main` version of `index.html` has no recruitment section; the experiment is isolated on the design-lab branch.

## P1.1 status and limits

**Verified:** accessible development preview; English/Arabic homepage and application navigation; source isolation from production; presence of four SVG files.

**Not yet verified:** a dedicated reliable hosting deployment, complete cross-browser/mobile visual QA, images under first-load conditions, and actual end-to-end application submission (which is intentionally a draft, not a backend).

**Decision required:** Founder reviews the four preview URLs. If a first-party staging URL is required, authorize connecting a dedicated host or creating a separate staging repository. **Do not progress to P1.2 without owner review.**

## Release protection

- No edits to `main` or production publishing.
- No claim that application data is captured/stored.
- No client delivery promises or fictional expert roster.
- Preserve Digi Growth original hero, EN + AR identity, and consulting/managed-delivery positioning.

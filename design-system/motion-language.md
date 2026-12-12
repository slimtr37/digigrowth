# Digi Growth motion language

## The principle
Motion is a visual explanation of how Digi Growth works: **the green objective leads, specialist capabilities activate in sequence, all elements become one system, then the interface becomes clear and usable.**

## Motion behaviors
- **Follow the real geometry:** animate along original brand SVG curves via `getTotalLength`/`getPointAtLength`; don't change logo silhouette.
- **Timing with intent:** intentional overlap between phases should preserve continuity. Avoid simultaneously animating every element.
- **Hierarchy:** green dot is the protagonist, colored contours are supporting actors, full wordmark is a recognition beat, copy is the final focus.
- **Landing, not looping:** final state should be quiet; do not autoplay endless orbit, breathing, glow or particle motion.
- **Handoff:** full logo should visibly transition into a low-contrast backdrop. Hero text must never compete with a full-strength logo behind it.
- **Restraint:** smooth ease-in-out acceleration without bounce/exaggerated overshoot.
- **Controls:** Replay sequence, Skip to hero; optional first-visit intro with session-aware guard if approved.

## Suggested sequence (prototype, not mandated)
| Time | Story |
|---|---|
| 0.0–0.3s | Green growth dot appears |
| 0.3–0.9s | Dot navigates toward first brand segment |
| 0.9–1.5s | Yellow → coral segment activated |
| 1.5–2.2s | Coral → purple → blue activated |
| 2.2–2.9s | Blue → green activated |
| 2.9–3.4s | Growth dot returns to its final logo position |
| 3.4–4.2s | Full original Digi Growth wordmark resolves |
| 4.2–5.5s | Logo softens/expands into background; hero message and CTAs take prominence |

Five seconds of blocking before showing an enquiry CTA may be excessive for production. Evaluate an accelerated ~2–3 second version or reveal the hero copy earlier; don't ship the longer sequence without testing usability.

## Implementation standards
- Animate composited `transform` and `opacity` for broad layout transitions.
- SVG `stroke-dashoffset` is appropriate for short, limited line-drawing, but may need mobile GPU/CPU measurement; avoid constant stroke updates after completion.
- Reserve layout space before paint; no shifting CTA positions.
- Cache SVG path lengths. Pause/cancel requestAnimationFrame when animation is skipped or complete.
- Static document must show meaning with no JavaScript.
- Respect `prefers-reduced-motion:reduce`, including dynamic changes to the media query.
- Verify focus and ARIA: animated logo artwork is decorative if nearby text identifies the brand.

## What to avoid
Unmotivated 3D blobs; indiscriminate parallax; always-on shimmer; bouncy springs everywhere; heavy remote dependencies; animation that delays access to information or interferes with users' motion settings.

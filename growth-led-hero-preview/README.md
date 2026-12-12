# Digi Growth — Growth Leads: Hero Motion Study

This is an **isolated animation prototype** on branch `growth-leads-hero-story`. It is **not merged** and it **does not modify the live website**.

## Storyboard (approximately 5.45 seconds)

| Interval | Action | Meaning |
|---|---|---|
| 0.00–0.33s | Green growth dot appears at its original logo position | Growth is the initial objective and leads |
| 0.33–0.87s | Dot travels along a quiet connecting curve to the beginning of the colored brand path | Growth sets the direction |
| 0.87–1.46s | Dot traverses and draws exact yellow-to-coral curve | Discovery and opportunity |
| 1.46–2.13s | Dot traverses and draws exact coral-to-purple-to-blue curve | Communication and intelligence |
| 2.13–2.83s | Dot traverses and draws exact blue-to-green curve | Innovation into action |
| 2.83–3.34s | Dot returns along an invisible transit route to the exact final logo dot position | Every discipline ultimately serves growth |
| 3.40–4.22s | The original full Digi Growth wordmark resolves | Brand recognition |
| 4.22–5.45s | Logo expands/softens into a background; headline, supporting copy and CTAs come forward | Brand becomes a foundation for the business message |

The visible colored SVG path data and full wordmark are copied **exactly** from the committed `assets/logo/mark.svg` and `assets/logo/logo.svg`. Only the dot's invisible travel routes are newly authored.

## Open the prototype

The single-file source is [`index.html`](./index.html). It includes its own CSS/JS; the exact final brand SVG is embedded. Download it and open the file in Chrome/Safari/Firefox, or inspect it in a GitHub branch checkout at `growth-led-hero-preview/index.html`.

## Controls and safeguards

- **Replay sequence**: restarts from the green dot.
- **Skip to hero**: immediately shows the content.
- `prefers-reduced-motion: reduce`: skips all animation.
- JavaScript-disabled users see the hero message by default.
- Focusable hero CTAs are inert during the intro and enabled after the reveal.
- No external packages or animation frameworks.

## QA / integration gate

Source inspection and JS syntax validation were completed; full cross-browser visual QA has **not** yet been completed.

Before integrating: review desktop/mobile timing, verify contrast and focus, check performance, and approve whether to trigger once per session. The actual production homepage remains unchanged.

**Do not merge or publish without user approval.**

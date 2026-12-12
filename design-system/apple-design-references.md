# Apple design references — researched principles, adapted to Digi Growth web

Studied on **2026-12-12**. This is **our interpretation for a web project** and is not Apple-sponsored guidance or a copy of its visual assets.

## Directly inspected Apple resources

1. **Apple Developer Design** — https://developer.apple.com/design/
   - Official index to the Human Interface Guidelines, design resources and design videos.
   - Takeaway for Digi Growth: begin with clarity and visual foundations before decorative effects.
   - Scope note: This is an Apple-platform documentation hub, not a specification for third-party websites.

2. **WWDC24: Enhance your UI animations and transitions** — https://developer.apple.com/videos/play/wwdc2024/10145/
   - The session explicitly discusses continuity between source and destination elements using zoom transitions and fluid animation.
   - Transferable principle: the same brand object can evolve between states so the viewer understands its relationship, rather than cutting to an unrelated scene.
   - Digi Growth adaptation: the DG full logo is transformed into the subdued hero backdrop *as a continuation of the same narrative*.
   - Platform-specific SwiftUI/UIKit APIs in this talk are not directly applicable to static HTML.

3. **WWDC23: Explore SwiftUI animation** — https://developer.apple.com/videos/play/wwdc2023/10156/
   - An official technical session on animating state changes and coordinating transitions in SwiftUI.
   - Digi Growth adaptation: use deliberate sequence phases and preserve state continuity while implementing with JavaScript, SVG and CSS.

4. **WWDC24: Create custom visual effects with SwiftUI** — https://developer.apple.com/videos/play/wwdc2024/10151/
   - Explores SwiftUI custom visual effects.
   - Digi Growth adaptation: consider purposeful gradient/light treatments only where they aid communication; do not recreate SwiftUI-only APIs in browser code.

## Additional official Apple pages located but not fully inspectable

- Human Interface Guidelines: https://developer.apple.com/design/human-interface-guidelines/
- Motion topic: https://developer.apple.com/design/human-interface-guidelines/motion
- Accessibility topic: https://developer.apple.com/design/human-interface-guidelines/accessibility

These HIG topic pages currently require JavaScript in the available research reader, so **their detailed wording was not used as directly verified evidence**. They should be studied manually in a compatible browser before making precise HIG-based claims.

## Web-platform validation (separate from Apple)
- Google web.dev, high-performance CSS animation: https://web.dev/articles/animations-guide — use transform/opacity where possible; measure costly painting and layout.
- MDN, reduced motion media query: https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion — provide a clear non-animated experience.

## Originality boundaries
Do not lift Apple code, logos, designs, screenshots, product imagery, motion clips or brand-specific UI. We reuse general learnings about clarity, continuity, responsiveness and accessibility to build a **distinctly Digi Growth** experience.

## Added reference: component-based animated symbols (WWDC23)

**Create animated symbols** — https://developer.apple.com/la/videos/play/wwdc2023/10257/

Apple's official session covers previewing animations (1:51), animating custom symbols (4:25), symbol components (7:59), and compatibility (14:50). The transferrable learning is to build icons from coherent components rather than animating an entire image indiscriminately. Apple illustrates SF Symbols on Apple platforms; the Digi Growth implementation is an independent web SVG system with custom illustrations, brand-colored accent strokes, and a discrete green growth component. The original brand SVG files are preserved.

Lab implementation: `design-lab/dg-icons.js`, `design-lab/site-polish.css` and `design-lab/icons/index.html`. No Apple glyphs or visual assets are copied.
